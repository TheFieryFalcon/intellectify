/** Change of State's maps (docs/change-of-state.md §5, §14), ready to play and to draw. */
import { hexCenter, hexCorners, readMap, type GameMap, type MapFile, type Region, type Tile } from "@intellectify/game";
import type { Point } from "$lib/components/game/mapParts";

const files = import.meta.glob("../../../../../content/change-of-state/maps/*.json", { import: "default", eager: true }) as Record<string, MapFile>;

export interface DrawnMap {
  file: MapFile;
  map: GameMap;
  regions: Record<Region, { name: string; outline: Point[]; at: Point }>;
  mountains: Point[][];
  size: { width: number; height: number };
}

const TILE = 80;
const MARGIN = 6;

export function drawMap(file: MapFile): DrawnMap {
  const tiles: Tile[] = [...Object.values(file.regions).map((r) => r.tile), ...file.mountains];
  const corners = tiles.flatMap((t) => hexCorners(t, TILE));
  const [left, top, right, bottom] = [Math.min(...corners.map((p) => p[0])), Math.min(...corners.map((p) => p[1])), Math.max(...corners.map((p) => p[0])), Math.max(...corners.map((p) => p[1]))];
  const shift = ([x, y]: Point): Point => [x - left + MARGIN, y - top + MARGIN];
  return {
    file,
    map: readMap(file),
    regions: Object.fromEntries(
      Object.entries(file.regions).map(([r, { name, tile }]) => {
        const [x, y] = shift(hexCenter(tile, TILE));
        // Troops stand left of center, to leave room for a city.
        return [r, { name, outline: hexCorners(tile, TILE).map(shift), at: [x, y + 2] as Point }];
      }),
    ),
    mountains: file.mountains.map((t) => hexCorners(t, TILE).map(shift)),
    size: { width: right - left + 2 * MARGIN, height: bottom - top + 2 * MARGIN },
  };
}

export const MAPS: DrawnMap[] = Object.values(files).map(drawMap).sort((a, b) => a.file.players[0] - b.file.players[0]);
/** The map this many players get, or null when they're too few or too many. */
export const mapFor = (players: number): DrawnMap | null => MAPS.find(({ file }) => players >= file.players[0] && players <= file.players[1]) ?? null;
