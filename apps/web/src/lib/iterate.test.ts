import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { iterateCredit, XP_REPEAT_WINDOW_MS } from "@intellectify/engine";
import { emptyProfile, emptyProgress, type Backend, type MarkingJob, type StoredSkillState, type User } from "./backend/types";
import { scoreMarked, scoreQuestion } from "./practice";
import { mergeIterate } from "./claim";
import { emptyStats, onQuestion, type QuestionEvent } from "./achievements";
import { canResubmit, cappedToday, isKept, jobFirstTry, jobOutcome, keptOnMark, passes, settled, submissionLimit } from "./marking.svelte";
import { expired } from "./current";
import { ProfileStore } from "./profile.svelte";
import type { QuestionT } from "./content";
import type { MarkResult } from "@intellectify/content/marking";

const q = (over: Partial<QuestionT> = {}): QuestionT => ({
  id: "q1",
  version: 1,
  status: "draft",
  skills: { primary: "spec.a.one", secondary: [] },
  rating: 1450,
  responseSkills: { calculation: 1450 },
  requiresCalculator: false,
  pool: "practice",
  requires: [],
  stem: "Find it.",
  parts: [{ id: "a", marks: 1, answer: { type: "numeric", key: 1 } }],
  solution: "It.",
  ...over,
});

describe("Iterate Mode scoring (docs/proposal-iterate-mode.md §4–5)", () => {
  const progress = emptyProgress();
  it("a first-try solve gains half as much θ as in normal mode", () => {
    const normal = scoreQuestion(progress, q(), [{ id: "a", marks: 1, solvedOn: 1 }]);
    const iter = scoreQuestion(progress, q(), [{ id: "a", marks: 1, solvedOn: 1 }], undefined, undefined, "iterate");
    expect(iter.primary.deltaTheta).toBeCloseTo(normal.primary.deltaTheta * 0.5, 9);
    // Response skills move at the same speed.
    const rs = (r: typeof normal) => r.changes.responseSkills.calculation!.theta - 1400;
    expect(rs(iter)).toBeCloseTo(rs(normal) * 0.5, 9);
  });
  it("a late solve keeps decaying credit; past the normal limit it doesn't throw", () => {
    const r = scoreQuestion(progress, q(), [{ id: "a", marks: 1, solvedOn: 6 }], undefined, undefined, "iterate");
    expect(r.outcome).toBeCloseTo(iterateCredit(3, 6), 9);
    expect(() => scoreQuestion(progress, q(), [{ id: "a", marks: 1, solvedOn: 6 }])).toThrow();
  });
  it("a loss counts a quarter", () => {
    const normal = scoreQuestion(progress, q({ rating: 1300 }), [{ id: "a", marks: 1, solvedOn: 2 }]);
    const iter = scoreQuestion(progress, q({ rating: 1300 }), [{ id: "a", marks: 1, solvedOn: 2 }], undefined, undefined, "iterate");
    expect(normal.primary.deltaTheta).toBeLessThan(0);
    expect(iter.primary.deltaTheta).toBeCloseTo(normal.primary.deltaTheta * 0.25, 9);
  });
  it("a used-up choice part earns the floor (0.2)", () => {
    const r = scoreQuestion(progress, q(), [{ id: "a", marks: 1, solvedOn: null }], undefined, undefined, "iterate");
    expect(r.outcome).toBe(0.2);
  });
  it("a written answer takes the kept submission's credit, after the pass line", () => {
    const written = q({ parts: [{ id: "a", marks: 4, rubric: { criteria: [] } } as unknown as QuestionT["parts"][number]] });
    const mark = { score: 0.7, criteria: [], dimensions: { proof: 0.7 }, feedback: "" } as unknown as MarkResult;
    expect(scoreMarked(progress, written, mark, undefined, undefined, { credit: 0.5 }).outcome).toBeCloseTo(0.35, 9);
    const low = { ...mark, score: 0.5 } as MarkResult;
    expect(scoreMarked(progress, written, low, undefined, undefined, { credit: 1 }).outcome).toBe(0);
  });
});

