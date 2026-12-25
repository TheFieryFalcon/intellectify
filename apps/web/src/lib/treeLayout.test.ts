import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { CourseBundle } from "./content";
import { layoutTree, MAX_PER_ROW, NODE_W } from "./treeLayout";

const file = (c: string) => fileURLToPath(new URL(`../../static/content/${c}/course.json`, import.meta.url));

/** Real courses (built by `pnpm content`): sections stay narrow, and skills stay below what they build on. */
describe("skill tree layout", () => {
  for (const c of ["specialist", "methods", "chemistry", "physics"])
    it.skipIf(!existsSync(file(c)))(`${c}: at most ${MAX_PER_ROW} skills side by side in a section`, () => {
      const course = JSON.parse(readFileSync(file(c), "utf8")) as CourseBundle;
      const l = layoutTree(course);
      for (const u of course.units)
        for (const s of u.sections) {
          const rows = new Map<number, number>();
          for (const k of s.skills) {
            const n = l.nodes.get(k.id)!;
            const y = Math.round(n.y + n.h / 2);
            rows.set(y, (rows.get(y) ?? 0) + 1);
            for (const p of k.prereqs) if (s.skills.some((x) => x.id === p)) expect(l.nodes.get(p)!.y, `${p} above ${k.id}`).toBeLessThan(n.y);
          }
          expect(Math.max(...rows.values()), s.id).toBeLessThanOrEqual(MAX_PER_ROW);
        }
      for (const r of l.regions) for (const line of r.lines) expect(line.length * 6.4, `${r.id} title`).toBeLessThanOrEqual(r.w - 28);
      const all = [...l.nodes.values()];
      for (const a of all) for (const b of all) if (a.id < b.id && Math.abs(a.x - b.x) < NODE_W) expect(a.y + a.h <= b.y || b.y + b.h <= a.y, `${a.id} overlaps ${b.id}`).toBe(true);
    });
});
