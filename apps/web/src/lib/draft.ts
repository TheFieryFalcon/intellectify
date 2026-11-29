/**
 * The answer being typed (SPEC §16.4e), kept in this browser until the question is answered,
 * so reloading or leaving and coming back shows the same answer. Keyed by the question as shown:
 * its id plus its stem and part prompts, so a different variant or word pick starts empty.
 */
import type { QuestionT } from "./content";

const PREFIX = "intellectify:draft:";
/** Drafts older than this are dropped (a question left unanswered for a week starts fresh). */
export const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

/** A short, stable hash of the shown text (FNV-1a), so the key changes when the numbers or names do. */
function hash(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export const draftKey = (q: Pick<QuestionT, "id" | "stem" | "parts">) =>
  `${PREFIX}${q.id}:${hash([q.stem, ...q.parts.map((p) => `${p.id}\u0000${p.prompt ?? ""}`)].join("\u0001"))}`;

export function loadDraft<T>(key: string, now = Date.now()): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const d = JSON.parse(raw) as { at: number; value: T };
    if (typeof d?.at !== "number" || now - d.at > MAX_AGE) {
      localStorage.removeItem(key);
      return null;
    }
    return d.value;
  } catch {
    return null;
  }
}

export function saveDraft<T>(key: string, value: T, now = Date.now()): void {
  try {
    localStorage.setItem(key, JSON.stringify({ at: now, value }));
  } catch {
    // Storage blocked or full: the answer still works, it just isn't kept over a reload.
  }
}

export function clearDraft(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* nothing kept */
  }
}

let pruned = false;
/** Drops expired drafts (questions left unanswered), once per page load. */
export function pruneDrafts(now = Date.now(), force = false): void {
  if (pruned && !force) return;
  pruned = true;
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX)) keys.push(k);
    }
    for (const k of keys) loadDraft(k, now);
  } catch {
    /* storage blocked */
  }
}
