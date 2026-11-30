import { ATTEMPT_CREDIT, CONFIG, ITERATE, WRITTEN_SUBMISSIONS, type AnswerMode, type Tier } from "./config.js";

/** How a part is answered, for attempt limits: choice types are capped in Iterate Mode. */
export interface AnswerKind {
  /** "mcq" or "multi-select" for choice answers; anything else is typed. */
  type?: string;
  /** Number of options, for choice answers. */
  options?: number;
}

const isChoice = (kind?: AnswerKind) => kind?.type === "mcq" || kind?.type === "multi-select";

/**
 * Attempts allowed at a tier (SPEC §6.2). Tier 6 is unlimited.
 * Iterate Mode (docs/proposal-iterate-mode.md): unlimited, except MCQ and multi-select get options − 1.
 */
export function maxAttempts(tier: Tier, mode: AnswerMode = "normal", kind?: AnswerKind): number {
  if (mode === "iterate") return isChoice(kind) ? Math.max(1, (kind!.options ?? 2) - 1) : Infinity;
  return tier === 6 ? Infinity : ATTEMPT_CREDIT[tier].length;
}

/**
 * Credit for a solve on attempt `n` in Iterate Mode: the tier's table, then ×0.9 per attempt past its last
 * entry, never below 0.2. Tier 6 has no penalty.
 */
export function iterateCredit(tier: Tier, n: number): number {
  if (tier === 6) return 1;
  const table = ATTEMPT_CREDIT[tier];
  if (n <= table.length) return table[n - 1]!;
  return Math.max(ITERATE.floor, table[table.length - 1]! * ITERATE.decay ** (n - table.length));
}

/**
 * Outcome for an auto-marked question that was solved on `attempt` (1-based).
 * Only the final outcome counts; wrong attempts before a success don't update θ.
 * Pass `attempt = null` when the student ran out of attempts or gave up.
 * In Iterate Mode there is no Give up, so an unsolved part is a choice part that used up its options − 1
 * attempts: it earns the floor credit.
 */
export function autoMarkedOutcome(tier: Tier, attempt: number | null, mode: AnswerMode = "normal"): number {
  if (mode === "iterate") return attempt === null ? ITERATE.floor : iterateCredit(tier, attempt);
  if (attempt === null) return 0;
  if (tier === 6) return 1;
  const credit = ATTEMPT_CREDIT[tier][attempt - 1];
  if (credit === undefined) throw new RangeError(`Tier ${tier} allows ${maxAttempts(tier)} attempts, got attempt ${attempt}`);
  return credit;
}

/** Free-response outcome from a rubric score s ∈ [0, 1]: s if s ≥ 0.6, else 0 (SPEC §6.3). */
export function freeResponseOutcome(s: number): number {
  if (s < 0 || s > 1) throw new RangeError(`rubric score must be in [0, 1], got ${s}`);
  return s >= CONFIG.freeResponseThreshold ? s : 0;
}

/**
 * Credit for a written answer's `submission` (1-based, SPEC §6.3). Normal mode: 1, then the tier's
 * attempt-2 credit. Iterate Mode: the same credit as an auto-marked attempt.
 */
export function writtenCredit(tier: Tier, submission: number, mode: AnswerMode = "normal"): number {
  if (submission <= 1 || tier === 6) return 1;
  if (mode === "iterate") return iterateCredit(tier, submission);
  return ATTEMPT_CREDIT[tier][Math.min(submission, WRITTEN_SUBMISSIONS) - 1] ?? 1;
}

/** Written outcome: the pass line on the raw score, then the submission's credit. */
export function writtenOutcome(s: number, credit = 1): number {
  return freeResponseOutcome(s) * credit;
}

/**
 * Written submissions allowed: 2 per question in normal mode. Iterate Mode: 3 per question per day on the free
 * marker, unlimited with an own key (the student resubmits until the proof passes).
 */
export function writtenSubmissions(mode: AnswerMode = "normal", ownKey = false): number {
  if (mode === "iterate") return ownKey ? Infinity : ITERATE.freeWrittenSubmissions;
  return WRITTEN_SUBMISSIONS;
}

/** Multi-part outcome: the mark-weighted mean of part outcomes (SPEC §6.2). */
export function multiPartOutcome(parts: { outcome: number; marks: number }[]): number {
  const total = parts.reduce((a, p) => a + p.marks, 0);
  if (total <= 0) throw new RangeError("multi-part question needs positive marks");
  return parts.reduce((a, p) => a + p.outcome * p.marks, 0) / total;
}
