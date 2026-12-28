/**
 * Drawn structures (docs/SPEC.md §7.1, §9.2): Lewis structures, structural formulas and the repeating units of
 * polymers. A key is written in SMILES (`CC(=O)O`, `[NH4+]`, `*CC(*)Cl` for a repeating unit, whose `*` are the
 * open bonds at its ends). A student's drawing is stored as text by `writeStructure`. Two drawings are the same
 * if their atoms, bonds, charges and (for a Lewis structure) lone pairs match, wherever they are on the page.
 */

export interface StructureAtom {
  /** An element, a group such as CH3 (see GROUPS), or * for an open bond. */
  el: string;
  charge: number;
  /** Lone pairs drawn on it. */
  lone: number;
  x: number;
  y: number;
}
/** a and b are indexes of atoms. */
export interface StructureBond {
  a: number;
  b: number;
  order: number;
}
export interface Structure {
  atoms: StructureAtom[];
  bonds: StructureBond[];
  /** The charge written outside the brackets of a Lewis structure. */
  charge: number;
}

export interface StructureSpec {
  type: "structure";
  /** SMILES. */
  key: string;
  /** Other structures that are also right, such as a second Kekulé form. */
  accept?: string[];
  /** A Lewis structure: every lone pair has to be shown, and an ion's charge is written outside brackets. */
  lonePairs?: boolean;
  /** Which side of the key's C=C bond its two groups are on. */
  geometry?: "cis" | "trans";
}

export class StructureError extends Error {}

export const OPEN = "*";
export const VALENCE_ELECTRONS: Record<string, number> = { H: 1, Be: 2, B: 3, C: 4, Si: 4, N: 5, P: 5, O: 6, S: 6, F: 7, Cl: 7, Br: 7, I: 7, Xe: 8 };
export const STRUCTURE_ELEMENTS = Object.keys(VALENCE_ELECTRONS);
/** Groups a student can place as one piece: the atom that bonds, then what hangs off it. */
export const GROUPS: Record<string, { el: string; h: number; plus?: { el: string; order: number; h: number }[] }> = {
  CH3: { el: "C", h: 3 },
  CH2: { el: "C", h: 2 },
  CH: { el: "C", h: 1 },
  OH: { el: "O", h: 1 },
  NH2: { el: "N", h: 2 },
  NH: { el: "N", h: 1 },
  NH3: { el: "N", h: 3 },
  COOH: { el: "C", h: 0, plus: [{ el: "O", order: 2, h: 0 }, { el: "O", order: 1, h: 1 }] },
};
const MAX_ATOMS = 80;

export const emptyStructure = (): Structure => ({ atoms: [], bonds: [], charge: 0 });
const atom = (el: string, charge = 0): StructureAtom => ({ el, charge, lone: 0, x: 0, y: 0 });

/** A drawing as text, for the answer: short, and the same drawing always gives the same text. */
export function writeStructure(s: Structure): string {
  if (!s.atoms.length) return "";
  const r = (n: number) => Math.round(n * 100) / 100;
  return JSON.stringify({ a: s.atoms.map((x) => [x.el, r(x.x), r(x.y), x.charge, x.lone]), b: s.bonds.map((x) => [x.a, x.b, x.order]), ...(s.charge ? { q: s.charge } : {}) });
}
export function readStructure(text: string): Structure {
  let raw: { a?: unknown; b?: unknown; q?: unknown };
  try {
    raw = JSON.parse(text) as typeof raw;
  } catch {
    throw new StructureError("Draw a structure first");
  }
  if (!raw || !Array.isArray(raw.a) || !Array.isArray(raw.b) || !raw.a.length) throw new StructureError("Draw a structure first");
  if (raw.a.length > MAX_ATOMS) throw new StructureError("Too many atoms");
  const known = new Set([...STRUCTURE_ELEMENTS, ...Object.keys(GROUPS), OPEN]);
  const int = (n: unknown) => (Number.isInteger(n) ? (n as number) : 0);
  const num = (n: unknown) => (typeof n === "number" && Number.isFinite(n) ? n : 0);
  const atoms = (raw.a as unknown[][]).map((x) => {
    if (!Array.isArray(x) || typeof x[0] !== "string" || !known.has(x[0])) throw new StructureError("Draw a structure first");
    return { el: x[0], x: num(x[1]), y: num(x[2]), charge: int(x[3]), lone: Math.max(0, int(x[4])) };
  });
  const bonds: StructureBond[] = [];
  for (const x of raw.b as unknown[][]) {
    const [a, b, order] = Array.isArray(x) ? [int(x[0]), int(x[1]), int(x[2])] : [0, 0, 0];
    if (a === b || !atoms[a] || !atoms[b] || order < 1 || order > 3 || bonds.some((o) => (o.a === a && o.b === b) || (o.a === b && o.b === a))) continue;
    bonds.push({ a, b, order });
  }
  return { atoms, bonds, charge: int(raw.q) };
}

