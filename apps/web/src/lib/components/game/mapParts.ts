/** How the map draws things (docs/change-of-state.md §5.2, §7.2): marker shapes, and where arrows run. */
import type { Order, Region, Seat } from "@intellectify/game";

export type Point = [number, number];
export const RADIUS = 24;

/** Each player color has a marker shape of its own, so color is never the only signal. Seats take them in order here. */
export const PLAYER_LOOKS = [
  { color: "--game-blue", shape: "circle" },
  { color: "--game-orange", shape: "square" },
  { color: "--game-green", shape: "hexagon" },
] as const;

const polygon = (n: number, turn: number, r: number): string =>
  Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n + turn;
    return `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }).join("") + "Z";

/** A marker's outline, centered on 0, 0. Neutral troops have a plain rounded tag. */
export function markerPath(seat: Seat | null): string {
  const R = RADIUS;
  switch (seat === null ? null : PLAYER_LOOKS[seat]?.shape) {
    case "circle":
      return `M${-R} 0A${R} ${R} 0 1 1 ${R} 0A${R} ${R} 0 1 1 ${-R} 0Z`;
    case "square":
      return `M${-R + 3} ${-R + 3}H${R - 3}V${R - 3}H${-R + 3}Z`;
    case "hexagon":
      return polygon(6, 0, R + 2);
    default:
      return `M-14 -15H14A8 8 0 0 1 22 -7V7A8 8 0 0 1 14 15H-14A8 8 0 0 1 -22 7V-7A8 8 0 0 1 -14 -15Z`;
  }
}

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
