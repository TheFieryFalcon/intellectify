import { describe, expect, it } from "vitest";
import type { QuestionIndexEntry } from "$lib/content";
import { fullGame, supplyOf } from "./lobby";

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
