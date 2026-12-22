import { describe, expect, it } from "vitest";
import { checkAnswer, type AnswerSpec } from "../src/index.js";

const ok = (spec: AnswerSpec, answer: string | string[]) => checkAnswer(spec, answer).correct;
const reason = (spec: AnswerSpec, answer: string) => {
  const v = checkAnswer(spec, answer);
  return v.correct ? "correct" : v.reason;
};

describe("numeric", () => {
  const half: AnswerSpec = { type: "numeric", key: "\\frac{1}{2}" };
  it("accepts equivalent values", () => {
    expect(ok(half, "0.5")).toBe(true);
    expect(ok(half, "\\frac{2}{4}")).toBe(true);
    expect(ok(half, "\\sin\\left(\\frac{\\pi}{6}\\right)")).toBe(true);
  });
  it("rejects wrong values", () => {
    expect(ok(half, "0.55")).toBe(false);
  });
  it("enforces exact form", () => {
    const exact: AnswerSpec = { type: "numeric", key: "\\sqrt{2}", form: ["exact"] };
    expect(ok(exact, "\\sqrt{2}")).toBe(true);
    expect(reason(exact, "1.41421356237")).toBe("form");
    expect(reason(exact, "1.5")).toBe("not-equivalent");
    expect(reason({ type: "numeric", key: "0.5", form: ["exact"] }, "0.5")).toBe("form");
  });
  it("handles combinatorics notation", () => {
    expect(ok({ type: "numeric", key: 10 }, "\\binom{5}{2}")).toBe(true);
    expect(ok({ type: "numeric", key: 20 }, "{}^{5}P_{2}")).toBe(true);
    expect(ok({ type: "numeric", key: 120 }, "5!")).toBe(true);
    expect(ok({ type: "numeric", key: 60 }, "\\frac{5!}{2!}")).toBe(true);
  });
  it("checks significant figures", () => {
    const sf: AnswerSpec = { type: "numeric", key: "\\sqrt{2}", sigFigs: 3 };
    expect(ok(sf, "1.41")).toBe(true);
    expect(reason(sf, "1.414")).toBe("form");
    expect(ok(sf, "1.42")).toBe(false);
  });
  it("accepts the exact value, or the key rounded to exactly the WACE places", () => {
    // The jetty question: 6.5 is the exact depth, so a decimal must be allowed, written as it is.
    const depth: AnswerSpec = { type: "numeric", key: "\\frac{13}{2}" };
    expect(ok(depth, "6.5")).toBe(true);
    expect(ok(depth, "\\frac{13}{2}")).toBe(true);
    expect(checkAnswer(depth, "6.50")).toEqual({ correct: false, reason: "form", message: "Leave off the trailing zeros" });
    expect(reason({ type: "numeric", key: 12 }, "12.0")).toBe("form");
    expect(ok({ type: "numeric", key: 12 }, "12")).toBe(true);
    expect(ok(depth, "6.6")).toBe(false);
    // A value that needs rounding: exactly 2 places by default.
    const irrational: AnswerSpec = { type: "numeric", key: "5+\\frac{3\\sqrt{3}}{2}" };
    expect(ok(irrational, "5+\\frac{3\\sqrt{3}}{2}")).toBe(true);
    expect(ok(irrational, "7.60")).toBe(true);
    expect(checkAnswer(irrational, "7.6")).toEqual({ correct: false, reason: "form", message: "Round to 2 decimal places" });
    expect(reason(irrational, "7.598")).toBe("form");
    expect(ok(irrational, "7.59")).toBe(false);
    expect(ok(irrational, "7.7")).toBe(false);
    expect(ok({ type: "numeric", key: "0.001" }, "0.00")).toBe(false);
    // An exact value with more places than the rule still counts as itself.
    expect(ok({ type: "numeric", key: "7.625" }, "7.625")).toBe(true);
    expect(ok({ type: "numeric", key: "7.625" }, "7.63")).toBe(true);
    // A question that names its places: tan⁻¹ 4 = 75.96° to 1 place is 76.0, zero and all.
    const angle: AnswerSpec = { type: "numeric", key: "\\frac{180\\tan^{-1}(4)}{\\pi}", places: 1 };
    expect(ok(angle, "76.0")).toBe(true);
    expect(reason(angle, "76")).toBe("form");
    expect(reason(angle, "75.96")).toBe("form");
    // A hand-rounded key with a tolerance compares by value, as before.
    expect(ok({ type: "numeric", key: "54.7", tolerance: 0.002 }, "54.74")).toBe(true);
    // Probability: 4 places. Regression: 3.
    const p: AnswerSpec = { type: "numeric", key: "\\frac{1}{7}", rounding: "probability" };
    expect(ok(p, "0.1429")).toBe(true);
    expect(checkAnswer(p, "0.14")).toEqual({ correct: false, reason: "form", message: "Round to 4 decimal places" });
    expect(ok(p, "0.1428")).toBe(false);
    expect(ok({ type: "numeric", key: "0.25", rounding: "probability" }, "0.25")).toBe(true);
    expect(reason({ type: "numeric", key: "0.25", rounding: "probability" }, "0.2500")).toBe("form");
    const r: AnswerSpec = { type: "numeric", key: "\\frac{2}{3}", rounding: "regression" };
    expect(ok(r, "0.667")).toBe(true);
    expect(reason(r, "0.67")).toBe("form");
    // The exact form still wants no decimals, and says so for a rounded one.
    expect(checkAnswer({ type: "numeric", key: "\\sqrt{2}", form: ["exact"] }, "1.41")).toEqual({ correct: false, reason: "form", message: "Give an exact answer (no decimals)" });
  });
  it("wants money to exactly 2 decimal places", () => {
    const m: AnswerSpec = { type: "numeric", key: "12", rounding: "money" };
    expect(ok(m, "12.00")).toBe(true);
    expect(ok({ type: "numeric", key: "7.6", rounding: "money" }, "7.60")).toBe(true);
    expect(reason({ type: "numeric", key: "7.6", rounding: "money" }, "7.6")).toBe("form");
    expect(ok(m, "\\$12.00")).toBe(true);
    expect(checkAnswer(m, "12")).toEqual({ correct: false, reason: "form", message: "Give money to 2 decimal places" });
    expect(reason(m, "12.0")).toBe("form");
    expect(reason(m, "12.000")).toBe("form");
    expect(reason(m, "13.00")).toBe("not-equivalent");
    expect(ok({ type: "numeric", key: "\\frac{100}{3}", rounding: "money" }, "33.33")).toBe(true);
  });
  it("requires the unit when one is set", () => {
    const depth: AnswerSpec = { type: "numeric", key: "\\frac{13}{2}", unit: "m" };
    for (const a of ["6.5m", "6.5 m", "6.5\\,\\mathrm{m}", "6.5\\text{ m}", "6.5\\ \\text{metres}", "6.5 meters", "\\frac{13}{2}m"]) expect(ok(depth, a), a).toBe(true);
    expect(checkAnswer(depth, "6.5")).toEqual({ correct: false, reason: "form", message: "Include the units" });
    expect(reason(depth, "8m")).toBe("not-equivalent");
    expect(reason(depth, "8")).toBe("not-equivalent");
    expect(checkAnswer(depth, "6.5cm")).toEqual({ correct: false, reason: "form", message: "Give the answer in meters" });
    expect(reason(depth, "6.5 feet")).toBe("form");
    expect(ok({ type: "numeric", key: "2\\pi", unit: "m" }, "2\\pi m")).toBe(true);
    expect(ok({ type: "numeric", key: "\\frac{\\pi}{6}", unit: "rad" }, "\\frac{\\pi}{6}\\text{rad}")).toBe(true);
    expect(ok({ type: "numeric", key: 60, unit: "km/h" }, "60\\frac{km}{h}")).toBe(true);
    // The number e to a power isn't a unit.
    expect(ok({ type: "numeric", key: "40+60e^{-2}", unit: "L", form: ["exact"] }, "40+60e^{-2}L")).toBe(true);
    expect(ok({ type: "numeric", key: 60, unit: "km/h" }, "60\\,\\mathrm{km\\,h^{-1}}")).toBe(true);
    expect(ok({ type: "numeric", key: 30, unit: "°" }, "30^{\\circ}")).toBe(true);
    expect(ok({ type: "numeric", key: 12, unit: "h" }, "12\\text{ hours}")).toBe(true);
    expect(ok({ type: "numeric", key: 5, unit: "min" }, "5\\min")).toBe(true);
    expect(ok({ type: "numeric", key: 4, unit: "cm^2" }, "4\\text{cm}^2")).toBe(true);
    // What MathLive gives for typed "6.5 metres", "60km/h", "4cm^2" and "12 sec".
    expect(ok(depth, "6.5metres")).toBe(true);
    expect(ok({ type: "numeric", key: 60, unit: "km/h" }, "\\frac{60\\operatorname{\\mathrm{km}}}{h}")).toBe(true);
    expect(ok({ type: "numeric", key: 4, unit: "cm^2" }, "4\\operatorname{\\mathrm{cm}}^2")).toBe(true);
    expect(ok({ type: "numeric", key: 12, unit: "s" }, "12\\sec")).toBe(true);
    const speed: AnswerSpec = { type: "numeric", key: 60, unit: "km/h" };
    for (const a of ["60\\operatorname{\\mathrm{km}}h^{-1}", "60kmh^{-1}", "60kmh^-1", "60\\,\\mathrm{km}\\,\\mathrm{h}^{-1}", "60\\text{ km h}^{-1}", "60 km/h"]) expect(ok(speed, a), a).toBe(true);
    expect(ok({ type: "numeric", key: 3, unit: "m/s" }, "3ms^{-1}")).toBe(true);
    expect(ok({ type: "numeric", key: "\\frac{\\pi}{2}", unit: "h" }, "\\frac{\\pi}{2}h")).toBe(true);
  });
  it("checks rationalized denominators and simplified fractions", () => {
    const r: AnswerSpec = { type: "numeric", key: "\\frac{\\sqrt{2}}{2}", form: ["rationalized-denominator"] };
    expect(ok(r, "\\frac{\\sqrt{2}}{2}")).toBe(true);
    expect(reason(r, "\\frac{1}{\\sqrt{2}}")).toBe("form");
    const f: AnswerSpec = { type: "numeric", key: "\\frac{2}{3}", form: ["simplified-fraction"] };
    expect(reason(f, "\\frac{4}{6}")).toBe("form");
    expect(ok(f, "\\frac{2}{3}")).toBe(true);
  });
});

