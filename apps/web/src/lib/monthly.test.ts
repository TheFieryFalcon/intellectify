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
  });

  it("turns a verified review into a mark: accepted points, per response skill", () => {
    const r = { review: { status: "verified", milestones: { x: 5, y: 2.5 }, points: 7.5, liveExplained: false, note: "", at: 5, by: "o" } } as unknown as MonthlyRecord;
    const m = verifiedMark(problem, r)!;
    expect(m.score).toBe(0.75);
    expect(m.dimensions).toEqual({ proof: 1, synthesis: 0.5 });
    expect(milestonesScored(problem, r)).toBe(2);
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
