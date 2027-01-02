/**
 * Answer history across devices (SPEC §16.4b). This browser's log is there at once; the account's saved answers
 * and written answers fill in what was done elsewhere. Only answers newer than the last read are fetched.
 */
import { untrack } from "svelte";
import type { AttemptRecord } from "./backend";
import { listHistory, MAX, mergeHistory, type HistoryEntry } from "./history";
import { markingFor } from "./marking.svelte";
import { profileFor } from "./profile.svelte";
import { session } from "./session.svelte";

/** Answers read the first time this browser opens a course's history. */
const FIRST = 200;
/** Answers saved late by a device that was offline: read this far back to catch them. */
const LATE_MS = 60 * 60_000;
const GAP_MS = 60_000;

interface Kept {
  readAt: number;
  attempts: AttemptRecord[];
}
const keyOf = (uid: string, course: string) => `intellectify:history-account:${uid}:${course}`;
const kept = $state<Record<string, Kept>>({});
function load(key: string): Kept {
  if (kept[key]) return kept[key];
  try {
    const k = JSON.parse(localStorage.getItem(key) ?? "null") as Kept | null;
    if (k && Array.isArray(k.attempts)) return k;
  } catch {
    /* storage blocked */
  }
  return { readAt: 0, attempts: [] };
}

/** Every answer in a course, newest first, from every device. */
export function historyOf(course: string): HistoryEntry[] {
  const { user, backend } = session;
  const local = listHistory(course);
  if (!user) return local;
  const jobs = markingFor(backend, user)?.jobs.filter((j) => j.course === course) ?? [];
  const cleared = profileFor(backend, user)?.profile.historyClearedAt?.[course] ?? 0;
  return mergeHistory(local, load(keyOf(user.uid, course)).attempts, jobs, cleared);
}

const asked = new Map<string, number>();
/** Read answers given on other devices since the last time. Quietly does nothing offline. */
export async function pullHistory(course: string): Promise<void> {
  const { user, backend } = untrack(() => ({ user: session.user, backend: session.backend }));
  if (!user || !backend) return;
  const key = keyOf(user.uid, course);
  const now = Date.now();
  if (now - (asked.get(key) ?? 0) < GAP_MS) return;
  asked.set(key, now);
  const had = untrack(() => $state.snapshot(load(key)) as Kept);
  try {
    const fresh = await backend.loadAttempts(user.uid, course, Math.max(0, had.readAt - LATE_MS), had.readAt ? MAX : FIRST);
    const ids = new Set(fresh.map((a) => a.id));
    const next: Kept = { readAt: now, attempts: [...fresh, ...had.attempts.filter((a) => !ids.has(a.id))].sort((a, b) => b.at - a.at).slice(0, MAX) };
    kept[key] = next;
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    /* offline, or storage full: this browser's log still shows */
  }
}