/* ───────────────────────── Photos ───────────────────────── */

/** Groups as written the other way round, on the left of a chain. */
const TURNED: Record<string, string> = { H3C: "CH3", H2C: "CH2", HC: "CH", HO: "OH", H2N: "NH2", HN: "NH", H3N: "NH3", HOOC: "COOH", HO2C: "COOH", CO2H: "COOH" };
/** Usual length of a bond on the pad, in squares. */
const BOND = 1.3;

/**
 * A photographed drawing, as the photo reader copied it (atoms with positions from 0 to 1000, and bonds), placed on
 * the pad for the student to check (SPEC §7.2). A Lewis structure keeps its lone pairs and only a total charge.
 */
export function structureFromReading(text: string, { lonePairs = false }: { lonePairs?: boolean } = {}): Structure {
  let raw: { atoms?: unknown; bonds?: unknown; charge?: unknown };
  try {
    raw = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)) as typeof raw;
  } catch {
    throw new StructureError("Couldn't read a structure in that photo");
  }
  const rows = (Array.isArray(raw.atoms) ? raw.atoms : []) as Record<string, unknown>[];
  if (!rows.length) throw new StructureError("No structure found in that photo");
  const int = (n: unknown, most: number) => (Number.isInteger(n) ? Math.max(-most, Math.min(most, n as number)) : 0);
  const named = rows.map((r) => {
    const el = String(r?.el ?? "").replace(/[₀-₉]/g, (d) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(d)));
    return [TURNED[el] ?? el, r?.x, r?.y, int(r?.charge, 3), int(r?.lone, 4)];
  });
  const bonds = ((Array.isArray(raw.bonds) ? raw.bonds : []) as Record<string, unknown>[]).map((b) => [b?.a, b?.b, b?.order]);
  let s: Structure;
  try {
    s = readStructure(JSON.stringify({ a: named, b: bonds, q: int(raw.charge, 4) }));
  } catch {
    throw new StructureError("Couldn't read every atom in that photo");
  }
  const lengths = s.bonds.map((b) => Math.hypot(s.atoms[b.a]!.x - s.atoms[b.b]!.x, s.atoms[b.a]!.y - s.atoms[b.b]!.y)).sort((a, b) => a - b);
  const scale = BOND / (lengths[Math.floor(lengths.length / 2)] || 100);
  const [left, top] = [Math.min(...s.atoms.map((a) => a.x)), Math.min(...s.atoms.map((a) => a.y))];
  const atoms: StructureAtom[] = [];
  for (const a of s.atoms) {
    let [x, y] = [(a.x - left) * scale + 0.9, (a.y - top) * scale + 0.9];
    // Two atoms on top of each other couldn't be told apart or moved.
    while (atoms.some((o) => Math.hypot(o.x - x, o.y - y) < 0.4)) [x, y] = [x + 0.35, y + 0.35];
    atoms.push({ ...a, x, y, charge: lonePairs ? 0 : a.charge, lone: lonePairs && a.el !== OPEN ? a.lone : 0 });
  }
  const total = s.charge || s.atoms.reduce((n, a) => n + a.charge, 0);
  return { atoms, bonds: s.bonds, charge: lonePairs ? total : 0 };
}

/* ───────────────────────── SMILES keys ───────────────────────── */

const NORMAL: Record<string, number[]> = { B: [3], C: [4], N: [3, 5], O: [2], P: [3, 5], S: [2, 4, 6], F: [1], Cl: [1], Br: [1], I: [1] };

