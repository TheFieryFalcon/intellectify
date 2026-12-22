/**
 * Chemical formulas and equations (docs/SPEC.md §7.1, §9.2), typed as plain text: `Fe^3+`, `(NH4)2SO4`,
 * `CuSO4·5H2O`, `2H2(g) + O2(g) -> 2H2O(l)`, `MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O`.
 */

const ELEMENTS = new Set(
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" "),
);

const NONMETALS = new Set("H He B C N O F Ne Si P S Cl Ar Ge As Se Br Kr Te I Xe At Rn Ts Og".split(" "));

export type State = "s" | "l" | "g" | "aq";
export interface Species {
  /** Coefficient, as a fraction in lowest terms. */
  n: [number, number];
  atoms: Map<string, number>;
  /** The atoms in the order written, groups expanded: CH3CH2OH and CH3(CH2)OH match, C2H6O doesn't. */
  order: string;
  charge: number;
  state: State | null;
  electron: boolean;
  /** Written with a metal first, as an inorganic salt is. */
  metalFirst: boolean;
  /** Written with a metal last, as an organic salt is. */
  metalLast: boolean;
  /** The formula as LaTeX, without its coefficient. */
  latex: string;
}
export interface Equation {
  left: Species[];
  right: Species[];
  reversible: boolean;
}

export class ChemError extends Error {}

