import { close, Complex } from "./complex.js";
import { evaluate, EvalError, freeSymbols, type Scope } from "./evaluate.js";
import { checkForm, type FormRule } from "./forms.js";
import { IntervalError, parseSet, sameSet, type Notation } from "./interval.js";
import { args, head, listElements, matrixRows, parseLatex, ParseError, unwrap, type MathJson } from "./parse.js";
import { ChemError, compareEquations, compareFormulas, parseChemEquation, parseChemFormula, type ChemVerdict } from "./chem.js";
import { readNumber, readUnit, sameDim } from "./quantity.js";
import { compareStructure, readStructure, StructureError, type StructureSpec, type StructureVerdict } from "./structure.js";
import { splitUnit, unitName } from "./units.js";

/** How each variable is sampled for numeric equivalence. */
export interface VarSpec {
  /** Real interval to sample from. Default [-5, 5]. */
  domain?: [number, number];
  /** Points to keep away from (singularities). */
  avoid?: number[];
  /** Sample complex values (|re|, |im| within the domain) instead of reals. */
  complex?: boolean;
}
export type Vars = Record<string, VarSpec>;

interface Common {
  form?: FormRule[];
  /** Relative tolerance for numeric comparison. */
  tolerance?: number;
}

/** Answer checker specs, as stored in question files (docs/SPEC.md §9.2). */
export type AnswerSpec =
  | (Common & {
      type: "numeric";
      key: string | number;
      /** Exactly this many significant figures. */
      sigFigs?: number;
      /** Decimal places a rounded answer needs (SPEC §9.2): 2 by default, probability 4, regression 3, money exactly 2. */
      rounding?: Rounding;
      /** Decimal places the question itself asks for ("to 1 decimal place"); overrides `rounding`'s. */
      places?: number;
      /** The answer must end with this unit ("m", "km/h"); the key is in it. */
      unit?: string;
      /** Science: any equivalent unit counts (0.5 kJ for 500 J), and scientific notation is read. */
      anyUnit?: boolean;
      /** The student has to work out how many significant figures: `sigFigs` is never named in a message. */
      workOutSigFigs?: boolean;
    })
  /** A chemical formula, typed as text (Fe^3+, CuSO4·5H2O). `accept`: other ways to write it. */
  | { type: "formula"; key: string; accept?: string[] }
  /** A balanced chemical equation, typed as text. `states` and `arrow`: also check state symbols, and → against ⇌. */
  | { type: "chemical-equation"; key: string; states?: boolean; arrow?: boolean }
  /** A drawn structure: a Lewis structure, a structural formula or a polymer's repeating unit. */
  | StructureSpec
  | (Common & { type: "expression"; key: string; vars?: Vars; samples?: number; upToConstant?: boolean })
  | (Common & { type: "equation"; key: string; vars?: Vars; samples?: number })
  | (Common & { type: "vector"; key: string[]; vars?: Vars })
  | (Common & { type: "matrix"; key: string[][]; vars?: Vars })
  | (Common & { type: "set" | "list"; key: string[]; vars?: Vars; element?: Element })
  | (Common & { type: "interval"; key: string; variable?: string; notation?: Notation })
  | (Common & { type: "complex"; key: string; principal?: boolean })
  | { type: "features"; features: Feature[] }
  | { type: "mcq"; key: string }
  | { type: "multi-select"; key: string[] };

/** What one element of a set or list is: an expression (default), an equation or a point (x, y). */
export type Element = "expression" | "equation" | "point";

/**
 * One feature of a graph (SPEC §7.1, feature-entry): asymptotes, intercepts, turning points, a locus.
 * The key is the full set (any order); an empty key means "None".
 */
export interface Feature {
  id: string;
  label: string;
  element: Element;
  key: string[];
  vars?: Vars;
  tolerance?: number;
}

/** The student's entry for a feature with no elements. */
export const NONE = "none";
/** Feature answers are stored as one line per feature, in order. */
export const splitFeatures = (answer: string | string[]): string[] => (Array.isArray(answer) ? answer : answer.split("\n"));
export const joinFeatures = (answers: string[]): string => answers.join("\n");

