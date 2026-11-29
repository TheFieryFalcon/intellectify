import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { emptyEconomy } from "@intellectify/engine";
import { combineEconomy } from "./economy.svelte";
import { combineProfile, ProfileStore, readLocalProfile } from "./profile.svelte";
import { emptyProfile, type Backend, type User } from "./backend/types";

const user: User = { uid: "u1", displayName: "Student", email: null, local: false };

/** A Map-backed localStorage, as the browser has. */
function fakeStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, String(v)), removeItem: (k: string) => void m.delete(k), clear: () => m.clear() };
}

beforeEach(() => {
  vi.stubGlobal("localStorage", fakeStorage());
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-11-27T05:00:00Z"));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("the economy's browser copy", () => {
  const saved = { ...emptyEconomy(), lemmasEarned: 1000, lemmasSpent: 200 };

  it("keeps Lemmas earned just before a reload (they hadn't reached the server)", () => {
    const local = { state: { ...saved, lemmasEarned: 1209 }, pendingEarned: 209, pendingSpent: 0, inflight: [] };
    const c = combineEconomy(local, saved);
    expect([c.state.lemmasEarned, c.state.lemmasSpent, c.pendingEarned]).toEqual([1209, 200, 209]);
  });

  it("sends again a save that never landed, and doesn't count one that did", () => {
    const local = { state: saved, pendingEarned: 5, pendingSpent: 0, inflight: [{ id: "a", earned: 209, spent: 50 }] };
    expect(combineEconomy(local, saved).state.lemmasEarned).toBe(1214);
    expect(combineEconomy(local, saved).pendingSpent).toBe(50);
    const landed = { ...saved, lemmasEarned: 1209, lemmasSpent: 250, saveIds: ["a"] };
    const c = combineEconomy(local, landed);
    expect([c.state.lemmasEarned, c.state.lemmasSpent, c.pendingEarned]).toEqual([1214, 250, 5]);
  });

  it("takes in what another device saved, never lowering anything", () => {
    const local = { state: { ...saved, packs: { antiquity: { granted: 3, opened: 1, pity: 1 } } }, pendingEarned: 0, pendingSpent: 0, inflight: [] };
    const other = { ...saved, lemmasEarned: 1500, packs: { antiquity: { granted: 4, opened: 2, pity: 0 } } };
    const c = combineEconomy(local, other);
    expect(c.state.lemmasEarned).toBe(1500);
    expect(c.state.packs.antiquity).toEqual({ granted: 4, opened: 2, pity: 0 });
  });

  it("starts from the saved copy when the browser has none", () => {
    expect(combineEconomy(null, saved).state).toEqual(saved);
    expect(combineEconomy(null, null).state).toEqual(emptyEconomy());
  });
});

describe("the profile's browser copy", () => {
  it("never lowers XP, counters or question times, and reports XP the server missed", () => {
    const saved = { ...emptyProfile(), xp: 100, questionXpAt: { q1: 5 }, lastVisitDay: "2026-11-26" };
    const c = combineProfile(saved, { xp: 140, stats: null, daily: null, questionXpAt: { q1: 3, q2: 9 }, lastVisitDay: "2026-11-27" });
    expect([c.profile.xp, c.xpMissing, c.visitMissing]).toEqual([140, 40, true]);
    expect(c.profile.questionXpAt).toEqual({ q1: 5, q2: 9 });
    expect(combineProfile({ ...saved, xp: 200 }, { xp: 140, stats: null, daily: null, questionXpAt: {}, lastVisitDay: null }).xpMissing).toBe(0);
  });

  it("survives a reload whose XP save never reached the server", async () => {
    const saved = { ...emptyProfile(), xp: 100, lastVisitDay: "2026-11-27", placement: { mark: 80, source: "y10" as const, tiers: { specialist: 3 as const }, at: 1 } };
    let committed = false;
    const backend = {
      markSeen: vi.fn().mockResolvedValue(undefined),
      loadProfile: vi.fn().mockResolvedValue(saved),
      // The first session's write never lands (the page closed).
      grantXp: vi.fn().mockImplementation(() => (committed ? Promise.resolve() : new Promise(() => {}))),
      savePublic: vi.fn().mockResolvedValue(undefined),
    } as unknown as Backend;
    const first = new ProfileStore(backend, user);
    await first.load();
    void first.grantQuestion("q1", 3, 1);
    expect(readLocalProfile(user.uid)?.xp).toBe(116);

    committed = true;
    const second = new ProfileStore(backend, user);
    await second.load();
    expect(second.profile.xp).toBe(116);
    expect(backend.grantXp).toHaveBeenLastCalledWith(user, { amount: 16 });
    // The 30-day repeat rule still knows q1 earned XP.
    expect(await second.grantQuestion("q1", 3, 1)).toBe(0);
  });
});
