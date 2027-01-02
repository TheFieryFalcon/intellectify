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

/** An army's number is as big as the army. */
export const troopSize = (n: number): number => Math.min(60, 22 + 7.5 * Math.sqrt(n));

/** A fort's wall, under the city. */
export const WALL = "M-20 20V7H-14V12H-7V9H7V12H14V7H20V20Z";

export interface Arrow {
  kind: "move" | "support" | "bombard";
  seat: Seat;
  troops: number;
  path: string;
  /** Where its number sits. */
  label: Point;
}

const along = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const far = (a: Point, b: Point): number => Math.hypot(b[0] - a[0], b[1] - a[1]);
const path = (...p: Point[]): string => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

/**
 * Arrows for these orders. A support runs to the army it backs: the arrow of the attack, or the marker of the troops
 * holding. Two armies heading into each other's regions pass side by side.
 */
export function arrows(orders: Partial<Record<Seat, Order[]>>, at: Record<Region, Point>): Arrow[] {
  const all = Object.entries(orders).flatMap(([seat, list]) => list!.map((o) => ({ seat: Number(seat), o })));
  const moves = all.flatMap(({ seat, o }) => (o.kind === "move" ? [{ seat, ...o }] : []));
  const ends = (from: Region, to: Region): [Point, Point] => {
    let [a, b] = [at[from]!, at[to]!];
    const d = far(a, b);
    if (moves.some((m) => m.from === to && m.to === from)) {
      const side: Point = [((b[1] - a[1]) / d) * 13, (-(b[0] - a[0]) / d) * 13];
      [a, b] = [[a[0] + side[0], a[1] + side[1]], [b[0] + side[0], b[1] + side[1]]];
    }
    return [along(a, b, (RADIUS + 5) / d), along(a, b, 1 - (RADIUS + 11) / d)];
  };
  return all.flatMap(({ seat, o }): Arrow[] => {
    if (o.kind === "move") {
      const [a, b] = ends(o.from, o.to);
      return [{ kind: "move", seat, troops: o.troops, path: path(a, b), label: along(a, b, 0.4) }];
    }
    if (o.kind === "support") {
      const attack = moves.find((m) => m.seat === o.who && m.to === o.to && m.from !== o.from);
      const a0 = at[o.from]!;
      const target = attack ? along(...ends(attack.from, attack.to), 0.78) : at[o.to]!;
      const d = far(a0, target);
      const [a, b] = [along(a0, target, (RADIUS + 5) / d), along(a0, target, 1 - (attack ? 7 : RADIUS + 11) / d)];
      return [{ kind: "support", seat, troops: o.troops, path: path(a, b), label: along(a, b, 0.42) }];
    }
    if (o.kind === "bombard") {
      const [a, b] = ends(o.from, o.to);
      const mid = along(a, b, 0.5);
      const d = far(a, b);
      const peak: Point = [mid[0] + ((b[1] - a[1]) / d) * 46, mid[1] - (Math.abs(b[0] - a[0]) / d) * 46];
      return [{ kind: "bombard", seat, troops: o.troops, path: `${path(a)}Q${peak[0].toFixed(1)} ${peak[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`, label: along(mid, peak, 0.5) }];
    }
    return [];
  });
}
