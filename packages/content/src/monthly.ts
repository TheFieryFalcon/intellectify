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
import { readEnvelope } from "./seal.js";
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
 * solve it fully, write-up included. Year groups and courses without one aren't checked.
 */
export const TIME_STANDARD: Record<string, Partial<Record<11 | 12, readonly [number, number]>>> = {
  specialist: { 11: [5, 10] },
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

/** The moment a month closes: midnight at the start of the next month, Perth time (UTC+8), in ms. */
export function monthEnd(month: string): number {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return Date.UTC(y, m, 1) - 8 * 3_600_000;
}

/** Rating bands by course (SPEC §8.6): Specialist 2000+, Methods about 1800–2000. */
const RATING: Record<string, [number, number]> = { specialist: [2000, 2400], methods: [1800, 2000] };

export interface MonthlyContext {
  courseId: string;
  skillIdPrefix: string;
  /** Skill ID → unit. */
  skillUnit: Map<string, number>;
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
    if (!monthlyYearGroups(p.month, ctx.calendars).includes(p.yearGroup)) err(`Year ${p.yearGroup} has no monthly problem in ${p.month} (its exams are over)`);

    // Never unlearned knowledge (SPEC §8.6): every dot point from a unit the year group has finished.
    const scope = monthlyScope(monthStart(p.month), p.yearGroup, ctx.calendars);
    const lastUnit = scope === "year10" ? 0 : scope;
    for (const d of p.dotPoints) {
      if (!ctx.dotPoints.has(d)) err(`unknown dot point ${d}`);
      else if (Number(d.split(".")[0]) > lastUnit) err(`dot point ${d} is beyond the month's scope (${scope === "year10" ? "Year 10" : `up to Unit ${scope}`})`);
    }
    for (const s of [p.skills.primary, ...p.skills.secondary]) {
      if (!ctx.skillUnit.has(s)) err(`unknown skill ${s}`);
      else if (ctx.skillUnit.get(s)! > lastUnit) err(`skill ${s} is beyond the month's scope`);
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
