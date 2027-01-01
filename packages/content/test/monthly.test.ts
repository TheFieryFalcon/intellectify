import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContent, centralHours, generateKeyPair, monthEnd, open, readEnvelope, seal, secretErrors } from "../src/index.js";

const contentDir = resolve(__dirname, "../../../content");
const DEC_2026 = Date.UTC(2026, 11, 5);

/** The real build, once for the whole file: it reads every question, which takes many seconds. */
let built: ReturnType<typeof buildContent> | undefined;
const real = () => (built ??= buildContent(contentDir, DEC_2026));

/**
 * The real content plus one monthly fixture, built as of `now`. The questions and tutorials are left out: a
 * monthly problem's checks don't read them, and enough full builds in a row block the test worker until
 * Vitest gives up on it ("Timeout calling onTaskUpdate").
 */
function buildWithMonthly(file: string, yaml: string, now = DEC_2026) {
  const dir = mkdtempSync(join(tmpdir(), "content-"));
  cpSync(contentDir, dir, { recursive: true, filter: (f) => !["questions", "tutorials"].some((d) => f === join(contentDir, d)) });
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
    const result = real();
    expect(result.errors).toEqual([]);
    const spec = result.bundles.find((b) => b.course.id === "specialist")!;
    expect(spec.course.monthly).toContainEqual(expect.objectContaining({ month: "2026-12", yearGroup: 11 }));
    const raw = readFileSync(join(contentDir, "monthly/specialist/2026-12-y11.yaml"), "utf8");
    expect(raw).toMatch(/^sealed: /m);
    expect(raw).not.toMatch(/^(revealed|secret|criteria|solution):/m);
  });

  it("every course has a sealed Year 12 problem for January 2027 and Year 11 problem for March 2027", () => {
    const result = real();
    for (const id of ["specialist", "methods", "chemistry", "physics"]) {
      const { course } = result.bundles.find((b) => b.course.id === id)!;
      for (const [month, y] of [["2027-01", 12], ["2027-03", 11]] as const) {
        expect(course.monthly, id).toContainEqual(expect.objectContaining({ month, yearGroup: y }));
        expect(readFileSync(join(contentDir, `monthly/${id}/${month}-y${y}.yaml`), "utf8")).not.toMatch(/^(revealed|secret|criteria|solution|estimate):/m);
      }
    }
  });

  it("refuses a Year 11 problem before March, then allows only what's been taught", () => {
    const y11 = (month: string, dots: string, skill: string) => buildWithMonthly(`${month}-y11.yaml`, problem(month, 11, dots).replace("spec.combinatorics.combinations", skill));
    expect(y11("2027-01", "1.1.2", "spec.geometry.proof-methods")).toContainEqual(expect.stringMatching(/Year 11 has no monthly problem in 2027-01/));
    expect(y11("2027-03", "1.1.2, 1.3.1", "spec.geometry.proof-methods")).toEqual([]);
    // Circle properties come later in the course outline than the first of March.
    expect(y11("2027-03", "1.1.6", "spec.geometry.circle-angles")).toEqual([
      expect.stringMatching(/dot point 1\.1\.6 isn't taught by 2027-03-01/),
      expect.stringMatching(/skill spec\.geometry\.circle-angles isn't taught by 2027-03-01/),
    ]);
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