export type Verdict =
  | { correct: true }
  | { correct: false; reason: "not-equivalent" | "form" | "unreadable" | "unknown-symbol" | "shape"; message: string };

const WRONG: Verdict = { correct: false, reason: "not-equivalent", message: "Incorrect" };
const DEFAULT_TOL = 1e-9;

/** Deterministic PRNG so the same answer always gets the same verdict. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function samplePoints(vars: Vars, count: number, seed = 12345): Scope[] {
  const rand = mulberry32(seed);
  const names = Object.keys(vars);
  const points: Scope[] = [];
  for (let tries = 0; points.length < count && tries < count * 50; tries++) {
    const scope: Scope = {};
    let ok = true;
    for (const name of names) {
      const { domain = [-5, 5], avoid = [], complex = false } = vars[name]!;
      const pick = () => domain[0] + rand() * (domain[1] - domain[0]);
      const re = pick();
      const value = complex ? new Complex(re, pick()) : new Complex(re);
      if (avoid.some((a) => Math.abs(value.re - a) < 1e-3 * Math.max(1, Math.abs(a)) + 1e-3)) ok = false;
      scope[name] = value;
    }
    if (ok) points.push(scope);
  }
  return points;
}

type Parsed = { ok: true; json: MathJson } | { ok: false; verdict: Verdict };

function parseStudent(latex: string): Parsed {
  try {
    return { ok: true, json: parseLatex(latex) };
  } catch (err) {
    if (err instanceof ParseError) return { ok: false, verdict: { correct: false, reason: "unreadable", message: "Couldn't read that, check the brackets and symbols" } };
    throw err;
  }
}

/** Reject symbols the question doesn't define (catches typos like "x" for "t"). */
function unknownSymbolVerdict(student: MathJson, allowed: Set<string>): Verdict | null {
  for (const s of freeSymbols(student)) {
    if (!allowed.has(s)) return { correct: false, reason: "unknown-symbol", message: `Your answer uses "${s}", which isn't part of this question` };
  }
  return null;
}

/** Numeric-sampling equivalence of two expressions (optionally up to an additive constant). */
function equivalent(student: MathJson, key: MathJson, vars: Vars, opts: { samples?: number; tolerance?: number; upToConstant?: boolean; constants?: Scope } = {}): boolean {
  // Integrals are evaluated numerically, so compare them a little more loosely.
  const integral = JSON.stringify([student, key]).includes('"Integrate"');
  const tol = Math.max(opts.tolerance ?? DEFAULT_TOL, integral ? 1e-7 : 0);
  const points = Object.keys(vars).length ? samplePoints(vars, opts.samples ?? 8) : [{}];
  let offset: Complex | null = null;
  let compared = 0;
  for (const p of points) {
    const scope = { ...opts.constants, ...p };
    let k: Complex;
    try {
      k = evaluate(key, scope);
    } catch {
      continue;
    }
    if (!k.isFinite) continue;
    let s: Complex;
    try {
      s = evaluate(student, scope);
    } catch (err) {
      if (err instanceof EvalError) return false;
      throw err;
    }
    if (!s.isFinite) return false;
    if (opts.upToConstant) {
      const d = s.sub(k);
      if (offset === null) offset = d;
      else if (!close(d, offset, Math.max(tol, 1e-7))) return false;
    } else if (!close(s, k, tol)) return false;
    compared++;
  }
  return compared > 0;
}

