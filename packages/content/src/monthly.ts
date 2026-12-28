/**
 * Monthly problems (SPEC §8.6): one file per course, month and year group, at
 * content/monthly/<course>/<month>-y<yearGroup>.yaml. The public part (stem, milestone names and points,
 * dot points) is committed as is; the secret part (what earns each milestone, the solution, the time
 * estimate) is sealed (seal.ts) until the month is over. `pnpm monthly` seals, opens and reveals.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { monthlyScope, monthlyYearGroups, monthStart, type SchoolYear } from "@intellectify/engine";
import { taughtSkills, type CourseSchedule, type ScheduledSkill } from "./schedule.js";
import { readEnvelope } from "./seal.js";
import { monthEnd } from "./monthly-marking.js";
export { monthEnd };
import { MonthlyProblem, type MonthlyProblemT, type MonthlySecretT } from "./schema.js";

/** What the app lists: one entry per problem. */
export interface MonthlyIndexEntry {
  id: string;
  month: string;
  yearGroup: 11 | 12;
  title: string;
  rating: number;
}

/**
 * Time standard (SPEC §8.6): the central estimate, in hours, for a gifted student (85–90% in the course) to
 * solve it fully, write-up included. Methods is shorter, as its problems are easier.
 */
export const TIME_STANDARD: Record<string, Partial<Record<11 | 12, readonly [number, number]>>> = {
  specialist: { 11: [5, 10], 12: [5, 10] },
  methods: { 11: [3, 6], 12: [3, 6] },
  chemistry: { 11: [5, 10], 12: [5, 10] },
  physics: { 11: [5, 10], 12: [5, 10] },
};

/** The central estimate: the sum of each step's midpoint. */
export const centralHours = (estimate: MonthlySecretT["estimate"]) => estimate.reduce((t, s) => t + (s.hours[0] + s.hours[1]) / 2, 0);

/** Problems in a problem's secret part: criteria for exactly its milestones, and an estimate within the time standard. */
export function secretErrors(course: string, p: Pick<MonthlyProblemT, "yearGroup" | "milestones">, secret: MonthlySecretT): string[] {
  const errors: string[] = [];
  const ids = p.milestones.map((m) => m.id);
  for (const id of ids) if (!secret.criteria[id]?.trim()) errors.push(`milestone ${id} has no criterion`);
  for (const id of Object.keys(secret.criteria)) if (!ids.includes(id)) errors.push(`criterion ${id} isn't a milestone`);
  for (const s of secret.estimate) if (s.hours[1] < s.hours[0]) errors.push(`estimate "${s.step}": high is below low`);
  const band = TIME_STANDARD[course]?.[p.yearGroup];
  const hours = centralHours(secret.estimate);
  if (band && (hours < band[0] || hours > band[1]))
    errors.push(`central estimate ${hours} hours is outside the Year ${p.yearGroup} time standard of ${band[0]}–${band[1]} hours`);
  return errors;
}

/** Rating bands by course (SPEC §8.6): 2000+, but Methods about 1800–2000. */
const RATING: Record<string, [number, number]> = { specialist: [2000, 2400], methods: [1800, 2000], chemistry: [2000, 2400], physics: [2000, 2400] };

export interface MonthlyContext {
  courseId: string;
  skillIdPrefix: string;
  /** Skill ID → unit. */
  skillUnit: Map<string, number>;
  /** Every skill in syllabus order, and the course outlines, for what a year group has been taught so far. */
  skills: ScheduledSkill[];
  schedules: CourseSchedule[];
  /** Every dot point the course's skills cover (not review mappings). */
  dotPoints: Set<string>;
  responseSkills: Set<string>;
  calendars: readonly SchoolYear[];
  /** Build time, for the reveal check. */
  now: number;
}