/** The part of SMILES that keys use: atoms, charges, bonds - = #, branches, rings and *. Hydrogens become atoms. */
export function parseSmiles(smiles: string): Structure {
  const s: Structure = emptyStructure();
  const bracketH = new Map<number, number>();
  const stack: number[] = [];
  const rings = new Map<string, { at: number; order: number }>();
  let prev = -1;
  let order = 0;
  const join = (a: number, b: number, n: number) => s.bonds.push({ a, b, order: n || 1 });
  let i = 0;
  while (i < smiles.length) {
    const rest = smiles.slice(i);
    let m: RegExpExecArray | null;
    if ((m = /^\[(\*|[A-Z][a-z]?)(?:H(\d*))?([+-]\d?)?\]/.exec(rest)) || (m = /^(Cl|Br|[BCNOPSFI*])/.exec(rest))) {
      const bracket = m[0].startsWith("[");
      const el = m[1]!;
      if (el !== OPEN && !(el in VALENCE_ELECTRONS)) throw new StructureError(`unknown element ${el}`);
      const c = m[3];
      const at = s.atoms.push(atom(el, bracket && c ? (c[0] === "+" ? 1 : -1) * Number(c.slice(1) || 1) : 0)) - 1;
      if (bracket) bracketH.set(at, /H/.test(m[0].slice(1 + el.length)) ? Number(m[2] || 1) : 0);
      if (prev >= 0) join(prev, at, order);
      prev = at;
      order = 0;
    } else if ((m = /^[-=#]/.exec(rest))) order = { "-": 1, "=": 2, "#": 3 }[m[0]]!;
    else if ((m = /^\(/.exec(rest))) stack.push(prev);
    else if ((m = /^\)/.exec(rest))) {
      if (!stack.length) throw new StructureError("unmatched )");
      prev = stack.pop()!;
    } else if ((m = /^\d/.exec(rest))) {
      const open = rings.get(m[0]);
      if (open) {
        join(open.at, prev, order || open.order);
        rings.delete(m[0]);
      } else rings.set(m[0], { at: prev, order });
      order = 0;
    } else throw new StructureError(`can't read ${rest[0]} in ${smiles}`);
    i += m[0].length;
  }
  if (stack.length || rings.size || !s.atoms.length) throw new StructureError(`${smiles} isn't finished`);
  // Hydrogens: as many as a bracket says, else up to the element's usual number of bonds.
  const heavy = s.atoms.length;
  const used = s.atoms.map(() => 0);
  for (const b of s.bonds) {
    used[b.a]! += b.order;
    used[b.b]! += b.order;
  }
  for (let a = 0; a < heavy; a++) {
    const el = s.atoms[a]!.el;
    const h = bracketH.get(a) ?? (el in NORMAL ? (NORMAL[el]!.find((v) => v >= used[a]!) ?? used[a]!) - used[a]! : 0);
    for (let k = 0; k < h; k++) join(a, s.atoms.push(atom("H")) - 1, 1);
  }
  return s;
}

/** Fill in every lone pair from the valence electrons (a key never states them). */
export function withLonePairs(s: Structure): Structure {
  const used = s.atoms.map(() => 0);
  for (const b of s.bonds) {
    used[b.a]! += b.order;
    used[b.b]! += b.order;
  }
  return {
    ...s,
    atoms: s.atoms.map((a, i) => {
      if (a.el === OPEN) return a;
      const left = VALENCE_ELECTRONS[a.el]! - a.charge - used[i]!;
      if (left < 0 || left % 2) throw new StructureError(`${a.el} has ${left} electrons outside its bonds`);
      return { ...a, lone: left / 2 };
    }),
  };
}

/* ───────────────────────── Comparing ───────────────────────── */

/** Groups written out as atoms. The first atoms keep their indexes. */
export function expandGroups(s: Structure): Structure {
  const atoms = s.atoms.map((a) => ({ ...a, el: GROUPS[a.el]?.el ?? a.el }));
  const bonds = s.bonds.map((b) => ({ ...b }));
  const hang = (to: number, el: string, order: number) => {
    const at = atoms.push({ ...atom(el), x: NaN, y: NaN }) - 1;
    bonds.push({ a: to, b: at, order });
    return at;
  };
  s.atoms.forEach((a, i) => {
    const g = GROUPS[a.el];
    if (!g) return;
    for (let k = 0; k < g.h; k++) hang(i, "H", 1);
    for (const p of g.plus ?? []) {
      const at = hang(i, p.el, p.order);
      for (let k = 0; k < p.h; k++) hang(at, "H", 1);
    }
  });
  return { atoms, bonds, charge: s.charge };
}

/**
 * A repeating unit's two open bonds joined to each other, so that the same chain cut at a different place is the
 * same unit. The new bond is the only one that may join an atom to itself or to a neighbor a second time.
 */
function closeUnit(s: Structure): Structure | null {
  const open = s.atoms.flatMap((a, i) => (a.el === OPEN ? [i] : []));
  if (open.length !== 2) return null;
  const ends = open.map((o) => s.bonds.filter((b) => b.a === o || b.b === o));
  if (ends.some((e) => e.length !== 1 || e[0]!.order !== 1)) return null;
  const [u, v] = ends.map((e, k) => (e[0]!.a === open[k] ? e[0]!.b : e[0]!.a)) as [number, number];
  if (s.atoms[u]!.el === OPEN || s.atoms[v]!.el === OPEN) return null;
  const kept = s.atoms.flatMap((_, i) => (open.includes(i) ? [] : [i]));
  const at = new Map(kept.map((old, i) => [old, i]));
  const bonds = s.bonds.filter((b) => at.has(b.a) && at.has(b.b)).map((b) => ({ a: at.get(b.a)!, b: at.get(b.b)!, order: b.order }));
  return { atoms: kept.map((i) => s.atoms[i]!), bonds: [...bonds, { a: at.get(u)!, b: at.get(v)!, order: 1 }], charge: s.charge };
}

type Label = (a: StructureAtom) => string;

/** For each atom: its neighbors and how they are bonded ("2", or "1+1" where a closed unit has two bonds). */
function neighbors(s: Structure): Map<number, string>[] {
  const out = s.atoms.map(() => new Map<number, string>());
  const add = (a: number, b: number, o: number) => out[a]!.set(b, [...(out[a]!.get(b)?.split("+") ?? []), String(o)].sort().join("+"));
  for (const b of s.bonds) {
    add(b.a, b.b, b.order);
    if (b.a !== b.b) add(b.b, b.a, b.order);
  }
  return out;
}

function hash(x: string): string {
  let [h, g] = [0x811c9dc5, 0x9e3779b9];
  for (let i = 0; i < x.length; i++) {
    h = Math.imul(h ^ x.charCodeAt(i), 16777619);
    g = Math.imul(g ^ x.charCodeAt(i), 0x5bd1e995) ^ (g >>> 13);
  }
  return (h >>> 0).toString(36) + (g >>> 0).toString(36);
}

/** Do two structures match, atom for atom and bond for bond, given what counts about an atom? */
function same(p: Structure, q: Structure, label: Label): boolean {
  if (p.atoms.length !== q.atoms.length || p.bonds.length !== q.bonds.length) return false;
  const [cp, cq] = [refined(p, label), refined(q, label)];
  if ([...cp].sort().join() !== [...cq].sort().join()) return false;
  const [np, nq] = [neighbors(p), neighbors(q)];
  // Rare looks first, so the search hardly ever has to go back.
  const count = new Map<string, number>();
  for (const c of cp) count.set(c, (count.get(c) ?? 0) + 1);
  const order = p.atoms.map((_, i) => i).sort((a, b) => count.get(cp[a]!)! - count.get(cp[b]!)! || a - b);
  const to = new Map<number, number>();
  const taken = new Set<number>();
  const place = (k: number): boolean => {
    if (k === order.length) return true;
    const a = order[k]!;
    for (let b = 0; b < q.atoms.length; b++) {
      if (taken.has(b) || cq[b] !== cp[a]) continue;
      if (np[a]!.get(a) !== nq[b]!.get(b)) continue;
      if ([...to].some(([x, y]) => np[a]!.get(x) !== nq[b]!.get(y))) continue;
      to.set(a, b);
      taken.add(b);
      if (place(k + 1)) return true;
      to.delete(a);
      taken.delete(b);
    }
    return false;
  };
  return place(0);
}
/** What each atom looks like from its surroundings. Every structure is refined the same number of times, so looks can be compared. */
function refined(s: Structure, label: Label): string[] {
  const near = neighbors(s);
  let c = s.atoms.map(label);
  for (let round = 0; round < 6; round++) c = c.map((x, i) => hash(`${x}(${[...near[i]!].map(([j, o]) => `${o}${c[j]}`).sort().join(",")})`));
  return c;
}

/** cis or trans at the drawing's only C=C bond with one hydrogen on each carbon, or null if it can't be told. */
export function geometryOf(s: Structure): "cis" | "trans" | null {
  const full = expandGroups(s);
  const near = neighbors(full);
  const side = (from: number, other: number) => {
    const [c, d] = [full.atoms[from]!, full.atoms[other]!];
    const len = Math.hypot(d.x - c.x, d.y - c.y);
    const rest = [...near[from]!.keys()].filter((i) => i !== other);
    const heavy = rest.filter((i) => full.atoms[i]!.el !== "H");
    if (rest.length !== 2 || heavy.length !== 1) return null;
    const across = (i: number) => {
      const p = full.atoms[i]!;
      return Number.isNaN(p.x) || !len ? 0 : ((d.x - c.x) * (p.y - c.y) - (d.y - c.y) * (p.x - c.x)) / len;
    };
    const [g, h] = [across(heavy[0]!), across(rest.find((i) => i !== heavy[0])!)];
    return Math.abs(g) > 0.25 ? Math.sign(g) : Math.abs(h) > 0.25 ? -Math.sign(h) : 0;
  };
  for (const b of full.bonds) {
    if (b.order !== 2 || full.atoms[b.a]!.el !== "C" || full.atoms[b.b]!.el !== "C") continue;
    const [p, q] = [side(b.a, b.b), side(b.b, b.a)];
    if (p === null || q === null) continue;
    // Seen from the two ends, the same side of the bond has opposite signs.
    if (p === 0 || q === 0) return null;
    return p === -q ? "cis" : "trans";
  }
  return null;
}

export type StructureVerdict = "ok" | "wrong" | "lone-pairs" | "charge" | "hydrogens" | "isomer" | "sides" | "open-ends" | "separate";

/** The key as the checker compares it: SMILES with its lone pairs, if they count. */
const keyOf = (smiles: string, lone: boolean): Structure => {
  const s = parseSmiles(smiles);
  return lone ? withLonePairs(s) : s;
};

/** Is every atom reachable from the first? */
function connected(s: Structure): boolean {
  const near = neighbors(s);
  const seen = new Set([0]);
  for (const a of seen) for (const b of near[a]!.keys()) seen.add(b);
  return seen.size === s.atoms.length;
}

export function compareStructure(spec: StructureSpec, given: Structure): StructureVerdict {
  const student = expandGroups(given);
  if (!student.atoms.length) throw new StructureError("Draw a structure first");
  if (!connected(student)) return "separate";
  const lone = !!spec.lonePairs;
  const results = [spec.key, ...(spec.accept ?? [])].map((smiles): StructureVerdict => {
    const key = keyOf(smiles, lone);
    const unit = key.atoms.some((a) => a.el === OPEN);
    if (unit !== student.atoms.some((a) => a.el === OPEN)) return unit ? "open-ends" : "wrong";
    const [k, s] = unit ? [closeUnit(key), closeUnit(student)] : [key, student];
    if (!k) throw new StructureError(`${smiles}: a repeating unit has two open single bonds`);
    if (!s) return "open-ends";
    if (!same(s, k, (a) => a.el)) {
      const bare = (x: Structure) => {
        const kept = x.atoms.flatMap((a, i) => (a.el === "H" ? [] : [i]));
        const at = new Map(kept.map((old, i) => [old, i]));
        return { ...x, atoms: kept.map((i) => x.atoms[i]!), bonds: x.bonds.filter((b) => at.has(b.a) && at.has(b.b)).map((b) => ({ ...b, a: at.get(b.a)!, b: at.get(b.b)! })) };
      };
      return same(bare(s), bare(k), (a) => a.el) && s.atoms.length < k.atoms.length ? "hydrogens" : "wrong";
    }
    if (lone) {
      const total = (x: Structure) => x.charge + x.atoms.reduce((t, a) => t + a.charge, 0);
      if (!same(s, k, (a) => `${a.el}:${a.lone}`)) return "lone-pairs";
      return total(s) === total(k) ? "ok" : "charge";
    }
    return s.charge === 0 && same(s, k, (a) => `${a.el}${a.charge}`) ? "ok" : "charge";
  });
  const best = (["ok", "charge", "lone-pairs", "hydrogens", "open-ends"] as const).find((v) => results.includes(v)) ?? "wrong";
  if (best !== "ok" || !spec.geometry) return best;
  const g = geometryOf(given);
  return g === spec.geometry ? "ok" : g === null ? "sides" : "isomer";
}

/** The same for two drawings of the same structure, so a repeat can be spotted. */
export function structureKey(text: string): string {
  try {
    const s = readStructure(text);
    const full = expandGroups(s);
    return `${refined(full, (a) => `${a.el}${a.charge}:${a.lone}`).sort().join(",")}|${s.charge}|${geometryOf(s) ?? ""}`;
  } catch {
    return text;
  }
}
