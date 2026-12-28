/**
 * Pictures of structures (SPEC §9.4): Lewis structures, structural formulas and repeating units. In any Markdown,
 * a structure is a fenced block written in YAML, laid out automatically:
 *
 *   ```molecule
 *   smiles: CC(=O)O
 *   alt: The structural formula of ethanoic acid
 *   ```
 *
 * `lonePairs: true` adds every lone pair, and brackets with the charge around an ion. `geometry: cis` (or trans)
 * draws the groups on a C=C bond at an angle. `*` in the SMILES is an open bond at the end of a repeating unit.
 * The same code draws what a student has drawn. Browser-safe: no Node imports.
 */
import { GROUPS, OPEN, parseSmiles, withLonePairs, type Structure } from "@intellectify/checker";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

const Molecule = z
  .object({
    smiles: z.string().min(1),
    alt: z.string().min(1),
    lonePairs: z.boolean().default(false),
    geometry: z.enum(["cis", "trans"]).optional(),
  })
  .strict();
export type MoleculeT = z.infer<typeof Molecule>;

type Pt = [number, number];
const turn = ([x, y]: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

/** Places the atoms of a key, one unit apart: chains straight with right angles, as they are drawn in school. */
export function layoutStructure(s: Structure, geometry?: "cis" | "trans"): Structure {
  const n = s.atoms.length;
  const near = s.atoms.map((_, i) => s.bonds.flatMap((b) => (b.a === i ? [b.b] : b.b === i ? [b.a] : [])));
  const at: (Pt | null)[] = s.atoms.map(() => null);
  const ring = findRing(near);
  /** The size of what hangs off `i`, coming from `from`: longest chain first, so that it runs straight. A polymer's open bond outweighs any chain. */
  const depth = (i: number, from: number, seen: number[] = []): number =>
    seen.includes(i) ? 0 : (s.atoms[i]!.el === "H" ? 0.5 : s.atoms[i]!.el === OPEN ? 100 : 1) + Math.max(0, ...near[i]!.filter((j) => j !== from).map((j) => depth(j, i, [...seen, i])));
  const bend = new Map<number, Pt>();
  const todo: { i: number; from: number; dirs: Pt[] }[] = [];
  /** Queues the neighbors of a placed atom, each with the directions it may take. */
  const spread = (i: number, from: number, out: Pt) => {
    const next = near[i]!.filter((j) => j !== from && !ring.includes(j)).sort((a, b) => depth(b, i) - depth(a, i));
    return next.map((j) => {
      const fixed = bend.get(j);
      const many = near[i]!.length > 4;
      return { i: j, from: i, dirs: fixed ? [fixed] : many ? [0, 60, -60, 120, -120, 90, -90].map((d) => turn(out, d)) : [0, -90, 90].map((d) => turn(out, d)) };
    });
  };
  const double = geometry ? s.bonds.find((b) => b.order === 2 && s.atoms[b.a]!.el === "C" && s.atoms[b.b]!.el === "C") : undefined;
  if (ring.length) {
    const r = 0.5 / Math.sin(Math.PI / ring.length);
    ring.forEach((i, k) => {
      const a = (2 * Math.PI * k) / ring.length + (ring.length % 2 ? -Math.PI / 2 : 0);
      at[i] = [r * Math.cos(a), r * Math.sin(a)];
    });
    for (const i of ring) {
      const [x, y] = at[i]!;
      const out: Pt = [x / r, y / r];
      const free = near[i]!.filter((j) => !ring.includes(j)).sort((a, b) => depth(b, i) - depth(a, i));
      free.forEach((j, k) => todo.push({ i: j, from: i, dirs: free.length === 1 ? [out] : [turn(out, k ? 35 : -35), out] }));
    }
  } else if (double) {
    at[double.a] = [0, 0];
    at[double.b] = [1, 0];
    for (const [c, other, out] of [[double.a, double.b, -1], [double.b, double.a, 1]] as const) {
      const rest = near[c]!.filter((j) => j !== other).sort((a, b) => depth(b, c) - depth(a, c));
      const up = c === double.a || geometry === "cis" ? -1 : 1;
      rest.forEach((j, k) => todo.push({ i: j, from: c, dirs: [[out * 0.55, (k ? -up : up) * 0.85]] }));
    }
  } else {
    // Start from the end of the longest chain, so that it runs from left to right.
    const heavy = s.atoms.flatMap((a, i) => (a.el === "H" && n > 2 ? [] : [i]));
    const ends = heavy.map((i) => ({ i, d: depth(i, -1) }));
    const longest = Math.max(...ends.map((e) => e.d));
    const start = ends.find((e) => e.d === longest)!.i;
    at[start] = [0, 0];
    const next = near[start]!.slice().sort((a, b) => depth(b, start) - depth(a, start));
    const many = next.length > 4;
    next.forEach((j) => todo.push({ i: j, from: start, dirs: (many ? [0, 60, 120, 180, -120, -60, 90, -90] : [0, 180, -90, 90]).map((d) => turn([1, 0], d)) }));
  }
  let tries = 0;
  const place = (queue: typeof todo): boolean => {
    if (!queue.length) return true;
    if (++tries > 20000) return false;
    const [first, ...rest] = queue as [(typeof todo)[number], ...typeof todo];
    const [x, y] = at[first.from]!;
    const others = rest.filter((o) => o.from === first.from).length;
    for (const long of s.atoms[first.i]!.el === "H" || others > 3 ? [1] : [1, 2, 3])
      for (const [dx, dy] of first.dirs) {
        const p: Pt = [x + dx * long, y + dy * long];
        if (at.some((q) => q && Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.8)) continue;
        if (crosses(p, at[first.from]!)) continue;
        at[first.i] = p;
        if (place([...spread(first.i, first.from, [dx, dy]), ...rest])) return true;
        at[first.i] = null;
      }
    return false;
  };
  /** Would a bond between these points run over an atom or another bond? */
  const crosses = (p: Pt, q: Pt) =>
    s.bonds.some((b) => {
      const [c, d] = [at[b.a], at[b.b]];
      if (!c || !d) return false;
      const side = (u: Pt, v: Pt, w: Pt) => Math.sign(Math.round(1e6 * ((v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]))));
      return side(p, q, c) * side(p, q, d) < 0 && side(c, d, p) * side(c, d, q) < 0;
    }) ||
    at.some((c) => c && c !== q && onSegment(c, p, q)) ||
    s.bonds.some((b) => at[b.a] && at[b.b] && onSegment(p, at[b.a]!, at[b.b]!));
  if (!place(todo)) throw new Error("couldn't lay out the structure");
  return { ...s, atoms: s.atoms.map((a, i) => ({ ...a, x: at[i]![0], y: at[i]![1] })) };
}
function onSegment(c: Pt, p: Pt, q: Pt): boolean {
  const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
  const t = ((c[0] - p[0]) * dx + (c[1] - p[1]) * dy) / (dx * dx + dy * dy);
  return t > 0.05 && t < 0.95 && Math.hypot(c[0] - p[0] - t * dx, c[1] - p[1] - t * dy) < 0.3;
}
/** The atoms of the smallest ring, in order, or none: the shortest way around from one atom to a neighbor. */
function findRing(near: number[][]): number[] {
  let best: number[] = [];
  near.forEach((next, a) => {
    for (const b of next) {
      const queue: number[][] = [[a]];
      const seen = new Set([a]);
      for (const path of queue) {
        const last = path.at(-1)!;
        if (last === b) {
          if (path.length > 2 && (!best.length || path.length < best.length)) best = path;
          break;
        }
        for (const j of near[last]!) {
          if (seen.has(j) || (last === a && j === b)) continue;
          seen.add(j);
          queue.push([...path, j]);
        }
      }
    }
  });
  return best;
}

