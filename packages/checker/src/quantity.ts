/**
 * Science quantities (docs/SPEC.md §9.2): any equivalent unit counts (0.5 kJ for 500 J), and significant figures
 * are read from the number as written, scientific notation included.
 */
import { plain } from "./units.js";

/** Powers of m, kg, s, A, K, mol, °C, and the unit names that carry meaning of their own. */
type Dim = readonly number[];
interface Unit {
  factor: number;
  dim: Dim;
}
const D = (m = 0, kg = 0, s = 0, A = 0, K = 0, mol = 0, C = 0, angle = 0, ratio = 0): Dim => [m, kg, s, A, K, mol, C, angle, ratio];

/** Units that take SI prefixes. */
const PREFIXED: Record<string, Unit> = {
  m: { factor: 1, dim: D(1) },
  g: { factor: 1e-3, dim: D(0, 1) },
  s: { factor: 1, dim: D(0, 0, 1) },
  A: { factor: 1, dim: D(0, 0, 0, 1) },
  K: { factor: 1, dim: D(0, 0, 0, 0, 1) },
  mol: { factor: 1, dim: D(0, 0, 0, 0, 0, 1) },
  L: { factor: 1e-3, dim: D(3) },
  N: { factor: 1, dim: D(1, 1, -2) },
  J: { factor: 1, dim: D(2, 1, -2) },
  W: { factor: 1, dim: D(2, 1, -3) },
  Pa: { factor: 1, dim: D(-1, 1, -2) },
  V: { factor: 1, dim: D(2, 1, -3, -1) },
  C: { factor: 1, dim: D(0, 0, 1, 1) },
  Ω: { factor: 1, dim: D(2, 1, -3, -2) },
  T: { factor: 1, dim: D(0, 1, -2, -1) },
  Wb: { factor: 1, dim: D(2, 1, -2, -1) },
  Hz: { factor: 1, dim: D(0, 0, -1) },
  Bq: { factor: 1, dim: D(0, 0, -1) },
  Gy: { factor: 1, dim: D(2, 0, -2) },
  Sv: { factor: 1, dim: D(2, 0, -2) },
  eV: { factor: 1.602176634e-19, dim: D(2, 1, -2) },
};
const PLAIN: Record<string, Unit> = {
  min: { factor: 60, dim: D(0, 0, 1) },
  h: { factor: 3600, dim: D(0, 0, 1) },
  d: { factor: 86400, dim: D(0, 0, 1) },
  yr: { factor: 365.25 * 86400, dim: D(0, 0, 1) },
  y: { factor: 365.25 * 86400, dim: D(0, 0, 1) },
  t: { factor: 1000, dim: D(0, 1) },
  u: { factor: 1.66053907e-27, dim: D(0, 1) },
  kph: { factor: 1 / 3.6, dim: D(1, 0, -1) },
  "°C": { factor: 1, dim: D(0, 0, 0, 0, 0, 0, 1) },
  "°": { factor: Math.PI / 180, dim: D(0, 0, 0, 0, 0, 0, 0, 1) },
  rad: { factor: 1, dim: D(0, 0, 0, 0, 0, 0, 0, 1) },
  "%": { factor: 1, dim: D(0, 0, 0, 0, 0, 0, 0, 0, 1) },
  ppm: { factor: 1e-4, dim: D(0, 0, 0, 0, 0, 0, 0, 0, 1) },
};
const PREFIX: Record<string, number> = { f: 1e-15, p: 1e-12, n: 1e-9, µ: 1e-6, u: 1e-6, m: 1e-3, c: 1e-2, k: 1e3, M: 1e6, G: 1e9, T: 1e12 };
/** Words, longest first, rewritten to symbols before reading. */
const WORDS: [RegExp, string][] = (
  [
    ["kilo", "k"], ["milli", "m"], ["micro", "µ"], ["nano", "n"], ["mega", "M"], ["giga", "G"], ["centi", "c"], ["", ""],
  ] as const
).flatMap(([p, ps]) =>
  (
    [
      ["met(?:er|re)s?", "m"], ["grams?", "g"], ["lit(?:er|re)s?", "L"], ["newtons?", "N"], ["joules?", "J"], ["watts?", "W"], ["pascals?", "Pa"], ["volts?", "V"],
      ["coulombs?", "C"], ["ohms?", "Ω"], ["teslas?", "T"], ["webers?", "Wb"], ["hertz", "Hz"], ["becquerels?", "Bq"], ["grays?", "Gy"], ["sieverts?", "Sv"], ["amperes?|amps?", "A"],
      ["electron ?volts?", "eV"], ["seconds?|secs?", "s"], ["moles?", "mol"],
    ] as const
  ).map(([w, u]) => [new RegExp(`(?<![A-Za-z])${p}(?:${w})(?![A-Za-z])`, "gi"), ` ${ps}${u} `] as [RegExp, string]),
);
WORDS.unshift([/(?<![A-Za-z])(?:degrees?\s+)?celsius(?![A-Za-z])/gi, " °C "]);
WORDS.push([/(?<![A-Za-z])kelvins?(?![A-Za-z])/gi, " K "], [/(?<![A-Za-z])(?:minutes?|mins)(?![A-Za-z])/gi, " min "], [/(?<![A-Za-z])(?:hours?|hrs?)(?![A-Za-z])/gi, " h "], [/(?<![A-Za-z])days?(?![A-Za-z])/gi, " d "], [/(?<![A-Za-z])(?:years?|yrs?)(?![A-Za-z])/gi, " yr "], [/(?<![A-Za-z])(?:metric tons?|tonnes?)(?![A-Za-z])/gi, " t "], [/(?<![A-Za-z])amu(?![A-Za-z])/gi, " u "], [/(?<![A-Za-z])(?:degrees?|deg)(?![A-Za-z])/gi, " ° "], [/(?<![A-Za-z])per(?![A-Za-z])/gi, " / "]);

