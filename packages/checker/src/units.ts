/**
 * Units on numeric answers (docs/SPEC.md §9.2): split the unit a student wrote off the end of their answer.
 * Units are compared by name, never converted: an answer in the wrong unit is marked as such.
 */

/** Accepted spellings of common units, by the canonical symbol a question gives in `unit`. The first is read aloud in messages. */
const SPELLINGS: Record<string, string[]> = {
  mm: ["millimeters", "millimetres", "millimeter", "millimetre"],
  cm: ["centimeters", "centimetres", "centimeter", "centimetre"],
  m: ["meters", "metres", "meter", "metre"],
  km: ["kilometers", "kilometres", "kilometer", "kilometre"],
  "mm^2": [],
  "cm^2": [],
  "m^2": [],
  "km^2": [],
  "mm^3": [],
  "cm^3": [],
  "m^3": [],
  s: ["seconds", "second", "secs", "sec"],
  min: ["minutes", "minute", "mins"],
  h: ["hours", "hour", "hrs", "hr"],
  g: ["grams", "gram"],
  kg: ["kilograms", "kilogram", "kgs"],
  mL: ["milliliters", "millilitres", "ml"],
  L: ["liters", "litres", "l"],
  N: ["newtons", "newton"],
  J: ["joules", "joule"],
  "m/s": ["m s^-1", "ms^-1"],
  "m/s^2": ["m s^-2", "ms^-2"],
  "km/h": ["km h^-1", "kmh^-1", "kph"],
  "°": ["degrees", "degree", "deg"],
  rad: ["radians", "radian"],
  "°C": [],
  knots: ["knot", "kn"],
};

/** Every spelling of every unit, longest first, with its canonical symbol. */
function spellings(extra: string): [string, string][] {
  const all: [string, string][] = [];
  for (const [unit, names] of Object.entries(SPELLINGS)) for (const s of [unit, ...names]) all.push([s, unit]);
  if (!SPELLINGS[extra]) all.push([extra, extra]);
  return all.sort((a, b) => b[0].length - a[0].length);
}

/** How a unit is named in messages: "meters" for m, the symbol for units without a word. */
export const unitName = (unit: string): string => SPELLINGS[unit]?.[0] ?? unit;

/** Rewrite the LaTeX a unit can arrive in (MathLive, handwriting, \mathrm, \text) as plain text. */
export function plain(latex: string): string {
  let s = latex.trim();
  s = s.replace(/\\(?:,|;|:|!|quad|qquad|\s)|~/g, " ");
  s = s.replace(/\^\s*\{\s*\\circ\s*\}|\^\s*\\circ|\\degree|\\circ|°/g, "°");
  // Powers of units only (m^{2}, h^{-1}, never the number e^{-2}), before and after \mathrm{…} is unwrapped.
  const powers = (t: string) => t.replace(/(?<=[A-Za-z] ?)(?<!(?:^|[^A-Za-z])e ?)\^\s*\{\s*(-?\d)\s*\}/g, "^$1");
  s = powers(s);
  // MathLive nests them: \operatorname{\mathrm{km}}.
  for (let prev = ""; prev !== s; ) {
    prev = s;
    s = s.replace(/\\(?:mathrm|text|textrm|mathit|operatorname|mbox)\s*\{([^{}]*)\}/g, " $1 ");
  }
  s = powers(s);
  // km/h as a fraction; MathLive puts the number on top too: \frac{60 km}{h}.
  s = s.replace(/\\(?:d|t)?frac\s*\{([^{}]*?)(?<![A-Za-z\\])([A-Za-z]+)\s*\}\s*\{\s*([A-Za-z]+(?:\^-?\d)?)\s*\}/g, "$1 $2/$3");
  // MathLive turns "min", "sec" and "deg" typed at the end into operators.
  s = s.replace(/\\(min|sec|deg)\s*$/, " $1");
  return s.replace(/\s+/g, " ").replace(/ (?=\^)/g, "").trim();
}

export interface SplitUnit {
  /** The answer without its unit, as LaTeX. */
  value: string;
  /** The canonical unit written, its own spelling if it isn't one we know, or null for none. */
  unit: string | null;
}

/** Split a trailing unit off a student's answer. `expected` is the question's unit. */
export function splitUnit(latex: string, expected: string): SplitUnit {
  const s = plain(latex);
  const at = (i: number) => s[i - 1] ?? "";
  for (const [spelling, unit] of spellings(expected)) {
    if (!s.endsWith(spelling)) continue;
    const i = s.length - spelling.length;
    // "6.5cm" isn't "6.5c" in meters; "2\pi m" is 2π in meters.
    if (/[A-Za-z]/.test(spelling[0]!) && /[A-Za-z\\]/.test(at(i))) continue;
    const value = s.slice(0, i).trim();
    if (value) return { value, unit };
  }
  // Some other word at the end ("6.5 feet") is a unit we don't know. A lone e or i is a number.
  const other = s.match(/^(.*?[^A-Za-z\\\s]|.*?\s)\s*([A-Za-z]{2,}|[A-DF-HJ-Za-df-hj-z])$/);
  if (other && other[1]!.trim()) return { value: other[1]!.trim(), unit: other[2]! };
  return { value: latex, unit: null };
}
