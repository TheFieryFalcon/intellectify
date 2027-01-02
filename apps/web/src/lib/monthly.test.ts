import { describe, expect, it } from "vitest";
import type { MonthlyProblemT } from "@intellectify/content";
import { monthEnd, monthOpen, perthMonth, resultsFinal } from "@intellectify/content/monthly-marking";
import type { MarkResult } from "@intellectify/content/marking";
import type { MonthlyRecord } from "./backend";
import { followUpDue, freeLeft, milestonesScored, monthlyBoard, verifiedMark, withSubmission } from "./monthly";

const ctx = { uid: "u", name: "Ana", course: "specialist", month: "2026-12", yearGroup: 11, problemId: "spec.monthly.2026-12-y11", total: 10 };
const mark = (awards: Record<string, number>): MarkResult => ({
  criteria: Object.entries(awards).map(([id, awarded]) => ({ id: `a.${id}`, awarded, points: 5, dimension: "proof", feedback: "" })),
  feedback: "",
  score: 0,
  dimensions: {},
  model: "m",
  at: 0,
});
const problem = {
  id: "p",
  milestones: [
    { id: "x", name: "X", points: 5, dimension: "proof" },
    { id: "y", name: "Y", points: 5, dimension: "synthesis" },
  ],
} as MonthlyProblemT;

describe("monthly records", () => {
  it("keeps the best on each milestone across submissions", () => {
    const a = withSubmission(null, ctx, { id: "s1", at: 1, result: mark({ x: 5, y: 0 }), marker: "free" }, "2026-12-03");
    expect(a).toMatchObject({ best: { x: 5, y: 0 }, points: 5, submissions: 1, bestSubmission: "s1", today: { day: "2026-12-03", count: 1 } });
    const b = withSubmission(a, ctx, { id: "s2", at: 2, result: mark({ x: 1, y: 3 }), marker: "gemini" }, "2026-12-03");
    expect(b).toMatchObject({ best: { x: 5, y: 3 }, points: 8, submissions: 2, bestSubmission: "s2", today: { count: 1 }, firstAt: 1 });
    const c = withSubmission(b, ctx, { id: "s3", at: 3, result: mark({ x: 0, y: 0 }), marker: "free" }, "2026-12-04");
    expect(c).toMatchObject({ points: 8, bestSubmission: "s2", today: { day: "2026-12-04", count: 1 } });
  });

  it("caps free submissions per Perth day, and asks the follow-up about the best one", () => {
    const r = { today: { day: "2026-12-03", count: 20 }, points: 4, bestSubmission: "s2" } as MonthlyRecord;
    expect(freeLeft(r, "2026-12-03")).toBe(0);
    expect(freeLeft(r, "2026-12-04")).toBe(20);
    expect(followUpDue(r)).toBe(true);
    expect(followUpDue({ ...r, followUp: { submission: "s2" } } as MonthlyRecord)).toBe(false);
    expect(followUpDue({ ...r, points: 0 })).toBe(false);
  });

  it("ranks everyone's best while open, and only verified scores once final", () => {
    const rec = (uid: string, points: number, review?: MonthlyRecord["review"]) => ({ uid, name: uid, points, review }) as MonthlyRecord;
    const v = (points: number, status: "verified" | "rejected" = "verified") => ({ status, points, milestones: {}, liveExplained: false, note: "", at: 0, by: "o" });
    const rs = [rec("a", 8), rec("b", 10, v(6)), rec("c", 9, v(9, "rejected")), rec("d", 0)];
    expect(monthlyBoard(rs, false).map((r) => [r.uid, r.points])).toEqual([["a", 8], ["b", 6]]);
    expect(monthlyBoard(rs, true).map((r) => [r.uid, r.points])).toEqual([["b", 6]]);
    // A banned student is off the board, verified or not (SPEC §12.2a).
    expect(monthlyBoard(rs, false, new Set(["a"])).map((r) => r.uid)).toEqual(["b"]);
    expect(monthlyBoard(rs, true, new Set(["b"]))).toEqual([]);
  });

  it("turns a verified review into a mark: accepted points, per response skill", () => {
    const r = { review: { status: "verified", milestones: { x: 5, y: 2.5 }, points: 7.5, liveExplained: false, note: "", at: 5, by: "o" } } as unknown as MonthlyRecord;
    const m = verifiedMark(problem, r)!;
    expect(m.score).toBe(0.75);
    expect(m.dimensions).toEqual({ proof: 1, synthesis: 0.5 });
    // XP counts only milestones accepted in full: y got 2.5 of 5.
    expect(milestonesScored(problem, r)).toBe(1);
    expect(verifiedMark(problem, { review: { ...r.review!, status: "rejected" } } as MonthlyRecord)).toBeNull();
  });
});

