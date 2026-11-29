/**
 * The question practice is showing in each skill (SPEC §16.4d), kept in this browser until it's answered,
 * so leaving and coming back shows the same question with the same numbers and words.
 */
import { ITERATE, type AnswerMode } from "@intellectify/engine";
import type { WordPicks } from "@intellectify/content/template";

export interface CurrentQuestion {
  id: string;
  variant: number | null;
  words: WordPicks | null;
  /** The rules it was served under, fixed until it's answered (docs/proposal-iterate-mode.md §3). Missing = normal. */
  mode?: AnswerMode;
  /** When it was served or last attempted, for Iterate Mode's 7-day expiry (§7). */
  at?: number;
  /** An Iterate proof that hasn't passed yet: its first marking job (resubmissions follow from it). */
  jobId?: string;
}

/** An Iterate question with no attempt for 7 days is dropped (docs/proposal-iterate-mode.md §7). */
export const expired = (q: CurrentQuestion, now = Date.now()): boolean =>
  q.mode === "iterate" && typeof q.at === "number" && now - q.at > ITERATE.expiryDays * 86_400_000;

const key = (course: string, skill: string) => `intellectify:current:${course}:${skill}`;

export function loadCurrent(course: string, skill: string): CurrentQuestion | null {
  try {
    const raw = localStorage.getItem(key(course, skill));
    return raw ? (JSON.parse(raw) as CurrentQuestion) : null;
  } catch {
    return null;
  }
}

export function saveCurrent(course: string, skill: string, q: CurrentQuestion | null): void {
  try {
    if (q) localStorage.setItem(key(course, skill), JSON.stringify(q));
    else localStorage.removeItem(key(course, skill));
  } catch {
    // Storage blocked: practice still works, it just serves a new question next visit.
  }
}
