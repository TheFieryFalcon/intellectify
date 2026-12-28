import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { CourseBundle } from "./content";
import { labelLines, layoutTree, longestBranch, MAX_PER_ROW, NODE_W } from "./treeLayout";

const file = (c: string) => fileURLToPath(new URL(`../../static/content/${c}/course.json`, import.meta.url));

/** Points along a line drawn with M, L and C. */
function sample(d: string): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = [];
  let at = { x: 0, y: 0 };
  for (const [, cmd, args] of d.matchAll(/([MLC])([^MLC]*)/g)) {
    const n = args!.trim().split(/[\s,]+/).map(Number);
    const p = [at, ...Array.from({ length: n.length / 2 }, (_, i) => ({ x: n[2 * i]!, y: n[2 * i + 1]! }))];
    const end = p.at(-1)!;
    for (let i = 0; cmd !== "M" && i <= 40; i++) {
      const t = i / 40, u = 1 - t;
      const mix = (k: "x" | "y") => (cmd === "L" ? u * at[k] + t * end[k] : u ** 3 * p[0]![k] + 3 * u * u * t * p[1]![k] + 3 * u * t * t * p[2]![k] + t ** 3 * p[3]![k]);
      out.push({ x: mix("x"), y: mix("y") });
    }
    at = end;
  }
  return out;
}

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

  // Lines between sections ran through skills and labels, so only a section's own links are drawn, clear of everything else.
  for (const c of ["specialist", "methods", "chemistry", "physics"])
    it.skipIf(!existsSync(file(c)))(`${c}: lines stay in their section, run down, and pass no skill or label`, () => {
      const course = JSON.parse(readFileSync(file(c), "utf8")) as CourseBundle;
      const l = layoutTree(course);
      const sectionOf = new Map(course.units.flatMap((u) => u.sections.flatMap((s) => s.skills.map((k) => [k.id, s.id] as const))));
      const hits: string[] = [];
      for (const e of l.edges) {
        if (sectionOf.get(e.from) !== sectionOf.get(e.to)) hits.push(`${e.from} -> ${e.to} leaves its section`);
        // The curved line, and the straight one the Hasse and Lattice themes draw.
        for (const d of [e.d, e.straight]) {
          const pts = sample(d);
          if (pts.some((p, i) => i > 0 && p.y < pts[i - 1]!.y - 0.5)) hits.push(`${e.from} -> ${e.to} turns up`);
          for (const n of l.nodes.values())
            if (n.id !== e.from && n.id !== e.to && pts.some((p) => Math.abs(p.x - n.cx) < 48 && p.y > n.y && p.y < n.y + n.h)) hits.push(`${e.from} -> ${e.to} through ${n.id}`);
        }
        expect(e.straight).not.toMatch(/[CSQ]/);
        // Neighbors in a column are joined by a straight line, not one a few pixels off.
        const dx = Math.abs(l.nodes.get(e.from)!.cx - l.nodes.get(e.to)!.cx);
        if (dx > 0.5 && dx < 16) hits.push(`${e.from} -> ${e.to} is kinked`);
      }
      expect(hits).toEqual([]);
    });

  // Tree Property's glowing branch used to jump between sections, where no line is drawn.
  for (const c of ["specialist", "methods", "chemistry", "physics"])
    it.skipIf(!existsSync(file(c)))(`${c}: the longest branch is one unbroken line`, () => {
      const course = JSON.parse(readFileSync(file(c), "utf8")) as CourseBundle;
      const drawn = new Set(layoutTree(course).edges.map((e) => `${e.from} ${e.to}`));
      const branch = longestBranch(course);
      expect(branch.length).toBeGreaterThan(3);
      for (let i = 1; i < branch.length; i++) expect(drawn, `${branch[i - 1]} -> ${branch[i]}`).toContain(`${branch[i - 1]} ${branch[i]}`);
    });

  it("wraps labels as the browser does", () => {
    // Line counts read from the page. The first three used to be a line short, the rest a line long.
    for (const [name, lines] of [["Chemical equations", 2], ["Free body diagrams", 2], ["Circles and sideways parabolas", 3], ["Counting principles", 1], ["The derivative from first principles", 2], ["Regions and loci in the complex plane", 2]] as const)
      expect(labelLines(name), name).toBe(lines);
  });
});
