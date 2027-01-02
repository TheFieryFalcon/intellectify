import { describe, expect, it } from "vitest";
import type { QuestionIndexEntry } from "$lib/content";
import { fullGame, supplyOf, switchScope, type Scope, type Ticked } from "./lobby";

const q = (over: Partial<QuestionIndexEntry>): QuestionIndexEntry => ({ kind: "auto", pool: "practice", tier: 1, unit: 1, section: "vectors", ...over }) as QuestionIndexEntry;
describe("a lobby's question supply", () => {
  const index = [q({}), q({ tier: 4, unit: 2, section: "proof" }), q({ tier: 5 }), q({ kind: "written" }), q({ pool: "challenge" })];
  it("counts auto-marked practice questions of Tier 1 to 4", () => expect(supplyOf(index, { course: "x", by: "course", picks: [] })).toEqual({ 1: 1, 2: 0, 3: 0, 4: 1 }));
  it("keeps to the units or sections picked", () => {
    expect(supplyOf(index, { course: "x", by: "units", picks: ["2"] })).toEqual({ 1: 0, 2: 0, 3: 0, 4: 1 });
    expect(supplyOf(index, { course: "x", by: "sections", picks: ["1/vectors"] })).toEqual({ 1: 1, 2: 0, 3: 0, 4: 0 });
  });
  it("needs 35 a player for a full game", () => expect([fullGame(3), fullGame(7)]).toEqual([105, 245]));
});

describe("switching a lobby's course", () => {
  it("keeps the units ticked", () => {
    expect(switchScope({ course: "specialist", by: "units", picks: ["1", "3"] }, { course: "methods" }, {})).toEqual({ course: "methods", by: "units", picks: ["1", "3"] });
  });
  it("keeps each course's sections, and stays on sections", () => {
    const ticked: Ticked = {};
    const first: Scope = { course: "specialist", by: "sections", picks: ["1/geometry"] };
    const away = switchScope(first, { course: "methods" }, ticked);
    expect(away).toEqual({ course: "methods", by: "sections", picks: [] });
    expect(switchScope({ ...away, picks: ["1/probability"] }, { course: "specialist" }, ticked)).toEqual(first);
    expect(switchScope(first, { course: "methods" }, ticked).picks).toEqual(["1/probability"]);
  });
  it("brings back what was ticked after a look at the whole course", () => {
    const ticked: Ticked = {};
    const whole = switchScope({ course: "physics", by: "units", picks: ["2"] }, { by: "course" }, ticked);
    expect(whole.picks).toEqual([]);
    expect(switchScope(whole, { by: "units" }, ticked).picks).toEqual(["2"]);
  });
});