describe("the constant e after a digit (not scientific notation)", () => {
  it("reads 3e − 2 as 3e − 2, in answers and keys", () => {
    const key: AnswerSpec = { type: "numeric", key: "3e - 2" };
    expect(ok(key, "3e^{1}-2")).toBe(true);
    expect(ok(key, "6.1548")).toBe(false);
    expect(ok({ type: "numeric", key: "3e - 2", places: 2 }, "6.15")).toBe(true);
    expect(ok({ type: "numeric", key: "3e - 2" }, "0.03")).toBe(false);
    expect(ok({ type: "numeric", key: "2e + 1" }, "1 + 2e")).toBe(true);
    expect(ok({ type: "numeric", key: "2e + 1" }, "20")).toBe(false);
    expect(ok({ type: "numeric", key: "\\frac{e^2}{2}" }, "0.5e^2")).toBe(true);
  });

  it("reads a digit before e^{...} in expressions as a multiple (Methods derivatives)", () => {
    const key: AnswerSpec = { type: "expression", key: "6e^{2x} - 2", vars: { x: { domain: [-2, 2] } } };
    expect(ok(key, "6e^{2x}-2")).toBe(true);
    expect(ok(key, "2(3e^{2x}-1)")).toBe(true);
    expect(ok(key, "6e^{2x}+2")).toBe(false);
    expect(ok({ type: "expression", key: "x e^{x} + 2e", vars: { x: { domain: [-2, 2] } } }, "2e + xe^x")).toBe(true);
  });
});

