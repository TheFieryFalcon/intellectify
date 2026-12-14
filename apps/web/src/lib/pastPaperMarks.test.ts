import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Backend } from "./backend/types";

const session = vi.hoisted(() => ({ backend: null as unknown as Backend | null, ready: true, user: null as { uid: string } | null }));
vi.mock("./session.svelte", () => ({ session }));
const { PastPaperMarksStore } = await import("./pastPaperMarks.svelte");

const items = new Map<string, string>();
globalThis.localStorage = {
  getItem: (k: string) => items.get(k) ?? null,
  setItem: (k: string, v: string) => void items.set(k, v),
  removeItem: (k: string) => void items.delete(k),
} as Storage;
const GUEST = "intellectify:past-papers-guest:specialist";
const rec = (n: number) => ({ parts: { "1.a": n }, updated: 1 });

beforeEach(() => items.clear());

describe("past paper marks (SPEC §8.7)", () => {
  it("never saves after a failed load, and keeps this browser's marks for the next try", async () => {
    items.set(GUEST, JSON.stringify({ papers: { 2025: rec(2) } }));
    const backend = { loadPastPaperMarks: vi.fn().mockRejectedValue(new Error("offline")), savePastPaperMark: vi.fn() };
    session.backend = backend as unknown as Backend;
    const store = new PastPaperMarksStore("specialist", "u1");
    await store.load();
    expect(store.failed).toBe(true);
    await expect(store.save(2024, rec(1))).rejects.toThrow(/didn't load/);
    expect(backend.savePastPaperMark).not.toHaveBeenCalled();
    expect(items.get(GUEST)).toContain("2025");
  });

  it("claims this browser's marks on sign-in without replacing the account's own", async () => {
    items.set(GUEST, JSON.stringify({ papers: { 2025: rec(2), 2024: rec(1) } }));
    const backend = { loadPastPaperMarks: vi.fn().mockResolvedValue({ papers: { 2025: rec(4) } }), savePastPaperMark: vi.fn().mockResolvedValue(undefined) };
    session.backend = backend as unknown as Backend;
    const store = new PastPaperMarksStore("specialist", "u1");
    await store.load();
    expect(backend.savePastPaperMark).toHaveBeenCalledTimes(1);
    expect(backend.savePastPaperMark).toHaveBeenCalledWith("u1", "specialist", 2024, rec(1));
    expect(store.marks.papers).toEqual({ 2025: rec(4), 2024: rec(1) });
    expect(items.has(GUEST)).toBe(false);
  });
});
