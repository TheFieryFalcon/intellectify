import { RULES } from "./rules.js";
import type { GameMap, Region } from "./types.js";

/** Regions that could become a colony: no city is next door. Cities never go, so no others ever can. */
export const colonySites = (map: GameMap): Region[] => Object.keys(map.near).filter((r) => !map.cities.includes(r) && !map.near[r]!.some((n) => map.cities.includes(n)));

/** The map's lands: regions joined without crossing water, biggest first. */
export function lands(map: GameMap): Region[][] {
  const left = new Set(Object.keys(map.near));
  const out: Region[][] = [];
  for (const start of left) {
    const land = new Set([start]);
    for (const r of land) for (const n of map.near[r]!) land.add(n);
    for (const r of land) left.delete(r);
    out.push([...land]);
  }
  return out.sort((a, b) => b.length - a.length);
}

/** What's wrong with a map's rules side (docs/change-of-state.md §5.1, §14). Empty when it's fine. */
export function mapProblems(map: GameMap): string[] {
  const out: string[] = [];
  const regions = Object.keys(map.near);
  const known = new Set(regions);
  for (const [what, links] of [["border", map.near], ["sea crossing", map.sea]] as const)
    for (const [r, list] of Object.entries(links)) {
      if (!known.has(r)) out.push(`${r}: unknown region in a ${what}`);
      if (new Set(list).size !== list.length) out.push(`${r}: a ${what} listed twice`);
      for (const n of list) {
        if (n === r) out.push(`${r}: has a ${what} with itself`);
        else if (!known.has(n)) out.push(`${r}: ${what} with unknown region ${n}`);
        else if (!links[n]?.includes(r)) out.push(`${r}: ${what} with ${n} goes one way`);
      }
    }
  for (const r of regions) for (const n of map.sea[r] ?? []) if (map.near[r]?.includes(n)) out.push(`${r}: ${n} is both next door and across the sea`);

  for (const [what, list] of [["city", map.cities], ["start", map.starts]] as const) {
    if (new Set(list).size !== list.length) out.push(`A ${what} is listed twice`);
    for (const r of list) if (!known.has(r)) out.push(`${r}: a ${what} that isn't a region`);
  }
  for (const r of map.starts) if (!map.cities.includes(r)) out.push(`${r}: a start must be a city`);
  if (map.starts.length < RULES.minPlayers) out.push("Too few starts");

  const seen = new Set<Region>(regions.slice(0, 1));
  for (const r of seen) for (const n of [...(map.near[r] ?? []), ...(map.sea[r] ?? [])]) if (known.has(n)) seen.add(n);
  const cutOff = regions.filter((r) => !seen.has(r));
  if (cutOff.length) out.push(`Not reachable, even by sea: ${cutOff.join(", ")}`);

  const first = new Map<string, string>();
  for (const r of regions) if (!map.names[r]) out.push(`${r}: no name`);
  for (const name of [...regions.map((r) => map.names[r]), ...Object.values(map.cityNames ?? {})]) {
    if (!name) continue;
    if (name.length > 14) out.push(`${name}: longer than 14 characters`);
    const key = name.slice(0, 3).toLowerCase();
    if (first.has(key)) out.push(`${name} and ${first.get(key)}: same first three letters`);
    else first.set(key, name);
  }
  return out;
}
