/**
 * Daily problem (SPEC §8.5): one problem per year group per day, the same for everyone, changing at
 * midnight Perth time. It targets the block of the course the year group has just learnt (from the
 * course outline and the WA school calendar), at the day's tier: Mon 1, Tue–Wed 2, Thu–Fri 3, Sat–Sun 4.
 * Picked deterministically from the date, so no server is needed.
 */
import { dateOfDay, schoolPositionIn, tierOf, type SchoolYear, type Tier } from "@intellectify/engine";
import type { CourseSchedule } from "@intellectify/content";
import type { CourseStreak, DailyRecord, DailyState } from "./backend/types";
import type { QuestionT } from "./content";

export type YearGroup = 11 | 12;

/** The day's tier, by weekday (getUTCDay: Sun = 0). */
const WEEKDAY_TIER: Tier[] = [4, 1, 2, 2, 3, 3, 4];
export const dailyTier = (day: string): Tier => WEEKDAY_TIER[dateOfDay(day).getUTCDay()]!;

export interface DailyTarget {
  /** Skills the problem may come from. */
  skills: string[];
  /** What the year group is revising, for the label. */
  name: string;
  /** True when the block just learnt has no questions yet, so an earlier block stands in. */
  earlier: boolean;
}

/**
 * The skills a year group has just learnt on `day`: the latest outline block that has started (in the
 * holidays, the last one before them; in January, the end of the previous year), stepping back to the
 * nearest earlier block that has questions. A year group with no outline yet revises everything that
 * has questions.
 */
export function dailyTarget(
  schedules: CourseSchedule[],
  yearGroup: YearGroup,
  day: string,
  hasQuestions: (skill: string) => boolean,
  allSkills: string[],
  calendars: readonly SchoolYear[] = [],
): DailyTarget | null {
  const date = dateOfDay(day);
  const own = schedules.filter((s) => s.yearGroup === yearGroup).sort((a, b) => b.year - a.year);
  const sched = own.find((s) => s.year <= date.getUTCFullYear()) ?? own[own.length - 1];
  if (!sched) {
    const skills = allSkills.filter(hasQuestions);
    return skills.length ? { skills, name: "Everything so far", earlier: false } : null;
  }
  const pos = schoolPositionIn(date, calendars);
  // Before Term 1 starts, the year group has just finished last year's outline.
  const order = !pos.inTerm && pos.term === 1 && pos.week === 1 ? 49 : pos.order;
  const started = sched.blocks.filter((b) => b.from <= order).sort((a, b) => b.from - a.from || b.to - a.to);
  const blocks = started.length ? started : [...sched.blocks].sort((a, b) => b.from - a.from);
  for (const [i, b] of blocks.entries()) {
    const skills = b.skills.filter(hasQuestions);
    if (skills.length) return { skills, name: b.name, earlier: i > 0 };
  }
  return null;
}

/** FNV-1a, then a small PRNG (mulberry32): the same seed gives the same choices everywhere. */
export function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The day's question from the target skills' pool: the day's tier, else the nearest tier (lower first). */
export function pickDaily(pool: QuestionT[], tier: Tier, rand: () => number): QuestionT | null {
  const byTier = (t: number) => pool.filter((q) => tierOf(q.rating) === t).sort((a, b) => a.id.localeCompare(b.id));
  for (const t of [tier, tier - 1, tier + 1, tier - 2, tier + 2, tier - 3, tier + 3]) {
    const qs = byTier(t);
    if (qs.length) return qs[Math.floor(rand() * qs.length)]!;
  }
  return null;
}

/**
 * A daily problem counts as solved only at full marks (SPEC §8.5): it can be tried again as often as
 * the student likes, so anything less is another go, not a solve. Auto-marked: the outcome; written: the rubric score.
 */
export const dailySolved = (score: number) => score >= 1 - 1e-9;

/** A student's year group from their onboarding mark source (Year 10 students are about to start Year 11). */
export const yearGroupOf = (source: string | undefined): YearGroup => (source?.startsWith("y12") ? 12 : 11);

const shift = (day: string, n: number) => new Date(dateOfDay(day).getTime() + n * 86_400_000).toISOString().slice(0, 10);
const noStreak = (): CourseStreak => ({ lastSolved: null, streak: 0, best: 0 });
/** How many recent problems the record keeps. */
const KEEP = 40;

/**
 * One course's streak (SPEC §8.5). A record from when one streak covered every course is split by the course
 * of each solve; a course solved on every day that the record still lists keeps the whole old streak.
 */
export function courseStreak(d: DailyRecord | null | undefined, course: string): CourseStreak {
  if (!d) return noStreak();
  if (d.courses) return d.courses[course] ?? noStreak();
  const keys = Object.keys(d.done);
  const solved = new Set(keys.filter((k) => d.done[k] === "solved" && k.split(":")[1] === course).map((k) => k.slice(0, 10)));
  const last = [...solved].sort().at(-1);
  if (!last) return noStreak();
  let run = 1;
  while (solved.has(shift(last, -run))) run++;
  // The first day of a full list may have lost some of its problems.
  const listed = shift(keys.map((k) => k.slice(0, 10)).sort()[0]!, keys.length >= KEEP ? 1 : 0);
  const whole = last === d.lastSolved && d.streak > run && shift(last, 1 - run) <= listed;
  const streak = whole ? d.streak : run;
  return { lastSolved: last, streak, best: whole || streak === d.streak ? Math.max(d.best, streak) : streak };
}