/** Equation equivalence: (L − R)_student = λ (L − R)_key for one non-zero constant λ. */
function equivalentEquation(student: MathJson, key: MathJson, vars: Vars, tol = DEFAULT_TOL): boolean {
  if (head(student) !== "Equal" || head(key) !== "Equal") return false;
  const diff = (e: MathJson): MathJson => ["Subtract", args(e)[0]!, args(e)[1]!];
  const s = diff(student);
  const k = diff(key);
  let lambda: Complex | null = null;
  let compared = 0;
  for (const p of samplePoints(vars, 10)) {
    let kv: Complex, sv: Complex;
    try {
      kv = evaluate(k, p);
      sv = evaluate(s, p);
    } catch {
      return false;
    }
    if (!kv.isFinite || !sv.isFinite) continue;
    if (kv.abs() < 1e-9) {
      if (sv.abs() > 1e-7) return false;
      continue;
    }
    const ratio = sv.div(kv);
    if (ratio.abs() < 1e-12) return false;
    if (lambda === null) lambda = ratio;
    else if (!close(ratio, lambda, Math.max(tol, 1e-7))) return false;
    compared++;
  }
  return compared > 0;
}


type NumericSpec = Extract<AnswerSpec, { type: "numeric" }>;

/** WACE rounding: decimal places by kind of answer. */
export type Rounding = "probability" | "regression" | "money";
const PLACES: Record<Rounding | "default", number> = { default: 2, probability: 4, regression: 3, money: 2 };

/** Decimal places of a plain decimal ("7.60" has 2), or null for anything else. */
const decimalPlaces = (latex: string): number | null => {
  const m = latex.trim().match(/^-?\d+(?:\.(\d+))?$/);
  return m ? (m[1]?.length ?? 0) : null;
};

/** Decimal places of the key when it terminates within 10 (7.6 has 1), else null (7.598…, 1/3). */
const keyPlaces = (k: number): number | null => {
  for (let d = 0; d <= 10; d++) if (Math.abs(Math.round(k * 10 ** d) / 10 ** d - k) <= 1e-12 * Math.max(1, Math.abs(k))) return d;
  return null;
};

/**
 * A numeric answer (SPEC §9.2). An exact form (13/2, 5 + 3√3/2) counts. A decimal is the exact value written as it
 * is (7.6, never 7.60), or, when the value needs rounding, the key rounded to exactly the places its kind needs
 * (7.60 for 7.598…). Money is always exactly 2 places (12.00, 12.50).
 */
function checkDecimal(spec: NumericSpec, answer: string, student: MathJson, key: MathJson | number, formMsg: () => Verdict): Verdict {
  const places = spec.places ?? PLACES[spec.rounding ?? "default"];
  const dp = decimalPlaces(answer);
  // An older key rounded by hand comes with a tolerance: compare by value alone, as before.
  if (dp === null || (spec.tolerance !== undefined && spec.rounding !== "money"))
    return equivalent(student, key, {}, { tolerance: spec.tolerance }) ? (spec.rounding === "money" && dp !== 2 ? MONEY : formMsg()) : WRONG;
  const k = evaluate(key).re;
  const s = Number(answer);
  const equal = Math.abs(s - k) <= 1e-12 * Math.max(1, Math.abs(k));
  // Some rounding of the key to the places written ("0.00" isn't a rounding of 0.001).
  const rounds = (s !== 0 || k === 0) && Math.abs(s - k) <= 0.5 * 10 ** -dp + 1e-12 * Math.max(1, Math.abs(k));
  if (spec.rounding === "money") return dp === 2 && rounds ? formMsg() : rounds || equal ? MONEY : WRONG;
  const kp = keyPlaces(k);
  if (equal) return kp !== null && dp > kp ? { correct: false, reason: "form", message: "Leave off the trailing zeros" } : formMsg();
  if (!rounds) return WRONG;
  // The key needs rounding: exactly `places`.
  if (kp === null || kp > places) return dp === places ? formMsg() : { correct: false, reason: "form", message: `Round to ${places} decimal places` };
  return WRONG;
}

const MONEY: Verdict = { correct: false, reason: "form", message: "Give money to 2 decimal places" };

/** A numeric answer that must end with its unit: the value is checked as usual, then the unit. */
function checkWithUnit(spec: NumericSpec & { unit: string }, answer: string): Verdict {
  const { value, unit } = splitUnit(answer, spec.unit);
  const bare: NumericSpec = { ...spec, unit: undefined };
  if (unit === null) {
    const v = checkAnswer(bare, answer);
    return v.correct ? { correct: false, reason: "form", message: "Include the units" } : v;
  }
  if (unit !== spec.unit) return { correct: false, reason: "form", message: `Give the answer in ${unitName(spec.unit)}` };
  return checkAnswer(bare, value);
}

