import {
  applyOutcome,
  autoMarkedOutcome,
  CONFIG,
  freeResponseOutcome,
  newSkillState,
  pickQuestion,
  applyParts,
  reviseParts,
  reviseOutcome,
  type PartOutcome,
  rollUp,
  tierOf,
  type RankLevel,
  type RollupChild,
  type SkillSize,
  type Tier,
  type AnswerMode,
  type Speed,
  speedFor,
} from "@intellectify/engine";
import { fillServed, pickWords, type WordPicks } from "@intellectify/content/template";
import type { CourseProgress, StoredSkillState } from "./backend";
import { wordLists, type CourseBundle, type QuestionT } from "./content";
import { activePeek, currentPeeks, isGenerated, peekKey } from "./peeks.svelte";
import type { MarkResult } from "@intellectify/content/marking";
import { partRating } from "@intellectify/content/schema";

const SEEN_LIMIT = 200;
const RECENT = 20;

export const toStored = (s: ReturnType<typeof newSkillState> & { best?: RankLevel }, seen: string[] = []): StoredSkillState => ({
  ...s,
  best: Math.max(s.best ?? 0, s.rank) as RankLevel,
  seen,
  updatedAt: Date.now(),
});

/** The highest rank a stored skill has ever reached (SPEC §12.4: each rank pays its XP once). */
export const reachedRank = (s: StoredSkillState | undefined): RankLevel => (s ? (Math.max(s.rank, s.best ?? 0) as RankLevel) : 0);

/** The student's starting tier per course from onboarding (SPEC §5.3); Tier 3 until they've given a mark. */
let startTiers: Record<string, Tier> = {};
export const setStartTiers = (tiers: Record<string, Tier>) => (startTiers = { ...tiers });
export const getStartTier = (course: string): Tier => startTiers[course] ?? CONFIG.defaultStartTier;

/** Questions the student has answered in this course (from each skill's seen list). */
export const answeredIds = (progress: CourseProgress): Set<string> => new Set(Object.values(progress.skills).flatMap((s) => s.seen));

/** A skill's state, or a fresh one placed at the student's starting tier if it hasn't been opened. */
export function stateOrNew(progress: CourseProgress, skillId: string, tier: Tier = CONFIG.defaultStartTier): StoredSkillState {
  return progress.skills[skillId] ?? toStored(newSkillState(tier));
}

/** Every part has an answer key (no LLM marking needed). Quizzes and challenges serve only these. */
/** Questions that draw on a later unit (SPEC §8.4) in which the student has answered nothing yet. */
export function usesUnstarted(pool: QuestionT[], course: CourseBundle, progress: CourseProgress): string[] {
  const started = new Set(course.units.flatMap((u) => u.sections).filter((s) => s.skills.some((k) => (progress.skills[k.id]?.resolved ?? 0) > 0)).map((s) => s.id));
  return pool.filter((q) => q.requires.some((id) => !started.has(id))).map((q) => q.id);
}

export const isAutoMarked = (q: QuestionT) => q.parts.every((p) => p.answer);

export interface Served {
  question: QuestionT;
  variant: number | null;
  /** Words picked for this serve (SPEC §9.6); null if the question has no word slots. */
  words: WordPicks | null;
}

/**
 * Serve a question: a random numeric variant and freshly picked words. A random serve avoids a generation
 * whose solution the student peeked at (peeks.svelte.ts) when it can; a seeded one (the daily) never changes.
 */
export function serveOne(q: QuestionT, rand: () => number = Math.random): Served {
  const pick = () => {
    const variant = q.variants?.length ? Math.floor(rand() * q.variants.length) : null;
    return { variant, words: pickWords(q.words, wordLists(), rand) };
  };
  let g = pick();
  if (rand === Math.random && isAutoMarked(q)) {
    const peeks = currentPeeks();
    for (let i = 0; i < 12 && isGenerated(g.variant, g.words) && activePeek(peeks, peekKey(q.id, g.variant, g.words)); i++) g = pick();
  }
  return { question: fillServed(q, g.variant, g.words, wordLists()), ...g };
}

/** Rebuild a served question from its stored variant and words. */
export const reserve = (q: QuestionT, variant: number | null, words: WordPicks | null | undefined): Served => ({
  question: fillServed(q, variant, words ?? null, wordLists()),
  variant,
  words: words ?? null,
});

/** Choose the next question for a skill and fill in a random variant. */
export function serveQuestion(pool: QuestionT[], state: StoredSkillState, hidden: ReadonlySet<string> = new Set(), opts: { freeResponse?: boolean } = {}): Served | null {
  const candidates = opts.freeResponse === false ? pool.filter(isAutoMarked) : pool;
  const picked = pickQuestion(candidates, state.theta, {
    dropTier: state.dropTier,
    recentlySeen: new Set(state.seen.slice(-RECENT)),
    everSeen: new Set(state.seen),
    hidden,
  });
  return picked ? serveOne(picked) : null;
}

