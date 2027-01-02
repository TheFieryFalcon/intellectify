/** One written answer, two devices (SPEC §10.2): it's marked once and its mark counts once. */
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Backend, MarkingJob, User } from "./backend/types";

const recordMarked = vi.hoisted(() => vi.fn());
vi.mock("./record", () => ({ recordMarked, recordAppeal: vi.fn() }));
vi.mock("./content", async (actual) => ({
  ...(await actual<typeof import("./content")>()),
  loadCourse: async () => ({ id: "c", units: [], responseSkills: [] }),
  loadQuestions: async () => [{ id: "q", stem: "", solution: "", parts: [], rating: 1200 }],
  loadWords: async () => ({}),
}));
vi.mock("./session.svelte", () => ({ courseProgress: () => ({ ready: Promise.resolve(), failed: false }), session: {} }));
vi.mock("./achievements.svelte", () => ({ achievementsFor: () => null }));
vi.mock("./profile.svelte", () => ({ profileFor: () => null, perthDay: () => "2026-11-27" }));
const { MarkingQueue } = await import("./marking.svelte");

const user = { uid: "u" } as User;
const job = (over: Partial<MarkingJob> = {}) =>
  ({ id: "j", course: "c", skill: "s", questionId: "q", variant: null, words: null, answers: {}, createdAt: Date.now(), status: "marked", attempts: 1, nextTryAt: 0, result: { score: 1 }, applied: false, decision: "pending", markedAt: Date.now(), appeal: null, ...over }) as unknown as MarkingJob;

function server(start: MarkingJob) {
  const s = { saved: structuredClone(start), offline: false };
  const backend = {
    loadMarkingJobs: async () => [structuredClone(s.saved)],
    saveMarkingJob: async (_: string, j: MarkingJob) => void (s.saved = structuredClone(j)),
    updateMarkingJob: async (_: string, _id: string, update: (j: MarkingJob | null) => MarkingJob | null) => {
      if (s.offline) throw new Error("offline");
      const next = update(structuredClone(s.saved));
      if (next) s.saved = structuredClone(next);
      return structuredClone(s.saved);
    },
  } as unknown as Backend;
  return { s, device: async () => {
    const q = new MarkingQueue(backend, user);
    await q.load();
    return q;
  } };
}

beforeEach(() => {
  recordMarked.mockReset();
  recordMarked.mockResolvedValue({ summary: { outcome: 1, primary: { after: { theta: 1 }, deltaTheta: 0, rankBefore: 0, rankAfter: 0 } }, xp: 10, peeked: false });
});

describe("a written answer on two devices", () => {
  it("counts once when both keep it", async () => {
    const { s, device } = server(job());
    const phone = await device(), laptop = await device();
    await phone.keep("j");
    await laptop.keep("j");
    expect(recordMarked).toHaveBeenCalledTimes(1);
    expect(s.saved).toMatchObject({ decision: "kept", applied: true });
    // The laptop's old copy is replaced by what's saved.
    expect(laptop.job("j")).toMatchObject({ decision: "kept", applied: true });
  });

  it("leaves a mark the other device is applying to it", async () => {
    const { s, device } = server(job({ lease: { by: "other", until: Date.now() + 60_000 } }));
    const phone = await device();
    await phone.keep("j");
    expect(recordMarked).not.toHaveBeenCalled();
    expect(s.saved.applied).toBe(false);
  });

  it("doesn't resubmit an answer kept on the other device", async () => {
    const { device } = server(job({ result: { score: 0.5 } as MarkingJob["result"] }));
    const phone = await device(), laptop = await device();
    await phone.keep("j");
    expect(await laptop.resubmit("j", {})).toBeNull();
    expect(laptop.jobs).toHaveLength(1);
  });

  it("applies nothing offline, and saves the decision once back", async () => {
    const { s, device } = server(job());
    const phone = await device();
    s.offline = true;
    await phone.keep("j");
    expect(phone.job("j")!.decision).toBe("kept");
    expect(recordMarked).not.toHaveBeenCalled();
    s.offline = false;
    await phone.refresh();
    expect(s.saved.decision).toBe("kept");
  });

  it("never saves a new answer over a device's claim to mark it", async () => {
    const { s, device } = server(job());
    const phone = await device();
    // The queue claimed the answer while its first save was still on the way.
    s.saved = job({ id: "new", status: "pending", lease: { by: "other", until: Date.now() + 60_000 } });
    await (phone as unknown as { add(j: MarkingJob): Promise<void> }).add(job({ id: "new", status: "pending", nextTryAt: Date.now() }));
    expect(s.saved.lease?.by).toBe("other");
    expect(phone.job("new")!.lease?.by).toBe("other");
  });
});