const SIG_FIGS = (spec: NumericSpec): Verdict => ({
  correct: false,
  reason: "form",
  message: spec.workOutSigFigs ? "Check the number of significant figures" : `Give the answer to ${spec.sigFigs} significant figures`,
});

/**
 * A decimal or scientific-notation answer, with significant figures, a unit that may be any equivalent one, or both.
 * `tolerance` (relative) allows for rounding part of the way through.
 */
function checkQuantity(spec: NumericSpec, answer: string): Verdict {
  const given = readNumber(answer);
  if (!given) return spec.sigFigs !== undefined ? SIG_FIGS(spec) : { correct: false, reason: "unreadable", message: "Give a decimal or scientific notation" };
  const key = evaluate(typeof spec.key === "number" ? spec.key : parseLatex(spec.key)).re;
  const close = (k: number): boolean => {
    const step = spec.sigFigs === undefined ? 0 : 10 ** (Math.floor(Math.log10(Math.abs(k) || 1) + 1e-12) - spec.sigFigs + 1);
    return Math.abs(given.value - k) <= Math.max(step / 2, (spec.tolerance ?? 0) * Math.abs(k)) + 1e-9 * Math.abs(k) + (k === 0 ? 1e-12 : 0);
  };
  let right: boolean;
  let unitMessage: string | null = null;
  if (!spec.unit) {
    if (given.rest) return { correct: false, reason: "unreadable", message: "Give the number alone" };
    right = close(key);
  } else if (!given.rest) {
    right = close(key);
    unitMessage = "Include the units";
  } else {
    const want = readUnit(spec.unit)[0];
    if (!want) throw new Error(`unknown unit ${spec.unit}`);
    const same = readUnit(given.rest).filter((u) => sameDim(u, want));
    if (same.length) right = same.some((u) => close((key * want.factor) / u.factor));
    else {
      right = close(key);
      unitMessage = "Check the units";
    }
  }
  if (!right) return WRONG;
  if (unitMessage) return { correct: false, reason: "form", message: unitMessage };
  if (spec.sigFigs !== undefined) {
    const [few, most] = given.sigFigs;
    // 1500 may stand for 3 figures when the question names 3, but not when working them out is the point.
    if (spec.workOutSigFigs ? most !== spec.sigFigs : spec.sigFigs < few || spec.sigFigs > most) return SIG_FIGS(spec);
  }
  return { correct: true };
}

const CHEM_MESSAGES: Record<Exclude<ChemVerdict, "ok" | "wrong">, string> = {
  unbalanced: "The equation isn't balanced",
  "not-lowest": "Use the lowest whole numbers",
  "states-missing": "Include the state symbols",
  "states-wrong": "Check the state symbols",
  arrow: "Check the arrow",
  "metal-last": "Write the metal last in an organic salt",
};

function checkChemistry(spec: Extract<AnswerSpec, { type: "formula" | "chemical-equation" }>, answer: string): Verdict {
  try {
    if (spec.type === "formula") {
      const v = compareFormulas(parseChemFormula(answer), parseChemFormula(spec.key), spec.accept?.map(parseChemFormula));
      return v === "ok" ? { correct: true } : v === "wrong" ? WRONG : { correct: false, reason: "form", message: v === "metal-last" ? CHEM_MESSAGES[v] : "Right atoms, but write the formula the usual way" };
    }
    const key = parseChemEquation(spec.key);
    const v = compareEquations(parseChemEquation(answer), key, spec);
    // A key with a fraction (a thermochemical equation) fixes the amounts themselves.
    if (v === "not-lowest" && [...key.left, ...key.right].some((s) => s.n[1] !== 1)) return WRONG;
    return v === "ok" ? { correct: true } : v === "wrong" ? WRONG : { correct: false, reason: "form", message: CHEM_MESSAGES[v] };
  } catch (err) {
    if (err instanceof ChemError) return { correct: false, reason: "unreadable", message: err.message };
    throw err;
  }
}

