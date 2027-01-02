import { expect, it } from "vitest";
import { ELO_TIERS, eloTier } from "../src/elo.js";
import { LEVEL_TIERS } from "../src/level.js";

it("names each 200-point band, from Novice to Grandmaster", () => {
  expect([100, 1199, 1200, 1399, 1400, 1600, 1800, 1999, 2000, 2700].map((r) => eloTier(r).name)).toEqual(["Novice", "Novice", "Beginner", "Beginner", "Journeyman", "Expert", "Master", "Master", "Grandmaster", "Grandmaster"]);
});
it("uses the six highest level materials, ending at Antimatter", () => {
  expect(ELO_TIERS.map((t) => t.material)).toEqual(LEVEL_TIERS.slice(-6).map((t) => t.key));
});