describe("complex numbers", () => {
  const z: AnswerSpec = { type: "numeric", key: "1+i" };
  it("accepts Cartesian, polar and exponential forms of the same value", () => {
    expect(ok(z, "1+i")).toBe(true);
    expect(ok(z, "\\sqrt{2}\\operatorname{cis}\\left(\\frac{\\pi}{4}\\right)")).toBe(true);
    expect(ok(z, "\\sqrt{2}\\,\\mathrm{cis}\\frac{\\pi}{4}")).toBe(true);
    expect(ok(z, "\\sqrt{2}e^{i\\pi/4}")).toBe(true);
    expect(ok(z, "1-i")).toBe(false);
  });
  it("enforces the requested form", () => {
    expect(reason({ type: "numeric", key: "1+i", form: ["polar"] }, "1+i")).toBe("form");
    expect(reason({ type: "numeric", key: "1+i", form: ["cartesian"] }, "\\sqrt{2}\\operatorname{cis}\\left(\\frac{\\pi}{4}\\right)")).toBe("form");
    expect(ok({ type: "numeric", key: "1+i", form: ["exponential"] }, "\\sqrt{2}e^{\\frac{i\\pi}{4}}")).toBe(true);
  });
  it("evaluates de Moivre powers", () => {
    expect(ok({ type: "numeric", key: "-4" }, "(1+i)^4")).toBe(true);
  });
});

