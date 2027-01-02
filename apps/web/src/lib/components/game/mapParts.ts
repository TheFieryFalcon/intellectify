/** How the map draws things (docs/change-of-state.md §5.2, §7.2): marker shapes, and where arrows run. */
import type { Order, Region, Seat } from "@intellectify/game";

export type Point = [number, number];
export const RADIUS = 24;

/** Each player color has a shape of its own, which marks their cities and their name, so color is never the only signal. Seats take them in order unless players pick. */
export const PLAYER_LOOKS = [
  { name: "Blue", color: "--game-blue", shape: "circle" },
  { name: "Orange", color: "--game-orange", shape: "square" },
  { name: "Green", color: "--game-green", shape: "diamond" },
  { name: "Purple", color: "--game-purple", shape: "pentagon" },
  { name: "Pink", color: "--game-pink", shape: "shield" },
  { name: "Gold", color: "--game-gold", shape: "triangle" },
  { name: "Teal", color: "--game-teal", shape: "octagon" },
] as const;
export const lookColor = (look: number | null | undefined): string => (look == null ? "var(--muted)" : `var(${PLAYER_LOOKS[look]!.color})`);
const ring = (n: number, r: number, turn: number): string =>
  Array.from({ length: n }, (_, i) => {
    const a = turn + (2 * Math.PI * i) / n;
    return `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }).join("") + "Z";

/** A shape's outline, centered on 0, 0. City-states have a ring. */
export function markerPath(look: number | null): string {
  const R = RADIUS;
  switch (look === null ? null : PLAYER_LOOKS[look]?.shape) {
    case "circle":
      return `M${-R} 0A${R} ${R} 0 1 1 ${R} 0A${R} ${R} 0 1 1 ${-R} 0Z`;
    case "square":
      return `M${-R + 3} ${-R + 3}H${R - 3}V${R - 3}H${-R + 3}Z`;
    case "diamond":
      return `M0 ${-R - 5}L${R + 5} 0L0 ${R + 5}L${-R - 5} 0Z`;
    case "pentagon":
      return ring(5, R + 4, -Math.PI / 2);
    case "shield":
      return `M${-R + 2} ${-R + 2}H${R - 2}V4C${R - 2} 16 10 23 0 ${R + 4}C-10 23 ${-R + 2} 16 ${-R + 2} 4Z`;
    case "triangle":
      return `M0 ${-R - 9}L${R + 9} ${R - 4}H${-R - 9}Z`;
    case "octagon":
      return ring(8, R + 2, Math.PI / 8);
    default:
      return `M${-R} 0A${R} ${R} 0 1 1 ${R} 0A${R} ${R} 0 1 1 ${-R} 0ZM${-R + 9} 0A${R - 9} ${R - 9} 0 1 0 ${R - 9} 0A${R - 9} ${R - 9} 0 1 0 ${-R + 9} 0Z`;
  }
}

/** A fort's wall, under the city. */
export const WALL = "M-20 20V7H-14V12H-7V9H7V12H14V7H20V20Z";

/** Half the space between two tiles. The same line runs around everything drawn over them, so every edge on the map is one weight. */
export const GAP = 2.5;
const along = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const far = (a: Point, b: Point): number => Math.hypot(b[0] - a[0], b[1] - a[1]);
const join = (p: Point[]): string => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
const path = (p: Point[]): string => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

/** A tile's corners as SVG points, with every side moved in by the same distance. A ring around a tile is its own shape moved in by half the ring's weight, so the two line up. */
export function tile(outline: Point[], by = GAP): string {
  const mid = outline.reduce<Point>((a, p) => [a[0] + p[0] / outline.length, a[1] + p[1] / outline.length], [0, 0]);
  const side = far(mid, along(outline[0]!, outline[1]!, 0.5));
  return join(outline.map((p) => along(p, mid, by / side)));
}

/** Whether a point is on a tile, given the tile's corners in order. */
export const inTile = ([x, y]: Point, outline: Point[]): boolean => {
  const turns = outline.map(([ax, ay], i) => {
    const [bx, by] = outline[(i + 1) % outline.length]!;
    return (bx - ax) * (y - ay) - (by - ay) * (x - ax);
  });
  return turns.every((t) => t > 0.5) || turns.every((t) => t < -0.5);
};

/** Where a sea crossing's line runs: the shortest way from a side of one tile to a side of the other that stays over water. `tiles` is every tile on the map, mountains too. */
export function crossing(from: Point[], to: Point[], tiles: Point[][]): [Point, Point] {
  const sides = (o: Point[]) => o.map((p, i) => along(p, o[(i + 1) % o.length]!, 0.5));
  let best: { ends: [Point, Point]; cost: number } | null = null;
  for (const a of sides(from))
    for (const b of sides(to)) {
      const over = Array.from({ length: 41 }, (_, i) => along(a, b, i / 40)).filter((p) => tiles.some((t) => inTile(p, t))).length;
      const cost = over * 1000 + far(a, b);
      if (!best || cost < best.cost) best = { ends: [a, b], cost };
    }
  return best!.ends;
}

/** A range of mountains, centered on 0, 0. */
export const PEAKS = "M-28 15L-9 -18L3 4L9 -5L25 15Z";

export interface Arrow {
  kind: "move" | "support" | "bombard";
  seat: Seat;
  troops: number;
  /** Which of the sets of orders it came from. */
  set: number;
  /** Its line, and the head at the end of it. */
  line: string;
  head: string;
  /** The two as one shape, which its outline runs around. */
  whole: string;
  /** Along its middle, from tail to tip. */
  points: Point[];
}

/** How big a region's name is, in the map's units: about 10 pixels when the whole map shows at `scale`, and never wider than its tile. */
export const nameSize = (name: string, scale: number): number => Math.max(15, Math.min(21, 10 / scale, 224 / name.length));
/** Where a name of that size stands. Bigger ones sit lower, where the tile is wider. */
export const nameY = (size: number): number => 1.5 * size - 55.5;

/** What's written in a region, as boxes around its center that arrows keep off: left, top, right, bottom. */
export type Box = [number, number, number, number];
export function written(r: { name: string; size?: number; n: number; city?: boolean; home?: boolean; threat?: boolean; placed?: boolean }): Box[] {
  const size = r.size ?? 15;
  const name = (r.name.length * (r.city ? 4.9 : 4.5) * size) / 15 + 2;
  const digits = r.n ? 8.5 * String(r.n).length : 0;
  return [
    [-name, nameY(size) - 1.07 * size, name, nameY(size) + size / 3],
    ...(r.n || r.placed ? [[-digits - (r.threat ? 40 : 0), -12, digits + (r.placed ? 34 : 0), 12] as Box] : []),
    ...(r.city ? [(r.home ? [-15, 28, 15, 58] : [-9, 34, 9, 52]) as Box] : []),
  ];
}

const HEAD = 20;
export const SHAFT = 6;
/** How far a line stays from what's written. */
const CLEAR = 7;
/** A point this much nearer one tile than the next is clear of the border between them. */
const BESIDE = 24;
/** From a tile's center to its corners, past which a point is in a mountain or the sea. */
const CORNER = 96;
/** How long one next door gets, and the space between points worked out along a line. */
const LONG = 84;
const STEP = 3;
/** An arrow shorter than this is all head. */
const SHORT = HEAD + 26;

/**
 * Arrows for these orders, each from one region into the other, clear of the names, numbers, and cities in both and
 * of the arrows already drawn. Every one tries a few lines, side by side for next door and bent around what's in the
 * way for further, and takes the best. Earlier sets keep their places, and later ones go around them.
 */
export function arrows(sets: Partial<Record<Seat, Order[]>>[], at: Record<Region, Point>, boxes: Record<Region, Box[]> = {}): Arrow[] {
  const all = sets.flatMap((orders, set) => Object.entries(orders).flatMap(([seat, list]) => (list ?? []).flatMap((o) => (o.kind === "move" || o.kind === "support" || o.kind === "bombard" ? [{ set, seat: Number(seat), o }] : []))));
  const spots = Object.entries(at);
  const drawn: Point[][] = all.map(() => []);
  const route = (i: number): Point[] => {
    const { o } = all[i]!;
    const [a, b] = [at[o.from]!, at[o.to]!];
    const d = far(a, b);
    const center = along(a, b, 0.5);
    const near = spots.flatMap(([r, c]) => (far(c, center) < d / 2 + 150 ? (boxes[r] ?? []).map(([l, t, e, f]): Box => [c[0] + l, c[1] + t, c[0] + e, c[1] + f]) : []));
    /** Whether a point is over something written. */
    const over = ([x, y]: Point, by: number): boolean => near.some(([l, t, e, f]) => x > l - by && x < e + by && y > t - by && y < f + by);
    const others = drawn.filter((l, j) => j !== i && l.length > 0 && far(l[l.length >> 1]!, center) < d / 2 + 200).map((l) => {
      const [xs, ys] = [l.map((p) => p[0]), l.map((p) => p[1])];
      return { box: [Math.min(...xs) - 24, Math.min(...ys) - 24, Math.max(...xs) + 24, Math.max(...ys) + 24] as Box, points: l.filter((_, k) => k % 3 === 0) };
    });
    const tiles = spots.map(([, c]) => c).filter((c) => far(c, center) < d / 2 + 150);
    const across: Point = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
    const off = (p: Point, by: number): Point => [p[0] + across[0] * by, p[1] + across[1] * by];
    const next = d < 200;
    const tries = next ? [0, 8, -8, 16, -16, 24, -24, 31, -31].map((by) => ({ by, bend: 0 })) : [0, 30, -30, 55, -55, 80, -80, 110, -110, 150, -150, 185, -185].map((bend) => ({ by: 0, bend }));
    let best: { points: Point[]; score: number } | null = null;
    for (const { by, bend } of tries) {
      const [p, q] = [off(a, by), off(b, by)];
      const c = off(along(p, q, 0.5), bend);
      const N = Math.round(d / STEP);
      const line = Array.from({ length: N + 1 }, (_, k) => along(along(p, c, k / N), along(c, q, k / N), k / N));
      // The stretch around the border that's clear at both ends.
      const shut = (x: Point) => over(x, CLEAR) || far(x, a) < 24 || far(x, b) < 24;
      const mid = Math.round(N / 2);
      let [i, j] = [mid, mid];
      if (next) {
        while (i > 0 && !shut(line[i - 1]!)) i -= 1;
        while (j < N && !shut(line[j + 1]!)) j += 1;
      } else {
        // Further away, only the two ends decide where it starts and stops, and the middle counts against it.
        while (i > 0 && (far(line[i - 1]!, a) > 64 || !shut(line[i - 1]!))) i -= 1;
        while (j < N && (far(line[j + 1]!, b) > 64 || !shut(line[j + 1]!))) j += 1;
      }
      const points = line.slice(i, j + 1);
      const long = points.length * (d / N);
      let score = Math.min(long, 76) - Math.abs(by) * 0.3 - Math.abs(bend) * 0.08 - Math.max(0, SHORT - long) * 5;
      if (best && score <= best.score) continue;
      const hit = points.filter((x) => over(x, CLEAR - 1)).length;
      const crowd = points.filter((x) => others.some((l) => x[0] > l.box[0] && x[0] < l.box[2] && x[1] > l.box[1] && x[1] < l.box[3] && l.points.some((y) => (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 < 576))).length;
      // Further away, the straight line can run along a border, where it can't be told from the gap.
      const edge = next ? 0 : points.filter((x) => onBorder(x, tiles)).length;
      score -= (hit * 8 + crowd * 2 + edge) * STEP;
      if (!best || score > best.score) best = { points, score };
    }
    const points = best!.points;
    // Long enough to read, and no longer than it needs to be next door.
    const extra = next ? Math.max(0, points.length - Math.round(LONG / STEP)) : 0;
    const shown = points.slice(Math.floor(extra / 2), points.length - Math.ceil(extra / 2));
    return shown;
  };
  // Those next door have less choice, so they go first. Then all of them once more, knowing where the others run.
  const turns = all.map((_, i) => i).sort((i, j) => far(at[all[i]!.o.from]!, at[all[i]!.o.to]!) - far(at[all[j]!.o.from]!, at[all[j]!.o.to]!) || i - j);
  for (const i of [...turns, ...turns]) drawn[i] = route(i);
  return all.map(({ set, seat, o }, i): Arrow => {
    const shown = drawn[i]!;
    const tip = shown.at(-1)!;
    const neck = [...shown].reverse().find((x) => far(x, tip) >= HEAD) ?? shown[0]!;
    const [ux, uy] = [(tip[0] - neck[0]) / far(tip, neck), (tip[1] - neck[1]) / far(tip, neck)];
    const wing = (side: number): Point => [tip[0] - ux * HEAD - uy * side, tip[1] - uy * HEAD + ux * side];
    const shaft = shown.filter((x) => far(x, tip) >= HEAD - 2);
    /** The line's edge on one side, up to the head. */
    const side = (by: number): Point[] =>
      shown.filter((x) => far(x, tip) > HEAD).concat([[tip[0] - ux * HEAD, tip[1] - uy * HEAD]]).map((x, k, l): Point => {
        const [p, q] = [l[Math.max(0, k - 1)]!, l[Math.min(l.length - 1, k + 1)]!];
        const step = far(p, q) || 1;
        return [x[0] - ((q[1] - p[1]) / step) * by, x[1] + ((q[0] - p[0]) / step) * by];
      });
    const whole = `${path([...side(SHAFT / 2), wing(HEAD / 2), tip, wing(-HEAD / 2), ...side(-SHAFT / 2).reverse()])}Z`;
    return { kind: o.kind, set, seat, troops: o.troops, line: path(shaft), head: `${path([tip, wing(HEAD / 2), wing(-HEAD / 2)])}Z`, whole, points: shown };
  });
}

/** Whether a point is on the border between two tiles, or too near to tell it from one. */
export function onBorder(p: Point, centers: Point[]): boolean {
  let [first, second] = [Infinity, Infinity];
  for (const c of centers) {
    const d = far(c, p);
    if (d < first) [first, second] = [d, first];
    else if (d < second) second = d;
  }
  return first < CORNER && second - first < BESIDE;
}

/** The arrow under the pointer, if there is one, so it can say how many troops it is. */
export function arrowAt(list: Arrow[], p: Point | null): Arrow | null {
  if (!p) return null;
  const near = list.map((arrow) => ({ arrow, d: Math.min(...arrow.points.map((x) => far(x, p))) })).sort((a, b) => a.d - b.d)[0];
  return near && near.d < 13 ? near.arrow : null;
}
