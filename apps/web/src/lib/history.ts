/**
 * Answer history (SPEC §16.4b): every answer a student gives, kept in this browser. Oldest entries drop past
 * MAX per course. Answers from other devices join it from the account (accountHistory.svelte.ts).
 */
import type { SubmittedSignals } from "./paste";
import type { AttemptRecord, MarkingJob } from "./backend/types";
import type { WordPicks } from "@intellectify/content/template";

export type HistoryMode = "practice" | "quiz" | "challenge" | "daily" | "revision" | "shared";

export interface HistoryEntry {
  id: string;
  at: number;
  course: string;
  skill: string;
  questionId: string;
  variant: number | null;
  words: WordPicks | null;
  mode: HistoryMode;
  /** Auto-marked: the answer given per part ("" if none), and the attempt it was solved on (null = not solved). */
  answers: string[];
  solvedOn: (number | null)[] | null;
  /** Auto-marked outcome, 0–1. Written answers take theirs from the marking job. */
  outcome: number | null;
  /** Written answers: the marking job, which holds the score and feedback. */
  jobId?: string;
  /** Paste detector signals (SPEC §7.2): blocked outside pastes, bursts, seconds to answer. */
  signals?: SubmittedSignals | null;
  /** Answered in Iterate Mode (docs/proposal-iterate-mode.md). */
  iterate?: boolean;
}

export const MAX = 500;
const key = (course: string) => `intellectify:history:${course}`;

export function listHistory(course: string): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(key(course));
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function addHistory(entry: Omit<HistoryEntry, "id" | "at"> & { id?: string; at?: number }): void {
  const full: HistoryEntry = { ...entry, id: entry.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, at: entry.at ?? Date.now() };
  try {
    const all = [full, ...listHistory(entry.course)].slice(0, MAX);
    localStorage.setItem(key(entry.course), JSON.stringify(all));
  } catch {
    // Storage full or blocked: history is a convenience, so carry on without it.
  }
}

export function clearHistory(course: string): void {
  try {
    localStorage.removeItem(key(course));
  } catch {
    /* ignore */
  }
}

const fromAttempt = (a: AttemptRecord): HistoryEntry => ({
  id: a.id,
  at: a.at,
  course: a.course,
  skill: a.skill,
  questionId: a.questionId,
  variant: a.variant,
  words: a.words ?? null,
  mode: a.mode ?? "practice",
  answers: a.parts.map((p) => p.answers[0] ?? ""),
  solvedOn: a.parts.map((p) => p.solvedOn),
  outcome: a.outcome,
  ...(a.iterate ? { iterate: true } : {}),
});
const fromJob = (j: MarkingJob): HistoryEntry => ({
  id: j.id,
  at: j.createdAt,
  course: j.course,
  skill: j.skill,
  questionId: j.questionId,
  variant: j.variant,
  words: j.words ?? null,
  mode: j.from ?? (j.daily ? "daily" : "practice"),
  answers: Object.keys(j.answers).sort().map((k) => j.answers[k]!),
  solvedOn: null,
  outcome: null,
  jobId: j.id,
  ...(j.answerMode === "iterate" ? { iterate: true } : {}),
});

/** Answers logged before the log and the saved answer shared an id are matched by question and time. */
const SAME_MS = 10_000;

/** This browser's log with the account's answers and written answers, each once, leaving out those before a clear. */
export function mergeHistory(local: HistoryEntry[], attempts: AttemptRecord[], jobs: MarkingJob[], clearedAt = 0): HistoryEntry[] {
  const out = [...local];
  const ids = new Set(local.flatMap((e) => [e.id, ...(e.jobId ? [e.jobId] : [])]));
  const add = (e: HistoryEntry) => {
    if (ids.has(e.id) || local.some((l) => l.questionId === e.questionId && Math.abs(l.at - e.at) < SAME_MS)) return;
    ids.add(e.id);
    out.push(e);
  };
  // A marked written answer is saved as an attempt too, under its job's id: the job holds the score and feedback.
  for (const j of jobs) add(fromJob(j));
  // A monthly result isn't an answer given in the app.
  for (const a of attempts) if (!a.id.startsWith("monthly-")) add(fromAttempt(a));
  return out.filter((e) => e.at > clearedAt).sort((a, b) => b.at - a.at).slice(0, MAX);
}