describe("written submissions (§6, §9.1)", () => {
  const job = (over: Partial<MarkingJob> = {}): MarkingJob => ({
    id: "j1",
    course: "specialist",
    skill: "s",
    questionId: "q1",
    questionVersion: 1,
    variant: null,
    answers: {},
    createdAt: 0,
    status: "marked",
    attempts: 1,
    nextTryAt: 0,
    lastError: null,
    result: { score: 0.8, criteria: [], dimensions: {}, feedback: "" } as unknown as MarkResult,
    applied: false,
    appeal: null,
    decision: "pending",
    submission: 1,
    credit: 1,
    ...over,
  });
  it("normal mode allows 2; Iterate 3 a day on the free marker, unlimited with an own key", () => {
    expect(submissionLimit(job(), false)).toBe(2);
    expect(submissionLimit(job({ answerMode: "iterate" }), false)).toBe(3);
    expect(submissionLimit(job({ answerMode: "iterate" }), true)).toBe(Infinity);
    expect(canResubmit(job({ submission: 2 }), false)).toBe(false);
    // Iterate counts today's submissions, not the total.
    expect(canResubmit(job({ answerMode: "iterate", submission: 7 }), false, 2)).toBe(true);
    expect(canResubmit(job({ answerMode: "iterate", submission: 3 }), false, 3)).toBe(false);
    expect(cappedToday(job({ answerMode: "iterate", submission: 3 }), false, 3)).toBe(true);
    expect(canResubmit(job({ answerMode: "iterate", submission: 9 }), true, 9)).toBe(true);
  });
  it("a full mark is kept at once; anything less waits for Keep or a resubmission until the last submission", () => {
    expect(keptOnMark(job(), 1, false)).toBe(true);
    expect(keptOnMark(job(), 0.99, false)).toBe(false);
    expect(keptOnMark(job({ submission: 2 }), 0.4, false)).toBe(true);
    expect(keptOnMark(job({ answerMode: "iterate" }), 0.6, false)).toBe(true);
    expect(keptOnMark(job({ answerMode: "iterate" }), 0.5, false)).toBe(false);
    expect(keptOnMark(job({ decision: "kept" }), 1, false)).toBe(false);
  });
  it("an Iterate proof passes at 60%", () => {
    expect(passes(0.6)).toBe(true);
    expect(passes(0.59)).toBe(false);
  });
  it("a dropped proof never counts", () => {
    expect(isKept(job({ answerMode: "iterate", decision: "dropped" }))).toBe(false);
    expect(jobOutcome(job({ answerMode: "iterate", decision: "dropped" }))).toBeNull();
  });
  it("counts only once kept; a resubmitted job never counts", () => {
    expect(jobOutcome(job())).toBeNull();
    expect(settled(job())).toBe(false);
    expect(jobOutcome(job({ decision: "kept", credit: 0.5 }))).toBeCloseTo(0.4, 9);
    expect(jobOutcome(job({ decision: "resubmitted" }))).toBeNull();
    expect(jobOutcome(job({ status: "failed" }))).toBe(0);
    // Older jobs and the daily have no decision: kept.
    expect(isKept(job({ decision: undefined }))).toBe(true);
  });
  it("first-try means the first submission", () => {
    expect(jobFirstTry(job({ decision: "kept" }))).toBe(true);
    expect(jobFirstTry(job({ decision: "kept", submission: 2, credit: 0.5 }))).toBe(false);
  });
});