/** Load and check one course's monthly problems. */
export function loadMonthly(contentDir: string, ctx: MonthlyContext, errors: string[]): MonthlyProblemT[] {
  const dir = join(contentDir, "monthly", ctx.courseId);
  const out: MonthlyProblemT[] = [];
  for (const file of existsSync(dir) ? readdirSync(dir).filter((f) => /\.ya?ml$/.test(f)).sort() : []) {
    const where = `monthly/${ctx.courseId}/${file}`;
    const parsed = MonthlyProblem.safeParse(parseYaml(readFileSync(join(dir, file), "utf8")));
    if (!parsed.success) {
      errors.push(`${where}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
      continue;
    }
    const p = parsed.data;
    const err = (m: string) => errors.push(`${where}: ${m}`);
    const key = `${p.month}-y${p.yearGroup}`;
    if (file.replace(/\.ya?ml$/, "") !== key) err(`a Year ${p.yearGroup} problem for ${p.month} belongs in ${key}.yaml`);
    if (p.id !== `${ctx.skillIdPrefix}.monthly.${key}`) err(`its ID should be ${ctx.skillIdPrefix}.monthly.${key}`);
    if (/^[a-z]{2,} [a-z]{2,}/.test(p.title)) err("titles are in title case");
    if (!monthlyYearGroups(p.month, ctx.calendars).includes(p.yearGroup)) err(`Year ${p.yearGroup} has no monthly problem in ${p.month}`);

    // Never unlearned knowledge (SPEC §8.6): units the year group has finished, less anything its outline
    // teaches later. Year 11 before the end of Unit 1 has only the opening topics its outline has covered.
    const first = monthStart(p.month);
    const scope = monthlyScope(first, p.yearGroup, ctx.calendars);
    const taught = taughtSkills(ctx.schedules, p.yearGroup, first, ctx.calendars) ?? (scope === 0 ? new Set<string>() : null);
    const before = p.yearGroup === 11 ? 0 : 2;
    const why = (unit: number, isTaught: boolean) =>
      unit > Math.max(scope, 1) ? `is beyond the month's scope (${scope ? `up to Unit ${scope}` : "the opening topics of Unit 1"})` : unit > before && !isTaught ? `isn't taught by ${p.month}-01` : null;
    for (const d of p.dotPoints) {
      const bad = why(Number(d.split(".")[0]), !taught || ctx.skills.some((k) => taught.has(k.id) && k.dotPoints.includes(d)));
      if (!ctx.dotPoints.has(d)) err(`unknown dot point ${d}`);
      else if (bad) err(`dot point ${d} ${bad}`);
    }
    for (const s of [p.skills.primary, ...p.skills.secondary]) {
      const bad = why(ctx.skillUnit.get(s) ?? 0, !taught || taught.has(s));
      if (!ctx.skillUnit.has(s)) err(`unknown skill ${s}`);
      else if (bad) err(`skill ${s} ${bad}`);
    }

    const band = RATING[ctx.courseId];
    if (band && (p.rating < band[0] || p.rating > band[1])) err(`${ctx.courseId} monthly problems are rated ${band[0]}–${band[1]}`);
    for (const r of Object.keys(p.responseSkills)) if (!ctx.responseSkills.has(r)) err(`unknown response skill ${r}`);
    if (p.skills.secondary.length && !("synthesis" in p.responseSkills)) err("cross-skill problems exercise synthesis");
    const ids = new Set<string>();
    for (const m of p.milestones) {
      if (ids.has(m.id)) err(`duplicate milestone ${m.id}`);
      ids.add(m.id);
      if (!(m.dimension in p.responseSkills)) err(`milestone ${m.id}: dimension ${m.dimension} isn't in responseSkills`);
    }

    if (p.sealed && !readEnvelope(p.sealed)) err("`sealed` isn't a sealed part (seal it with pnpm monthly seal)");
    if (p.revealed) {
      // The solution must never go public while the problem is open.
      if (ctx.now < monthEnd(p.month)) err(`the secret part is in the open before ${p.month} has ended; seal it`);
      for (const e of secretErrors(ctx.courseId, p, p.revealed)) err(e);
    }
    out.push(p);
  }
  return out;
}

export const monthlyIndex = (ps: MonthlyProblemT[]): MonthlyIndexEntry[] =>
  ps.map((p) => ({ id: p.id, month: p.month, yearGroup: p.yearGroup, title: p.title, rating: p.rating })).sort((a, b) => a.month.localeCompare(b.month) || a.yearGroup - b.yearGroup);
