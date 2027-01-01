import dagre from "dagre";
import type { CourseBundle } from "./content";

/** Node box: progress shape on top, label below. */
export const NODE_W = 112;
/** Height of the shape area by skill size (SPEC §16.2): small circle, medium circle, small diamond, large diamond. */
export const SHAPE_H = { small: 32, medium: 44, large: 50, cornerstone: 68 } as const;
/** Label metrics (must match .label in TechTree.svelte). */
export const LABEL_W = 108;
const LABEL_LINE = 14.5;
const LABEL_GAP = 7;
/** Letter widths of the 11px label font (Inter), in pixels; anything else counts as 6.5. */
const LETTER_W = new Map(
  Object.entries({
    "ijl": 2.7, "I": 3, " ": 3.1, ",.": 3.2, "'": 3.3, "t": 3.6, "fr": 4.1, "1": 4.5, "-": 5.1, "–": 5.5, "s": 5.8, "kx": 6,
    "z": 6.1, "avyL7": 6.2, "cJ": 6.3, "e": 6.4, "hnuF5": 6.5, "oE": 6.6, "bdgpq2": 6.7, "3689": 6.8, "Z0": 6.9, "P": 7,
    "RST4": 7.1, "B": 7.2, "×": 7.3, "K": 7.4, "XY": 7.5, "AV": 7.6, "D": 7.9, "C": 8, "GHU": 8.2, "N": 8.3, "OQ": 8.4, "w": 9,
    "m": 9.6, "M": 9.9, "W": 10.8,
  }).flatMap(([letters, w]) => [...letters].map((c) => [c, w] as const)),
);
const textWidth = (text: string) => [...text].reduce((t, c) => t + (LETTER_W.get(c) ?? 6.5), 0);

/** Lines a label wraps to (LABEL_W less its side padding). Lines between skills start below it, so a miss leaves a gap or hides one. */
export function labelLines(text: string): number {
  let lines = 1;
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && textWidth(`${line} ${word}`) > LABEL_W - 6) {
      lines++;
      line = word;
    } else line += (line ? " " : "") + word;
  }
  return lines;
}
export const nodeHeight = (size: keyof typeof SHAPE_H, name: string) => SHAPE_H[size] + LABEL_GAP + labelLines(name) * LABEL_LINE + 4;
const SECTION_LABEL = 30;
/** Each extra line of a section title. */
export const TITLE_LINE = 15;
/** Room for the quiz and Challenge side by side. */
const MIN_SECTION_W = 176;

