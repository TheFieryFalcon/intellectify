import { hexBorders, type Tile } from "./hex.js";
import { colonySites, lands, mapProblems } from "./map.js";
import { RULES } from "./rules.js";
import type { GameMap, Region } from "./types.js";

/**
 * A map as it's written in content/change-of-state/maps/ (docs/change-of-state.md §14). Borders follow from the tiles,
 * and any place without a tile is water.
 */
export interface MapFile {
  id: string;
  name: string;
  version: string;
  /** The fewest and most players it's for. */
  players: [number, number];
  /** What the Scientific Revolution costs on it, in Insight. */
  scienceCost: number;
  /** `city`: its name once it's a colony, for regions that can become one. */
  regions: Record<Region, { name: string; city?: string; tile: Tile }>;
  /** Tiles nobody can enter. */
  mountains: Tile[];
  /** Regions that border each other across the sea, for players with Navigation. */
  crossings: [Region, Region][];
  /** Home cities to pick from, in the order they're given to players who don't. */
  starts: Region[];
  cityStates: Region[];
}

/** The rules' side of a map. */
export function readMap(file: MapFile): GameMap {
  const regions = Object.keys(file.regions);
  return {
    id: file.id,
    version: file.version,
    names: Object.fromEntries(regions.map((r) => [r, file.regions[r]!.name])),
    cityNames: Object.fromEntries(regions.flatMap((r) => (file.regions[r]!.city ? [[r, file.regions[r]!.city!]] : []))),
    near: hexBorders(Object.fromEntries(regions.map((r) => [r, file.regions[r]!.tile]))),
    sea: Object.fromEntries(regions.map((r) => [r, file.crossings.flatMap(([a, b]) => (a === r ? [b] : b === r ? [a] : []))])),
    cities: [...file.starts, ...file.cityStates],
    starts: [...file.starts],
    scienceCost: file.scienceCost,
  };
}

/** What's wrong with a map file. Empty when it's fine. */
export function mapFileProblems(file: MapFile): string[] {
  const out: string[] = [];
  const taken = new Set(Object.values(file.regions).map((r) => r.tile.join()));
  for (const m of file.mountains) {
    if ((m[0] + m[1]) % 2 !== 0) out.push(`Mountain ${m.join()} isn't on the grid`);
    if (taken.has(m.join())) out.push(`Mountain ${m.join()} is on another tile`);
    taken.add(m.join());
  }
  // Otherwise a rival with Navigation takes a home with no warning.
  for (const r of file.crossings.flat()) if (file.starts.includes(r)) out.push(`${r}: a sea crossing into a home city`);
  const [least, most] = file.players;
  if (least < RULES.minPlayers || most > RULES.maxPlayers || least > most) out.push("Players out of range");
  if (!(Number.isInteger(file.scienceCost) && file.scienceCost > 0)) out.push("No cost for the Scientific Revolution");
  if (file.starts.length < most) out.push("Too few starts for its players");
  try {
    const map = readMap(file);
    out.push(...mapProblems(map));
    // At a full table, whichever starts are left over, every home has a rival it can reach without Navigation.
    for (const land of lands(map)) {
      const homes = land.filter((r) => map.starts.includes(r));
      if (homes.length && homes.length - (map.starts.length - most) < 2) out.push(`${homes.join(", ")}: a player could be alone on this land`);
    }
    const sites = colonySites(map);
    for (const [r, { city }] of Object.entries(file.regions))
      if (sites.includes(r) !== !!city) out.push(city ? `${r}: a city name, but it can't become a colony` : `${r}: no city name for when it's a colony`);
  } catch (e) {
    out.push((e as Error).message);
  }
  return out;
}
