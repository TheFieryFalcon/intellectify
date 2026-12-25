import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AchievementT } from "@intellectify/content";
import type { AchievementRecord, Backend, User } from "./backend/types";
import { emptyProgress } from "./backend/types";
import type { CourseBundle } from "./content";
import type { CourseProgressStore } from "./session.svelte";
import { mergeEarned, UNDATED } from "./claim";
import type { AchievementStats } from "./achievements";

const defs = [
  { id: "A", name: "Two", tier: "platinum", points: 10, criterion: "", rule: { kind: "count", stat: "x", gte: 2 } },
  { id: "B", name: "Three", tier: "platinum", points: 10, criterion: "", rule: { kind: "count", stat: "x", gte: 3 } },
] as unknown as AchievementT[];
vi.stubGlobal("fetch", async () => ({ ok: true, json: async () => defs }));
const { AchievementsStore } = await import("./achievements.svelte");

const course = { id: "c", units: [], responseSkills: [] } as unknown as CourseBundle;
const progress = { progress: emptyProgress(), loaded: true } as unknown as CourseProgressStore;
const user = { uid: "u" } as User;

/** One saved record that several devices share, like Firestore. */
function server(start: AchievementRecord | null = null) {
  const s = { saved: start, offline: false };
  const backend = {
    async loadAchievements() {
      return structuredClone(s.saved);
    },
    async updateAchievements(_u: string, _c: string, update: (r: AchievementRecord | null) => AchievementRecord) {
      if (s.offline) throw new Error("offline");
      // Firestore may run a transaction more than once.
      update(structuredClone(s.saved));
      return structuredClone((s.saved = structuredClone(update(structuredClone(s.saved)))));
    },
  } as unknown as Backend;
  return { s, device: () => new AchievementsStore(backend, user, course) };
}
const solve = (s: AchievementStats): AchievementStats => ({ ...s, counts: { ...s.counts, x: (s.counts.x ?? 0) + 1 } });
const count = (r: AchievementRecord | null) => (r!.stats as AchievementStats).counts.x;

describe("achievements on several devices", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] }));

  it("adds up what each device does, and never drops what another earned", async () => {
    const { s, device } = server();
    const phone = device(), laptop = device();
    await Promise.all([phone.load(), laptop.load()]);
    await phone.event(solve, progress, null);
    await phone.event(solve, progress, null);
    expect(Object.keys(s.saved!.earned)).toEqual(["A"]);
    // The laptop loaded before any of that. It used to save its own empty copy here.
    await laptop.event(solve, progress, null);
    expect(count(s.saved)).toBe(3);
    expect(Object.keys(s.saved!.earned).sort()).toEqual(["A", "B"]);
    expect(Object.keys(laptop.earned).sort()).toEqual(["A", "B"]);
    await phone.refresh(0);
    expect(Object.keys(phone.earned).sort()).toEqual(["A", "B"]);
  });

  it("awards each achievement once, however many devices reach it", async () => {
    const { device } = server();
    const phone = device(), laptop = device();
    await Promise.all([phone.load(), laptop.load()]);
    const profile = { grants: [] as number[], grant: async (n: number) => void profile.grants.push(n), publishAchievements() {} };
    for (const d of [phone, phone, laptop]) await d.event(solve, progress, profile as never);
    expect(profile.grants).toHaveLength(2); // A, then B
    await laptop.recheck(progress, profile as never);
    expect(profile.grants).toHaveLength(2);
  });

  it("keeps events that couldn't be saved and sends them once", async () => {
    const { s, device } = server();
    const d = device();
    await d.load();
    s.offline = true;
    await d.event(solve, progress, null);
    await d.event(solve, progress, null);
    expect(Object.keys(d.earned)).toEqual(["A"]);
    expect(s.saved).toBeNull();
    s.offline = false;
    await d.event(solve, progress, null);
    expect(count(s.saved)).toBe(3);
    expect(Object.keys(s.saved!.earned).sort()).toEqual(["A", "B"]);
  });

  it("prefers a known date over an unknown one", () => {
    expect(mergeEarned({ A: UNDATED, B: 5 }, { A: 9, B: UNDATED, C: 3 })).toEqual({ A: 9, B: 5, C: 3 });
    expect(mergeEarned({ A: 9 }, { A: 4 })).toEqual({ A: 4 });
  });
});