export const STRUCTURE_MESSAGES: Record<Exclude<StructureVerdict, "ok" | "wrong">, string> = {
  "lone-pairs": "Right bonds, but check the lone pairs",
  charge: "Check the charge",
  hydrogens: "Show every hydrogen atom",
  isomer: "Right atoms and bonds, but the wrong isomer",
  sides: "Draw the groups above or below the double bond",
  "open-ends": "Show one open bond at each end",
  separate: "Bond every atom to the rest",
};
function checkStructure(spec: StructureSpec, answer: string): Verdict {
  try {
    const v = compareStructure(spec, readStructure(answer));
    return v === "ok" ? { correct: true } : v === "wrong" ? WRONG : { correct: false, reason: "form", message: STRUCTURE_MESSAGES[v] };
  } catch (err) {
    if (err instanceof StructureError) return { correct: false, reason: "unreadable", message: err.message };
    throw err;
  }
}

/** Check a student's answer (LaTeX, or option IDs for MCQ) against a spec. */
export function checkAnswer(spec: AnswerSpec, answer: string | string[]): Verdict {
  if (spec.type === "mcq") return answer === spec.key ? { correct: true } : WRONG;
  if (spec.type === "multi-select") {
    const given = new Set(Array.isArray(answer) ? answer : [answer]);
    return given.size === spec.key.length && spec.key.every((k) => given.has(k)) ? { correct: true } : WRONG;
  }
  if (spec.type === "features") return checkFeatures(spec.features, splitFeatures(answer)).every(Boolean) ? { correct: true } : WRONG;
  if (typeof answer !== "string") return WRONG;
  if (spec.type === "interval") return checkInterval(spec, answer);
  if (spec.type === "formula" || spec.type === "chemical-equation") return checkChemistry(spec, answer);
  if (spec.type === "structure") return checkStructure(spec, answer);
  if (spec.type === "numeric" && (spec.anyUnit || (spec.sigFigs !== undefined && !spec.unit))) return checkQuantity(spec, answer);
  if (spec.type === "numeric" && spec.rounding === "money") answer = answer.replace(/^\s*\\?\$\s*/, "");
  if (spec.type === "numeric" && spec.unit) return checkWithUnit(spec as NumericSpec & { unit: string }, answer);

  const parsed = parseStudent(answer);
  if (!parsed.ok) return parsed.verdict;
  const student = parsed.json;
  const vars = "vars" in spec && spec.vars ? spec.vars : {};
  const allowed = new Set(Object.keys(vars));
  const formMsg = () => {
    const msg = checkForm(student, spec.form ?? []);
    return msg ? ({ correct: false, reason: "form", message: msg } as Verdict) : ({ correct: true } as Verdict);
  };

  switch (spec.type) {
    case "numeric": {
      const unknown = unknownSymbolVerdict(student, allowed);
      if (unknown) return unknown;
      const key = typeof spec.key === "number" ? spec.key : parseLatex(spec.key);
      return checkDecimal(spec, answer, student, key, formMsg);
    }

    case "expression": {
      if (spec.upToConstant) ["C", "c"].forEach((c) => allowed.add(c));
      const unknown = unknownSymbolVerdict(student, allowed);
      if (unknown) return unknown;
      const constants = spec.upToConstant ? { C: Complex.ZERO, c: Complex.ZERO } : undefined;
      const ok = equivalent(student, parseLatex(spec.key), vars, { samples: spec.samples, tolerance: spec.tolerance, upToConstant: spec.upToConstant, constants });
      return ok ? formMsg() : WRONG;
    }

    case "equation": {
      const unknown = unknownSymbolVerdict(student, allowed);
      if (unknown) return unknown;
      if (head(student) !== "Equal") return { correct: false, reason: "shape", message: "Write your answer as an equation" };
      return equivalentEquation(student, parseLatex(spec.key), vars, spec.tolerance) ? formMsg() : WRONG;
    }

    case "vector": {
      const comps = vectorComponents(student, spec.key.length);
      if (!comps) return { correct: false, reason: "shape", message: `Give a vector with ${spec.key.length} components` };
      const unknown = comps.map((c) => unknownSymbolVerdict(c, allowed)).find(Boolean);
      if (unknown) return unknown;
      return comps.every((c, i) => equivalent(c, parseLatex(spec.key[i]!), vars, { tolerance: spec.tolerance })) ? formMsg() : WRONG;
    }

    case "matrix": {
      const rows = matrixRows(student);
      if (!rows || rows.length !== spec.key.length || rows.some((r, i) => r.length !== spec.key[i]!.length)) {
        return { correct: false, reason: "shape", message: `Give a ${spec.key.length} × ${spec.key[0]?.length ?? 0} matrix` };
      }
      const ok = rows.every((r, i) => r.every((c, j) => equivalent(c, parseLatex(spec.key[i]![j]!), vars, { tolerance: spec.tolerance })));
      return ok ? formMsg() : WRONG;
    }

    case "set":
    case "list": {
      const items = listElements(student) ?? [unwrap(student)];
      if (items.length !== spec.key.length) return { correct: false, reason: "shape", message: `Expected ${spec.key.length} item${spec.key.length === 1 ? "" : "s"}` };
      const ok = matchElements(items, spec.key, spec.element, vars, spec.tolerance, spec.type === "list");
      return ok ? formMsg() : WRONG;
    }

    case "complex": {
      const unknown = unknownSymbolVerdict(student, allowed);
      if (unknown) return unknown;
      if (!equivalent(student, parseLatex(spec.key), {}, { tolerance: spec.tolerance })) return WRONG;
      const form = formMsg();
      if (!form.correct) return form;
      const polar = spec.form?.some((f) => f === "polar" || f === "exponential");
      if (polar && spec.principal !== false) {
        const bad = polarParts(student);
        if (bad) return { correct: false, reason: "form", message: bad };
      }
      return form;
    }
  }
}