describe("monthly dates (Perth)", () => {
  it("opens and closes at Perth midnight, and is final 7 days later", () => {
    expect(perthMonth(Date.UTC(2026, 10, 30, 16))).toBe("2026-12"); // 00:00 1 Dec in Perth
    expect(perthMonth(Date.UTC(2026, 10, 30, 15, 59))).toBe("2026-11");
    expect(monthOpen("2026-12", Date.UTC(2026, 10, 30, 16))).toBe(true);
    expect(monthOpen("2026-12", monthEnd("2026-12"))).toBe(false);
    expect(resultsFinal("2026-12", monthEnd("2026-12") + 6 * 86_400_000)).toBe(false);
    expect(resultsFinal("2026-12", monthEnd("2026-12") + 7 * 86_400_000)).toBe(true);
  });
});

import { emptyStats, onMonthly, onPost, type MonthlyEvent } from "./achievements";
import { fullAt, loadMonthlyProblem, MONTHLY_POST_LIMIT, monthlyThreadKey, openedMonthly, parseMonthlyThreadKey, postLimit } from "./monthly";

describe("a problem whose month hasn't started", () => {
  const lastDay = Date.UTC(2026, 11, 31, 15, 59); // 11:59 pm in Perth
  const opens = Date.UTC(2026, 11, 31, 16);
  it("isn't listed or fetched until midnight in Perth", async () => {
    const entries = [{ month: "2026-12" }, { month: "2027-01" }];
    expect(openedMonthly(entries, lastDay)).toEqual([{ month: "2026-12" }]);
    expect(openedMonthly(entries, opens)).toEqual(entries);
    expect(openedMonthly(undefined, opens)).toEqual([]);
    let fetched = 0;
    const fetchFn = (async () => (fetched++, Response.json({ id: "x" }))) as unknown as typeof fetch;
    expect(await loadMonthlyProblem(fetchFn, "physics", "2027-01", 12, lastDay)).toBeNull();
    expect(fetched).toBe(0);
    expect(await loadMonthlyProblem(fetchFn, "physics", "2027-01", 12, opens)).toEqual({ id: "x" });
  });
});

describe("monthly threads", () => {
  it("are keyed by month, apart from daily threads", () => {
    const key = monthlyThreadKey("2026-12", "specialist", 11);
    expect(key).toBe("2026-12:specialist:11");
    expect(parseMonthlyThreadKey(key)).toEqual({ month: "2026-12", course: "specialist", year: 11 });
    expect(parseMonthlyThreadKey("2026-12-03:specialist:11")).toBeNull();
  });
  it("take only short posts while the month is open", () => {
    expect(postLimit("2026-12:specialist:11", Date.UTC(2026, 11, 20))).toBe(MONTHLY_POST_LIMIT);
    expect(postLimit("2026-12:specialist:11", monthEnd("2026-12"))).toBe(8000);
    expect(postLimit("2026-12-03:specialist:11", Date.UTC(2026, 11, 3))).toBe(8000);
  });
  it("count toward Annotator without touching the daily week checks", () => {
    const s = onPost(onPost(emptyStats(), "2026-12:specialist:11"), "2026-12-03:specialist:11");
    expect(s.counts.discussions).toBe(2);
  });
});