describe("expression", () => {
  const spec: AnswerSpec = { type: "expression", key: "\\frac{2}{(x-1)^2}", vars: { x: { domain: [-5, 5], avoid: [1] } } };
  it("accepts algebraically equivalent forms", () => {
    expect(ok(spec, "2(x-1)^{-2}")).toBe(true);
    expect(ok(spec, "\\frac{2}{x^2-2x+1}")).toBe(true);
    expect(ok(spec, "\\frac{2}{(x+1)^2}")).toBe(false);
  });
  it("accepts trig identities", () => {
    const s: AnswerSpec = { type: "expression", key: "\\cos(2x)", vars: { x: {} } };
    expect(ok(s, "1-2\\sin^2x")).toBe(true);
    expect(ok(s, "\\cos^2x-\\sin^2x")).toBe(true);
    expect(ok(s, "2\\cos x")).toBe(false);
  });
  it("flags symbols the question doesn't use", () => {
    expect(reason(spec, "\\frac{2}{(t-1)^2}")).toBe("unknown-symbol");
  });
  it("tells ln|x| apart from ln x", () => {
    const s: AnswerSpec = { type: "expression", key: "\\ln|x|", vars: { x: { domain: [-5, 5], avoid: [0] } } };
    expect(ok(s, "\\ln\\left|x\\right|")).toBe(true);
    expect(ok(s, "\\ln x")).toBe(false);
  });
  it("checks antiderivatives up to a constant, requiring +C when asked", () => {
    const s: AnswerSpec = { type: "expression", key: "\\frac{1}{2}\\sin(2x)", vars: { x: {} }, upToConstant: true, form: ["constant-of-integration"] };
    expect(ok(s, "\\sin x\\cos x+C")).toBe(true);
    expect(reason(s, "\\sin x\\cos x")).toBe("form");
    expect(ok(s, "\\sin(2x)+C")).toBe(false);
  });
  it("checks factored and expanded forms", () => {
    const f: AnswerSpec = { type: "expression", key: "(x-1)(x+2)", vars: { x: {} }, form: ["factored"] };
    expect(ok(f, "(x+2)(x-1)")).toBe(true);
    expect(reason(f, "x^2+x-2")).toBe("form");
    const e: AnswerSpec = { type: "expression", key: "x^2+x-2", vars: { x: {} }, form: ["expanded"] };
    expect(reason(e, "(x-1)(x+2)")).toBe("form");
    expect(ok(e, "x^2+x-2")).toBe(true);
  });
  it("reports unreadable input", () => {
    expect(reason(spec, "\\frac{2}{")).toBe("unreadable");
  });
});

describe("equation", () => {
  const spec: AnswerSpec = { type: "equation", key: "y=2x+1", vars: { x: {}, y: {} } };
  it("accepts rearrangements and scalings", () => {
    expect(ok(spec, "2x-y+1=0")).toBe(true);
    expect(ok(spec, "4x+2=2y")).toBe(true);
    expect(ok(spec, "y=2x-1")).toBe(false);
  });
  it("requires an equation", () => {
    expect(reason(spec, "2x+1")).toBe("shape");
  });
});

