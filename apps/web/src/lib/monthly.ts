/**
 * Monthly problems in the app (SPEC §8.6): loading the public problem, calling the Worker, keeping each
 * student's best milestone set, the leaderboard, and applying a verified result once the month is final.
 */
import type { MonthlyProblemT } from "@intellectify/content";
import { bestMilestones, milestonesOf, MONTHLY_DAILY_CAP, monthEnd, monthOpens, pointsOf, type FollowUpResult } from "@intellectify/content/monthly-marking";
import type { MarkResult } from "@intellectify/content/marking";
import type { Backend, MonthlyRecord, MonthlySubmission } from "./backend";

type Fetch = typeof fetch;
const problemCache = new Map<string, Promise<MonthlyProblemT | null>>();

/** The problems whose month has started (Perth time). Later ones are in the course bundle early, and stay out of the app until then. */
export const openedMonthly = <T extends { month: string }>(entries: readonly T[] | undefined, at = Date.now()): T[] => (entries ?? []).filter((e) => at >= monthOpens(e.month));

/** A monthly problem's public part; null if there's none for that month and year group, or the month hasn't started. */
export function loadMonthlyProblem(fetchFn: Fetch, course: string, month: string, yearGroup: number, at = Date.now()): Promise<MonthlyProblemT | null> {
  if (at < monthOpens(month)) return Promise.resolve(null);
  const key = `${course}/${month}-y${yearGroup}`;
  if (!problemCache.has(key))
    problemCache.set(
      key,
      fetchFn(`/content/${course}/monthly/${month}-y${yearGroup}.json`)
        .then((r) => (r.ok && (r.headers.get("content-type") ?? "").includes("json") ? (r.json() as Promise<MonthlyProblemT>) : null))
        .catch(() => null),
    );
  return problemCache.get(key)!;
}

/** "December 2026". */
export const monthLabel = (month: string) => new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));

export class MonthlyApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly retryAfter = 0,
  ) {
    super(message);
  }
}