/** Elements match keys in order (list) or in any order (set). */
function matchElements(items: MathJson[], keySrc: string[], element: Element | undefined, vars: Vars, tol: number | undefined, ordered: boolean): boolean {
  if (items.length !== keySrc.length) return false;
  const keys = keySrc.map((k) => parseLatex(k));
  const same = (s: MathJson, k: MathJson): boolean => {
    if (element === "equation") return equivalentEquation(s, k, vars, tol);
    if (element === "point") {
      const a = listElements(s);
      const b = listElements(k);
      return !!a && !!b && a.length === b.length && a.every((x, i) => equivalent(x, b[i]!, vars, { tolerance: tol }));
    }
    return equivalent(s, k, vars, { tolerance: tol });
  };
  if (ordered) return items.every((s, i) => same(s, keys[i]!));
  const unused = new Set(keys.map((_, i) => i));
  for (const s of items) {
    const match = [...unused].find((i) => same(s, keys[i]!));
    if (match === undefined) return false;
    unused.delete(match);
  }
  return true;
}

/** Elements of a typed set: "a, b", "(1, 2), (3, 4)", or one element alone. */
function elementsOf(e: MathJson, element: Element | undefined): MathJson[] {
  const list = listElements(e);
  if (!list) return [unwrap(e)];
  // A single point (1, 2) is itself a list: it's one element, not two.
  if (element === "point" && !list.some((x) => listElements(x))) return [e];
  return list;
}

/** Which features of a feature-entry answer are right, in order (SPEC §7.1). */
export function checkFeatures(features: Feature[], answers: string[]): boolean[] {
  return features.map((f, i) => {
    const given = (answers[i] ?? "").trim();
    if (!f.key.length) return /^(\\text\{)?\s*none\s*\}?$/i.test(given) || given === "\\varnothing" || given === "\\emptyset";
    if (!given || given.toLowerCase() === NONE) return false;
    let e: MathJson;
    try {
      e = parseLatex(given);
    } catch {
      return false;
    }
    const vars: Vars = f.vars ?? { x: {}, y: {} };
    if ([...freeSymbols(e)].some((s) => !(s in vars))) return false;
    try {
      return matchElements(elementsOf(e, f.element), f.key, f.element, vars, f.tolerance, false);
    } catch {
      return false;
    }
  });
}