describe("vectors and matrices", () => {
  const v: AnswerSpec = { type: "vector", key: ["2", "-3"] };
  it("accepts ordered pairs, column vectors and i, j form", () => {
    expect(ok(v, "(2,-3)")).toBe(true);
    expect(ok(v, "\\begin{pmatrix}2\\\\-3\\end{pmatrix}")).toBe(true);
    expect(ok(v, "2\\mathbf{i}-3\\mathbf{j}")).toBe(true);
    expect(ok(v, "(-3,2)")).toBe(false);
    expect(reason(v, "(2,-3,1)")).toBe("shape");
  });
  it("checks 3D vectors", () => {
    expect(ok({ type: "vector", key: ["1", "0", "-2"] }, "\\mathbf{i}-2\\mathbf{k}")).toBe(true);
  });
  it("reads decorated vector names as plain variables", () => {
    const e: AnswerSpec = { type: "expression", key: "\\frac{1}{2}(a+b)", vars: { a: {}, b: {} } };
    for (const s of ["\\frac{1}{2}(\\mathbf{a}+\\mathbf{b})", "\\frac{1}{2}\\tilde{a}+\\frac{1}{2}\\vec{b}", "\\frac{\\underset{\\sim}{a}+\\boldsymbol{b}}{2}"]) expect(ok(e, s)).toBe(true);
    expect(ok(e, "\\mathbf{a}+\\mathbf{b}")).toBe(false);
    expect(ok(v, "2\\tilde{i}-3\\hat{j}")).toBe(true);
  });
  it("compares matrices entrywise", () => {
    const m: AnswerSpec = { type: "matrix", key: [["0", "-1"], ["1", "0"]] };
    expect(ok(m, "\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}")).toBe(true);
    expect(ok(m, "\\begin{pmatrix}\\cos\\frac{\\pi}{2}&-\\sin\\frac{\\pi}{2}\\\\\\sin\\frac{\\pi}{2}&\\cos\\frac{\\pi}{2}\\end{pmatrix}")).toBe(true);
    expect(ok(m, "\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}")).toBe(false);
  });
});

describe("sets and lists", () => {
  it("ignores order in sets", () => {
    const s: AnswerSpec = { type: "set", key: ["1+2i", "1-2i"] };
    expect(ok(s, "1-2i,1+2i")).toBe(true);
    expect(ok(s, "\\{1+2i,1-2i\\}")).toBe(true);
    expect(ok(s, "1+2i,1+2i")).toBe(false);
  });
  it("respects order in lists", () => {
    const l: AnswerSpec = { type: "list", key: ["1", "2"] };
    expect(ok(l, "(1,2)")).toBe(true);
    expect(ok(l, "(2,1)")).toBe(false);
  });
  it("compares sets of equations (feature entry)", () => {
    const a: AnswerSpec = { type: "set", element: "equation", key: ["x=1", "y=0"], vars: { x: {}, y: {} } };
    expect(ok(a, "y=0,x=1")).toBe(true);
    expect(ok(a, "x=1,y=1")).toBe(false);
  });
});

describe("multiple choice", () => {
  it("matches single and multiple selections", () => {
    expect(ok({ type: "mcq", key: "b" }, "b")).toBe(true);
    expect(ok({ type: "multi-select", key: ["a", "c"] }, ["c", "a"])).toBe(true);
    expect(ok({ type: "multi-select", key: ["a", "c"] }, ["a"])).toBe(false);
  });
});

describe("intervals", () => {
  const spec: AnswerSpec = { type: "interval", key: "(-\\infty, 2] \\cup (3, 5)" };
  it("accepts interval notation, MathLive fences and inequalities", () => {
    expect(ok(spec, "(-\\infty,2]\\cup(3,5)")).toBe(true);
    expect(ok(spec, "\\left(3,5\\right)\\cup\\left(-\\infty,2\\right]")).toBe(true);
    expect(ok(spec, "x\\le2\\text{ or }3<x<5")).toBe(true);
    expect(ok(spec, "(-\\infty,2)\\cup(3,5)")).toBe(false);
    expect(ok(spec, "(-\\infty,2]\\cup[3,5)")).toBe(false);
  });
  it("merges touching pieces and reads ℝ and ∅", () => {
    expect(ok({ type: "interval", key: "[1, 4]" }, "[1,2)\\cup[2,4]")).toBe(true);
    expect(ok({ type: "interval", key: "\\mathbb{R}" }, "(-\\infty,\\infty)")).toBe(true);
    expect(ok({ type: "interval", key: "\\varnothing" }, "\\emptyset")).toBe(true);
  });
  it("evaluates endpoints and explains bad intervals", () => {
    expect(ok({ type: "interval", key: "[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]" }, "[-\\frac{\\pi}{2},\\frac{\\pi}{2}]")).toBe(true);
    expect(checkAnswer(spec, "(-\\infty,2]\\cup(5,3)")).toMatchObject({ reason: "unreadable" });
    expect(checkAnswer(spec, "[-\\infty,2]")).toMatchObject({ message: "∞ is never included: use a round bracket" });
  });
  it("can require one notation", () => {
    expect(reason({ ...spec, notation: "interval" }, "x\\le2\\text{ or }3<x<5")).toBe("form");
    expect(ok({ type: "interval", key: "[-2, 3)", variable: "t", notation: "inequality" }, "-2\\le t<3")).toBe(true);
  });
});

