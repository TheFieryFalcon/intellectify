/**
 * Solution peeks (docs/proposal-solution-peek.md): a solution shown before the question was answered.
 * Answering that same question (or, for a generated question, that same generation) within 7 days counts
 * as practice only: θ is left alone, and no XP, Lemmas or achievement credit.
 *
 * A generated question (numeric variants or word picks) is flagged per generation, so any other generation
 * still counts in full. A question with one fixed form, and every written question, is flagged as a whole.
 */
import type { WordPicks } from "@intellectify/content/template";

/** Question ID or generation key → when its solution was shown (ms). */
export type Peeks = Record<string, number>;

export const PEEK_WINDOW_MS = 7 * 86_400_000;
/** Most peeks kept; the oldest go first. */
export const PEEK_LIMIT = 200;

/** Whether a serve is one generation among several (a numeric variant or picked words). */
export const isGenerated = (variant: number | null, words: WordPicks | null | undefined) => variant !== null || (!!words && Object.keys(words).length > 0);

/** The key a peek is stored under: the question ID, or the ID plus the generation for a generated question. */
export function peekKey(questionId: string, variant: number | null, words: WordPicks | null | undefined, written = false): string {
  if (written || !isGenerated(variant, words)) return questionId;
  const w = words ? Object.keys(words).sort().map((k) => `${k}=${words[k]}`).join(",") : "";
  return `${questionId}#${variant ?? "-"}:${w}`;
}

/** Whether `key` was peeked before `at` and within the window before it. */
export function activePeek(peeks: Peeks | null | undefined, key: string, at = Date.now()): boolean {
  const t = peeks?.[key];
  return t !== undefined && t <= at && at - t < PEEK_WINDOW_MS;
}

/** Drop peeks older than the window, then keep the newest PEEK_LIMIT. */
export function prunePeeks(peeks: Peeks, now = Date.now()): Peeks {
  const live = Object.entries(peeks).filter(([, t]) => now - t < PEEK_WINDOW_MS);
  return Object.fromEntries(live.sort((a, b) => b[1] - a[1]).slice(0, PEEK_LIMIT));
}

/** Record a peek, keeping the first time if it's already active. */
export function addPeek(peeks: Peeks, key: string, now = Date.now()): Peeks {
  return prunePeeks(activePeek(peeks, key, now) ? peeks : { ...peeks, [key]: now }, now);
}

/** Forget a peek (its question was answered after it). */
export function clearPeek(peeks: Peeks, key: string): Peeks {
  if (!(key in peeks)) return peeks;
  const { [key]: _, ...rest } = peeks;
  return rest;
}

/** Two devices' or accounts' peeks: the later time per key. */
export function mergePeeks(a: Peeks | null | undefined, b: Peeks | null | undefined): Peeks {
  const out: Peeks = { ...(a ?? {}) };
  for (const [k, t] of Object.entries(b ?? {})) out[k] = Math.max(out[k] ?? 0, t);
  return prunePeeks(out);
}

// The signed-in student's peeks, for code that has no profile at hand (serving a question).
let source: () => Peeks = () => ({});
export const setPeekSource = (fn: () => Peeks) => (source = fn);
export const currentPeeks = (): Peeks => source();

/** Whether the answer just recorded was a peeked one, for its result row. */
export const peekedAnswer = $state({ current: false });
