/**
 * What to ask for in a question-generation batch (docs/SPEC.md §11.5).
 * One job = one skill, one tier, a few questions. Each job becomes one batch request.
 */
import { SKILL_SIZE, TIER_FLOOR, tierOf, type Tier } from "@intellectify/engine";
import type { BundleSection, BundleSkill, BuildResult } from "../build.js";
import type { QuestionT } from "../schema.js";

export type GenTier = 1 | 2 | 3 | 4 | 5;
export interface Job {
  skill: string;
  tier: GenTier;
  count: number;
  /** How many of the `count` should be written (rubric-marked) answers. */
  written: number;
}

/** Most questions one request asks for: keeps each answer well inside max_tokens. */
export const MAX_PER_REQUEST = 5;
/** Geometry skills keep at least this share of written practice questions (SPEC §3.2). */
export const GEOMETRY_WRITTEN_SHARE = 0.55;

export interface SkillPlace {
  skill: BundleSkill;
  section: BundleSection;
  unit: number;
  year: number;
  course: string;
}

/** Every skill in the built content, with where it sits. */
export function skillPlaces(bundles: BuildResult["bundles"]): Map<string, SkillPlace> {
  const out = new Map<string, SkillPlace>();
  for (const b of bundles)
    for (const u of b.course.units)
      for (const s of u.sections) for (const k of s.skills) out.set(k.id, { skill: k, section: s, unit: u.number, year: u.year, course: b.course.id });
  return out;
}

export const isWritten = (q: Pick<QuestionT, "parts">): boolean => q.parts.every((p) => Boolean(p.rubric));

/** Inclusive rating band of a tier (SPEC §4). */
export function tierBand(tier: GenTier): [number, number] {
  return [TIER_FLOOR[tier], TIER_FLOOR[(tier + 1) as Tier] - 1];
}

/** Written questions this job should include so a Geometry skill keeps its written share. */
export function writtenNeeded(place: SkillPlace, existing: QuestionT[], count: number): number {
  if (place.section.id !== "geometry") return 0;
  const written = existing.filter(isWritten).length;
  const need = Math.ceil(GEOMETRY_WRITTEN_SHARE * (existing.length + count)) - written;
  return Math.max(0, Math.min(count, need));
}

/** Split a job into requests of at most MAX_PER_REQUEST questions, spreading written ones evenly. */
export function splitJob(job: Job): Job[] {
  const out: Job[] = [];
  let left = job.count;
  let writtenLeft = job.written;
  while (left > 0) {
    const n = Math.min(MAX_PER_REQUEST, left);
    const w = Math.min(n, Math.round((writtenLeft * n) / left));
    out.push({ ...job, count: n, written: w });
    left -= n;
    writtenLeft -= w;
  }
  return out;
}

/**
 * Questions each skill still needs to meet its size targets (SPEC §3.2, §4): the Tier 5 minimum first,
 * then a couple each at Tiers 1–2, and the rest split between Tiers 3 and 4.
 */
export function fillJobs(place: SkillPlace, existing: QuestionT[]): Job[] {
  const rules = SKILL_SIZE[place.skill.size];
  const byTier = (t: number) => existing.filter((q) => tierOf(q.rating) === t).length;
  const want: Record<GenTier, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  want[5] = Math.max(0, rules.minTier5 - byTier(5));
  let left = Math.max(0, rules.minQuestions - existing.length - want[5]);
  for (const t of [1, 2] as const) {
    const n = Math.min(left, Math.max(0, 2 - byTier(t)));
    want[t] = n;
    left -= n;
  }
  want[3] = Math.ceil(left / 2);
  want[4] = left - want[3];
  const jobs: Job[] = [];
  let pool = [...existing];
  for (const tier of [1, 2, 3, 4, 5] as const) {
    if (!want[tier]) continue;
    const written = writtenNeeded(place, pool, want[tier]);
    jobs.push({ skill: place.skill.id, tier, count: want[tier], written });
    // Count planned written questions toward the share for the next tier.
    pool = [...pool, ...Array.from({ length: want[tier] }, (_, i) => ({ parts: i < written ? [{ rubric: {} }] : [{}] }) as QuestionT)];
  }
  return jobs;
}

/*
 * custom_id carries the whole job, so collecting results needs only the batch ID.
 * Format: q<index>_t<tier>_n<count>_w<written>_<skill with dots as underscores>. Skill IDs never contain "_".
 */
const ID_RE = /^q(\d+)_t([1-5])_n(\d+)_w(\d+)_([a-z0-9_-]+)$/;

export function customId(index: number, job: Job): string {
  const id = `q${index}_t${job.tier}_n${job.count}_w${job.written}_${job.skill.replaceAll(".", "_")}`;
  if (id.length > 64) throw new Error(`request ID for ${job.skill} is longer than the API's 64 characters`);
  return id;
}

export function parseCustomId(id: string): Job & { index: number } {
  const m = ID_RE.exec(id);
  if (!m) throw new Error(`not a question-generation request ID: ${id}`);
  return { index: Number(m[1]), tier: Number(m[2]) as GenTier, count: Number(m[3]), written: Number(m[4]), skill: m[5]!.replaceAll("_", ".") };
}
