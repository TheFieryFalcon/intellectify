/**
 * Apply verified monthly results once their month is final (SPEC §8.6): after the moderation window, each
 * verified record updates θ and earns XP, once. Runs when the student opens the course or the problem.
 */
import { monthlyKey, monthlyQuestion, resultsFinal } from "@intellectify/content/monthly-marking";
import type { Backend, User } from "./backend";
import type { CourseBundle } from "./content";
import { loadMonthlyProblem, milestonesScored, verifiedMark } from "./monthly";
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
export async function settleMonthly(opts: { course: CourseBundle; store: CourseProgressStore; profile: ProfileStore; backend: Backend; user: User; now?: number }): Promise<Settled[]> {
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
      const done = await recordMonthly({ course: opts.course, store: opts.store, profile: opts.profile, question: monthlyQuestion(problem), mark, milestones: milestonesScored(problem, record), key });
      if (done) applied.push({ title: problem.title, points: record.review.points, total: record.total, xp: done.xp });
    } catch {
      // A failed read applies nothing; the next visit tries again.
      checked.delete(`${opts.user.uid}:${key}`);
    }
  }
  return applied;
}