/** POST to a monthly endpoint with the student's sign-in token. */
export async function monthlyApi<T>(backend: Backend, path: "mark" | "follow-up" | "solution", body: object): Promise<T> {
  const token = await backend.idToken();
  let res: Response;
  try {
    res = await fetch(`/api/monthly/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body),
    });
  } catch {
    throw new MonthlyApiError("You're offline. Try again when you're connected.", 0);
  }
  const out = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new MonthlyApiError(out.error ?? `HTTP ${res.status}`, res.status, Number(res.headers.get("Retry-After")) || 0);
  return out;
}

export interface RecordContext {
  uid: string;
  name: string;
  course: string;
  month: string;
  yearGroup: number;
  problemId: string;
  total: number;
}

/**
 * The record after a marked submission: the best milestone set so far (milestone by milestone), the
 * submission count, and the free marker's count for the Perth day. Pure, so it runs inside a transaction.
 */
export function withSubmission(saved: MonthlyRecord | null, ctx: RecordContext, sub: Pick<MonthlySubmission, "id" | "at" | "result" | "marker">, day: string): MonthlyRecord {
  const prev = saved?.best ?? {};
  const best = bestMilestones(prev, milestonesOf(sub.result.criteria));
  const points = pointsOf(best);
  const today = saved?.today?.day === day ? saved.today : { day, count: 0 };
  return {
    ...(saved ?? { firstAt: sub.at, bestSubmission: null, submissions: 0 }),
    uid: ctx.uid,
    name: ctx.name,
    course: ctx.course,
    month: ctx.month,
    yearGroup: ctx.yearGroup,
    problemId: ctx.problemId,
    total: ctx.total,
    best,
    points,
    submissions: (saved?.submissions ?? 0) + 1,
    today: { day, count: today.count + (sub.marker === "free" ? 1 : 0) },
    bestSubmission: points > (saved?.points ?? 0) ? sub.id : (saved?.bestSubmission ?? sub.id),
    updatedAt: sub.at,
  } as MonthlyRecord;
}

/** Free submissions left today (a lent key has no cap). */
export const freeLeft = (record: MonthlyRecord | null, day: string) => MONTHLY_DAILY_CAP - (record?.today?.day === day ? record.today.count : 0);

/** The follow-up check is due: the best submission earned points and hasn't been asked about. */
export const followUpDue = (record: MonthlyRecord | null) => !!record && record.points > 0 && !!record.bestSubmission && record.followUp?.submission !== record.bestSubmission;

export interface BoardRow {
  uid: string;
  name: string;
  points: number;
  status: "verified" | "pending" | "rejected";
}

/**
 * The leaderboard for one problem (SPEC §12.2): while open and in moderation, everyone's best so far
 * (unverified); once final, only verified records, at the points the moderator accepted.
 */
export function monthlyBoard(records: MonthlyRecord[], final: boolean, banned: ReadonlySet<string> = new Set()): BoardRow[] {
  const rows: BoardRow[] = records
    .filter((r) => !banned.has(r.uid) && (r.points > 0 || r.review?.status === "verified"))
    .map((r) => {
      const verified = r.review?.status === "verified";
      return { uid: r.uid, name: r.name, points: verified ? r.review!.points : r.points, status: verified ? "verified" : r.review?.status === "rejected" ? "rejected" : "pending" };
    });
  return (final ? rows.filter((r) => r.status === "verified") : rows.filter((r) => r.status !== "rejected")).sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
}

/**
 * The verified result as a mark (SPEC §8.6: θ updates with outcome = milestone points fraction): each
 * milestone at the points the moderator accepted, and each response skill at its milestones' fraction.
 */
export function verifiedMark(problem: MonthlyProblemT, record: MonthlyRecord): MarkResult | null {
  const review = record.review;
  if (review?.status !== "verified") return null;
  const total = problem.milestones.reduce((t, m) => t + m.points, 0);
  const dims: Record<string, [number, number]> = {};
  const criteria = problem.milestones.map((m) => {
    const awarded = Math.min(m.points, review.milestones[m.id] ?? 0);
    const d = (dims[m.dimension] ??= [0, 0]);
    d[0] += awarded;
    d[1] += m.points;
    return { id: `a.${m.id}`, awarded, points: m.points, dimension: m.dimension, feedback: "" };
  });
  const score = total ? criteria.reduce((t, c) => t + c.awarded, 0) / total : 0;
  return {
    criteria,
    feedback: review.note,
    score,
    parts: { a: score },
    dimensions: Object.fromEntries(Object.entries(dims).map(([k, [a, b]]) => [k, b ? a / b : 0])),
    model: "moderator",
    at: review.at,
  };
}

/** Milestones scored for XP (SPEC §12.4: 67 per milestone): only those the moderator accepted in full. */
export const milestonesScored = (problem: MonthlyProblemT, record: MonthlyRecord) =>
  record.review?.status === "verified" ? problem.milestones.filter((m) => (record.review!.milestones[m.id] ?? 0) >= m.points).length : 0;

/** When the best-so-far across submissions first had every milestone in full; null if it never did. */
export function fullAt(problem: Pick<MonthlyProblemT, "milestones">, subs: Pick<MonthlySubmission, "at" | "result">[]): number | null {
  let best: Record<string, number> = {};
  for (const s of [...subs].sort((a, b) => a.at - b.at)) {
    best = bestMilestones(best, milestonesOf(s.result.criteria));
    if (problem.milestones.every((m) => (best[m.id] ?? 0) >= m.points)) return s.at;
  }
  return null;
}

/* ───────────── Discussion threads (SPEC §14.1) ───────────── */

/** A monthly problem's thread: "<month>:<course>:<year group>" (daily threads use the day). */
export const monthlyThreadKey = (month: string, course: string, year: number) => `${month}:${course}:${year}`;
export function parseMonthlyThreadKey(key: string): { month: string; course: string; year: 11 | 12 } | null {
  const m = /^(\d{4}-(?:0[1-9]|1[0-2])):([\w-]+):(11|12)$/.exec(key);
  return m ? { month: m[1]!, course: m[2]!, year: Number(m[3]) as 11 | 12 } : null;
}
/**
 * While a monthly problem is open, its thread takes only short posts, room for a question or an answer to
 * one but not a solution (SPEC §14.1). firestore.rules has the same limit.
 */
export const MONTHLY_POST_LIMIT = 200;
export const postLimit = (key: string, at = Date.now()) => {
  const m = parseMonthlyThreadKey(key);
  return m && at < monthEnd(m.month) ? MONTHLY_POST_LIMIT : 8000;
};

export type { FollowUpResult };