const symbolCache = new Map<string, Unit>();
for (const [sym, u] of Object.entries(PREFIXED)) {
  symbolCache.set(sym, u);
  for (const [p, f] of Object.entries(PREFIX)) if (!symbolCache.has(p + sym)) symbolCache.set(p + sym, { factor: u.factor * f, dim: u.dim });
}
for (const [sym, u] of Object.entries(PLAIN)) symbolCache.set(sym, u);
symbolCache.set("ml", symbolCache.get("mL")!);
symbolCache.set("l", symbolCache.get("L")!);
const LONGEST = Math.max(...[...symbolCache.keys()].map((k) => k.length));

const times = (a: Unit, b: Unit, n: number): Unit => ({ factor: a.factor * b.factor ** n, dim: a.dim.map((x, i) => x + n * b.dim[i]!) });
const ONE: Unit = { factor: 1, dim: D() };

/** Every way to split a run of letters into unit symbols ("molL" → mol, L; "ms" → ms or m, s). */
function runs(s: string): Unit[][] {
  if (!s) return [[]];
  const out: Unit[][] = [];
  for (let n = Math.min(LONGEST, s.length); n > 0; n--) {
    const u = symbolCache.get(s.slice(0, n));
    if (u) for (const rest of runs(s.slice(n))) out.push([u, ...rest]);
  }
  return out;
}