export interface PartResult {
  id: string;
  marks: number;
  /** Attempt that solved it, or null if it was never solved. */
  solvedOn: number | null;
}

/** How a written answer counts: its rules and the credit of the submission kept (docs/proposal-iterate-mode.md §6, §9.1). */
export interface WrittenTerms {
  mode?: AnswerMode;
  credit?: number;
}

export interface ResultSummary {
  outcome: number;
  tier: Tier;
  primary: { id: string; before: StoredSkillState; after: StoredSkillState; deltaTheta: number; rankBefore: RankLevel; rankAfter: RankLevel };
  changes: { skills: Record<string, StoredSkillState>; responseSkills: Record<string, StoredSkillState> };
}

/** Each part's share of the question's marks. */
const shares = (parts: { marks: number }[]) => {
  const total = parts.reduce((t, p) => t + p.marks, 0);
  if (total <= 0) throw new RangeError("a question needs positive marks");
  return parts.map((p) => p.marks / total);
};
const overall = (parts: PartOutcome[]) => parts.reduce((t, p) => t + p.share * p.outcome, 0);

/**
 * Apply a resolved question to every skill it touches (SPEC §5.1, §5.6). Ratings are per part: each part
 * counts against its own rating and tier (attempt credit included), weighted by its marks. Pure.
 */
export function scoreQuestion(
  progress: CourseProgress,
  question: QuestionT,
  parts: PartResult[],
  sizeOf: (skillId: string) => SkillSize = () => "medium",
  startTier: Tier = CONFIG.defaultStartTier,
  mode: AnswerMode = "normal",
): ResultSummary {
  const share = shares(parts);
  const outcomes: PartOutcome[] = parts.map((p, i) => {
    const rating = partRating(question, question.parts[i] ?? {});
    return { rating, outcome: autoMarkedOutcome(tierOf(rating), p.solvedOn, mode), share: share[i]! };
  });
  // Auto-marked: every listed response skill gets the question's overall outcome.
  const outcome = overall(outcomes);
  const rs = Object.fromEntries(Object.keys(question.responseSkills).map((id) => [id, outcome]));
  return applyOutcomes(progress, question, outcomes, rs, sizeOf, startTier, speedFor(mode));
}

/**
 * A marked answer's part outcomes: freeResponseOutcome of each part's score (SPEC §6.3), times the
 * kept submission's credit. One submission covers the whole answer, so every part takes the same credit.
 */
export function markedParts(question: QuestionT, result: MarkResult, credit = 1): PartOutcome[] {
  const parts = question.parts.filter((p) => p.rubric || result.parts?.[p.id] !== undefined);
  const share = shares(parts);
  return parts.map((p, i) => {
    const s = Math.min(1, Math.max(0, result.parts?.[p.id] ?? result.score));
    return { rating: partRating(question, p), outcome: freeResponseOutcome(s) * credit, share: share[i]! };
  });
}

/**
 * Apply an LLM-marked answer (SPEC §6.3, §5.6): content skills part by part, and each rubric dimension
 * updates its response skill with that dimension's own score.
 */
export function scoreMarked(
  progress: CourseProgress,
  question: QuestionT,
  result: MarkResult,
  sizeOf: (skillId: string) => SkillSize = () => "medium",
  startTier: Tier = CONFIG.defaultStartTier,
  terms: WrittenTerms = {},
): ResultSummary {
  const credit = terms.credit ?? 1;
  const dims = Object.fromEntries(Object.entries(result.dimensions).map(([id, s]) => [id, s * credit]));
  return applyOutcomes(progress, question, markedParts(question, result, credit), dims, sizeOf, startTier, speedFor(terms.mode));
}

