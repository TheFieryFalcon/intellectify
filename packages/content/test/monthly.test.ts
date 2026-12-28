import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContent, centralHours, generateKeyPair, monthEnd, open, readEnvelope, seal, secretErrors } from "../src/index.js";

const contentDir = resolve(__dirname, "../../../content");
const DEC_2026 = Date.UTC(2026, 11, 5);

/** The real content plus one monthly fixture, built as of `now`. */
function buildWithMonthly(file: string, yaml: string, now = DEC_2026) {
  const dir = mkdtempSync(join(tmpdir(), "content-"));
  cpSync(contentDir, dir, { recursive: true });
  writeFileSync(join(dir, "monthly/specialist", file), yaml);
  return buildContent(dir, now).errors.filter((e) => e.includes(`monthly/specialist/${file}`));
}

const milestones = ["a", "b", "c", "d", "e"].map((id) => `  - { id: ${id}, name: Step ${id.toUpperCase()}, points: 2, dimension: proof }`).join("\n");
const secret = { criteria: { a: "x", b: "x", c: "x", d: "x", e: "x" }, solution: "S", estimate: [{ step: "all", hours: [6, 8] as [number, number] }] };
const problem = (month: string, year: 11 | 12, dots: string, extra = "") => `
id: spec.monthly.${month}-y${year}
month: ${month}
yearGroup: ${year}
title: Fixture Monthly Problem
skills: { primary: spec.combinatorics.combinations }
dotPoints: [${dots}]
rating: 2050
responseSkills: { proof: 2040 }
stem: Show that it holds.
milestones:
${milestones}
${extra || "sealed: eyJ2IjoxLCJlcGsiOnsieCI6ImEiLCJ5IjoiYiJ9LCJpdiI6ImMiLCJjdCI6ImQifQ=="}
`;

