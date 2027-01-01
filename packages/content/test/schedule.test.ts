import { cpSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { dateOfDay } from "@intellectify/engine";
import { describe, expect, it } from "vitest";
import { buildContent, inOrderSchedule, taughtSkills } from "../src/index.js";

const skill = (id: string, unit: number, n: number) => ({ id, name: `Skill ${id}`, unit, dotPoints: Array.from({ length: n }, (_, i) => `${unit}.1.${id}${i}`) });

describe("a course taught in syllabus order", () => {
  it("spreads each unit over its 15 school weeks, then revises", () => {
    // No calendar file: 2027's terms are 10 weeks, so school week 16 is Term 2 Week 6 (order 18).
    const s = inOrderSchedule([skill("a", 1, 1), skill("b", 1, 1), skill("c", 1, 1), skill("d", 2, 1)], 11, 2027, []);
    expect(s.blocks.map((b) => [b.from, b.to, b.skills])).toEqual([
      [1, 5, ["a"]],
      [6, 10, ["b"]],
      [13, 17, ["c"]],
      [18, 34, ["d"]],
      [37, 48, ["a", "b", "c", "d"]],
    ]);
  });
  it("joins skills that start in the same week", () => {
    const s = inOrderSchedule([skill("a", 1, 0), skill("b", 1, 1), skill("c", 1, 1)], 11, 2027, []);
    expect(s.blocks[0]).toMatchObject({ from: 1, name: "Skill a; Skill b", skills: ["a", "b"] });
  });
});

describe("the real outlines", () => {
  // Without the questions and tutorials, which outlines don't use and which take many seconds to read.
  const contentDir = resolve(__dirname, "../../../content");
  const dir = mkdtempSync(join(tmpdir(), "content-"));
  cpSync(contentDir, dir, { recursive: true, filter: (f) => !["questions", "tutorials"].some((d) => f === join(contentDir, d)) });
  const { bundles, errors } = buildContent(dir, Date.UTC(2026, 11, 28));
  const taught = (id: string, day: string, year: 11 | 12 = 11) => {
    const { course } = bundles.find((b) => b.course.id === id)!;
    return taughtSkills(course.schedules, year, dateOfDay(day), course.calendars ?? []);
  };
  it("teach Methods combinations by March, but conditional probability only at the end of Term 2", () => {
    expect(errors.filter((e) => e.startsWith("schedules/"))).toEqual([]);
    expect(taught("methods", "2027-03-01")).toContain("meth.probability.combinations");
    expect(taught("methods", "2027-06-01")).not.toContain("meth.probability.conditional");
    expect(taught("methods", "2027-07-19")).toContain("meth.probability.conditional");
  });
  it("teach Chemistry and Physics in order", () => {
    expect(taught("chemistry", "2027-03-01")).toContain("chem.atoms.relative-atomic-mass");
    expect(taught("chemistry", "2027-03-01")).not.toContain("chem.materials.ionic-bonding");
    expect([...taught("physics", "2027-03-01")!]).toEqual(["phys.motion.uncertainty", "phys.motion.vectors", "phys.motion.displacement-velocity", "phys.motion.uniform-acceleration", "phys.motion.motion-graphs"]);
    expect(taught("physics", "2027-03-01", 12)!.size).toBeGreaterThan(0);
  });
});
