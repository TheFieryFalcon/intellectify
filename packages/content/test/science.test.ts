import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { deadTutorialLinks } from "../src/build.js";
import { markingMessages } from "../src/marking.js";
import type { QuestionT } from "../src/schema.js";
import { buildWith, replaceIn } from "./helpers.js";

const question = (id: string, answer: string, stem = "A question.") => `
- id: fixture.${id}
  title: "Fixture ${id}"
  skills: { primary: chem.reactions.equations }
  subsection: Balancing
  rating: 1300
  responseSkills: { precision: 1250, calculation: 1250 }
  stem: ${stem}
  parts:
    - id: a
      answer: ${answer}
  solution: A solution.
`;

describe("science answer keys", () => {
  it("must balance, be in lowest terms and write organic salts metal last", () => {
    const { errors } = buildWith((d) =>
      writeFileSync(
        join(d, "questions/chemistry/unit1/zz-fixture.yaml"),
        [
          question("good", '{ type: chemical-equation, key: "2H2 + O2 -> 2H2O" }'),
          question("unbalanced", '{ type: chemical-equation, key: "H2 + O2 -> H2O" }'),
          question("doubled", '{ type: chemical-equation, key: "4H2 + 2O2 -> 4H2O" }'),
          question("salt", '{ type: formula, key: "NaCH3COO" }'),
          question("stateless", '{ type: chemical-equation, key: "2H2 + O2 -> 2H2O", states: true }'),
          question("figures", "{ type: numeric, key: '1.5', sigFigs: 2, workOutSigFigs: true }"),
          question("unit", "{ type: numeric, key: '1.5', sigFigs: 2, unit: blobs, anyUnit: true }"),
        ].join(""),
      ),
    );
    const of = (id: string) => errors.filter((e) => e.includes(`fixture.${id})`)).join("\n");
    expect(of("good")).toBe("");
    expect(of("unbalanced")).toMatch(/isn't balanced: O/);
    expect(of("doubled")).toMatch(/lowest whole numbers/);
    expect(of("salt")).toMatch(/metal last/);
    expect(of("stateless")).toMatch(/state symbol on every species/);
    expect(of("figures")).toMatch(/appropriate number of significant figures/);
    expect(of("unit")).toMatch(/a unit the checker can convert, not blobs/);
  });
});

describe("science inquiry skills (SPEC §3)", () => {
  it("cover inquiry points in place of dot points, and count for their weight", () => {
    const { bundles, errors } = buildWith(() => {});
    expect(errors).toEqual([]);
    const skill = bundles.find((b) => b.course.id === "physics")!.course.units[0]!.sections[0]!.skills[0]!;
    expect(skill).toMatchObject({ id: "phys.motion.uncertainty", dotPoints: [], inquiryPoints: 5, weight: 5 });
  });
  it("a skill with neither is an error", () => {
    const { errors } = buildWith((d) => replaceIn(join(d, "curriculum/physics/y11-2026.yaml"), "            inquiryPoints: 5\n", ""));
    expect(errors.join("\n")).toMatch(/needs dot points, or inquiryPoints/);
  });
});

describe("tutorial links", () => {
  it("finds a link to a tutorial that isn't written", () => {
    const text = "See [the mole](/chemistry/learn/chem.reactions.mole) and [equations](/chemistry/learn/chem.reactions.equations).";
    expect(deadTutorialLinks(text, new Set(["chemistry/chem.reactions.equations"]))).toEqual(["links to a tutorial that isn't written: chem.reactions.mole"]);
  });
});

describe("the science marker", () => {
  const system = (skill: string) => markingMessages({ skills: { primary: skill, secondary: [] }, stem: "", solution: "", parts: [] } as unknown as QuestionT, {})[0]!.content;
  it("holds each course to its own rules", () => {
    expect(system("chem.redox.titrations")).toMatch(/senior chemistry examiner[\s\S]*clear subject/);
    expect(system("phys.motion.vectors")).toMatch(/senior physics examiner[\s\S]*need a direction/);
    expect(system("spec.proof.logic")).not.toMatch(/Terminology is marked/);
  });
});

describe("drawings", () => {
  const errorsOf = (...qs: string[]) => buildWith((d) => writeFileSync(join(d, "questions/chemistry/unit1/zz-fixture.yaml"), qs.join("\n"))).errors.join("\n");
  it("rejects a structure key that can't be drawn", () => {
    const e = errorsOf(
      question("good", "{ type: structure, key: 'CC(=O)O' }"),
      question("open", "{ type: structure, key: 'CC(' }"),
      question("odd", "{ type: structure, key: '[N]=O', lonePairs: true }"),
      question("sides", "{ type: structure, key: 'CC=C', geometry: cis }"),
    );
    expect(e).not.toContain("fixture.good");
    for (const id of ["open", "odd", "sides"]) expect(e).toContain(`fixture.${id}`);
  });
  it("allows a sketch only on a written part", () => {
    expect(errorsOf(question("sketch", "{ type: numeric, key: 1 }\n      drawing: true"))).toContain("can be a `drawing`");
  });
  it("tells the marker what a described drawing is", () => {
    const q = { id: "x", skills: { primary: "chem.redox.galvanic-cells", secondary: [] }, stem: "Draw a cell.", solution: "", parts: [{ id: "a", rubric: { criteria: [{ id: "c", description: "Draws it", points: 1, dimension: "clarity" }] } }] } as unknown as QuestionT;
    expect(markingMessages(q, { a: "[Drawing: a cell]" })[0]!.content).toContain("[Drawing: …]");
  });
});
