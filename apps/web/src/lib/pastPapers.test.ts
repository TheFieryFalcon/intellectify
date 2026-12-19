import { describe, expect, it } from "vitest";
import type { CourseBundle } from "./content";
import { guestPapersToClaim, markKey, paperResult, results, sortRows, yearSpan, type PastPaperT } from "./pastPapers";

const part = (id: string, points: number, skills: string[], difficulty: "easy" | "hard" = "easy") => ({ id, prompt: "", points, difficulty, skills, key: "" });
const paper = (year: number): PastPaperT => ({
  id: `spec.exam.${year}`,
  year,
  source: "https://x",
  sections: [
    { id: "one", name: "Section One", calculator: false, readingMinutes: 5, workingMinutes: 50, weight: 35, points: 10, questions: [{ number: 1, points: 10, stem: "", parts: [part("a", 4, ["spec.c.roots"]), part("b", 6, ["spec.c.roots", "spec.f.inverses"], "hard")] }] },
    { id: "two", name: "Section Two", calculator: true, readingMinutes: 10, workingMinutes: 100, weight: 65, points: 20, questions: [{ number: 2, points: 20, stem: "", parts: [part("", 20, ["spec.f.inverses"])] }] },
  ],
});
const skill = (id: string, questionCount: number) => ({ id, name: id, questionCount }) as unknown as CourseBundle["units"][number]["sections"][number]["skills"][number];
const course = {
  id: "specialist",
  units: [{ number: 3, year: 12, sections: [{ id: "c", name: "Complex", skills: [skill("spec.c.roots", 5)] }, { id: "f", name: "Functions", skills: [skill("spec.f.inverses", 0)] }] }],
} as unknown as CourseBundle;

describe("past paper results (SPEC §8.7)", () => {
  it("weights the sections like SCSA", () => {
    const r = paperResult(paper(2025), { parts: { "1.a": 4, "1.b": 3, "2": 10 }, updated: 1 });
    // Section One 7/10 × 35 + Section Two 10/20 × 65 = 24.5 + 32.5 = 57%.
    expect(r.score).toBeCloseTo(0.57);
    expect(r.partial).toBeNull();
  });
  it("uses one section alone when the other is left out, and counts parts left out nowhere", () => {
    expect(paperResult(paper(2025), { parts: { "1.a": 4, "1.b": 3 }, updated: 1 })).toMatchObject({ partial: "Section One only" });
    expect(paperResult(paper(2025), { parts: { "1.a": 4, "1.b": 3 }, updated: 1 }).score).toBeCloseTo(0.7);
    const r = paperResult(paper(2025), { parts: { "1.a": 2, "2": 20 }, updated: 1 });
    expect(r.partial).toBe("2 of 3 parts");
    expect(r.score).toBeCloseTo((35 * 0.5 + 65 * 1) / 100);
    expect(paperResult(paper(2025), undefined).score).toBeNull();
  });
  it("counts a part in full for each skill, and once for its unit", () => {
    const r = results(course, [paper(2025)], { papers: { 2025: { parts: { "1.a": 4, "1.b": 3, "2": 10 }, updated: 1 } } });
    const by = Object.fromEntries(r.rows.map((x) => [`${x.kind}:${x.id}`, x.tally]));
    expect(by["skill:spec.c.roots"]).toEqual({ earned: 7, available: 10 });
    expect(by["skill:spec.f.inverses"]).toEqual({ earned: 13, available: 26 });
    expect(by["unit:3"]).toEqual({ earned: 17, available: 30 });
    expect(r.calculatorFree).toBeCloseTo(0.7);
    expect(r.calculatorAssumed).toBeCloseTo(0.5);
    expect(r.marked).toBe(1);
    // Easy: 1(a) 4/4 and question 2 10/20; Hard: 1(b) 3/6. Levels with nothing marked are left out.
    expect(r.byDifficulty).toEqual([
      { difficulty: "easy", tally: { earned: 14, available: 24 }, score: 14 / 24 },
      { difficulty: "hard", tally: { earned: 3, available: 6 }, score: 0.5 },
    ]);
  });
  it("links practice Easy under 50% and Hard otherwise, only for skills with questions", () => {
    const low = results(course, [paper(2025)], { papers: { 2025: { parts: { "1.a": 1, "1.b": 1 }, updated: 1 } } });
    expect(low.rows.find((x) => x.id === "spec.c.roots")!.practice).toBe("/specialist/revision/run?mode=exam&scope=skill:spec.c.roots&level=easy");
    expect(low.rows.find((x) => x.id === "spec.f.inverses")!.practice).toBeNull();
    const high = results(course, [paper(2025)], { papers: { 2025: { parts: { "1.a": 4, "1.b": 6 }, updated: 1 } } });
    expect(high.rows.find((x) => x.id === "spec.c.roots")!.practice).toMatch(/level=hard$/);
  });
  it("never ranks a skill with under 6 points available as a strength or weakness", () => {
    const r = results(course, [paper(2025)], { papers: { 2025: { parts: { "1.a": 0 }, updated: 1 } } });
    const roots = r.rows.find((x) => x.id === "spec.c.roots")!;
    expect(roots.thin).toBe(true);
    // Weakest first: the 0% skill with 4 points available sorts after rows with enough evidence (none here), before untested ones.
    const order = sortRows(r.rows.filter((x) => x.kind === "skill"), "weakest").map((x) => x.id);
    expect(order).toEqual(["spec.c.roots", "spec.f.inverses"]);
  });
  it("keeps the account's record when claiming a browser's marks", () => {
    const account = { papers: { 2025: { parts: { "1.a": 4 }, updated: 2 } } };
    const guest = { papers: { 2025: { parts: { "1.a": 0 }, updated: 9 }, 2024: { parts: { "1.a": 1 }, updated: 9 } } };
    expect(guestPapersToClaim(account, guest).map(([y]) => y)).toEqual(["2024"]);
  });
  it("keys parts as question and part", () => {
    expect(markKey(12, "b.i")).toBe("12.b.i");
    expect(markKey(3, "")).toBe("3");
  });
  it("labels a span of years, or one year alone", () => {
    expect(yearSpan([2025])).toBe("2025");
    expect(yearSpan([2023, 2020, 2025])).toBe("2020–2025");
    expect(yearSpan([])).toBe("");
  });
});
