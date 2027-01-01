/**
 * Course outlines (SPEC §8.5): when each block of a course is taught. They come from content/schedules, or,
 * for a course taught in syllabus order, from the syllabus itself.
 */
import { orderOfSchoolWeek, schoolPositionIn, UNIT_WEEKS, type SchoolYear } from "@intellectify/engine";

/** A course outline: which skills each block of the school year covers (orders are 12 slots per term). */
export interface CourseSchedule {
  yearGroup: number;
  year: number;
  blocks: { from: number; to: number; name: string; skills: string[] }[];
}

export interface ScheduledSkill {
  id: string;
  name: string;
  unit: number;
  dotPoints: string[];
}

/**
 * The outline of a year group whose course is taught in syllabus order: each unit takes its 15 school weeks,
 * shared among its skills by their number of dot points and rounded to whole weeks. Skills that start in the
 * same week make one block. The rest of the year revises everything.
 */
export function inOrderSchedule(skills: ScheduledSkill[], yearGroup: 11 | 12, year: number, calendars: readonly SchoolYear[]): CourseSchedule {
  const units = yearGroup === 11 ? [1, 2] : [3, 4];
  const order = (week: number) => orderOfSchoolWeek(week, year, calendars);
  const blocks: CourseSchedule["blocks"] = [];
  for (const [i, unit] of units.entries()) {
    const own = skills.filter((k) => k.unit === unit);
    const total = own.reduce((t, k) => t + k.dotPoints.length, 0) || 1;
    const weeks = new Map<number, { to: number; skills: ScheduledSkill[] }>();
    let before = 0;
    for (const k of own) {
      const from = Math.min(UNIT_WEEKS, Math.floor((before / total) * UNIT_WEEKS) + 1);
      before += k.dotPoints.length;
      const to = Math.max(from, Math.round((before / total) * UNIT_WEEKS));
      const b = weeks.get(from) ?? { to, skills: [] };
      b.to = Math.max(b.to, to);
      b.skills.push(k);
      weeks.set(from, b);
    }
    for (const [from, b] of weeks)
      blocks.push({ from: order(i * UNIT_WEEKS + from), to: order(i * UNIT_WEEKS + b.to), name: b.skills.map((k) => k.name).join("; "), skills: b.skills.map((k) => k.id) });
  }
  const all = skills.filter((k) => units.includes(k.unit)).map((k) => k.id);
  if (all.length) blocks.push({ from: order(2 * UNIT_WEEKS + 1), to: 48, name: "Revision", skills: all });
  return { yearGroup, year, blocks };
}

/** The skills of every block of the year group's outline that has ended by a date, or null without an outline. */
export function taughtSkills(schedules: CourseSchedule[], yearGroup: 11 | 12, date: Date, calendars: readonly SchoolYear[]): Set<string> | null {
  const outline = schedules.filter((s) => s.yearGroup === yearGroup && s.year <= date.getUTCFullYear()).sort((a, b) => b.year - a.year)[0];
  if (!outline) return null;
  const { order } = schoolPositionIn(date, calendars);
  return new Set(outline.blocks.filter((b) => b.to < order).flatMap((b) => b.skills));
}
