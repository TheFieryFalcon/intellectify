/** Packs, levels and purchases made on two devices at once (SPEC §17.2a): each counts, and a once-only award is paid once. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { emptyEconomy, type EconomyState } from "@intellectify/engine";
import { combineEconomy, EconomyStore, loadEconomyData } from "./economy.svelte";
import type { ProfileStore } from "./profile.svelte";
import { EconomyMoved, type Backend, type EconomySave, type User } from "./backend/types";

const config = {
  theorems: [],
  eras: [{ id: "antiquity", name: "Antiquity", years: "", institute: { id: "i", name: "I", base: 10, output: 1 }, packPrice: 100 }],
  institutes: { growth: 1.15 },
  staff: { boost: { silver: 0, gold: 0, platinum: 0, diamond: 0 }, foilFactor: 2, copiesPerSlot: 1, maxSlots: 12 },
  timeWarp: { xp: 600, hours: 12 },
  conjectures: { first: 1e9, step: 10, multiplier: 2.5, list: [] },
  axioms: { bonus: 0, list: [] },
  corollaries: { perAchievementPoint: 0, perLevelTier: 0, perEraSet: 0 },
  packs: { challenge: 1, fullWeek: 1, levelTier: {}, achievement: { gold: { era: 0, packs: 1 } } },
  shop: [{ id: "b1", slot: "banner", name: "B", price: 50 }],
};

function account() {
  const s = { saved: { ...emptyEconomy(), lemmasEarned: 1000, researchCreditedAt: 1 } as EconomyState };
  const backend = {
    loadEconomy: async () => structuredClone(s.saved),
    creditResearch: async () => structuredClone(s.saved),
  } as unknown as Backend;
  /** Like Firestore's transaction: refused when another save came since the copy was read. */
  const commit = (e: EconomySave) => {
    if ((s.saved.saveIds?.at(-1) ?? null) !== e.after) throw new EconomyMoved();
    s.saved = structuredClone({ ...s.saved, ...e.fields, lemmasEarned: s.saved.lemmasEarned + e.earned, lemmasSpent: s.saved.lemmasSpent + e.spent });
  };
  const device = async () => {
    const profile = { failed: false, profile: { stats: null }, progress: { tier: { key: "basic" } }, touch: () => {} } as unknown as ProfileStore;
    const d = new EconomyStore(backend, { uid: "u" } as User, profile);
    await d.load();
    d.dispose();
    return d;
  };
  const save = async (d: EconomyStore, landsUnheard = false) => {
    const e = (await d.takeSave())!;
    try {
      commit(e);
      if (landsUnheard) throw new Error("connection lost");
      d.confirmSave(e);
    } catch {
      d.restoreSave(e);
    }
  };
  /** Both read the saved copy before either saves; whoever is refused tries again. */
  const both = async (a: EconomyStore, b: EconomyStore) => {
    await Promise.all([save(a), save(b)]);
    await save(a);
    await save(b);
  };
  return { s, device, save, both };
}

beforeEach(async () => {
  const m = new Map<string, string>();
  // Each device has its own storage: nothing is read back from here.
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: () => {} });
  await loadEconomyData((async () => ({ ok: true, json: async () => ({ config, cards: [{ id: "x", era: "antiquity", rarity: "silver", name: "X" }] }) })) as unknown as typeof fetch);
});
afterEach(() => vi.unstubAllGlobals());

describe("the economy on two devices at once", () => {
  it("counts a pack earned on each", async () => {
    const { s, device, both } = account();
    const phone = await device(), laptop = await device();
    phone.onChallenge();
    laptop.onChallenge();
    await both(phone, laptop);
    expect(s.saved.packs.antiquity!.granted).toBe(2);
    await phone.refresh();
    expect(phone.state.packs.antiquity!.granted).toBe(2);
  });

  it("pays an achievement's pack once when both see it", async () => {
    const { s, device, both } = account();
    const phone = await device(), laptop = await device();
    for (const d of [phone, laptop]) d.onAchievements("c", [{ id: "g1", tier: "gold", points: 5 }]);
    await both(phone, laptop);
    expect(s.saved.packs.antiquity!.granted).toBe(1);
  });

  it("keeps every pack and institute bought, and returns the Lemmas for a cosmetic bought twice", async () => {
    const { s, device, both } = account();
    const phone = await device(), laptop = await device();
    for (const d of [phone, laptop]) {
      d.buyPacks("antiquity", 1);
      d.buyInstitute("antiquity", 1);
      d.buyCosmetic("b1");
    }
    await both(phone, laptop);
    expect(s.saved.packs.antiquity!.granted).toBe(2);
    expect(s.saved.institutes.antiquity).toBe(2);
    expect(s.saved.owned).toEqual(["b1"]);
    expect(s.saved.lemmasSpent).toBeCloseTo(2 * 100 + 2 * 10 + 50);
  });

  it("doesn't count a pack twice when its save landed but the answer was lost", async () => {
    const { s, device, save } = account();
    const phone = await device();
    phone.onChallenge();
    await save(phone, true);
    await save(phone);
    expect(s.saved.packs.antiquity!.granted).toBe(1);
  });

  it("keeps an unsaved pack in a browser copy from before gains were tracked", () => {
    const state = { ...emptyEconomy(), packs: { antiquity: { granted: 3, opened: 0, pity: 0 } } };
    const saved = { ...emptyEconomy(), packs: { antiquity: { granted: 2, opened: 0, pity: 0 } } };
    const c = combineEconomy({ state, pendingEarned: 0, pendingSpent: 0, inflight: [] }, saved);
    expect(c.state.packs.antiquity!.granted).toBe(3);
    expect(c.gains).toHaveLength(1);
  });
});
