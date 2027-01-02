import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { colonySites, lands, mapFileProblems, newGame, readMap, type GameMap, type MapFile, type Region } from "../src/index.js";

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
    const bad: MapFile = { ...strait, scienceCost: 0, mountains: [[6, 0], [1, 0]], crossings: [["paris", "krakow"]], starts: ["paris", "florence", "baghdad"], cityStates: [...strait.cityStates, "samarkand", "alexandria"] };
    expect(mapFileProblems(bad)).toEqual(["Mountain 6,0 is on another tile", "Mountain 1,0 isn't on the grid", "paris: a sea crossing into a home city", "No cost for the Scientific Revolution", "Too few starts for its players"]);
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

/** How many of these regions could be colonies at once, since no two can touch: a count that always fits, not the most. */
function room(map: GameMap, sites: Region[]): number {
  const left = new Set(sites);
  let n = 0;
  while (left.size) {
    const touching = (r: Region) => map.near[r]!.filter((x) => left.has(x));
    const r = [...left].sort((a, b) => touching(a).length - touching(b).length)[0]!;
    for (const x of [r, ...touching(r)]) left.delete(x);
    n++;
  }
  return n;
}

/** Starts at least 4 apart, so no first war before there's time to build, each with a city-state within 3. */
function fairStarts(file: MapFile): void {
  const map = readMap(file);
  for (const s of map.starts) {
    const d = steps(map.near, s);
    for (const o of map.starts) if (o !== s) expect(d.get(o) ?? Infinity, `${s} and ${o}`).toBeGreaterThanOrEqual(4);
    expect(file.cityStates.some((c) => d.get(c)! <= 3), s).toBe(true);
  }
}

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
  it("keeps starts at least 4 apart, each with a city-state within 3", () => fairStarts(strait));
  it("leaves room for colonies on both coasts", () => {
    const sites = colonySites(map);
    const west = steps(map.near, "paris", ["armenia", "constantinople"]);
    expect(sites.length).toBeGreaterThanOrEqual(4);
    expect(new Set(sites.map((r) => west.has(r))).size).toBe(2);
  });
});

describe("Crossroads", () => {
  const crossroads = files.find((f) => f.id === "crossroads")!;
  const map = readMap(crossroads);
  const heartland = ["delphi", "thrace", "macedon", "pergamon", "anatolia", "athens", "ephesus"];
  const passes = ["vienna", "hungary", "umbria", "cappadocia", "caria"];
  it("has 63 regions, 21 cities, and 7 starts", () => expect([Object.keys(map.near).length, map.cities.length, map.starts.length]).toEqual([63, 21, 7]));
  it("has a heartland that only the five passes lead into", () => {
    expect(new Set(steps(map.near, "pergamon", passes).keys())).toEqual(new Set(heartland));
    for (const p of passes) expect(steps(map.near, "pergamon", passes.filter((x) => x !== p)).size, p).toBeGreaterThan(heartland.length);
  });
  it("keeps every start outside, one on a pass and the rest 3 or 4 steps from the heartland", () => {
    expect(map.starts.filter((s) => passes.includes(s))).toEqual(["vienna"]);
    for (const s of map.starts.filter((s) => s !== "vienna")) {
      const d = steps(map.near, s);
      expect([3, 4], s).toContain(Math.min(...heartland.map((r) => d.get(r)!)));
    }
  });
  it("has a way around by land, with every pass shut", () => {
    const outside = steps(map.near, "paris", passes);
    for (const s of map.starts.filter((s) => s !== "vienna")) expect(outside.has(s), s).toBe(true);
  });
  it("keeps starts at least 4 apart, each with a city-state within 3", () => fairStarts(crossroads));
  it("has room for 10 colonies or more, 2 of them within 3 of every start", () => {
    const sites = colonySites(map);
    expect(room(map, sites)).toBeGreaterThanOrEqual(10);
    for (const s of map.starts) {
      const d = steps(map.near, s);
      expect(room(map, sites.filter((r) => d.get(r)! <= 3)), s).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("Continents", () => {
  const continents = files.find((f) => f.id === "continents")!;
  const map = readMap(continents);
  const all = lands(map);
  it("has 81 regions, 27 cities, and 9 starts", () => expect([Object.keys(map.near).length, map.cities.length, map.starts.length]).toEqual([81, 27, 9]));
  it("has home continents with 4 and 5 starts, and a middle one and two groups of islands with none", () => {
    expect(all.map((l) => l.length)).toEqual([32, 30, 13, 3, 3]);
    expect(all.map((l) => l.filter((r) => map.starts.includes(r)).length)).toEqual([4, 5, 0, 0, 0]);
  });
  it("makes the middle continent the richest, and leaves the islands for colonies", () => {
    const share = (l: Region[]) => l.filter((r) => map.cities.includes(r)).length / l.length;
    expect(share(all[2]!)).toBeGreaterThan(Math.max(share(all[0]!), share(all[1]!)));
    const sites = colonySites(map);
    for (const r of [...all[3]!, ...all[4]!]) expect(sites).toContain(r);
  });
  it("has at least 3 crossings from each home continent to the middle", () => {
    for (const home of all.slice(0, 2)) expect(continents.crossings.filter((c) => c.some((r) => home.includes(r)) && c.some((r) => all[2]!.includes(r))).length).toBeGreaterThanOrEqual(3);
  });
  it("keeps starts at least 4 apart, each with a city-state within 3", () => fairStarts(continents));
  it("can't leave a player alone on their land at a full table", () => {
    const west = map.starts.filter((r) => all[0]!.includes(r));
    const bad: MapFile = { ...continents, starts: map.starts.filter((r) => !west.slice(2).includes(r)), cityStates: [...continents.cityStates, ...west.slice(2)], players: [4, 5] };
    expect(mapFileProblems(bad).filter((p) => p.endsWith("a player could be alone on this land"))).toEqual([`${west.slice(0, 2).join(", ")}: a player could be alone on this land`]);
  });
});
