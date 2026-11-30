import { beforeEach, describe, expect, it } from "vitest";
import { clearDraft, draftKey, loadDraft, MAX_AGE, pruneDrafts, saveDraft } from "./draft";

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
    key: (i: number) => [...mem.keys()][i] ?? null,
    get length() {
      return mem.size;
    },
  };
});

const q = { id: "q1", stem: "Find $x$ if $2x = 6$.", parts: [{ id: "a", prompt: "" }] } as Parameters<typeof draftKey>[0];

describe("draft", () => {
  it("keeps an answer until cleared", () => {
    const k = draftKey(q);
    saveDraft(k, { a: "x = 3" });
    expect(loadDraft(k)).toEqual({ a: "x = 3" });
    clearDraft(k);
    expect(loadDraft(k)).toBeNull();
  });
  it("keys by the question as shown, so another variant starts empty", () => {
    expect(draftKey(q)).toBe(draftKey({ ...q }));
    expect(draftKey({ ...q, stem: "Find $x$ if $2x = 8$." })).not.toBe(draftKey(q));
    expect(draftKey({ ...q, id: "q2" })).not.toBe(draftKey(q));
  });
  it("drops drafts older than a week", () => {
    const k = draftKey(q);
    saveDraft(k, "old", 0);
    saveDraft(draftKey({ ...q, id: "q2" }), "new", MAX_AGE);
    expect(loadDraft(k, MAX_AGE - 1)).toBe("old");
    pruneDrafts(MAX_AGE + 1, true);
    expect(mem.has(k)).toBe(false);
    expect(mem.size).toBe(1);
  });
  it("survives broken storage", () => {
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    };
    expect(() => saveDraft("k", 1)).not.toThrow();
    expect(loadDraft("k")).toBeNull();
    expect(() => clearDraft("k")).not.toThrow();
    expect(() => pruneDrafts(0, true)).not.toThrow();
  });
});
