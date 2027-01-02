/** Two devices signed in to one account (SPEC §17.2a): what's done on one reaches the other, and neither undoes the other. */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { emptyEconomy, newSkillState } from "@intellectify/engine";
import { addProblem } from "./activity";
import { combineEconomy } from "./economy.svelte";
import { mergeHistory, type HistoryEntry } from "./history";
import { mergeEntered } from "./pastPapers";
import { toStored } from "./practice";
import { perthDay, ProfileStore } from "./profile.svelte";
import { laterChallenge, type ChallengeState } from "./review";
import { CourseProgressStore } from "./session.svelte";
import { withSettings } from "./settings";
import { takeDevice } from "./sync";
import { emptyProfile, emptyProgress, type AttemptRecord, type Backend, type CourseProgress, type MarkingJob, type Profile, type User } from "./backend/types";

const user: User = { uid: "u1", displayName: "Old Name", email: null, local: false };

/** One saved profile that several devices watch, like Firestore. */
function account(start: Partial<Profile> = {}) {
  const s = { profile: { ...emptyProfile(), placement: { mark: 80, source: "y10" as const, tiers: { specialist: 3 as const }, at: 1 }, lastVisitDay: perthDay(), ...start } as Profile, offline: false };
  const watchers = new Set<(p: Profile) => void>();
  const save = (change: (p: Profile) => Profile) => {
    if (s.offline) throw new Error("offline");
    s.profile = structuredClone(change(s.profile));
    for (const w of watchers) w(structuredClone(s.profile));
  };
  const names: string[] = [];
  const backend = {
    loadProfile: async () => structuredClone(s.profile),
    watchProfile: (_: string, cb: (p: Profile) => void) => (watchers.add(cb), () => watchers.delete(cb)),
    useName: (_: string, name: string) => void names.push(name),
    markSeen: async () => {},
    loadEconomy: async () => null,
    saveSettings: async (_: string, c: Parameters<Backend["saveSettings"]>[1]) => save((p) => withSettings(p, structuredClone(c))),
    savePeeks: async (_: string, c: Record<string, number | null>) => save((p) => ({ ...p, peeks: Object.fromEntries(Object.entries({ ...p.peeks, ...c }).filter((e): e is [string, number] => e[1] !== null)) })),
    dismissHubNote: async (_: string, id: string) => save((p) => ({ ...p, hubNotes: [...(p.hubNotes ?? []), id] })),
    grantXp: async (_: User, g: { amount: number }) => save((p) => ({ ...p, xp: p.xp + g.amount })),
    savePublic: async (_: User, stats: Profile["stats"]) => save((p) => ({ ...p, stats })),
  } as unknown as Backend;
  const device = async () => {
    const d = new ProfileStore(backend, user);
    await d.load();
    return d;
  };
  return { s, save, names, device };
}

describe("the profile on two devices", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", async () => ({ ok: false, status: 404 }));
  });

  it("shows a setting changed on the other device, and keeps both devices' changes", async () => {
    const { s, device } = account();
    const phone = await device(), laptop = await device();
    await phone.setIterate("specialist", true);
    expect(laptop.iterateOn("specialist")).toBe(true);
    await laptop.setIterate("methods", true);
    await phone.setShowRewards(false);
    await laptop.setEffort("free", 1);
    expect(s.profile.iterate).toMatchObject({ specialist: { on: true }, methods: { on: true } });
    expect([phone.profile.effort, laptop.profile.showRewards]).toEqual([{ free: 1 }, false]);
  });

  it("keeps a solution peek made on the other device", async () => {
    const { s, device } = account();
    const phone = await device(), laptop = await device();
    phone.peek("q1");
    laptop.peek("q2");
    await vi.waitFor(() => expect(Object.keys(s.profile.peeks ?? {}).sort()).toEqual(["q1", "q2"]));
    laptop.answeredPeek("q1");
    await vi.waitFor(() => expect(Object.keys(phone.profile.peeks ?? {})).toEqual(["q2"]));
  });

  it("takes a new name from the saved profile, so an open device never puts the old one back", async () => {
    const { save, names, device } = account();
    await device();
    save((p) => ({ ...p, displayName: "New Name", nameSet: true }));
    expect(names).toEqual(["New Name"]);
  });

  it("sends a failed change again, and shows it meanwhile", async () => {
    const { s, save, device } = account();
    const phone = await device();
    s.offline = true;
    await expect(phone.setHideYear12(false)).rejects.toThrow();
    await phone.grant(20);
    s.offline = false;
    // Something else arrives before the retry: the change here still shows.
    save((p) => ({ ...p, xp: p.xp + 50 }));
    expect([phone.profile.hideYear12, phone.profile.xp]).toEqual([false, 70]);
    await phone.refresh();
    expect([s.profile.hideYear12, s.profile.xp]).toEqual([false, 70]);
    await phone.refresh();
    expect(s.profile.xp).toBe(70);
  });

  it("counts problems done on both", async () => {
    const { s, save, device } = account({ stats: addProblem(null, perthDay()) });
    const phone = await device();
    phone.countProblem();
    save((p) => ({ ...p, stats: addProblem(p.stats, perthDay()) }));
    await phone.flush();
    expect(s.profile.stats!.problems).toBe(3);
  });
});

