import { describe, expect, it } from "vitest";
import { checkPaper, difficultyStep, partAnchor, partLabel, PastPaper, pastPartsBySkill, type PastPaperT } from "../src/past-papers";

const ctx = { courseId: "specialist", skillIdPrefix: "spec", skills: new Set(["spec.complex.roots", "spec.functions.inverses"]) };
const part = (id: string, points: number, skills = ["spec.complex.roots"]) => ({ id, prompt: "", points, difficulty: "medium", skills, key: "✔ 1 point" });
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
  it("needs a difficulty on every part, from the five levels", () => {
    const raw = (difficulty?: string) => ({ ...paper(), sections: paper().sections.map((s) => ({ ...s, questions: s.questions.map((q) => ({ ...q, parts: q.parts.map((x) => ({ ...x, difficulty })) })) })) });
    expect(PastPaper.safeParse(raw("discriminator")).success).toBe(true);
    expect(PastPaper.safeParse(raw("tricky")).success).toBe(false);
    expect(PastPaper.safeParse(raw(undefined)).success).toBe(false);
    // Colored like Tiers 1–5.
    expect(["trivial", "easy", "medium", "hard", "discriminator"].map((d) => difficultyStep(d as "easy"))).toEqual([1, 2, 3, 4, 5]);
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
  it("leaves SCSA's spelling alone: a past paper isn't spell-checked", () => {
    expect(checkPaper(paper((p) => (p.sections[0]!.questions[0]!.stem = "A particle travelled 5 metres from the centre.")), "2025.yaml", ctx)).toEqual([]);
  });
  it("lists a skill's parts in one descending order: newest year first, then the last question and part first", () => {
    const older = paper((p) => { p.year = 2024; });
    const list = pastPartsBySkill([older, paper()])["spec.complex.roots"]!.map((r) => `${r.year} ${partLabel(r.question, r.part)}`);
    expect(list).toEqual(["2025 2", "2025 1(b)", "2025 1(a)", "2024 2", "2024 1(b)", "2024 1(a)"]);
  });

  it("labels and anchors parts as on the paper", () => {
    expect(partLabel(12, "b.ii")).toBe("12(b)(ii)");
    expect(partLabel(3, "")).toBe("3");
    expect(partAnchor(12, "b.ii")).toBe("q12bii");
  });
});

describe("past paper drafts (SPEC §8.7)", async () => {
  const { readSection, sectionsYaml } = await import("../src/past-paper-draft");
  const section = (first: number) => `Here it is:\n\`\`\`yaml\nid: two\nname: "Section Two: Calculator-assumed"\ncalculator: true\nreadingMinutes: 10\nworkingMinutes: 100\nweight: 65\npoints: 4\nquestions:\n  - number: ${first}\n    points: 4\n    parts:\n      - id: ""\n        points: 4\n        difficulty: medium\n        skills: [spec.complex.roots]\n        key: |\n          ✔ 4 points\n\`\`\``;
  it("reads the section in a reply's fence and checks it like the build", () => {
    expect(readSection(section(2), "two", 2, ctx).errors).toEqual([]);
    expect(readSection(section(3), "two", 2, ctx).errors).toContain("question 3: expected question 2");
    expect(readSection(section(2), "one", 2, ctx).errors).toContain("id should be one");
  });
  it("asks for SCSA's criteria as printed: a double tick stays one ✔✔ item, wording and hyphens unchanged", async () => {
    const { prompt } = await import("../src/past-paper-draft");
    const text = prompt({ year: 2020, section: "one", first: 1, skills: [], example: "", format: "", diagram: "" });
    expect(text).toContain("- ✔✔ …");
    expect(text).toMatch(/Never split, merge or invent criteria/);
    expect(text).toMatch(/anti-differentiates, co-ordinate/);
  });
  it("reports YAML that doesn't parse or fit the schema instead of throwing", () => {
    expect(readSection("```yaml\nid: [\n```", "two", 2, ctx).errors[0]).toMatch(/doesn't parse/);
    expect(readSection("```yaml\nid: two\n```", "two", 2, ctx).errors.join("\n")).toMatch(/questions/);
  });
  it("writes YAML that reads back as the same paper, texts with leading spaces included", async () => {
    const { parse } = await import("yaml");
    const p = paper((x) => {
      x.sections[0]!.questions[0]!.stem = "Consider $z$:\n\n| a | b |\n|---|---|\n| 1 | 2 |\n";
      x.sections[0]!.questions[0]!.parts[0]!.key = "  indented first line\n- ✔ 1 point\n";
      x.sections[0]!.questions[0]!.parts[1]!.keyNote = "$e^3 = 20.09$";
    });
    const back = PastPaper.parse(parse(sectionsYaml(p)));
    const trim = (v: unknown) => JSON.parse(JSON.stringify(v), (_k, s) => (typeof s === "string" ? s.trimEnd() : s));
    expect(trim(back)).toEqual(trim(p));
    expect(checkPaper(back, "2025.yaml", ctx)).toEqual([]);
  });
});

describe("past paper drafts: streamed replies", async () => {
  const { readStream } = await import("../src/past-paper-draft");
  const body = (lines: string[]) => ({ body: new Response(lines.join("\n\n") + "\n\n").body });
  const chunk = (content: string) => `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}`;
  it("joins the answer and drops the model's thought summaries", async () => {
    expect(await readStream(body([chunk("<thought>**Plan**\nchecking"), chunk(" more</thought>```yaml\nid: one"), chunk("\n```"), "data: [DONE]"]))).toBe("```yaml\nid: one\n```");
  });
  it("throws when the stream is cut off, so the request is retried", async () => {
    await expect(readStream(body([chunk("```yaml\nid: one")]))).rejects.toThrow(/ended early/);
  });
});
