/**
 * Keeping an anonymous student's progress when they sign up or log in (SPEC §2.1a).
 * Adding a login to the anonymous account keeps everything as it is (same account). When they log in
 * to an account that already exists, the anonymous progress is merged into it with these rules.
 */
import type { AchievementRecord, CourseProgress, Profile, StoredSkillState } from "./backend/types";
import { sumStats } from "./activity";
import { mergePeeks } from "./peeks.svelte";

/** The state with more resolved questions wins (the more practiced one); ties go to the newer. */
const better = (a: StoredSkillState | undefined, b: StoredSkillState | undefined): StoredSkillState | undefined => {
  if (!a) return b;
  if (!b) return a;
  if (a.resolved !== b.resolved) return a.resolved > b.resolved ? a : b;
  return (a.updatedAt ?? 0) >= (b.updatedAt ?? 0) ? a : b;
};

/**
 * One skill's saved state and this device's (SPEC §17.2a): the one with more answers, a tie going to the saved
 * one unless this device's is newer. Answered questions and the best rank come from both.
 */
export function newerState(saved: StoredSkillState, mine: StoredSkillState | undefined): StoredSkillState {
  if (!mine) return saved;
  const win = better(saved, mine)!;
  const other = win === saved ? mine : saved;
  const had = new Set(win.seen);
  return { ...win, seen: [...other.seen.filter((id) => !had.has(id)), ...win.seen].slice(-200), best: Math.max(win.best ?? win.rank, other.best ?? other.rank) as StoredSkillState["rank"] };
}

const mergeStates = (target: Record<string, StoredSkillState>, from: Record<string, StoredSkillState>) => {
  const out: Record<string, StoredSkillState> = {};
  for (const id of new Set([...Object.keys(target), ...Object.keys(from)])) {
    const pick = better(target[id], from[id]);
    if (pick && pick !== target[id]) out[id] = pick;
  }
  return out;
};

/** Only the states that change in the target account (what has to be written). */
export function mergeProgress(target: CourseProgress, from: CourseProgress) {
  const rollupRanks = { ...target.rollupRanks };
  for (const [k, r] of Object.entries(from.rollupRanks)) rollupRanks[k] = Math.max(rollupRanks[k] ?? 0, r) as typeof r;
  return { skills: mergeStates(target.skills, from.skills), responseSkills: mergeStates(target.responseSkills, from.responseSkills), rollupRanks };
}

/** XP adds up; the account keeps its own placement, year group, daily record and name, filling gaps from the anonymous one. */
export function mergeProfile(target: Profile, from: Profile, day: string): Profile {
  const questionXpAt = { ...from.questionXpAt };
  for (const [q, t] of Object.entries(target.questionXpAt)) questionXpAt[q] = Math.max(questionXpAt[q] ?? 0, t);
  const stats = sumStats(target.stats, from.stats, day);
  return {
    ...target,
    xp: target.xp + from.xp,
    questionXpAt,
    placement: target.placement ?? from.placement,
    yearGroup: target.yearGroup ?? from.yearGroup,
    hideYear12: target.hideYear12 ?? from.hideYear12,
    daily: target.daily ?? from.daily,
    stats,
    peeks: mergePeeks(target.peeks, from.peeks),
    iterate: mergeIterate(target.iterate, from.iterate),
    // Courses (SPEC §2.2) go with the account's own choice, like its placement.
    courses: target.courses ?? from.courses,
    defaultCourse: target.courses ? target.defaultCourse : from.defaultCourse,
  };
}

/** Iterate Mode switches per course: the most recently changed wins (docs/proposal-iterate-mode.md §1). */
export function mergeIterate(a: Profile["iterate"], b: Profile["iterate"]): Profile["iterate"] {
  if (!a) return b;
  if (!b) return a;
  const out = { ...a };
  for (const [course, s] of Object.entries(b)) if (!out[course] || s.at > out[course]!.at) out[course] = s;
  return out;
}

/** Earned, on a date that isn't known (restored after another device saved over it). */
export const UNDATED = 1;

/** Every achievement in either record; the earliest known date wins. */
export function mergeEarned(a: Record<string, number>, b: Record<string, number>): Record<string, number> {
  const out = { ...a };
  for (const [id, t] of Object.entries(b)) {
    const had = out[id];
    out[id] = !had || had === UNDATED ? t : t === UNDATED ? had : Math.min(had, t);
  }
  return out;
}

/** Earned achievements combine (earliest date wins); the stats with more recorded activity are kept. */
export function mergeAchievements(target: AchievementRecord | null, from: AchievementRecord | null): AchievementRecord | null {
  if (!from) return target;
  if (!target) return from;
  const earned = mergeEarned(from.earned, target.earned);
  const weight = (r: AchievementRecord) => Object.values((r.stats as { counts?: Record<string, number> })?.counts ?? {}).reduce((a, b) => a + b, 0);
  return { stats: weight(from) > weight(target) ? from.stats : target.stats, earned };
}