describe("skill ratings on two devices", () => {
  const state = (resolved: number, seen: string[], updatedAt: number) => ({ ...toStored(newSkillState(3), seen), resolved, updatedAt });
  function course() {
    const s = { saved: emptyProgress() as CourseProgress, attempts: [] as string[], offline: false };
    const backend = {
      loadProgress: async () => structuredClone(s.saved),
      loadStates: async () => structuredClone({ skills: s.saved.skills, responseSkills: s.saved.responseSkills }),
      saveResult: async (_u: string, _c: string, c: CourseProgress, a: AttemptRecord | null) => {
        if (s.offline) throw new Error("offline");
        s.saved = structuredClone({ skills: { ...s.saved.skills, ...c.skills }, responseSkills: { ...s.saved.responseSkills, ...c.responseSkills }, rollupRanks: { ...s.saved.rollupRanks, ...c.rollupRanks } });
        if (a) s.attempts.push(a.id);
      },
    } as unknown as Backend;
    const device = async () => {
      const d = new CourseProgressStore("specialist", backend, "u1");
      await d.load();
      return d;
    };
    return { s, device };
  }

  it("builds an answer on the other device's, not on an old copy", async () => {
    const { s, device } = course();
    const phone = await device(), laptop = await device();
    await phone.save({ skills: { k: state(5, ["a", "b"], 10) }, responseSkills: {}, rollupRanks: {} }, null);
    await laptop.freshen(["k"]);
    expect(laptop.progress.skills.k).toMatchObject({ resolved: 5, seen: ["a", "b"] });
    await laptop.saveSkill("k", (now) => ({ ...now!, dropTier: true }));
    expect(s.saved.skills.k).toMatchObject({ resolved: 5, dropTier: true });
    await phone.refresh();
    expect(phone.progress.skills.k!.dropTier).toBe(true);
  });

  it("saves an answer that failed along with the next one", async () => {
    const { s, device } = course();
    const phone = await device();
    s.offline = true;
    await phone.save({ skills: { k: state(1, ["a"], 10) }, responseSkills: {}, rollupRanks: {} }, { id: "one" } as AttemptRecord);
    expect(phone.error).toBeTruthy();
    s.offline = false;
    await phone.save({ skills: { m: state(1, ["b"], 11) }, responseSkills: {}, rollupRanks: {} }, { id: "two" } as AttemptRecord);
    expect(Object.keys(s.saved.skills).sort()).toEqual(["k", "m"]);
    expect(s.attempts.sort()).toEqual(["one", "two"]);
    expect(phone.error).toBeNull();
  });
});

describe("Lemmas spent on two devices at once", () => {
  it("never spends past earnings, which Firestore would refuse for good", () => {
    const saved = { ...emptyEconomy(), lemmasEarned: 100, lemmasSpent: 80 };
    const c = combineEconomy({ state: saved, pendingEarned: 5, pendingSpent: 60, inflight: [] }, saved);
    expect([c.state.lemmasEarned, c.state.lemmasSpent, c.pendingSpent]).toEqual([105, 105, 25]);
  });
});

describe("a Section Challenge on two devices", () => {
  const ch = (startedAt: number, done: number, finishedAt: number | null = null): ChallengeState => ({ questions: [], results: Array.from({ length: done }, (_, i) => ({ id: `${i}`, outcome: 1, firstTry: true })), startedAt, finishedAt });
  it("goes with the newer start, then the finished one, then the one further along", () => {
    expect(laterChallenge(ch(1, 2), ch(1, 3))!.results).toHaveLength(3);
    expect(laterChallenge(ch(1, 3), ch(1, 2))!.results).toHaveLength(3);
    expect(laterChallenge(ch(1, 9), ch(2, 0))!.startedAt).toBe(2);
    expect(laterChallenge(ch(1, 3), ch(1, 3, 9))!.finishedAt).toBe(9);
    expect(laterChallenge(ch(1, 3), null)).toBeNull();
  });
});

describe("a past paper marked on two devices", () => {
  it("keeps the other device's points for parts not changed here", () => {
    const started = { "1": 2, "2": 1, "3": 4 };
    expect(mergeEntered({ "1": 3, "2": 1 }, started, { "1": 2, "2": 0, "3": 4, "4": 5 })).toEqual({ "1": 3, "2": 0, "4": 5 });
  });
});

describe("the answer history", () => {
  const local: HistoryEntry = { id: "x", at: 1000, course: "c", skill: "s", questionId: "q1", variant: null, words: null, mode: "practice", answers: ["1"], solvedOn: [1], outcome: 1 };
  const attempt = (id: string, questionId: string, at: number): AttemptRecord => ({ id, course: "c", questionId, questionVersion: 1, variant: null, skill: "s", rating: 1200, outcome: 1, parts: [{ id: "a", solvedOn: 1, answers: ["2"] }], deltaTheta: 0, at });
  const job = { id: "j", course: "c", skill: "s", questionId: "q3", variant: null, answers: { b: "two", a: "one" }, createdAt: 70_000 } as unknown as MarkingJob;

  it("adds other devices' answers once each, newest first", () => {
    const all = mergeHistory([local], [attempt("x", "q1", 1000), attempt("old", "q1", 3000), attempt("y", "q2", 50_000), attempt("j", "q3", 90_000)], [job]);
    expect(all.map((e) => e.id)).toEqual(["j", "y", "x"]);
    expect(all[0]).toMatchObject({ jobId: "j", answers: ["one", "two"] });
  });
  it("leaves out answers from before a clear on any device", () => {
    expect(mergeHistory([local], [attempt("y", "q2", 50_000)], [], 2000).map((e) => e.id)).toEqual(["y"]);
  });
});

describe("a tab's id", () => {
  it("survives a reload but isn't shared with a duplicated tab", () => {
    const stored = new Map<string, string>();
    const open = () => ({ getItem: (k: string) => stored.get(k) ?? null, removeItem: (k: string) => void stored.delete(k) });
    const first = takeDevice(open);
    expect(takeDevice(open)).not.toBe(first); // a copy made while the first tab is open
    stored.set("intellectify:device", first); // put back as the tab closes
    expect(takeDevice(open)).toBe(first);
    expect(stored.size).toBe(0);
  });
});