describe("complex type", () => {
  it("checks the value and the form", () => {
    const spec: AnswerSpec = { type: "complex", key: "1+\\sqrt{3}i", form: ["polar"] };
    expect(ok(spec, "2\\operatorname{cis}\\left(\\frac{\\pi}{3}\\right)")).toBe(true);
    expect(reason(spec, "1+\\sqrt{3}i")).toBe("form");
  });
  it("needs a positive modulus and the principal argument", () => {
    const spec: AnswerSpec = { type: "complex", key: "-1-\\sqrt{3}i", form: ["polar"] };
    expect(ok(spec, "2\\operatorname{cis}\\left(-\\frac{2\\pi}{3}\\right)")).toBe(true);
    expect(checkAnswer(spec, "2\\operatorname{cis}\\left(\\frac{4\\pi}{3}\\right)")).toMatchObject({ message: "Use the principal argument, −π < θ ≤ π" });
    expect(checkAnswer(spec, "-2\\operatorname{cis}\\left(\\frac{\\pi}{3}\\right)")).toMatchObject({ message: "The modulus r must be positive" });
    expect(ok({ type: "complex", key: "-2", form: ["exponential"] }, "2e^{i\\pi}")).toBe(true);
    expect(ok({ ...spec, principal: false }, "2\\operatorname{cis}\\left(\\frac{4\\pi}{3}\\right)")).toBe(true);
  });
});

describe("feature entry", () => {
  const spec: AnswerSpec = {
    type: "features",
    features: [
      { id: "va", label: "Vertical asymptotes", element: "equation", key: ["x=1", "x=-1"] },
      { id: "ha", label: "Horizontal asymptote", element: "equation", key: ["y=0"] },
      { id: "yi", label: "y-intercept", element: "point", key: ["(0,-1)"] },
      { id: "tp", label: "Turning points", element: "point", key: [] },
    ],
  };
  it("checks every feature, in any order, with None for an empty one", () => {
    expect(ok(spec, ["x=-1, x=1", "y=0", "(0,-1)", "none"])).toBe(true);
    expect(ok(spec, "x=-1, x=1\ny=0\n(0,-1)\n\\text{none}")).toBe(true);
    expect(ok(spec, ["x=1", "y=0", "(0,-1)", "none"])).toBe(false);
    expect(ok(spec, ["x=-1, x=1", "y=0", "(0,-1)", "(0,-1)"])).toBe(false);
    expect(ok(spec, ["x=-1, x=1", "none", "(0,-1)", "none"])).toBe(false);
  });
  it("matches sets of points", async () => {
    const { checkFeatures } = await import("../src/index.js");
    const f = { id: "x", label: "x-intercepts", element: "point" as const, key: ["(-2, 0)", "(2, 0)"] };
    expect(checkFeatures([f], ["(2,0),(-2,0)"])).toEqual([true]);
    expect(checkFeatures([f], ["(2,0)"])).toEqual([false]);
  });
});

describe("integrals", () => {
  it("evaluates definite integrals and checks single-integral form", () => {
    const spec: AnswerSpec = { type: "expression", key: "\\int_{0}^{2} x^2+1\\,dx", form: ["single-integral"] };
    expect(ok(spec, "\\int_0^2(x^2+1)dx")).toBe(true);
    expect(ok(spec, "\\int_0^1 x^2+1\\,dx+\\int_1^2 x^2+1\\,dx")).toBe(false);
    expect(ok({ type: "numeric", key: "\\frac{14}{3}" }, "\\int_0^2 x^2+1\\,dx")).toBe(true);
  });
});