/** Every reading of a unit. MathLive drops spaces, so "ms^-1" may be "m s^-1" or "(ms)^-1". Everything after a / is below the line. Empty if it isn't one. */
export function readUnit(text: string): Unit[] {
  // MathLive reads "mmol" as mm then ol, so its unit names join on to what follows.
  const joined = text.replace(/\\operatorname\s*\{\s*\\mathrm\s*\{([A-Za-z]+)\}\s*\}/g, "$1").replace(/\\(min|sec|deg)(?![A-Za-z])/g, " $1 ").replace(/\\degree\s*rees?\b/g, "°");
  let s = plain(joined).replace(/\\Omega|Ω|Ω/g, "Ω").replace(/\\mu\s*|μ/g, "µ").replace(/\\%/g, "%").replace(/[−–]/g, "-").replace(/°\s+C(?![A-Za-z])/g, "°C");
  s = s.replace(/[⁻⁰¹²³⁴-⁹]+/g, (m) => `^${[...m].map((c) => (c === "⁻" ? "-" : "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))).join("")}`);
  for (let prev = ""; prev !== s; ) {
    prev = s;
    s = s.replace(/\\(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, " $1/($2) ");
  }
  for (const [re, sym] of WORDS) s = s.replace(re, sym);
  s = s.replace(/\\cdot|\\times|[·⋅*]/g, " ").replace(/\^\s*\{\s*([^{}]*)\s*\}/g, "^$1").replace(/[{}]/g, " ").replace(/\\left|\\right/g, "").replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
  let all: Unit[] = [ONE];
  let below = 1;
  while (s) {
    const m = s.match(/^(?: |(\/)|((?:[A-Za-zΩµ%]|°C?)+)(?:\s?\^\s?(-?\d))?)/);
    if (!m) return [];
    s = s.slice(m[0].length);
    if (m[1]) below = -1;
    else if (m[2]) {
      const splits = runs(m[2]);
      if (!splits.length) return [];
      const n = Number(m[3] ?? 1);
      // The power belongs to the last symbol of the run.
      all = all.flatMap((a) => splits.map((us) => us.reduce((acc, u, i) => times(acc, u, below * (i === us.length - 1 ? n : 1)), a)));
    }
    if (all.length > 200) return [];
  }
  return all.some((u) => u !== ONE) ? all : [];
}

const NUMBER = /^\s*([-−+]?)\s*(\d+(?:\\?[ ,]\d{3})*(?:\.\d*)?|\.\d+)\s*(?:(?:\\times|\\cdot|×|x|\*|⋅|·)\s*10\s*(?:\^\s*(?:\{\s*([-−]?\s*\d+)\s*\}|([-−]?\d+)))?)?/;

export interface Written {
  value: number;
  /** Fewest and most significant figures the number can be read as (1500 is 2 to 4). */
  sigFigs: [number, number];
  /** What follows the number: its unit. */
  rest: string;
}

/** The text of the {…} group at `i` and where it ends, or null. */
function braced(s: string, i: number): { text: string; end: number } | null {
  if (s[i] !== "{") return null;
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === "{") depth++;
    else if (s[j] === "}" && --depth === 0) return { text: s.slice(i + 1, j), end: j + 1 };
  }
  return null;
}

/** MathLive makes "0.02 mol/L" one fraction, with the number on top: \frac{0.02mol}{L}. Undo it when the bottom is a unit. */
function liftFraction(s: string): string {
  const m = s.match(/\\[dt]?frac\s*(?=\{)/);
  if (!m) return s;
  const top = braced(s, m.index! + m[0].length);
  const bottom = top && braced(s, top.end);
  if (!bottom || !readUnit(bottom.text).length) return s;
  return `${s.slice(0, m.index)}${top.text} / (${bottom.text})${s.slice(bottom.end)}`;
}

/** Read a decimal or scientific-notation number off the front of an answer. Null for anything else (a fraction, π). */
export function readNumber(latex: string): Written | null {
  const s = liftFraction(latex).replace(/\{,\}/g, "").replace(/\\left|\\right/g, "").replace(/\\[,;:! ]/g, " ");
  const m = s.match(NUMBER);
  if (!m) return null;
  const mantissa = m[2]!.replace(/\\?[ ,]/g, "");
  const ten = /10\s*(?:\^.*)?$/.test(m[0]) && /\\times|\\cdot|[×x*⋅·]/.test(m[0]);
  const power = Number((m[3] ?? m[4] ?? (ten ? "1" : "0")).replace("−", "-").replace(/\s/g, ""));
  const value = Number(`${m[1] && m[1] !== "+" ? "-" : ""}${mantissa}e${power}`);
  if (!Number.isFinite(value)) return null;
  const digits = mantissa.replace(".", "").replace(/^0+/, "");
  const most = digits.length || 1;
  const fewest = mantissa.includes(".") ? most : digits.replace(/0+$/, "").length || 1;
  return { value, sigFigs: [fewest, most], rest: s.slice(m[0].length).trim() };
}

/** The number at `n` significant figures, as LaTeX: 0.0249, 1.50 \times 10^{3}. */
export function atSigFigs(value: number, n: number): string {
  const s = value.toPrecision(n);
  const m = s.match(/^(.*)e([+-]\d+)$/);
  return m ? `${m[1]}\\times 10^{${Number(m[2])}}` : s;
}

export const sameDim = (a: Unit, b: Unit): boolean => a.dim.every((x, i) => x === b.dim[i]);