describe("the setting (§1) and the lock (§3, §7)", () => {
  it("the most recently changed switch wins on merge", () => {
    const a = { specialist: { on: true, at: 5 } };
    const b = { specialist: { on: false, at: 9 }, methods: { on: true, at: 1 } };
    expect(mergeIterate(a, b)).toEqual({ specialist: { on: false, at: 9 }, methods: { on: true, at: 1 } });
    expect(mergeIterate(b, a)).toEqual({ specialist: { on: false, at: 9 }, methods: { on: true, at: 1 } });
    expect(mergeIterate(undefined, a)).toEqual(a);
  });
  it("an Iterate question expires after 7 days without an attempt; a normal one never does", () => {
    const day = 86_400_000;
    expect(expired({ id: "q", variant: null, words: null, mode: "iterate", at: 0 }, 8 * day)).toBe(true);
    expect(expired({ id: "q", variant: null, words: null, mode: "iterate", at: 2 * day }, 8 * day)).toBe(false);
    expect(expired({ id: "q", variant: null, words: null, mode: "normal", at: 0 }, 80 * day)).toBe(false);
    expect(expired({ id: "q", variant: null, words: null }, 80 * day)).toBe(false);
  });
});

describe("achievements in Iterate Mode (§8)", () => {
  const st: StoredSkillState = { theta: 1700, rank: 4, gates: [0, 0, 0, 0, 0, 0, 0], resolved: 5, dropTier: false, seen: [], updatedAt: 0 };
  const ev = (over: Partial<QuestionEvent>): QuestionEvent => ({ skill: "a", tier: 5, outcome: 1, firstTry: true, lastSolvedOn: 1, crossSkill: false, before: st, after: { a: st }, at: Date.UTC(2026, 10, 25), ...over });
  it("pauses the no-give-up streak: neither extends nor breaks it", () => {
    let s = onQuestion(emptyStats(), ev({}));
    s = onQuestion(s, ev({ iterate: true }));
    expect(s.streaks.noGiveUpStreakT3).toBe(1);
    s = onQuestion(s, ev({}));
    expect(s.streaks.noGiveUpStreakT3).toBe(2);
  });
  it("Last Gasp can't be earned in Iterate Mode", () => {
    expect(onQuestion(emptyStats(), ev({ firstTry: false, lastSolvedOn: 5, outcome: 0.6561, iterate: true })).flags.lastGasp).toBeFalsy();
    expect(onQuestion(emptyStats(), ev({ firstTry: false, lastSolvedOn: 5, outcome: 0.6561 })).flags.lastGasp).toBe(true);
  });
});

describe("XP repeat rules (§9.2)", () => {
  const user: User = { uid: "u1", displayName: "Student", email: null, local: false };
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-27T05:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());
  const store = async () => {
    const backend = {
      markSeen: vi.fn().mockResolvedValue(undefined),
      loadProfile: vi.fn().mockResolvedValue({ ...emptyProfile(), lastVisitDay: "2999-01-01" }),
      grantXp: vi.fn().mockResolvedValue(undefined),
      savePublic: vi.fn().mockResolvedValue(undefined),
    } as unknown as Backend;
    const s = new ProfileStore(backend, user);
    await s.load();
    return s;
  };
  it("auto-marked: same generation 0, a new one half, full after 30 days", async () => {
    const s = await store();
    expect(await s.grantQuestion("q1", 3, 1, "q1#0:")).toBe(16);
    expect(await s.grantQuestion("q1", 3, 1, "q1#0:")).toBe(0);
    expect(await s.grantQuestion("q1", 3, 1, "q1#1:")).toBe(8);
    vi.setSystemTime(Date.now() + XP_REPEAT_WINDOW_MS + 1000);
    expect(await s.grantQuestion("q1", 3, 1, "q1#0:")).toBe(16);
  });
  it("written: a fifth within 30 days, full after", async () => {
    const s = await store();
    expect(await s.grantWritten("proof-1", 3, 1)).toBe(48);
    expect(await s.grantWritten("proof-1", 3, 1)).toBe(10);
    vi.setSystemTime(Date.now() + XP_REPEAT_WINDOW_MS + 1000);
    expect(await s.grantWritten("proof-1", 3, 1)).toBe(48);
  });
});
