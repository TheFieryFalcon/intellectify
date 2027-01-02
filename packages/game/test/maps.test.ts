import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { colonySites, mapFileProblems, newGame, readMap, type MapFile, type Region } from "../src/index.js";

const DIR = new URL("../../../content/change-of-state/maps/", import.meta.url);
const files = readdirSync(DIR).map((f) => JSON.parse(readFileSync(new URL(f, DIR), "utf8")) as MapFile);
const pool = JSON.parse(readFileSync(new URL("../names.json", DIR), "utf8")) as { cities: string[]; regions: string[] };
const strait = files.find((f) => f.id === "strait")!;

/** Steps by land from a region, with some regions shut. */
function steps(near: Record<Region, Region[]>, from: Region, shut: Region[] = []): Map<Region, number> {
  const d = new Map([[from, 0]]);
  for (const [r, n] of d) for (const x of near[r]!) if (!d.has(x) && !shut.includes(x)) d.set(x, n + 1);
  return d;
}

describe("map files", () => {
  it.each(files.map((f) => [f.name, f] as const))("%s has no mistakes and starts a game", (_, file) => {
    expect(mapFileProblems(file)).toEqual([]);
    const names = Array.from({ length: file.players[1] }, (_, i) => `P${i}`);
    expect(newGame(readMap(file), names, file.starts.slice(0, names.length)).players.length).toBe(names.length);
  });

  it.each(files.map((f) => [f.name, f] as const))("%s gives cities city names and other regions region names", (_, file) => {
    const { cities } = readMap(file);
    const wrong = Object.entries(file.regions).filter(([r, { name }]) => !(cities.includes(r) ? pool.cities : pool.regions).includes(name));
    expect(wrong.map(([, { name }]) => name)).toEqual([]);
    expect(Object.values(file.regions).filter(({ city }) => city && !pool.cities.includes(city))).toEqual([]);
  });
  it("has no name for both a city and a region", () => expect(pool.cities.filter((n) => pool.regions.includes(n))).toEqual([]));

  it("finds mountains on regions, crossings into homes, and too few starts", () => {
    const bad: MapFile = { ...strait, mountains: [[6, 0], [1, 0]], crossings: [["paris", "krakow"]], starts: ["paris", "florence", "baghdad"], cityStates: [...strait.cityStates, "samarkand", "alexandria"] };
    expect(mapFileProblems(bad)).toEqual(["Mountain 6,0 is on another tile", "Mountain 1,0 isn't on the grid", "paris: a sea crossing into a home city", "Too few starts for its players"]);
  });
});

describe("colony names", () => {
  it("must be there for every region that can become a colony, and no other", () => {
    const { sicily, tuscany } = strait.regions;
    const bad: MapFile = { ...strait, regions: { ...strait.regions, sicily: { name: sicily!.name, tile: sicily!.tile }, tuscany: { ...tuscany!, city: "Vienna" } } };
    expect(mapFileProblems(bad).sort()).toEqual(["sicily: no city name for when it's a colony", "tuscany: a city name, but it can't become a colony"]);
  });
  it("can't start like another name on the map", () => {
    const bad: MapFile = { ...strait, regions: { ...strait.regions, sicily: { ...strait.regions.sicily!, city: "Samos" } } };
    expect(mapFileProblems(bad)).toEqual(["Samos and Samarkand: same first three letters"]);
  });
});

describe("Strait", () => {
  const map = readMap(strait);
  it("has 45 regions, 14 cities, and 5 starts", () => expect([Object.keys(map.near).length, map.cities.length, map.starts.length]).toEqual([45, 14, 5]));
  it("has two coasts that only Armenia and Constantinople join by land", () => {
    const bridges = ["armenia", "constantinople"];
    const west = steps(map.near, "paris", bridges);
    expect([west.size, west.has("samarkand")]).toEqual([21, false]);
    expect(steps(map.near, "samarkand", bridges).size).toBe(22);
    for (const b of bridges) expect(steps(map.near, "paris", bridges.filter((x) => x !== b)).has("samarkand")).toBe(true);
    for (const [a, b] of strait.crossings) expect(west.has(a) !== west.has(b)).toBe(true);
  });
  it("keeps starts at least 4 apart, each with a city-state within 3", () => {
    for (const s of map.starts) {
      const d = steps(map.near, s);
      for (const o of map.starts) if (o !== s) expect(d.get(o)).toBeGreaterThanOrEqual(4);
      expect(strait.cityStates.some((c) => d.get(c)! <= 3)).toBe(true);
    }
  });
  it("leaves room for colonies on both coasts", () => {
    const sites = colonySites(map);
    const west = steps(map.near, "paris", ["armenia", "constantinople"]);
    expect(sites.length).toBeGreaterThanOrEqual(4);
    expect(new Set(sites.map((r) => west.has(r))).size).toBe(2);
  });
});
