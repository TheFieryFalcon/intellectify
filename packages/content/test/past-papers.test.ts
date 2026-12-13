import { describe, expect, it } from "vitest";
import { checkPaper, partAnchor, partLabel, PastPaper, type PastPaperT } from "../src/past-papers";

const ctx = { courseId: "specialist", skillIdPrefix: "spec", skills: new Set(["spec.complex.roots", "spec.functions.inverses"]) };
const part = (id: string, points: number, skills = ["spec.complex.roots"]) => ({ id, prompt: "", points, skills, key: "✔ 1 point" });
const paper = (over: (p: PastPaperT) => void = () => {}): PastPaperT => {
  const p = PastPaper.parse({
    id: "spec.exam.2025",
    year: 2025,
    source: "https://senior-secondary.scsa.wa.edu.au/",
    sections: [
      { id: "one", name: "Section One", calculator: false, readingMinutes: 5, workingMinutes: 50, weight: 35, points: 5, questions: [{ number: 1, points: 5, parts: [part("a", 2), part("b", 3, ["spec.complex.roots", "spec.functions.inverses"])] }] },
      { id: "two", name: "Section Two", calculator: true, readingMinutes: 10, workingMinutes: 100, weight: 65, points: 4, questions: [{ number: 2, points: 4, parts: [part("", 4)] }] },
    ],
  });
  over(p);
  return p;
};

describe("past paper checks (SPEC §8.7)", () => {
  it("passes a paper whose totals, parts and skills agree", () => {
    expect(checkPaper(paper(), "2025.yaml", ctx)).toEqual([]);
  });
  it("catches a file named for the wrong year, a wrong id and weights not adding to 100", () => {
    const e = checkPaper(paper((p) => ((p.id = "spec.exam.2024"), (p.sections[1]!.weight = 60))), "2024.yaml", ctx);
    expect(e.join("\n")).toMatch(/file name should be 2025.yaml/);
    expect(e.join("\n")).toMatch(/id should be spec.exam.2025/);
    expect(e.join("\n")).toMatch(/weights should add up to 100/);
  });
  it("catches totals that disagree with the cover and the question", () => {
    const e = checkPaper(paper((p) => (p.sections[0]!.questions[0]!.parts[0]!.points = 3)), "2025.yaml", ctx);
    expect(e).toContain("question 1: parts add up to 6, the question says 5");
    expect(checkPaper(paper((p) => (p.sections[0]!.points = 6)), "2025.yaml", ctx)).toContain("section one: questions add up to 5, the cover says 6");
  });
  it("catches unknown skills, parts out of order, skipped question numbers and diagrams with no alt text", () => {
    const e = checkPaper(
      paper((p) => {
        const q = p.sections[0]!.questions[0]!;
        q.parts = [{ ...q.parts[1]!, id: "b" }, { ...q.parts[0]!, id: "a", skills: ["spec.nope"] }];
        p.sections[1]!.questions[0]!.number = 3;
        q.stem = "```diagram\nview: [-1, 1, -1, 1]\ndraw:\n  - { type: point, at: [0, 0] }\n```";
      }),
      "2025.yaml",
      ctx,
    ).join("\n");
    expect(e).toMatch(/unknown skill spec.nope/);
    expect(e).toMatch(/parts out of order/);
    expect(e).toMatch(/expected question 2/);
    expect(e).toMatch(/no alt text/);
  });
  it("labels and anchors parts as on the paper", () => {
    expect(partLabel(12, "b.ii")).toBe("12(b)(ii)");
    expect(partLabel(3, "")).toBe("3");
    expect(partAnchor(12, "b.ii")).toBe("q12bii");
  });
});
