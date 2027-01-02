/**
 * Apply verified monthly results once their month is final (SPEC §8.6): after the moderation window, each
 * verified record updates θ and earns XP, once. Runs when the student opens the course or the problem.
 */
import { monthlyKey, monthlyQuestion, monthOpens, resultsFinal } from "@intellectify/content/monthly-marking";
import type { AchievementsStore } from "./achievements.svelte";
import { onMonthly } from "./achievements";
import type { Backend, User } from "./backend";
import type { CourseBundle } from "./content";
import { fullAt, loadMonthlyProblem, milestonesScored, verifiedMark } from "./monthly";
import type { ProfileStore } from "./profile.svelte";
import { recordMonthly } from "./record";
import type { CourseProgressStore } from "./session.svelte";

/** Only recent months are checked, so an old record isn't read on every visit. */
const RECENT_MS = 120 * 86_400_000;
const checked = new Set<string>();

export interface Settled {
  title: string;
  points: number;
  total: number;
  xp: number;
}

/** Results applied on this call (shown by the page that called it). */
export async function settleMonthly(opts: {
  course: CourseBundle;
  store: CourseProgressStore;
  profile: ProfileStore;
  achievements?: AchievementsStore | null;
  backend: Backend;
  user: User;
  now?: number;
}): Promise<Settled[]> {
  const now = opts.now ?? Date.now();
  const applied: Settled[] = [];
  // A profile that didn't load can't stamp the XP grant, so θ would be applied again next time.
  if (opts.profile.failed) return applied;
  for (const e of opts.course.monthly ?? []) {
    const key = monthlyKey(opts.course.id, e.month, e.yearGroup);
    if (checked.has(`${opts.user.uid}:${key}`) || !resultsFinal(e.month, now) || opts.profile.profile.questionXpAt[e.id]) continue;
    if (now - new Date(`${e.month}-01T00:00:00Z`).getTime() > RECENT_MS) continue;
    checked.add(`${opts.user.uid}:${key}`);
    try {
      const record = await opts.backend.loadMonthly(key, opts.user.uid);
      if (record?.review?.status !== "verified") continue;
      const problem = await loadMonthlyProblem(fetch, opts.course.id, e.month, e.yearGroup);
      const mark = problem && verifiedMark(problem, record);
      if (!problem || !mark) continue;
      // Another device may have applied it already: the profile's stamp says so.
      await opts.profile.refresh();
      const done = await recordMonthly({ course: opts.course, store: opts.store, profile: opts.profile, question: monthlyQuestion(problem), mark, milestones: milestonesScored(problem, record), key });
      const review = record.review;
      if (!done || !review) continue;
      applied.push({ title: problem.title, points: review.points, total: record.total, xp: done.xp });
      // Achievements (SPEC §12.1) from the verified result.
      const full = problem.milestones.every((m) => (review.milestones[m.id] ?? 0) >= m.points);
      const index = (opts.course.monthly ?? []).filter((x) => x.yearGroup === e.yearGroup);
      let quick = false;
      let sole = false;
      if (full) {
        const [mine, everyone] = await Promise.all([opts.backend.listMonthlySubmissions(key, opts.user.uid), opts.backend.listMonthly(key)]);
        const at = fullAt(problem, mine);
        quick = at !== null && at <= monthOpens(e.month) + 72 * 3_600_000;
        const fullSolvers = everyone.filter((r) => r.review?.status === "verified" && r.review.points >= r.total);
        sole = fullSolvers.length === 1 && fullSolvers[0]!.uid === opts.user.uid;
      }
      await opts.achievements?.event(
        (s) =>
          onMonthly(s, {
            month: e.month,
            points: review.points,
            total: record.total,
            full,
            available: index.map((x) => x.month).filter((m) => m <= e.month),
            oneShot: record.submissions === 1,
            quick,
            sole,
            yearMonths: index.map((x) => x.month).filter((m) => m.startsWith(e.month.slice(0, 4))),
          }),
        opts.store,
        opts.profile,
      );
    } catch {
      // A failed read applies nothing; the next visit tries again.
      checked.delete(`${opts.user.uid}:${key}`);
    }
  }
  return applied;
}