/* ───────────────────────── Drawing ───────────────────────── */

/** Pixels in one unit (one bond). */
export const UNIT = 44;
const FONT = 17;
const SUBSCRIPTS: Record<string, string> = { CH3: "H₃C", CH2: "H₂C", CH: "HC", OH: "HO", NH2: "H₂N", NH: "HN", NH3: "H₃N", COOH: "HOOC" };
export const atomLabel = (el: string, reversed = false) => (el === OPEN ? "" : reversed && SUBSCRIPTS[el] ? SUBSCRIPTS[el]! : el.replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[Number(d)]!));
const f = (x: number) => String(Math.round(x * 10) / 10);

/** What is inside the SVG: bonds, labels, lone pairs, charges and brackets, at UNIT pixels to a bond. */
export function structureShapes(s: Structure): { body: string; box: [number, number, number, number] } {
  const out: string[] = [];
  const p = s.atoms.map((a): Pt => [a.x * UNIT, a.y * UNIT]);
  const dirs = s.atoms.map((_, i) => s.bonds.flatMap((b) => (b.a === i ? [angle(p[i]!, p[b.b]!)] : b.b === i ? [angle(p[i]!, p[b.a]!)] : [])));
  const labels = s.atoms.map((a, i) => {
    const xs = dirs[i]!.map((d) => Math.cos(d));
    return atomLabel(a.el, a.el in GROUPS && xs.some((x) => x > 0.3) && !xs.some((x) => x < -0.3));
  });
  const half = labels.map((l): Pt => [l ? Math.max(8, [...l].reduce((t, c) => t + (/[₀-₉]/.test(c) ? 6 : c === "I" ? 5 : /[a-z]/.test(c) ? 7 : 12.5), 0) / 2) + 2 : 0, l ? 10 : 0]);
  /** Where a line from atom i toward angle d leaves its label. */
  const edge = (i: number, d: number): number => {
    const [w, h] = half[i]!;
    if (!w) return 0;
    return Math.min(w / Math.max(1e-6, Math.abs(Math.cos(d))), h / Math.max(1e-6, Math.abs(Math.sin(d)))) + 1;
  };
  for (const b of s.bonds) {
    const d = angle(p[b.a]!, p[b.b]!);
    const len = Math.hypot(p[b.b]![0] - p[b.a]![0], p[b.b]![1] - p[b.a]![1]);
    const [from, to] = [edge(b.a, d), len - edge(b.b, d + Math.PI)];
    if (to - from < 2) continue;
    for (const off of b.order === 1 ? [0] : b.order === 2 ? [-3, 3] : [-5, 0, 5]) {
      const q = (t: number) => [p[b.a]![0] + Math.cos(d) * t - Math.sin(d) * off, p[b.a]![1] + Math.sin(d) * t + Math.cos(d) * off];
      const [x1, y1] = q(from);
      const [x2, y2] = q(to);
      out.push(`<line x1="${f(x1!)}" y1="${f(y1!)}" x2="${f(x2!)}" y2="${f(y2!)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`);
    }
  }
  s.atoms.forEach((a, i) => {
    const [x, y] = p[i]!;
    if (labels[i]) out.push(`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="${FONT}" fill="currentColor">${labels[i]}</text>`);
    const busy = [...dirs[i]!];
    const free = () => {
      const [best] = [-90, 90, 0, 180, -45, 45, -135, 135].map((deg) => (deg * Math.PI) / 180).map((d) => ({ d, room: Math.min(9, ...busy.map((o) => apart(o, d))) })).sort((u, v) => v.room - u.room);
      busy.push(best!.d);
      return best!.d;
    };
    for (let k = 0; k < a.lone; k++) {
      const d = free();
      const r = edge(i, d) + 5;
      for (const off of [-3.6, 3.6]) out.push(`<circle cx="${f(x + Math.cos(d) * r - Math.sin(d) * off)}" cy="${f(y + Math.sin(d) * r + Math.cos(d) * off)}" r="1.9" fill="currentColor"/>`);
    }
    if (a.charge) out.push(`<text x="${f(x + half[i]![0] + 3)}" y="${f(y - 10)}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="currentColor">${charge(a.charge)}</text>`);
  });
  const xs = p.map((q) => q[0]);
  const ys = p.map((q) => q[1]);
  const pad = 26;
  let box: [number, number, number, number] = [Math.min(0, ...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad];
  if (p.length) box = [Math.min(...xs) - pad, box[1], box[2], box[3]];
  if (s.charge) {
    const [l, t, r, b] = box;
    out.push(`<path d="M${f(l + 7)} ${f(t)} H${f(l)} V${f(b)} H${f(l + 7)} M${f(r - 7)} ${f(t)} H${f(r)} V${f(b)} H${f(r - 7)}" fill="none" stroke="currentColor" stroke-width="1.6"/>`);
    out.push(`<text x="${f(r + 5)}" y="${f(t + 5)}" dominant-baseline="central" font-size="14" font-weight="600" fill="currentColor">${charge(s.charge)}</text>`);
    box = [l - 4, t - 8, r + 26, b + 4];
  }
  return { body: out.join(""), box };
}
const angle = (a: Pt, b: Pt) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const apart = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/** 1 → +, −2 → 2−. */
export const charge = (n: number) => `${Math.abs(n) > 1 ? Math.abs(n) : ""}${n > 0 ? "+" : "−"}`;

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
/** A whole SVG of a structure whose atoms have places. */
export function renderStructure(s: Structure, alt: string): string {
  const { body, box } = structureShapes(s);
  const [w, h] = [box[2] - box[0], box[3] - box[1]];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.map((v, i) => f(i === 2 ? w : i === 3 ? h : v)).join(" ")}" width="${f(w)}" height="${f(h)}" role="img" aria-label="${esc(alt)}" style="max-width:100%;height:auto;color:var(--ink,#111);font-family:var(--font-body,sans-serif)">${body}</svg>`;
}

/** A structure from its key. An ion with lone pairs shown is a Lewis structure, so its charge goes outside brackets. */
export function renderMolecule(m: MoleculeT): string {
  const s = parseSmiles(m.smiles);
  const placed = layoutStructure(m.lonePairs ? withLonePairs(s) : s, m.geometry);
  const total = placed.atoms.reduce((t, a) => t + a.charge, 0);
  return renderStructure(m.lonePairs ? { ...placed, charge: total, atoms: placed.atoms.map((a) => ({ ...a, charge: 0 })) } : placed, m.alt);
}

const BLOCK = /^```molecule[ \t]*\n([\s\S]*?)\n?^```[ \t]*$/gm;
/** Replace every molecule block, like mapDiagrams. */
export function mapMolecules(markdown: string, replace: (m: MoleculeT) => string, onError: (err: Error) => string): string {
  return markdown.replace(BLOCK, (_, src: string) => {
    try {
      const r = Molecule.safeParse(parseYaml(src));
      if (!r.success) throw new Error(`molecule: ${r.error.issues.map((i) => `${i.path.join(".") || "block"}: ${i.message}`).join("; ")}`);
      return replace(r.data);
    } catch (err) {
      return onError(err as Error);
    }
  });
}
