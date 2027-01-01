import type { Region } from "./types.js";

/**
 * Maps are made of hexagon tiles, one a region (docs/change-of-state.md §5.1). A tile's place is [column, row]: rows
 * are one apart, and neighbors in a row are two columns apart, so the next row's tiles sit between them on the odd
 * columns. Which regions border each other follows from where the tiles are, so a map file never lists it.
 */
export type Tile = [column: number, row: number];

const STEPS: Tile[] = [[2, 0], [1, 1], [-1, 1], [-2, 0], [-1, -1], [1, -1]];

/** The regions each tile touches. Throws if two share a place, or one sits between places. */
export function hexBorders(tiles: Record<Region, Tile>): Record<Region, Region[]> {
  const at = new Map<string, Region>();
  for (const [r, [c, row]] of Object.entries(tiles)) {
    if (!Number.isInteger(c) || !Number.isInteger(row) || (c + row) % 2 !== 0) throw new Error(`${r} isn't on the grid`);
    const key = `${c},${row}`;
    if (at.has(key)) throw new Error(`${r} and ${at.get(key)} share a tile`);
    at.set(key, r);
  }
  return Object.fromEntries(
    Object.entries(tiles).map(([r, [c, row]]) => [r, STEPS.flatMap(([dc, dr]) => at.get(`${c + dc},${row + dr}`) ?? [])]),
  );
}

/** A tile's center, for hexagons with a point at the top and `radius` from center to corner. */
export const hexCenter = ([column, row]: Tile, radius: number): [number, number] => [(column * Math.sqrt(3) * radius) / 2, row * 1.5 * radius];

/** Its six corners. */
export function hexCorners(tile: Tile, radius: number): [number, number][] {
  const [x, y] = hexCenter(tile, radius);
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [x + radius * Math.cos(a), y + radius * Math.sin(a)];
  });
}