const SUBS = "₀₁₂₃₄₅₆₇₈₉";
const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** Unicode, LaTeX and \ce wrappers down to the plain form. */
function tidy(text: string): string {
  let s = text.trim().replace(/^\\ce\s*\{([\s\S]*)\}$/, "$1");
  s = s.replace(/\\(?:rightleftharpoons|leftrightarrow|rightleftarrows)/g, " <=> ").replace(/\\(?:to|rightarrow|longrightarrow)/g, " -> ").replace(/\\cdot/g, "·").replace(/\\(?:mathrm|text)\s*\{([^{}]*)\}/g, "$1");
  s = s.replace(/[₀-₉]/g, (c) => String(SUBS.indexOf(c))).replace(/[⁰¹²³⁴-⁹]+/g, (m) => `^${[...m].map((c) => SUPS.indexOf(c)).join("")}`).replace(/(\^\d*)?⁺/g, "$1^+").replace(/(\^\d*)?⁻/g, "$1^-").replace(/(\^\d+)\^([+-])/g, "$1$2");
  s = s.replace(/[−–—]/g, "-").replace(/\^\s*\{\s*([^{}]*?)\s*\}/g, "^$1").replace(/_\s*\{?\s*(\d+)\s*\}?/g, "$1").replace(/\\[,;: ]/g, " ");
  // "e^-->": the first minus is the charge.
  s = s.replace(/(\^\d*-)(?=-+>)/g, "$1 ");
  return s.replace(/<\s*-*\s*=*\s*>|⇌|⇄|↔/g, " <=> ").replace(/-+>|(?<!<)=>|→|⟶/g, " -> ").replace(/\s+/g, " ").trim();
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (a: number, b: number): [number, number] => {
  const g = gcd(a, b) || 1;
  return [a / g, b / g];
};

/** One formula with its charge and state, no coefficient. */
function parseFormula(text: string): Omit<Species, "n"> {
  let s = text.trim();
  let state: State | null = null;
  const st = s.match(/\s*\(\s*(s|l|g|aq)\s*\)$/);
  if (st) {
    state = st[1] as State;
    s = s.slice(0, -st[0].length).trim();
  }
  if (/^e\s*(\^\s*)?-$/.test(s)) return { atoms: new Map(), order: "e", charge: -1, state, electron: true, metalFirst: false, metalLast: false, latex: "\\mathrm{e}^{-}" };
  let charge = 0;
  let chargeLatex = "";
  const c = s.match(/\^\s*(?:(\d*)\s*([+-])|([+-])\s*(\d+))$/) ?? s.match(/()([+-])$/);
  if (c) {
    const sign = (c[2] ?? c[3]) === "+" ? 1 : -1;
    const size = Number(c[1] || c[4] || 1);
    s = s.slice(0, -c[0].length).trim();
    // SO42- could be SO4^2- or a charge of 1 on SO42: ask for ^.
    if (!c[0].includes("^") && /\d$/.test(s) && !/^(?:(?:NH|MnO|ClO|HSO|H2PO)4|(?:NO|HCO|HSO|ClO|BrO|IO)[23])$/.test(s)) throw new ChemError("Write charges with ^, like SO4^2-");
    charge = sign * size;
    chargeLatex = `^{${size > 1 ? size : ""}${sign > 0 ? "+" : "-"}}`;
  }
  if (!s) throw new ChemError("Couldn't read that formula");
  const atoms = new Map<string, number>();
  const order: string[] = [];
  let latex = "";
  const pieces = s.split(/\s*[·⋅.*]\s*/);
  pieces.forEach((piece, pi) => {
    let times = 1;
    if (pi > 0) {
      const lead = piece.match(/^(\d+)\s*/);
      if (lead) {
        times = Number(lead[1]);
        piece = piece.slice(lead[0].length);
      }
      latex += `\\cdot ${times > 1 ? times : ""}`;
    }
    let i = 0;
    const group = (closer: string | null): string[] => {
      const out: string[] = [];
      while (i < piece.length) {
        const ch = piece[i]!;
        if (ch === ")" || ch === "]") {
          if (ch !== closer) throw new ChemError("Check the brackets");
          return out;
        }
        let inner: string[];
        if (ch === "(" || ch === "[") {
          i++;
          latex += ch;
          const close = ch === "(" ? ")" : "]";
          inner = group(close);
          if (piece[i] !== close || !inner.length) throw new ChemError("Check the brackets");
          i++;
          latex += close;
        } else if (ch === "-" || ch === "=" || ch === "≡") {
          // Bonds in a condensed structure: CH2=CH2, CH3-CH3.
          if (!out.length || i === piece.length - 1) throw new ChemError("Couldn't read that formula");
          latex += ch === "-" ? "\\text{–}" : ch === "=" ? "{=}" : "{\\equiv}";
          i++;
          continue;
        } else {
          const two = piece.slice(i, i + 2);
          const el = /^[A-Z][a-z]$/.test(two) && ELEMENTS.has(two) ? two : ELEMENTS.has(ch) ? ch : null;
          if (!el || (el.length === 1 && /[a-z]/.test(piece[i + 1] ?? ""))) throw new ChemError(/[a-z]/.test(ch) ? "Check the capital letters" : "Couldn't read that formula");
          i += el.length;
          latex += `\\mathrm{${el}}`;
          inner = [el];
        }
        const num = piece.slice(i).match(/^\d+/);
        const k = num ? Number(num[0]) : 1;
        if (k < 1 || k > 200 || (num && num[0].startsWith("0"))) throw new ChemError("Couldn't read that formula");
        if (num) {
          i += num[0].length;
          latex += `_{${k}}`;
        }
        for (let r = 0; r < k; r++) out.push(...inner);
        if (out.length > 2000) throw new ChemError("Couldn't read that formula");
      }
      if (closer) throw new ChemError("Check the brackets");
      return out;
    };
    const list = group(null);
    if (i < piece.length || !list.length) throw new ChemError("Couldn't read that formula");
    for (const el of list) atoms.set(el, (atoms.get(el) ?? 0) + times);
    order.push(`${times}×${list.join(" ")}`);
  });
  return { atoms, order: order.join("·"), charge, state, electron: false, metalFirst: atoms.size > 1 && !NONMETALS.has([...atoms.keys()][0]!), metalLast: atoms.size > 1 && !NONMETALS.has(order[0]!.split(/[× ]/).at(-1)!), latex: latex + chargeLatex };
}

function parseSpecies(text: string): Species {
  const m = text.trim().match(/^(?:(\d+)\s*\/\s*(\d+)|(\d*\.\d+)|(\d+))?\s*(.*)$/)!;
  let n: [number, number] = [1, 1];
  if (m[1]) n = frac(Number(m[1]), Number(m[2]));
  else if (m[3]) n = frac(Math.round(Number(m[3]) * 1000), 1000);
  else if (m[4]) n = [Number(m[4]), 1];
  if (!n[0] || !n[1]) throw new ChemError("Couldn't read that equation");
  return { n, ...parseFormula(m[5]!) };
}

/** Split one side at the + signs that join species, not the ones that are charges. */
function splitSide(side: string): string[] {
  const out: string[] = [];
  let from = 0;
  for (let i = 0; i < side.length; i++) {
    if (side[i] !== "+") continue;
    const before = side.slice(from, i);
    const after = side.slice(i + 1).trimStart();
    const charge = /\^\d*$/.test(before) || after === "" || after.startsWith("+") || /^\((?:s|l|g|aq)\)/.test(after);
    if (charge) continue;
    out.push(before);
    from = i + 1;
  }
  out.push(side.slice(from));
  return out.map((s) => s.trim());
}

export function parseChemFormula(text: string): Species {
  const s = tidy(text);
  if (/<=>|->/.test(s)) throw new ChemError("Give one formula");
  return { n: [1, 1], ...parseFormula(s) };
}

export function parseChemEquation(text: string): Equation {
  const s = tidy(text);
  let sides = s.split(/<=>|->/);
  const reversible = s.includes("<=>");
  // "=" as the arrow, when it isn't a double bond: it has spaces round it.
  if (sides.length === 1) sides = s.split(/ = /);
  if (sides.length !== 2) throw new ChemError("Write it as reactants -> products");
  const [left, right] = sides.map((side) => {
    const parts = splitSide(side!);
    if (parts.some((p) => !p)) throw new ChemError("Couldn't read that equation");
    return parts.map(parseSpecies);
  });
  return { left: left!, right: right!, reversible };
}

const add = (a: [number, number], b: [number, number]) => frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const atomsKey = (s: Pick<Species, "atoms" | "charge" | "electron">) => (s.electron ? "e-" : `${[...s.atoms].sort(([a], [b]) => (a < b ? -1 : 1)).map(([e, n]) => e + n).join("")}|${s.charge}`);

/** Atoms and charge, right minus left. Empty when the equation balances. */
export function imbalance(eq: Equation): string[] {
  const total = new Map<string, [number, number]>();
  for (const [side, sign] of [[eq.left, -1], [eq.right, 1]] as const)
    for (const s of side) {
      for (const [el, k] of s.atoms) total.set(el, add(total.get(el) ?? [0, 1], [sign * k * s.n[0], s.n[1]]));
      total.set("charge", add(total.get("charge") ?? [0, 1], [sign * s.charge * s.n[0], s.n[1]]));
    }
  return [...total].filter(([, n]) => n[0] !== 0).map(([k]) => k);
}

type Side = Map<string, { n: [number, number]; states: Set<State | null>; metalLast: boolean }>;
/** Species on one side by what they are. The state is part of it only where a side has the same species in two states. */
function sideMap(list: Species[], states: boolean): Side {
  const out: Side = new Map();
  for (const s of list) {
    const k = atomsKey(s) + (states && list.some((t) => t !== s && atomsKey(t) === atomsKey(s) && t.state !== s.state) ? `|${s.state}` : "");
    const was = out.get(k);
    out.set(k, { n: was ? add(was.n, s.n) : s.n, states: (was?.states ?? new Set<State | null>()).add(s.state), metalLast: s.metalLast && (was?.metalLast ?? true) });
  }
  return out;
}

export type ChemVerdict = "ok" | "wrong" | "unbalanced" | "not-lowest" | "states-missing" | "states-wrong" | "arrow" | "metal-last";

export function compareEquations(student: Equation, key: Equation, opts: { states?: boolean; arrow?: boolean }): ChemVerdict {
  const pairs = [
    [sideMap(student.left, !!opts.states), sideMap(key.left, !!opts.states)],
    [sideMap(student.right, !!opts.states), sideMap(key.right, !!opts.states)],
  ] as const;
  for (const [s, k] of pairs) if (s.size !== k.size || [...k.keys()].some((x) => !s.has(x))) return "wrong";
  if (imbalance(student).length) return "unbalanced";
  const ratios = pairs.flatMap(([s, k]) => [...k].map(([x, v]) => frac(s.get(x)!.n[0] * v.n[1], s.get(x)!.n[1] * v.n[0])));
  if (ratios.some((r) => r[0] !== ratios[0]![0] || r[1] !== ratios[0]![1])) return "wrong";
  if (ratios[0]![0] !== ratios[0]![1]) return "not-lowest";
  // An organic salt is written with its metal last: CH3COONa, not NaCH3COO.
  if (pairs.some(([s, k]) => [...k].some(([x, v]) => v.metalLast && !s.get(x)!.metalLast))) return "metal-last";
  if (opts.states) {
    const all = [...student.left, ...student.right].filter((s) => !s.electron);
    if (all.some((s) => !s.state)) return "states-missing";
    for (const [s, k] of pairs) for (const [x, v] of k) if (x !== "e-" && [...v.states].some((st) => !s.get(x)!.states.has(st))) return "states-wrong";
  }
  if (opts.arrow && student.reversible !== key.reversible) return "arrow";
  return "ok";
}

/** `order` for formulas: the same atoms and charge written another way gets its own message. */
export function compareFormulas(student: Species, key: Species, accept: Species[] = []): "ok" | "rewrite" | "metal-last" | "wrong" {
  const same = (k: Species) => student.electron === k.electron && student.charge === k.charge && student.order === k.order;
  if ([key, ...accept].some(same)) return "ok";
  if (atomsKey(student) !== atomsKey(key)) return "wrong";
  return key.metalLast && !student.metalLast ? "metal-last" : "rewrite";
}

/** An organic salt written like an inorganic one: a metal first, then carbon with hydrogen on it, or a methanoate. */
export const organicSaltMetalFirst = (s: Species): boolean => s.metalFirst && /(?:^|[× ])C(?: C)* H|H C O O(?! O)/.test(s.order);

const speciesLatex = (s: Species) => `${s.n[1] !== 1 ? `\\tfrac{${s.n[0]}}{${s.n[1]}}\\,` : s.n[0] !== 1 ? s.n[0] : ""}${s.latex}${s.state ? `(\\mathrm{${s.state}})` : ""}`;
/** A formula or equation as LaTeX for display, or null while it can't be read (half typed). */
export function chemLatex(text: string): string | null {
  try {
    const s = tidy(text);
    if (!/<=>|->| = /.test(s)) return parseChemFormula(text).latex + (parseChemFormula(text).state ? `(\\mathrm{${parseChemFormula(text).state}})` : "");
    const eq = parseChemEquation(text);
    return `${eq.left.map(speciesLatex).join(" + ")} ${eq.reversible ? "\\rightleftharpoons" : "\\rightarrow"} ${eq.right.map(speciesLatex).join(" + ")}`;
  } catch {
    return null;
  }
}