function checkInterval(spec: Extract<AnswerSpec, { type: "interval" }>, answer: string): Verdict {
  const v = spec.variable ?? "x";
  let given;
  try {
    given = parseSet(answer, v);
  } catch (err) {
    if (err instanceof IntervalError) return { correct: false, reason: "unreadable", message: `${err.message[0]!.toUpperCase()}${err.message.slice(1)}` };
    throw err;
  }
  const key = parseSet(spec.key, v);
  if (!sameSet(given.intervals, key.intervals, spec.tolerance)) return WRONG;
  if (spec.notation && given.notation !== spec.notation) {
    return { correct: false, reason: "form", message: spec.notation === "interval" ? "Give the answer in interval notation" : `Give the answer as an inequality in ${v}` };
  }
  return { correct: true };
}

/**
 * A polar or exponential answer must have a positive modulus and the principal argument, −π < θ ≤ π
 * (WACE convention), e.g. 2 cis(−2π/3), not −2 cis(π/3) or 2 cis(4π/3). Returns a message, or null if fine.
 */
function polarParts(e: MathJson): string | null {
  const theta = argumentOf(e);
  if (theta === null) return null;
  let t: number, value: Complex;
  try {
    const z = evaluate(theta);
    if (!z.isReal(1e-9)) return null;
    t = z.re;
    value = evaluate(e);
  } catch {
    return null;
  }
  const r = value.div(new Complex(Math.cos(t), Math.sin(t)));
  if (!(r.re > 0 && Math.abs(r.im) < 1e-9 * Math.max(1, r.re))) return "The modulus r must be positive";
  if (t <= -Math.PI + 1e-12 || t > Math.PI + 1e-12) return "Use the principal argument, −π < θ ≤ π";
  return null;
}

/** θ in r cis θ, cis θ, or r e^{iθ} (the coefficient of i in the exponent), or null if none. */
function argumentOf(e: MathJson): MathJson | null {
  let found = null as MathJson | null;
  const visit = (n: MathJson) => {
    if (found !== null || !Array.isArray(n)) return;
    const items = n.slice(1);
    const at = items.indexOf("cis");
    if (at >= 0 && items[at + 1] !== undefined) {
      found = items[at + 1]!;
      return;
    }
    if (head(n) === "Cis" || (head(n) === "Apply" && items[0] === "cis")) {
      found = items[items.length - 1]!;
      return;
    }
    const exponent = head(n) === "Exp" ? items[0] : head(n) === "Power" && (items[0] === "e" || items[0] === "ExponentialE") ? items[1] : undefined;
    if (exponent !== undefined) {
      found = ["Divide", exponent, "i"];
      return;
    }
    items.forEach(visit);
  };
  visit(e);
  return found;
}

/** Vector components from (a, b), a column/row matrix, or a i + b j (+ c k) form. */
function vectorComponents(e: MathJson, n: number): MathJson[] | null {
  const list = listElements(e);
  if (list) return list.length === n ? list : null;
  const units = ["i_bold", "j_bold", "k_bold"].slice(0, n);
  const anyUnit = (x: MathJson): boolean => (typeof x === "string" ? units.includes(x) : Array.isArray(x) && x.slice(1).some(anyUnit));
  if (!anyUnit(e)) return null;
  // Each component is the coefficient of its unit vector: evaluate with that unit = 1, others = 0.
  return units.map((u) => ["Hold", substituteUnits(e, u, units)] as MathJson);
}

function substituteUnits(e: MathJson, keep: string, units: string[]): MathJson {
  if (typeof e === "string" && units.includes(e)) return e === keep ? 1 : 0;
  if (Array.isArray(e)) return [e[0]!, ...e.slice(1).map((c) => substituteUnits(c, keep, units))] as MathJson;
  return e;
}
