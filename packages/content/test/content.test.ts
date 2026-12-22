import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContent, fillTemplate } from "../src/index.js";
import { buildWith, contentDir, replaceIn } from "./helpers.js";

describe("real content", () => {
  const result = buildContent(contentDir);

  it("builds without errors", () => {
    expect(result.errors).toEqual([]);
  });

  it("puts Years 11 and 12 in one Specialist map", () => {
    const course = result.bundles.find((b) => b.course.id === "specialist")!.course;
    expect(course.units.map((u) => [u.number, u.year])).toEqual([[1, 11], [2, 11], [3, 12], [4, 12]]);
    expect(course.units.flatMap((u) => u.sections.flatMap((s) => s.skills))).toHaveLength(69);
  });

  it("orders the courses, and puts Years 11 and 12 in one Methods map (SPEC §2.2)", () => {
    expect(result.bundles.map((b) => b.course.id)).toEqual(["specialist", "methods", "chemistry", "physics"]);
    const course = result.bundles.find((b) => b.course.id === "methods")!.course;
    expect(course.units.map((u) => [u.number, u.year])).toEqual([[1, 11], [2, 11], [3, 12], [4, 12]]);
    expect(course.units.flatMap((u) => u.sections.flatMap((s) => s.skills)).every((k) => k.id.startsWith("meth."))).toBe(true);
  });

  it("catches a link to a Methods dot point that doesn't exist (SPEC §3)", () => {
    const r = buildWith((d) => replaceIn(join(d, "curriculum/specialist/y11-2026.yaml"), 'dotPoints: ["1.1.3"], note:', 'dotPoints: ["1.1.30"], note:'));
    expect(r.errors.join("\n")).toMatch(/spec\.combinatorics\.pascal: methods y11-2026 has no dot point 1\.1\.30/);
  });

  it("maps Year 12 review dot points onto the Year 11 skill", () => {
    const skills = result.bundles[0]!.course.units.flatMap((u) => u.sections.flatMap((s) => s.skills));
    const cartesian = skills.find((s) => s.id === "spec.real-complex.complex-arithmetic")!;
    expect(cartesian.reviewDotPoints).toEqual(["3.1.1", "3.1.2", "3.1.3"]);
    expect(cartesian.weight).toBe(7);
  });
});

describe("templates", () => {
  it("fills placeholders through nested values", () => {
    expect(fillTemplate({ s: "{{a}} and {{ b }}", k: ["{{a}}"] }, { a: 1, b: "x" })).toEqual({ s: "1 and x", k: ["1"] });
  });
});

describe("question titles", () => {
  it("every real question has one", () => {
    const r = buildWith(() => {});
    expect(r.errors.filter((e) => e.includes("title"))).toEqual([]);
  });
});

describe("economy content (SPEC §13)", () => {
  const real = buildContent(contentDir);

  it("loads every era's cards and the economy values", () => {
    expect(real.economy?.config.theorems).toHaveLength(11);
    expect(real.economy?.config.axioms.list).toHaveLength(18);
    expect(new Set(real.economy?.cards.map((c) => c.era)).size).toBe(7);
  });

  it("gives every Tanzanite-and-up achievement a unique title, and no lower tier one", () => {
    const high = real.achievements.filter((a) => ["tanzanite", "vibranium", "solarium", "antimatter"].includes(a.tier));
    expect(high.every((a) => a.title)).toBe(true);
    expect(new Set(high.map((a) => a.title)).size).toBe(high.length);
  });

  it("catches a missing title, a duplicate title and a title on a lower tier", () => {
    const path = (d: string) => join(d, "achievements.yaml");
    expect(buildWith((d) => replaceIn(path(d), "  title: Keystone\n", "")).errors.join("\n")).toMatch(/T1 \(tanzanite\) needs a title/);
    expect(buildWith((d) => replaceIn(path(d), "title: Myriad", "title: Keystone")).errors.join("\n")).toMatch(/titles must be unique: Keystone/);
    expect(buildWith((d) => replaceIn(path(d), "  name: Groundwork\n", "  name: Groundwork\n  title: Bedrock\n")).errors.join("\n")).toMatch(/P1 \(platinum\) can't have a title/);
  });

  it("catches a card outside its era, an unknown related skill and falling Axiom thresholds", () => {
    expect(buildWith((d) => replaceIn(join(d, "cards/antiquity.yaml"), "work: -530", "work: 1530")).errors.join("\n")).toMatch(/pythagoras: major work in 1530 is outside antiquity/);
    expect(buildWith((d) => replaceIn(join(d, "cards/antiquity.yaml"), "related: [spec.real-complex.rational-irrational]", "related: [spec.nope]")).errors.join("\n")).toMatch(/unknown skill spec.nope/);
    expect(buildWith((d) => replaceIn(join(d, "economy.yaml"), "      at: 20000\n", "      at: 2000\n")).errors.join("\n")).toMatch(/Regularity: threshold must be above/);
  });
});

describe("question counts (SPEC §16.5b)", () => {
  it("makes a course public at 100 questions (SPEC §2.2)", async () => {
    const { isPublic } = await import("../src/question-index.js");
    expect(isPublic({ practice: 90, sectionQuiz: 9, unitQuiz: 0, challenge: 0 })).toBe(false);
    expect(isPublic({ practice: 90, sectionQuiz: 10, unitQuiz: 0, challenge: 0 })).toBe(true);
  });

  it("counts practice, section quiz, unit quiz and Challenge questions separately", async () => {
    const { questionCounts } = await import("../src/question-index.js");
    const q = (n: number) => new Array(n).fill({});
    expect(
      questionCounts({ a: q(3), b: q(2) }, { s1: { sectionQuiz: q(4), challenge: q(1) }, s2: { sectionQuiz: q(2), challenge: q(5) } }, { "1": { unitQuiz: q(7) } }),
    ).toEqual({ practice: 5, sectionQuiz: 6, unitQuiz: 7, challenge: 6 });
  });
  it("covers every pool of the real content", async () => {
    const { questionCounts } = await import("../src/question-index.js");
    const b = buildContent(contentDir).bundles.find((x) => x.course.id === "specialist")!;
    const c = questionCounts(b.questions, b.sectionReviews, b.unitReviews);
    for (const n of Object.values(c)) expect(n).toBeGreaterThan(0);
  });
});
