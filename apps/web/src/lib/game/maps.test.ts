import { describe, expect, it } from "vitest";
import { RULES } from "@intellectify/game";
import { mapFor, MAPS } from "./maps";

const id = (players: number, picked?: string) => mapFor(players, picked).file.id;
describe("a lobby's map", () => {
  it("goes with the number of players until one is picked", () => expect([1, 3, 4, 5, 6, 7].map((n) => id(n))).toEqual(["strait", "strait", "strait", "crossroads", "crossroads", "continents"]));
  it("is the one picked, even before there are enough players for it", () => expect([id(4, "crossroads"), id(3, "crossroads"), id(6, "continents"), id(2, "continents")]).toEqual(["crossroads", "crossroads", "continents", "continents"]));
  it("moves to the next with room when too many join", () => expect([id(5, "strait"), id(7, "crossroads")]).toEqual(["crossroads", "continents"]));
  it("has a map for every number of players", () => {
    for (let n = RULES.minPlayers; n <= RULES.maxPlayers; n++) expect(MAPS.some(({ file }) => n >= file.players[0] && n <= file.players[1]), String(n)).toBe(true);
  });
});