function applyOutcomes(
  progress: CourseProgress,
  question: QuestionT,
  parts: PartOutcome[],
  responseOutcomes: Record<string, number>,
  sizeOf: (skillId: string) => SkillSize,
  startTier: Tier,
  speed: Speed,
): ResultSummary {
  const skills: Record<string, StoredSkillState> = {};
  const primaryId = question.skills.primary;
  const before = stateOrNew(progress, primaryId, startTier);
  const primary = applyParts(before, parts, 1, sizeOf(primaryId), speed);
  skills[primaryId] = toStored(primary.state, [...before.seen, question.id].slice(-SEEN_LIMIT));

  for (const id of question.skills.secondary) {
    const s = stateOrNew(progress, id, startTier);
    skills[id] = toStored(applyParts(s, parts, CONFIG.secondaryWeight, sizeOf(id), speed).state, s.seen);
  }

  const responseSkills: Record<string, StoredSkillState> = {};
  for (const [id, o] of Object.entries(responseOutcomes)) {
    const s = progress.responseSkills[id] ?? toStored(newSkillState());
    responseSkills[id] = toStored(applyOutcome(s, question.responseSkills[id] ?? question.rating, Math.min(1, Math.max(0, o)), 1, "medium", speed).state);
  }

  return {
    outcome: overall(parts),
    tier: tierOf(question.rating),
    primary: { id: primaryId, before, after: skills[primaryId]!, deltaTheta: primary.deltaTheta, rankBefore: primary.rankBefore, rankAfter: primary.rankAfter },
    changes: { skills, responseSkills },
  };
}

/** Correct an applied mark after an appeal re-mark (SPEC §10.3): every touched skill moves by the exact difference, part by part. */
export function reviseMarked(
  progress: CourseProgress,
  question: QuestionT,
  before: MarkResult,
  after: MarkResult,
  sizeOf: (skillId: string) => SkillSize = () => "medium",
  startTier: Tier = CONFIG.defaultStartTier,
  credit = 1,
): ResultSummary {
  // An appeal keeps the submission's credit (docs/proposal-iterate-mode.md §9.1).
  const p1 = markedParts(question, before, credit);
  const p2 = markedParts(question, after, credit);
  const skills: Record<string, StoredSkillState> = {};
  const primaryId = question.skills.primary;
  const prev = stateOrNew(progress, primaryId, startTier);
  const primary = reviseParts(prev, p1, p2, 1, sizeOf(primaryId));
  skills[primaryId] = toStored(primary.state, prev.seen);
  for (const id of question.skills.secondary) {
    const s = stateOrNew(progress, id, startTier);
    skills[id] = toStored(reviseParts(s, p1, p2, CONFIG.secondaryWeight, sizeOf(id)).state, s.seen);
  }
  const responseSkills: Record<string, StoredSkillState> = {};
  for (const id of new Set([...Object.keys(before.dimensions), ...Object.keys(after.dimensions)])) {
    const s = progress.responseSkills[id];
    if (!s) continue;
    responseSkills[id] = toStored(reviseOutcome(s, question.responseSkills[id] ?? question.rating, (before.dimensions[id] ?? 0) * credit, (after.dimensions[id] ?? 0) * credit).state);
  }
  return {
    outcome: overall(p2),
    tier: tierOf(question.rating),
    primary: { id: primaryId, before: prev, after: skills[primaryId]!, deltaTheta: primary.deltaTheta, rankBefore: primary.rankBefore, rankAfter: primary.rankAfter },
    changes: { skills, responseSkills },
  };
}

export interface Rollups {
  sections: Record<string, { theta: number | null; rank: RankLevel }>;
  units: Record<number, { theta: number | null; rank: RankLevel }>;
  course: { theta: number | null; rank: RankLevel };
  /** Flat map for persisting the hidden buffer: "section:<id>", "unit:<n>", "course". */
  ranks: Record<string, RankLevel>;
}

/** Section → unit → course roll-ups (SPEC §5.5). */
export function computeRollups(course: CourseBundle, progress: CourseProgress): Rollups {
  const prev = progress.rollupRanks;
  const sections: Rollups["sections"] = {};
  const units: Rollups["units"] = {};
  const ranks: Record<string, RankLevel> = {};
  const unitChildren: RollupChild[] = [];
  for (const u of course.units) {
    const sectionChildren: RollupChild[] = [];
    for (const s of u.sections) {
      const r = rollUp(
        s.skills.map((k) => {
          const st = progress.skills[k.id];
          return { theta: st?.resolved ? st.theta : null, rank: st?.rank ?? 0, weight: k.weight };
        }),
        prev[`section:${s.id}`] ?? 0,
      );
      sections[s.id] = r;
      ranks[`section:${s.id}`] = r.rank;
      sectionChildren.push(r);
    }
    const ur = rollUp(sectionChildren, prev[`unit:${u.number}`] ?? 0);
    units[u.number] = ur;
    ranks[`unit:${u.number}`] = ur.rank;
    unitChildren.push(ur);
  }
  const cr = rollUp(unitChildren, prev["course"] ?? 0);
  ranks["course"] = cr.rank;
  return { sections, units, course: cr, ranks };
}

/** The line under an answer box that takes several answers (SPEC §7.1), or null for one answer. */
export function answerHint(spec: { type: string } | undefined): string | null {
  if (spec?.type === "set") return "Every answer, separated by commas";
  if (spec?.type === "list") return "Every answer in order, separated by commas";
  return null;
}
