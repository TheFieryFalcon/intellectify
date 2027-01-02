import { describe, expect, it } from "vitest";
// @ts-expect-error plain ES module without types
import { planChecks } from "./checks-plan.mjs";

const ids = (paths: string[], opts?: { all?: boolean }) => planChecks(paths, opts).steps.map((s: { id: string }) => s.id);

describe("planChecks", () => {
  it("checks new questions with the content build and SymPy, nothing else", () => {
    expect(ids(["content/questions/specialist/unit2/trigonometry/reciprocal.yaml"])).toEqual(["content", "verify"]);
  });

  it("runs SymPy over only the changed question files, unless the checking code changed too", () => {
    const verify = (paths: string[]) => planChecks(paths).steps.find((s: { id: string }) => s.id === "verify")?.cmd;
    const a = "content/questions/specialist/unit2/trigonometry/reciprocal.yaml";
    const b = "content/questions/specialist/unit3/complex/loci.yaml";
    expect(verify([a, b])).toBe(`pnpm verify '${a}' '${b}'`);
    expect(verify([a, "scripts/verify_questions.py"])).toBe("pnpm verify");
        expect(planChecks([a], { all: true }).steps.find((s: { id: string }) => s.id === "verify")?.cmd).toBe("pnpm verify");
  });

  it("never runs SymPy for infrastructure", () => {
    expect(ids([".github/workflows/ci.yml"])).toEqual([]);
    expect(ids(["wrangler.jsonc"])).toEqual(["typecheck:worker", "tests", "content", "build"]);
    expect(ids(["pnpm-lock.yaml"])).not.toContain("verify");
  });

  it("checks docs only for the SPEC's table of contents", () => {
    expect(ids(["README.md", "CLAUDE.md", ".claude/hooks/session-start.sh"])).toEqual([]);
    const spec = planChecks(["docs/SPEC.md"]);
    expect(spec.steps.map((s: { id: string }) => s.id)).toEqual(["toc"]);
    expect(spec.install).toBe(false);
    expect(spec.python).toBe(true);
  });

  it("runs a package's checks for everything that imports it", () => {
    const plan = planChecks(["packages/engine/src/rating.ts"]);
    expect(plan.steps.map((s: { id: string }) => s.id)).toEqual(["sync", "typecheck:engine", "typecheck:content", "typecheck:web", "typecheck:worker", "tests", "content", "build"]);
    expect(plan.steps.find((s: { id: string }) => s.id === "tests").cmd).toBe("pnpm exec vitest run packages/engine/test packages/content/test apps/web/src worker");
  });

  it("checks the game package when it or its prototype changes", () => {
    const plan = ["sync", "typecheck:game", "typecheck:web", "tests", "content", "build"];
    expect(ids(["packages/game/src/resolve.ts"])).toEqual(plan);
    expect(ids(["scripts/frontline_play.py"])).toEqual(plan);
  });

  it("checks the web app when the game manual changes", () => {
    expect(ids(["content/change-of-state/manual/battles.md"])).toEqual(["sync", "typecheck:web", "tests", "content", "build"]);
  });

  it("checks the game and the web app when a map changes", () => {
    for (const f of ["maps/strait.json", "names.json"]) expect(ids([`content/change-of-state/${f}`]), f).toEqual(["sync", "typecheck:game", "typecheck:web", "tests", "content", "build"]);
  });

  it("re-runs SymPy when the code that checks answers changes", () => {
    expect(ids(["packages/checker/src/check.ts"])).toContain("verify");
    expect(ids(["scripts/verify_questions.py"])).toEqual(["content", "verify"]);
    expect(ids(["packages/content/src/build.ts"])).not.toContain("verify");
  });

  it("keeps web changes to the web app", () => {
    expect(ids(["apps/web/src/lib/practice.ts"])).toEqual(["sync", "typecheck:web", "tests", "content", "build"]);
  });

  it("runs the card checks and the real-content tests when the curriculum changes", () => {
    expect(ids(["content/curriculum/specialist/y11-2026.yaml"])).toEqual(["tests", "content", "cards"]);
  });

  it("runs everything for a path with no rule", () => {
    const plan = planChecks(["mystery/file.txt"]);
    expect(plan.unknown).toEqual(["mystery/file.txt"]);
    expect(plan.steps.map((s: { id: string }) => s.id)).toEqual(expect.arrayContaining(["verify", "build", "typecheck:web", "toc", "cards"]));
    expect(ids([], { all: true })).toEqual(planChecks(["mystery/file.txt"]).steps.map((s: { id: string }) => s.id));
  });
});