describe("sealing", () => {
  it("opens with the private key and the same problem ID only", async () => {
    const { publicJwk, privateJwk } = await generateKeyPair();
    const sealed = await seal("the solution", publicJwk, "spec.monthly.2026-12-y11");
    expect(readEnvelope(sealed)).not.toBeNull();
    expect(sealed).not.toContain("solution");
    expect(await open(sealed, privateJwk, "spec.monthly.2026-12-y11")).toBe("the solution");
    await expect(open(sealed, privateJwk, "spec.monthly.2027-01-y11")).rejects.toThrow(/can't open/);
    const other = await generateKeyPair();
    await expect(open(sealed, other.privateJwk, "spec.monthly.2026-12-y11")).rejects.toThrow(/can't open/);
  });
});

describe("monthly problems", () => {
  it("the real December 2026 Year 11 problem builds, sealed", () => {
    const result = buildContent(contentDir, DEC_2026);
    expect(result.errors).toEqual([]);
    const spec = result.bundles.find((b) => b.course.id === "specialist")!;
    expect(spec.course.monthly).toContainEqual(expect.objectContaining({ month: "2026-12", yearGroup: 11 }));
    const raw = readFileSync(join(contentDir, "monthly/specialist/2026-12-y11.yaml"), "utf8");
    expect(raw).toMatch(/^sealed: /m);
    expect(raw).not.toMatch(/^(revealed|secret|criteria|solution):/m);
  });

  it("January 2027 has a sealed problem for both year groups of every course", () => {
    const result = buildContent(contentDir, DEC_2026);
    for (const id of ["specialist", "methods", "chemistry", "physics"]) {
      const { course } = result.bundles.find((b) => b.course.id === id)!;
      expect(course.monthly!.filter((e) => e.month === "2027-01").map((e) => e.yearGroup), id).toEqual([11, 12]);
      for (const y of [11, 12]) expect(readFileSync(join(contentDir, `monthly/${id}/2027-01-y${y}.yaml`), "utf8")).not.toMatch(/^(revealed|secret|criteria|solution|estimate):/m);
    }
  });

  it("a month whose scope is Year 10 names that content instead of dot points", () => {
    const jan = (dots: string, more = "", skill = "spec.combinatorics.combinations") =>
      buildWithMonthly("2027-01-y11.yaml", problem("2027-01", 11, dots).replace("spec.combinatorics.combinations", skill) + more);
    expect(jan("", "year10: [Parabolas]\n")).toEqual([]);
    expect(jan("")).toEqual([expect.stringMatching(/list the Year 10 content/)]);
    expect(jan("1.2.7", "year10: [Parabolas]\n")).toEqual([expect.stringMatching(/can't rely on dot points/)]);
    expect(jan("", "year10: [Parabolas]\n", "spec.matrices.arithmetic")).toEqual([expect.stringMatching(/beyond the month's scope/)]);
    expect(buildWithMonthly("2026-12-y11.yaml", problem("2026-12", 11, ""))).toEqual([expect.stringMatching(/list the dot points/)]);
    expect(buildWithMonthly("2026-12-y11.yaml", `${problem("2026-12", 11, "1.2.7")}year10: [Parabolas]\n`)).toEqual([expect.stringMatching(/only for a month whose scope is Year 10/)]);
  });

  it("accepts Unit 2 for Year 11 in December, but not in August", () => {
    expect(buildWithMonthly("2026-12-y11.yaml", problem("2026-12", 11, "1.2.7, 2.2.1"))).toEqual([]);
    expect(buildWithMonthly("2026-08-y11.yaml", problem("2026-08", 11, "1.2.7, 2.2.1"))).toEqual([expect.stringMatching(/2\.2\.1 is beyond the month's scope \(up to Unit 1\)/)]);
  });

  it("refuses a Year 12 problem in December", () => {
    const errors = buildWithMonthly("2026-12-y12.yaml", problem("2026-12", 12, "1.2.7"));
    expect(errors).toEqual([expect.stringMatching(/Year 12 has no monthly problem in 2026-12/)]);
  });

  it("refuses a solution in the open before the month ends", () => {
    const revealed = `revealed: ${JSON.stringify(secret)}`;
    expect(buildWithMonthly("2026-12-y11.yaml", problem("2026-12", 11, "1.2.7", revealed))).toEqual([expect.stringMatching(/in the open before 2026-12 has ended/)]);
    expect(buildWithMonthly("2026-12-y11.yaml", problem("2026-12", 11, "1.2.7", revealed), monthEnd("2026-12"))).toEqual([]);
  });

  it("refuses a sealed part that isn't one, and a misnamed file", () => {
    expect(buildWithMonthly("2026-12-y11.yaml", problem("2026-12", 11, "1.2.7", "sealed: the solution in plain text"))).toEqual([expect.stringMatching(/isn't a sealed part/)]);
    expect(buildWithMonthly("december.yaml", problem("2026-12", 11, "1.2.7"))).toEqual([expect.stringMatching(/belongs in 2026-12-y11\.yaml/)]);
  });

  it("checks the time standard and the criteria", () => {
    const p = { yearGroup: 11 as const, milestones: ["a", "b", "c", "d", "e"].map((id) => ({ id, name: id, points: 2, dimension: "proof" })) };
    expect(centralHours(secret.estimate)).toBe(7);
    expect(secretErrors("specialist", p, secret)).toEqual([]);
    expect(secretErrors("specialist", p, { ...secret, estimate: [{ step: "all", hours: [10, 16] }] })).toEqual([expect.stringMatching(/13 hours is outside the Year 11 time standard of 5–10 hours/)]);
    expect(secretErrors("methods", p, secret)).toEqual([expect.stringMatching(/7 hours is outside the Year 11 time standard of 3–6 hours/)]);
    expect(secretErrors("specialist", p, { ...secret, criteria: { a: "x", b: "x", c: "x", d: "x", f: "x" } })).toEqual(["milestone e has no criterion", "criterion f isn't a milestone"]);
  });
});
