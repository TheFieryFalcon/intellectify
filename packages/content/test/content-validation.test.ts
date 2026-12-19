import { rmSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildWith, fixture, projectionQuestion, replaceIn } from "./helpers.js";

// Split from content.test.ts so the slow build-per-test checks run in parallel files.
describe("validation catches bad content: curriculum, keys and tutorials", () => {
  const y11 = (d: string) => join(d, "curriculum/specialist/y11-2026.yaml");

  it("an uncovered dot point", () => {
    const r = buildWith((d) => replaceIn(y11(d), 'dotPoints: ["1.2.6"]', 'dotPoints: ["1.2.1"]'));
    expect(r.errors.join("\n")).toMatch(/not covered: 1\.2\.6/);
    expect(r.errors.join("\n")).toMatch(/more than once: 1\.2\.1/);
  });

  it("a prerequisite cycle", () => {
    const r = buildWith((d) => replaceIn(y11(d), "prereqs: []\n\n          - id: spec.geometry.proof-methods", "prereqs: [spec.geometry.circle-problems]\n\n          - id: spec.geometry.proof-methods"));
    expect(r.errors.join("\n")).toMatch(/cycle/);
  });

  it("a prerequisite in a later unit", () => {
    const r = buildWith((d) => replaceIn(y11(d), "prereqs: [spec.geometry.logic]\n\n          - id: spec.geometry.circle-angles", "prereqs: [spec.complex.roots]\n\n          - id: spec.geometry.circle-angles"));
    expect(r.errors.join("\n")).toMatch(/later unit/);
  });

  it("an answer key that fails its own checker", () => {
    expect(buildWith((d) => fixture(d, projectionQuestion("['\\frac{12}{5}', '\\frac{16}{5}']"))).errors).toEqual([]);
    const r = buildWith((d) => fixture(d, projectionQuestion("['2.4', '3.2']")));
    expect(r.errors.join("\n")).toMatch(/vector-projection.*fails its own check/);
  });

  it("a skill with practice questions but no tutorial (SPEC §3.1)", () => {
    const r = buildWith((d) => rmSync(join(d, "tutorials/specialist/spec.vectors-2d.projection.md")));
    expect(r.errors.join("\n")).toMatch(/spec\.vectors-2d\.projection: no tutorial \(it has \d+ practice questions\)/);
    // A skill with no practice questions yet only warns. Make one here rather than rely on an unbuilt skill existing.
    const empty = buildWith((d) => {
      rmSync(join(d, "tutorials/specialist/spec.inference.population-intervals.md"));
      rmSync(join(d, "questions/specialist/unit4/inference/population-intervals.yaml"));
    });
    expect(empty.warnings.join("\n")).toMatch(/^spec\.inference\.population-intervals: no tutorial$/m);
    expect(empty.errors.join("\n")).not.toMatch(/no tutorial/);
  });

  it("a tutorial that states its prerequisites in the body (SPEC §3.1)", () => {
    const path = (d: string) => join(d, "tutorials/specialist/spec.vectors-2d.projection.md");
    const r = buildWith((d) => replaceIn(path(d), "## Key ideas\n\n", "## Key ideas\n\nThis tutorial uses [vectors](/specialist/learn/spec.vectors-2d.geometric).\n\n"));
    expect(r.errors.join("\n")).toMatch(/spec\.vectors-2d\.projection\.md.*"This tutorial…" talks about the tutorial or its prerequisites/);
  });

  it("an unknown skill on a question", () => {
    const r = buildWith((d) => fixture(d, projectionQuestion("['\\frac{12}{5}', '\\frac{16}{5}']", "spec.geometry.nope")));
    expect(r.errors.join("\n")).toMatch(/unknown skill spec\.geometry\.nope/);
  });
});
