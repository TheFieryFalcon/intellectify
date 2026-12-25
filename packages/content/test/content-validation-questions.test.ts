import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildWith, fixture, projectionQuestion, replaceIn } from "./helpers.js";

// Split from content.test.ts so the slow build-per-test checks run in parallel files.
describe("validation catches bad content: questions and reviews", () => {
  const y12 = (d: string) => join(d, "curriculum/specialist/y12-2025.yaml");

  it("response skills that break the tagging rules", () => {
    const key = "['\\frac{12}{5}', '\\frac{16}{5}']";
    expect(buildWith((d) => fixture(d, projectionQuestion(key, undefined, "{}"))).errors.join("\n")).toMatch(/no response skills/);
    expect(buildWith((d) => fixture(d, projectionQuestion(key, undefined, "{ reading: 1250 }"))).errors.join("\n")).toMatch(/computed answer exercises calculation/);
    expect(buildWith((d) => fixture(d, projectionQuestion(key, undefined, "{ calculation: 1250, guessing: 1200 }"))).errors.join("\n")).toMatch(/unknown response skill guessing/);
  });

  it("every question names one of its skill's subsections", () => {
    const key = "['\\frac{12}{5}', '\\frac{16}{5}']";
    const errs = (yaml: string) => buildWith((d) => fixture(d, yaml)).errors.join("\n");
    expect(errs(projectionQuestion(key).replace("  subsection: Vector projection\n", ""))).toMatch(/no subsection \(one of: Scalar projection; Vector projection; Distance to a line\)/);
    expect(errs(projectionQuestion(key).replace("subsection: Vector projection", "subsection: Projections"))).toMatch(/subsection "Projections" isn't one of/);
  });

  it("routes review-pool questions out of practice, and keeps Challenges at Tier 4–5", () => {
    const key = "['\\frac{12}{5}', '\\frac{16}{5}']";
    const pooled = (pool: string) => projectionQuestion(key).replace("  rating: 1300\n", `  rating: 1300\n  pool: ${pool}\n`);
    const r = buildWith((d) => fixture(d, pooled("section-quiz")));
    expect(r.errors).toEqual([]);
    const b = r.bundles[0]!;
    expect((b.questions["spec.vectors-2d.projection"] ?? []).some((q) => q.id === "fixture.vector-projection")).toBe(false);
    expect(b.sectionReviews["vectors-2d"]!.sectionQuiz.map((q) => q.id)).toContain("fixture.vector-projection");
    expect(buildWith((d) => fixture(d, pooled("unit-quiz"))).bundles[0]!.unitReviews[1]!.unitQuiz.map((q) => q.id)).toContain("fixture.vector-projection");
    expect(buildWith((d) => fixture(d, pooled("challenge"))).errors.join("\n")).toMatch(/Section Challenge problems are Tier 4–5/);
  });

  it("later-unit content: in any pool, a later unit, never Year 11 → Year 12, and marked when a secondary skill needs it", () => {
    const key = "['\\frac{12}{5}', '\\frac{16}{5}']";
    // One question per case in one file, so the whole course is built once.
    const q = (id: string, pool: string, rating: number, sections: string, secondary = "") =>
      projectionQuestion(key)
        .replace("fixture.vector-projection", `fixture.${id}`)
        .replace("Fixture Projection", `Fixture ${id}`)
        .replace("  rating: 1300\n", `  rating: ${rating}\n  pool: ${pool}\n${sections && `  requires: [${sections}]\n`}`)
        .replace("{ primary: spec.vectors-2d.projection }", `{ primary: spec.vectors-2d.projection${secondary && `, secondary: [${secondary}]`} }`)
        .replace("{ calculation: 1250 }", secondary ? "{ calculation: 1250, synthesis: 1300 }" : "{ calculation: 1250 }");
    const errors = buildWith((d) =>
      fixture(
        d,
        [
          q("fine", "practice", 1300, "matrices", "spec.matrices.arithmetic"),
          q("unmarked", "practice", 1300, "", "spec.matrices.arithmetic"),
          q("year-12", "challenge", 1600, "complex"),
          q("same-unit", "challenge", 1600, "combinatorics"),
          q("unknown", "challenge", 1600, "nowhere"),
        ].join(""),
      ),
    ).errors;
    const errs = (id: string) => errors.filter((e) => e.includes(`fixture.${id}`)).join("\n");
    expect(errs("fine")).toBe("");
    expect(errs("unmarked")).toMatch(/is in a later unit, so the question needs requires: \[matrices\]/);
    expect(errs("year-12")).toMatch(/a Year 11 question can't require Year 12 content/);
    expect(errs("same-unit")).toMatch(/isn't in a later unit/);
    expect(errs("unknown")).toMatch(/requires unknown section nowhere/);
  });

  it("part ratings: the question's rating is its hardest part's", () => {
    const key = "['\\frac{12}{5}', '\\frac{16}{5}']";
    const withPartRating = (r: number) => projectionQuestion(key).replace("      answer:", `      rating: ${r}\n      answer:`);
    expect(buildWith((d) => fixture(d, withPartRating(1300))).errors).toEqual([]);
    expect(buildWith((d) => fixture(d, withPartRating(1500))).errors.join("\n")).toMatch(/must equal its hardest part's|rated above the question/);
  });

  it("a review mapping to a missing skill", () => {
    const r = buildWith((d) => replaceIn(y12(d), "skill: spec.real-complex.complex-arithmetic", "skill: spec.real-complex.missing"));
    expect(r.errors.join("\n")).toMatch(/unknown skill spec\.real-complex\.missing/);
  });
});