/** The record with its streaks split by course. */
export function withCourses(d: DailyRecord): DailyRecord {
  if (d.courses) return d;
  const ids = new Set(Object.keys(d.done).map((k) => k.split(":")[1]!));
  return { ...d, courses: Object.fromEntries([...ids].map((id) => [id, courseStreak(d, id)])) };
}

/** A streak after a solve on `day`. `solved` is every day solved, for a written answer marked after a later day's solve. */
export function extendStreak(c: CourseStreak, day: string, solved: ReadonlySet<string>): CourseStreak {
  let { lastSolved, streak } = c;
  if (!lastSolved || day > lastSolved) {
    streak = lastSolved === shift(day, -1) ? streak + 1 : 1;
    lastSolved = day;
  } else if (day === shift(lastSolved, -streak)) {
    // The late mark fills the day just before the streak, joining it to the days before.
    streak++;
    while (solved.has(shift(lastSolved, -streak))) streak++;
  }
  return { ...c, lastSolved, streak, best: Math.max(c.best, streak) };
}

/**
 * The record after a try, a solve, or a look at the solution of the problem `key` ("<day>:<course>:<year group>").
 * Only the student's own year group's problem counts toward the course's streak, and the first try at it fixes
 * the year group for that day: neither the other year's problem nor a change of year in Settings can save a streak.
 */
export function recordDay(record: DailyRecord, key: string, state: DailyState, own: YearGroup): DailyRecord {
  const d = withCourses(record);
  const [day, course, y] = key.split(":") as [string, string, string];
  const year: YearGroup = y === "12" ? 12 : 11;
  let c = d.courses![course] ?? noStreak();
  const years = { ...c.years };
  if (year === own) years[day] ??= own;
  c = { ...c, years: Object.fromEntries(Object.entries(years).sort(([a], [b]) => a.localeCompare(b)).slice(-KEEP)) };
  const done = Object.fromEntries(Object.entries({ ...d.done, [key]: state }).slice(-KEEP)) as DailyRecord["done"];
  if (state === "solved" && years[day] === year) {
    const solved = new Set(Object.keys(done).filter((k) => done[k] === "solved" && k.split(":")[1] === course && String(years[k.slice(0, 10)]) === k.split(":")[2]).map((k) => k.slice(0, 10)));
    c = extendStreak(c, day, solved);
  }
  const courses = { ...d.courses, [course]: c };
  const lastSolved = state === "solved" && day > (d.lastSolved ?? "") ? day : d.lastSolved;
  const streak = state === "solved" ? Math.max(...Object.values(courses).map((x) => currentStreak(x, lastSolved!))) : d.streak;
  return { lastSolved, streak, best: Math.max(d.best, streak), done, courses };
}

/** Two copies of the record (tabs, devices, or the browser's and the server's): the later solve wins, course by course. */
export function newerDaily(a: DailyRecord | null, b: DailyRecord | null): DailyRecord | null {
  if (!a || !b) return a ?? b;
  const later = (b.lastSolved ?? "") > (a.lastSolved ?? "") ? b : a;
  // Per problem the stronger state wins: solved, then revealed (a solve no longer counts), then tried.
  const rank = (s: DailyState | undefined) => (s === "solved" ? 3 : s === "revealed" ? 2 : s === "tried" ? 1 : 0);
  const merged: DailyRecord["done"] = { ...b.done, ...a.done };
  for (const [k, v] of Object.entries(b.done)) if (rank(v) > rank(merged[k])) merged[k] = v;
  const done = Object.fromEntries(Object.entries(merged).slice(-KEEP)) as DailyRecord["done"];
  const out: DailyRecord = { ...later, best: Math.max(a.best, b.best), done };
  if (!a.courses && !b.courses) return out;
  const [x, y] = [withCourses(a).courses!, withCourses(b).courses!];
  const courses = Object.fromEntries(
    [...new Set([...Object.keys(x), ...Object.keys(y)])].map((id) => {
      const [p, q] = [x[id] ?? noStreak(), y[id] ?? noStreak()];
      const [pl, ql] = [p.lastSolved ?? "", q.lastSolved ?? ""];
      const win = ql > pl || (ql === pl && q.streak > p.streak) ? q : p;
      return [id, { ...win, best: Math.max(p.best, q.best), years: { ...p.years, ...q.years } }];
    }),
  );
  return { ...out, courses };
}

/** The streak as it stands today: broken once a day is missed. */
export function currentStreak(d: { lastSolved: string | null; streak: number } | null | undefined, today: string): number {
  if (!d?.lastSolved) return 0;
  return d.lastSolved === today || d.lastSolved === shift(today, -1) ? d.streak : 0;
}