/** A section title in lines that fit its region, leaving room for the rank after it ("(Platinum)"). */
export function titleLines(name: string, w: number): string[] {
  const fits = Math.floor((w - 28) / 6.4);
  const lines: string[] = [];
  for (const word of name.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= fits) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
/** Row at the foot of each section for its quiz and Challenge (with clear space above it), and one below each unit for its quiz. */
const REVIEW_ROW = 124;
/**
 * From a region's bottom edge up to its review icons' centers: half the tile (19), the gap (6),
 * the label (14.5) and ~18px of padding below it, about the region's corner radius.
 */
const REVIEW_FROM_BOTTOM = 58;
const UNIT_QUIZ_ROW = 86;
/** Review icon size (must match .review in TechTree.svelte). */
export const REVIEW_SIZE = 38;
const UNIT_HEADER = 34;
const YEAR_HEADER = 40;
const UNIT_GAP = 28;
const SECTION_GAP = 14;

export interface LaidOutNode {
  id: string;
  unit: number;
  /** Top-left of the node box. */
  x: number;
  y: number;
  /** Node height (shape plus label). */
  h: number;
  /** Center of the shape. */
  cx: number;
  cy: number;
  /** Half the shape's height (its "radius"). */
  r: number;
}
export interface LaidOutRegion {
  id: string;
  name: string;
  /** The name, wrapped to the region. */
  lines: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}
/** A line between two skills of the same section. Links to other sections aren't drawn (SPEC §16.2). */
export interface LaidOutEdge {
  from: string;
  to: string;
  d: string;
  /** The same route in straight lines (Hasse and Lattice themes). */
  straight: string;
}
/** A review on the map (SPEC §8): a section's quiz and Challenge, and each unit's quiz. */
export interface LaidOutReview {
  kind: "section-quiz" | "challenge" | "unit-quiz";
  /** Section ID, or unit number as text. */
  id: string;
  /** Center of the icon. */
  cx: number;
  cy: number;
}
export interface TreeLayout {
  width: number;
  height: number;
  nodes: Map<string, LaidOutNode>;
  regions: LaidOutRegion[];
  edges: LaidOutEdge[];
  reviews: LaidOutReview[];
  headers: { kind: "year" | "unit"; text: string; x: number; y: number }[];
}

/**
 * One map per course (SPEC §16.2): units stacked top to bottom, Year 11 above Year 12.
 * Each section is its own layered graph (dagre), so skills branch the way their prerequisites do;
 * a unit's sections sit side by side, top-aligned. A section that would be too wide goes on a grid (gridSection).
 */
export function layoutTree(course: CourseBundle): TreeLayout {
  const units = course.units.map((u) => {
    const sections = u.sections.map((s) => {
      // Try dagre's three rankers: fewest crossings first, then the shortest total edge length.
      let best: { g: dagre.graphlib.Graph; cost: number } | null = null;
      for (const ranker of ["network-simplex", "tight-tree", "longest-path"] as const) {
        const g = buildSectionGraph(s, ranker);
        dagre.layout(g);
        untangle(g, s);
        alignColumns(g, s);
        const length = g.edges().reduce((t, e) => t + Math.abs(g.node(e.w).y - g.node(e.v).y) + Math.abs(g.node(e.w).x - g.node(e.v).x) * 0.25, 0);
        const cost = countCrossings(g) * 1e6 + length;
        if (!best || cost < best.cost - 0.5) best = { g, cost };
      }
      const g = (best!.g.graph().width ?? 0) > MAX_SECTION_W + COL / 2 ? gridSection(s) : best!.g;
      const gw = g.graph().width ?? 0;
      const w = Math.max(MIN_SECTION_W, gw);
      return { section: s, g, w, inset: (w - gw) / 2, lines: titleLines(s.name, w), h: g.graph().height ?? 0 };
    });
    // Skills start level across a unit, below its longest title.
    const label = SECTION_LABEL + TITLE_LINE * (Math.max(...sections.map((x) => x.lines.length)) - 1);
    const w = sections.reduce((t, x) => t + x.w, 0) + SECTION_GAP * Math.max(0, sections.length - 1);
    return { unit: u, sections, label, w, h: Math.max(...sections.map((x) => x.h)) + label + REVIEW_ROW };
  });

  const width = Math.max(...units.map((x) => x.w));
  const nodes = new Map<string, LaidOutNode>();
  const regions: LaidOutRegion[] = [];
  const headers: TreeLayout["headers"] = [];
  const edges: LaidOutEdge[] = [];
  const reviews: LaidOutReview[] = [];
  let y = 0;
  let year: number | null = null;

  for (const { unit, sections, label, w, h } of units) {
    if (unit.year !== year) {
      year = unit.year;
      headers.push({ kind: "year", text: `Year ${year}`, x: 0, y });
      y += YEAR_HEADER;
    }
    headers.push({ kind: "unit", text: `Unit ${unit.number}`, x: 0, y });
    y += UNIT_HEADER;
    let ox = (width - w) / 2;
    for (const { section: s, g, w: sw, inset, lines } of sections) {
      // Every region in a unit gets the same height, so their bottoms line up too.
      regions.push({ id: s.id, name: s.name, lines, x: ox, y, w: sw, h });
      // The section's quiz and Challenge sit side by side at the foot of its region.
      const ry = y + h - REVIEW_FROM_BOTTOM;
      reviews.push({ kind: "section-quiz", id: s.id, cx: ox + sw / 2 - 44, cy: ry }, { kind: "challenge", id: s.id, cx: ox + sw / 2 + 44, cy: ry });
      for (const k of s.skills) {
        const n = g.node(k.id);
        const x = ox + inset + n.x - NODE_W / 2;
        const nh = nodeHeight(k.size, k.name);
        const top = y + n.y - nh / 2 + label;
        nodes.set(k.id, { id: k.id, unit: unit.number, x, y: top, h: nh, cx: x + NODE_W / 2, cy: top + SHAPE_H[k.size] / 2, r: SHAPE_H[k.size] / 2 });
      }
      // Edges inside a section follow dagre's routes, which pass between nodes instead of through them.
      for (const e of g.edges()) {
        const a = nodes.get(e.v);
        const b = nodes.get(e.w);
        const pts = g.edge(e)?.points ?? [];
        if (!a || !b) continue;
        const start = { x: a.cx, y: a.y + a.h };
        const end = { x: b.cx, y: b.y - 2 };
        // Keep only route points strictly between the stubs, so the curve never doubles back.
        const mid = pts
          .slice(1, -1)
          // Straight past each row in between, so the line only turns in the clear space below it.
          .flatMap((p) => {
            const row = s.skills.map((k) => g.node(k.id)).filter((n) => Math.abs(n.y - p.y) < n.height / 2 - 1);
            if (!row.length) return [p];
            const top = { x: p.x, y: Math.min(...row.map((n) => n.y - n.height / 2)) };
            const bottom = { x: p.x, y: Math.max(...row.map((n) => n.y + n.height / 2)) };
            // Each twice: the curve only starts to turn at a repeated point.
            return [top, top, bottom, bottom];
          })
          .map((p) => ({ x: ox + inset + p.x, y: y + p.y + label }))
          // A lane a few pixels off the skill it leads to is moved onto it.
          .map((p) => (Math.abs(p.x - end.x) < 16 ? { ...p, x: end.x } : p))
          .filter((p) => p.y > start.y + 14 && p.y < end.y - 14);
        if (pts.length <= 3 || !mid.length) {
          // Neighboring rows: a simple S-curve, vertical at both ends.
          const bend = (end.y - start.y) / 2;
          edges.push({ from: e.v, to: e.w, straight: polyline([start, end]), d: `M${start.x},${start.y} C${start.x},${start.y + bend} ${end.x},${end.y - bend} ${end.x},${end.y}` });
        } else {
          // Longer edges follow dagre's lane between nodes, with short vertical stubs at both ends.
          const route = [start, { x: start.x, y: start.y + 10 }, ...mid, { x: end.x, y: end.y - 10 }, end];
          edges.push({ from: e.v, to: e.w, straight: polyline([start, ...mid, end]), d: smoothPath(route) });
        }
      }
      ox += sw + SECTION_GAP;
    }
    y += h;
    // The unit quiz, centered below the unit's sections.
    reviews.push({ kind: "unit-quiz", id: String(unit.number), cx: width / 2, cy: y + UNIT_QUIZ_ROW / 2 - 4 });
    y += UNIT_QUIZ_ROW + UNIT_GAP;
  }

  return { width, height: y, nodes, regions, edges, reviews, headers };
}

type Section = CourseBundle["units"][number]["sections"][number];

/** Most skills side by side in one section. A wider section is laid out on a grid instead (see gridSection). */
export const MAX_PER_ROW = 4;
const COL = NODE_W + 14;
/** The width of a section with a full row. */
const MAX_SECTION_W = MAX_PER_ROW * COL + 14;

/**
 * A section too wide for dagre: rows of at most MAX_PER_ROW skills, each skill below everything it builds on.
 * Skills with the longest chain below them go first, so skills nothing depends on fill the gaps. Each row is
 * then ordered (skills sit on columns or halfway between) for the fewest crossings and the shortest lines.
 */
function gridSection(s: Section): dagre.graphlib.Graph {
  const g = buildSectionGraph(s, "longest-path");
  const links = g.edges().map((e) => ({ v: e.v, w: e.w }));
  const chain = (id: string): number => links.reduce((t, e) => (e.v === id ? Math.max(t, 1 + chain(e.w)) : t), 0);
  const rowOf = new Map<string, number>();
  const rows: string[][] = [];
  let left = s.skills.map((k, i) => ({ id: k.id, i, chain: chain(k.id) })).sort((x, y) => y.chain - x.chain || x.i - y.i);
  while (left.length) {
    const ready = left.filter((k) => links.every((e) => e.w !== k.id || rowOf.has(e.v))).slice(0, MAX_PER_ROW);
    // A cycle is refused by the content build; without one, something is always ready.
    if (!ready.length) break;
    for (const k of ready) rowOf.set(k.id, rows.length);
    rows.push(ready.sort((x, y) => x.i - y.i).map((k) => k.id));
    left = left.filter((k) => !rowOf.has(k.id));
  }
  const cols = Math.max(...rows.map((r) => r.length));

  // Columns are counted in halves, and neighbors stay two halves apart.
  const last = 2 * (cols - 1);
  const placings = (ids: string[], from = 0): Map<string, number>[] =>
    !ids.length ? [new Map()] : ids.flatMap((id) => {
      const rest = ids.filter((x) => x !== id);
      return Array.from({ length: Math.max(0, last - from + 1) }, (_, i) => from + i).flatMap((c) => placings(rest, c + 2).map((m) => new Map(m).set(id, c)));
    });
  const at = new Map<string, number>();
  for (const r of rows) r.forEach((id, i) => at.set(id, Math.min(last, 2 * i + (cols - r.length))));

  /** Where a line passes a row between its ends: the free gap nearest its straight path. */
  const lane = (row: number, x: number) => {
    const taken = rows[row]!.map((id) => at.get(id)!);
    const gaps = Array.from({ length: last + 3 }, (_, i) => i - 1).filter((c) => taken.every((t) => Math.abs(t - c) >= 1));
    return gaps.reduce((best, c) => (Math.abs(c - x) < Math.abs(best - x) ? c : best));
  };
  const path = (e: { v: string; w: string }) => {
    const r1 = rowOf.get(e.v)!, r2 = rowOf.get(e.w)!, x1 = at.get(e.v)!, x2 = at.get(e.w)!;
    const xs = [x1];
    for (let r = r1 + 1; r < r2; r++) xs.push(lane(r, x1 + ((x2 - x1) * (r - r1)) / (r2 - r1)));
    return { r1, xs: [...xs, x2] };
  };
  const cost = () => {
    const segs = links.flatMap((e) => {
      const { r1, xs } = path(e);
      return xs.slice(1).map((x, i) => ({ v: e.v, w: e.w, r: r1 + i, a: xs[i]!, b: x }));
    });
    let t = 0;
    segs.forEach((p, i) => {
      t += (p.a - p.b) ** 2 + Math.abs(p.a - p.b);
      for (const q of segs.slice(i + 1)) if (p.r === q.r && p.v !== q.v && p.w !== q.w && (p.a - q.a) * (p.b - q.b) < 0) t += 1000;
    });
    return t;
  };
  for (let pass = 0, before = Infinity; pass < 8; pass++) {
    for (const r of pass % 2 ? [...rows].reverse() : rows) {
      let best = { cost: cost(), at: new Map(r.map((id) => [id, at.get(id)!])) };
      for (const m of placings(r)) {
        for (const [id, c] of m) at.set(id, c);
        const c = cost();
        if (c < best.cost) best = { cost: c, at: m };
      }
      for (const [id, c] of best.at) at.set(id, c);
    }
    const now = cost();
    if (now >= before) break;
    before = now;
  }

  const px = (c: number) => 14 + NODE_W / 2 + (c * COL) / 2;
  let y = 8;
  const band = rows.map((r) => {
    const h = Math.max(...r.map((id) => g.node(id).height));
    for (const id of r) Object.assign(g.node(id), { x: px(at.get(id)!), y: y + h / 2 });
    const top = y;
    y += h + 40;
    return { top, bottom: top + h };
  });
  for (const e of g.edges()) {
    const { r1, xs } = path(e);
    const mid = xs.slice(1, -1).flatMap((c, i) => {
      const x = Math.min(cols * COL + 7, Math.max(7, px(c)));
      const top = { x, y: band[r1 + 1 + i]!.top }, bottom = { x, y: band[r1 + 1 + i]!.bottom };
      return [top, top, bottom, bottom];
    });
    g.setEdge(e, { points: mid.length ? [{ x: px(xs[0]!), y: 0 }, ...mid, { x: px(xs.at(-1)!), y: 0 }] : [] });
  }
  Object.assign(g.graph(), { width: cols * COL + 14, height: y - 40 + 8 });
  return g;
}

/** The dagre graph for one section: its skills, joined by direct same-section prerequisites. */
function buildSectionGraph(s: Section, ranker: "network-simplex" | "tight-tree" | "longest-path"): dagre.graphlib.Graph {
  const g = new dagre.graphlib.Graph();
  g.setGraph({ rankdir: "TB", nodesep: 14, edgesep: 12, ranksep: 40, marginx: 14, marginy: 8, ranker });
  g.setDefaultEdgeLabel(() => ({}));
  for (const k of s.skills) g.setNode(k.id, { width: NODE_W, height: nodeHeight(k.size, k.name) });
  // Shortcuts are dropped: if A → B → C, the direct link A → C isn't drawn (hovering still traces it).
  const inSection = new Set(s.skills.map((k) => k.id));
  const local = new Map(s.skills.map((k) => [k.id, k.prereqs.filter((p) => inSection.has(p))]));
  const reaches = (from: string, to: string): boolean => {
    const stack = [to];
    const seen = new Set<string>();
    while (stack.length) {
      const x = stack.pop()!;
      for (const p of local.get(x) ?? []) {
        if (p === from) return true;
        if (!seen.has(p)) (seen.add(p), stack.push(p));
      }
    }
    return false;
  };
  for (const k of s.skills) {
    const direct = local.get(k.id)!;
    for (const p of direct) if (!direct.some((q) => q !== p && reaches(p, q))) g.setEdge(p, k.id);
  }
  return g;
}

/**
 * Dagre's ordering sometimes leaves avoidable crossings. Swap neighboring nodes in the
 * same row whenever that reduces crossings. Edges touching a moved node lose dagre's route
 * and are drawn as plain curves.
 */
function untangle(g: dagre.graphlib.Graph, s: Section): void {
  const moved = new Set<string>();
  {
    const rows = new Map<number, string[]>();
    for (const k of s.skills) {
      const key = Math.round(g.node(k.id).y);
      rows.set(key, [...(rows.get(key) ?? []), k.id]);
    }
    for (let pass = 0; pass < 4; pass++) {
      let improved = false;
      for (const ids of rows.values()) {
        ids.sort((a, b) => g.node(a).x - g.node(b).x);
        for (let i = 0; i + 1 < ids.length; i++) {
          const a = g.node(ids[i]!), b = g.node(ids[i + 1]!);
          const before = countCrossings(g);
          [a.x, b.x] = [b.x, a.x];
          if (countCrossings(g) < before) {
            improved = true;
            moved.add(ids[i]!).add(ids[i + 1]!);
            [ids[i], ids[i + 1]] = [ids[i + 1]!, ids[i]!];
          } else [a.x, b.x] = [b.x, a.x];
        }
      }
      if (!improved) break;
    }
  }
  for (const e of g.edges()) if (moved.has(e.v) || moved.has(e.w)) g.edge(e).points = [];
}

/** Dagre leaves skills a few pixels off the one above, which kinks the line between them. Such near-columns become one. */
function alignColumns(g: dagre.graphlib.Graph, s: Section): void {
  const nodes = s.skills.map((k) => g.node(k.id)).sort((a, b) => a.x - b.x);
  let column: typeof nodes = [];
  const close = () => {
    const x = column.reduce((t, n) => t + n.x, 0) / column.length;
    for (const n of column) n.x = x;
  };
  for (const n of nodes) {
    if (column.length && n.x - column[0]!.x > 16) (close(), (column = []));
    column.push(n);
  }
  if (column.length) close();
}

/** Pairs of edges whose straight center-to-center segments cross (a cheap proxy for visual crossings). */
function countCrossings(g: dagre.graphlib.Graph): number {
  const segs = g.edges().map((e) => {
    const a = g.node(e.v), b = g.node(e.w);
    return { v: e.v, w: e.w, x1: a.x, y1: a.y + a.height / 2, x2: b.x, y2: b.y - b.height / 2 };
  });
  const cross = (p: (typeof segs)[number], q: (typeof segs)[number]) => {
    if (p.v === q.v || p.w === q.w || p.v === q.w || p.w === q.v) return false;
    const d = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    const d1 = d(p.x1, p.y1, p.x2, p.y2, q.x1, q.y1), d2 = d(p.x1, p.y1, p.x2, p.y2, q.x2, q.y2);
    const d3 = d(q.x1, q.y1, q.x2, q.y2, p.x1, p.y1), d4 = d(q.x1, q.y1, q.x2, q.y2, p.x2, p.y2);
    return d1 * d2 < 0 && d3 * d4 < 0;
  };
  let n = 0;
  for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) if (cross(segs[i]!, segs[j]!)) n++;
  return n;
}

