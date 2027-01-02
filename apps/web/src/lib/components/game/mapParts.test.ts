import { describe, expect, it } from "vitest";
import { MAPS } from "$lib/game/maps";
import { readFileSync } from "node:fs";
import { arrowAt, arrows, crossing, inTile, nameSize, nameY, onBorder, tile, type Point, written } from "./mapParts";

const drawn = MAPS[0]!;
const at = Object.fromEntries(Object.entries(drawn.regions).map(([r, x]) => [r, x.at]));
const points = (d: string): Point[] => [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
const between = Object.keys(at).flatMap((from) => drawn.map.near[from]!.map((to) => ({ from, to })));

describe("the map's drawing", () => {
  it("moves every side of a tile in by the same distance, so rings line up and gaps match", () => {
    const outline = drawn.regions[Object.keys(at)[0]!]!.outline;
    const inner = tile(outline, 5).split(" ").map((p) => p.split(",").map(Number) as Point);
    for (let i = 0; i < 6; i++) {
      const [a, b, p] = [outline[i]!, outline[(i + 1) % 6]!, inner[i]!];
      const off = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / Math.hypot(b[0] - a[0], b[1] - a[1]);
      expect(off).toBeCloseTo(5, 0);
    }
  });
  const boxes = Object.fromEntries(Object.keys(at).map((r) => [r, written({ name: drawn.map.names[r]!, n: 12, city: drawn.map.cities.includes(r), home: drawn.map.starts.includes(r) })]));
  it("keeps every arrow next door off the names, numbers, and cities at both ends", () => {
    for (const { from, to } of between)
      for (const kind of ["move", "support", "bombard"] as const) {
        const [arrow] = arrows([{ 0: [kind === "support" ? { kind, from, to, troops: 12, who: 0 } : { kind, from, to, troops: 12 }] }], at, boxes);
        for (const [x, y] of [...points(arrow!.line), ...points(arrow!.head)])
          for (const r of [from, to]) for (const [l, t, e, b] of boxes[r]!) expect(x > at[r]![0] + l && x < at[r]![0] + e && y > at[r]![1] + t && y < at[r]![1] + b, `${kind} ${from} to ${to}`).toBe(false);
      }
  });
  it("finds the arrow under the pointer, and none beside it", () => {
    const { from, to } = between[0]!;
    const list = arrows([{ 0: [{ kind: "move", from, to, troops: 7 }] }], at, boxes);
    const middle = list[0]!.points[5]!;
    expect(arrowAt(list, middle)?.troops).toBe(7);
    expect(arrowAt(list, [middle[0] + 60, middle[1] + 60])).toBeNull();
    expect(arrowAt(list, null)).toBeNull();
  });
  it("draws two armies crossing the same border side by side", () => {
    for (const { from, to } of between) {
      const [a, b] = arrows([{ 0: [{ kind: "move", from, to, troops: 3 }], 1: [{ kind: "move", from: to, to: from, troops: 4 }] }], at, boxes);
      const nearest = Math.min(...points(a!.line).flatMap((p) => points(b!.line).map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));
      expect(nearest, `${from} and ${to}`).toBeGreaterThan(13);
    }
  });
  it("never runs a long arrow along the border between two other tiles", () => {
    const centers = Object.values(at);
    for (const from of Object.keys(at))
      for (const to of Object.keys(at)) {
        const d = Math.hypot(at[from]![0] - at[to]![0], at[from]![1] - at[to]![1]);
        if (d < 270 || d > 285) continue;
        const [arrow] = arrows([{ 0: [{ kind: "move", from, to, troops: 3 }] }], at, boxes);
        const on = arrow!.points.map((p) => (onBorder(p, centers) ? 1 : 0));
        const longest = on.reduce<[number, number]>(([most, run], x) => [Math.max(most, x ? run + 1 : 0), x ? run + 1 : 0], [0, 0])[0];
        // Points are 3 apart, and a side is 92.
        expect(longest * 3, `${from} to ${to}`).toBeLessThan(70);
      }
  });
  // The map's own column between the two bars of a 1280 x 720 window, less its margins.
  const ROOM = { w: 734 - 20, h: 664 - 20 };
  it.each(MAPS.map((m) => [m.file.name, m] as const))("shows every name on %s at a readable size, inside its tile, when the whole map fits a laptop", (_, m) => {
    const scale = Math.min(ROOM.w / m.size.width, ROOM.h / m.size.height);
    for (const [r, { outline, at: [x, y] }] of Object.entries(m.regions))
      for (const name of [m.map.names[r]!, ...(m.map.cityNames?.[r] ? [m.map.cityNames[r]!] : [])]) {
        const size = nameSize(name, scale);
        expect(size * scale, name).toBeGreaterThan(7.2);
        // About as wide as the site's bold letters run.
        const half = (name.length * size * 0.56) / 2;
        const top = y + nameY(size) - size * 0.75;
        const [peak, shoulder, side] = [Math.min(...outline.map((p) => p[1])), outline.map((p) => p[1]).sort((a, b) => a - b)[1]!, Math.max(...outline.map((p) => p[0])) - x];
        expect(half, `${name} on ${m.file.name}`).toBeLessThan(side * Math.min(1, (top - peak) / (shoulder - peak)));
      }
  });
  it.each(MAPS.map((m) => [m.file.name, m] as const))("keeps the sea crossings on %s over water, from coast to coast", (_, m) => {
    const solid = [...Object.values(m.regions).map((r) => r.outline), ...m.mountains];
    for (const [a, b] of m.file.crossings) {
      const [p, q] = crossing(m.regions[a]!.outline, m.regions[b]!.outline, solid);
      for (let i = 0; i <= 200; i++) expect(solid.some((t) => inTile([p[0] + ((q[0] - p[0]) * i) / 200, p[1] + ((q[1] - p[1]) * i) / 200], t)), `${a} to ${b}`).toBe(false);
      expect(Math.hypot(q[0] - p[0], q[1] - p[1]), `${a} to ${b}`).toBeGreaterThan(60);
    }
  });
  it("draws last turn's arrows solid, so nothing shows through them", () => {
    expect(readFileSync(new URL("./MapArrow.svelte", import.meta.url), "utf8")).not.toMatch(/opacity/);
  });
});