describe("monthly achievements", () => {
  const ev = (month: string, points: number, extra: Partial<MonthlyEvent> = {}): MonthlyEvent => ({
    month,
    points,
    total: 20,
    full: points === 20,
    available: [],
    oneShot: false,
    quick: false,
    sole: false,
    yearMonths: [],
    ...extra,
  });
  it("counts milestones, half marks and full solves", () => {
    const s = onMonthly(emptyStats(), ev("2026-12", 10));
    expect(s.counts.monthlyMilestone).toBe(1);
    expect(s.flags.monthlyHalf).toBe(true);
    expect(s.counts.monthlyFull).toBe(0);
    const t = onMonthly(s, ev("2027-01", 20, { oneShot: true, quick: true, sole: true }));
    expect(t.counts.monthlyFull).toBe(1);
    expect([t.flags.monthlyOneShot, t.flags.monthlyQuick, t.flags.monthlySole]).toEqual([true, true, true]);
    expect(onMonthly(emptyStats(), ev("2027-01", 18, { oneShot: true })).flags.monthlyOneShot).toBeUndefined();
  });
  it("runs over consecutive available months, skipping months with no problem", () => {
    let s = emptyStats();
    const months = ["2026-10", "2026-11", "2027-01"]; // no problem for this year group in December
    for (const [i, m] of months.entries()) s = onMonthly(s, ev(m, 20, { available: months.slice(0, i + 1) }));
    expect(s.best.monthlyFullRun).toBe(3);
    // A missed problem breaks the run.
    const gap = onMonthly(onMonthly(emptyStats(), ev("2026-10", 4, { available: ["2026-10"] })), ev("2027-01", 4, { available: ["2026-10", "2026-11", "2027-01"] }));
    expect(gap.best.monthlyMilestoneRun).toBe(1);
  });
  it("finds when the best-so-far first became a full solve", () => {
    const p = { milestones: [{ id: "x", name: "X", points: 5, dimension: "proof" }, { id: "y", name: "Y", points: 5, dimension: "proof" }] };
    const sub = (at: number, x: number, y: number) => ({ at, result: mark({ x, y }) });
    expect(fullAt(p, [sub(30, 0, 5), sub(10, 5, 0)])).toBe(30);
    expect(fullAt(p, [sub(10, 5, 4)])).toBeNull();
  });
});

describe("applying a verified monthly result", () => {
  it("applies θ once even when no milestone was accepted in full (0 XP)", async () => {
    const { recordMonthly } = await import("./record");
    const grants: unknown[] = [];
    const saves: unknown[] = [];
    const profile = { profile: { questionXpAt: {} as Record<string, number> }, publishCourse() {}, async grant(amount: number, extra: { questionId?: string; stamp?: boolean }) { grants.push({ amount, ...extra }); if (extra.stamp && extra.questionId) this.profile.questionXpAt[extra.questionId] = 1; } };
    const store = { progress: { skills: {}, responseSkills: {}, rollupRanks: {} }, async freshen() {}, async save(...a: unknown[]) { saves.push(a); } };
    const course = { id: "specialist", units: [] } as never;
    const { monthlyQuestion } = await import("@intellectify/content/monthly-marking");
    const question = monthlyQuestion({ ...problem, version: 1, skills: { primary: "s.x.y", secondary: [] }, rating: 2050, responseSkills: { proof: 2040, synthesis: 2040 }, title: "P", stem: "S" } as MonthlyProblemT);
    const mark: MarkResult = { criteria: [{ id: "a.x", awarded: 3, points: 5, dimension: "proof", feedback: "" }, { id: "a.y", awarded: 0, points: 5, dimension: "synthesis", feedback: "" }], feedback: "", score: 0.3, parts: { a: 0.3 }, dimensions: { proof: 0.6, synthesis: 0 }, model: "moderator", at: 0 };
    const first = await recordMonthly({ course, store: store as never, profile: profile as never, question, mark, milestones: 0, key: "k" });
    expect(first).toEqual({ xp: 0 });
    expect(grants).toEqual([{ amount: 0, questionId: "p", stamp: true }]);
    expect(saves.length).toBe(1);
    expect(await recordMonthly({ course, store: store as never, profile: profile as never, question, mark, milestones: 0, key: "k" })).toBeNull();
    expect(saves.length).toBe(1);
  });
});
