/**
 * Year groups that move up (SPEC §5.3a). A student's year group is stored with the school year it applies to;
 * later years follow from the calendar: the day after the last school day, Year 10s become Year 11s and Year
 * 11s become Year 12s. Year 12s stay Year 12.
 */
import { dateOfDay, lastSchoolDay, schoolYearOf, yearGroupIn, type SchoolYear, type StudentYear } from "@intellectify/engine";
import type { Profile, StoredYear, YearReviewDue, YearTotals } from "./backend";
import { yearGroupOf, type YearGroup } from "./daily";

/** The school calendar files: every course ships the same ones, set when the first course loads (content.ts). */
let calendars: readonly SchoolYear[] = [];
export function setCalendars(list: readonly SchoolYear[] | undefined) {
  if (list?.length) calendars = list;
}

const perthDayOf = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Perth" }).format(new Date(ms));
/** The school year a moment belongs to (SPEC §5.3a): it starts the day after the last school day. */
export const schoolYearAt = (ms: number) => schoolYearOf(dateOfDay(perthDayOf(ms)), calendars);
export const schoolYearNow = () => schoolYearAt(Date.now());

/**
 * The student's year group as stored, or, for a student from before year groups were asked, the one their
 * onboarding mark implies, in the school year they gave it (a Year 12 mark means Year 12, any other Year 11).
 */
export function storedYear(p: Pick<Profile, "yearGroup" | "placement">): StoredYear | null {
  if (p.yearGroup) return p.yearGroup;
  if (!p.placement) return null;
  return { year: yearGroupOf(p.placement.source), schoolYear: schoolYearAt(p.placement.at), start: { problems: 0, xp: 0 } };
}

/** The student's year group now, or null before onboarding. */
export function currentYear(p: Pick<Profile, "yearGroup" | "placement">, now = schoolYearNow()): StudentYear | null {
  const s = storedYear(p);
  return s ? yearGroupIn(s.year, s.schoolYear, now) : null;
}

/** The year group for features that have only Year 11 and Year 12 (daily and monthly problems): Year 10s count as Year 11. */
export function ownYearGroup(p: Pick<Profile, "yearGroup" | "placement"> | null | undefined): YearGroup {
  return p && currentYear(p) === 12 ? 12 : 11;
}

/** Whether the map covers Year 12 (SPEC §5.3a): for Year 10s and 11s, unless they turned it off. */
export const fogOn = (p: Pick<Profile, "yearGroup" | "placement" | "hideYear12"> | null | undefined) => !!p && (currentYear(p) ?? 12) < 12 && p.hideYear12 !== false;

/** The student's totals now, to count a school year by difference. */
export const totalsOf = (p: Pick<Profile, "xp" | "stats">): YearTotals => ({ problems: p.stats?.problems ?? 0, xp: p.xp });

/**
 * Moving up (SPEC §5.3a): what to store once the school year has changed since `stored`, and the Year in Review
 * that's due if the student was Year 11 last school year and is Year 12 now. Null when nothing changes: the same
 * school year, or a Year 12 (who stays Year 12).
 */
export function advance(stored: StoredYear, now: number, totals: YearTotals): { next: StoredYear; due: YearReviewDue | null } | null {
  if (now <= stored.schoolYear || stored.year === 12) return null;
  const year = yearGroupIn(stored.year, stored.schoolYear, now);
  const lastYear = yearGroupIn(stored.year, stored.schoolYear, now - 1);
  const due: YearReviewDue | null =
    year === 12 && lastYear === 11
      ? { schoolYear: now - 1, from: stored.start ?? null, to: totals, sinceJoining: !stored.start || stored.schoolYear < now - 1 }
      : null;
  return { next: { year, schoolYear: now, start: totals }, due };
}

const DAY = 86_400_000;
const PERTH = 8 * 3_600_000;
/** A school year's span in ms: from Perth midnight after the previous year's last school day to Perth midnight after its own. */
export function schoolYearWindow(year: number): { from: number; to: number } {
  const after = (y: number) => lastSchoolDay(y, calendars).getTime() + DAY - PERTH;
  return { from: after(year - 1), to: after(year) };
}