function polyline(pts: { x: number; y: number }[]): string {
  const at = pts.map((p) => `${Math.round(p.x * 10) / 10},${Math.round(p.y * 10) / 10}`);
  return `M${at.filter((p, i) => p !== at[i - 1]).join(" L")}`;
}

/** A smooth curve through the route points (uniform cubic B-spline, as in d3's curveBasis). */
function smoothPath(pts: { x: number; y: number }[]): string {
  const f = (n: number) => Math.round(n * 10) / 10;
  if (pts.length < 3) return `M${f(pts[0]!.x)},${f(pts[0]!.y)} L${f(pts.at(-1)!.x)},${f(pts.at(-1)!.y)}`;
  let d = `M${f(pts[0]!.x)},${f(pts[0]!.y)}`;
  const p = pts;
  d += ` L${f((5 * p[0]!.x + p[1]!.x) / 6)},${f((5 * p[0]!.y + p[1]!.y) / 6)}`;
  const bez = (a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }) =>
    ` C${f((2 * a.x + b.x) / 3)},${f((2 * a.y + b.y) / 3)} ${f((a.x + 2 * b.x) / 3)},${f((a.y + 2 * b.y) / 3)} ${f((a.x + 4 * b.x + c.x) / 6)},${f((a.y + 4 * b.y + c.y) / 6)}`;
  for (let i = 2; i < p.length; i++) d += bez(p[i - 2]!, p[i - 1]!, p[i]!);
  const n = p.length;
  d += bez(p[n - 2]!, p[n - 1]!, p[n - 1]!);
  d += ` L${f(p[n - 1]!.x)},${f(p[n - 1]!.y)}`;
  return d;
}

/** The longest chain of prerequisites inside one section, so every link along it is drawn (Tree Property theme). */
export function longestBranch(course: CourseBundle): string[] {
  let best: string[] = [];
  for (const s of course.units.flatMap((u) => u.sections)) {
    const prereqs = new Map(s.skills.map((k) => [k.id, k.prereqs]));
    const memo = new Map<string, string[]>();
    const chain = (id: string): string[] => {
      if (!memo.has(id)) {
        const below = prereqs.get(id)!.filter((p) => prereqs.has(p)).map(chain);
        memo.set(id, [...below.reduce((a, b) => (b.length > a.length ? b : a), []), id]);
      }
      return memo.get(id)!;
    };
    for (const k of s.skills) if (chain(k.id).length > best.length) best = chain(k.id);
  }
  return best;
}
