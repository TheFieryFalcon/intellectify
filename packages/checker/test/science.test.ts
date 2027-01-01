import { describe, expect, it } from "vitest";
import { type AnswerSpec, checkAnswer, chemLatex, evaluate, imbalance, organicSaltMetalFirst, parseChemEquation, parseChemFormula, parseLatex } from "../src/index.js";

/** true when right, or the message shown. */
const says = (spec: AnswerSpec, answer: string) => {
  const v = checkAnswer(spec, answer);
  return v.correct ? true : v.message;
};
const quantity = (key: string, unit: string, sigFigs = 3, more = {}): AnswerSpec => ({ type: "numeric", key, sigFigs, unit, anyUnit: true, ...more });
const equation = (key: string, more = {}): AnswerSpec => ({ type: "chemical-equation", key, ...more });
const formula = (key: string, more = {}): AnswerSpec => ({ type: "formula", key, ...more });

describe("quantities in any equivalent unit", () => {
  // The LaTeX on the right is what the answer box gives for "24.9 mmol/L", "85.5 J/(kg K)" and so on.
  it.each([
    ["0.0249", "mol/L", "0.0249molL^{-1}"],
    ["0.0249", "mol/L", "\\frac{0.0249mol}{L}"],
    ["0.0249", "mol/L", "\\frac{24.9\\operatorname{\\mathrm{mm}}ol}{L}"],
    ["0.0249", "mol/L", "2.49\\times10^{-2}\\text{mol/L}"],
    ["85.5", "J kg^-1 K^-1", "\\frac{85.5J}{\\left(\\operatorname{\\mathrm{kg}}\\right)K)}"],
    ["85.5", "J kg^-1 K^-1", "\\frac{85.5J}{\\frac{\\operatorname{\\mathrm{kg}}}{K}}"],
    ["500", "J", "0.500 kJ"],
    ["500", "J", "500 Nm"],
    ["9.80", "N/kg", "9.80ms^{-2}"],
    ["1.38\\times10^{15}", "m s^-2", "1.38\\cdot\\frac{10^{15}m}{s^2}"],
    ["1.92\\times10^{-19}", "J", "1.20eV"],
    ["6.6\\times10^{-7}", "m", "660nm"],
    ["9000000", "J", "2.50kWh"],
    ["192", "s", "3.20\\min"],
    ["45", "°", "45.0\\degree rees"],
    ["25", "°C", "25.0\\degree C"],
    ["12", "Ω", "12.0\\,\\Omega"],
    ["691200", "s", "8.00 days"],
    ["5730", "yr", "5.73\\times10^{3}\\text{ years}"],
    ["8.02", "d", "8.02d"],
    ["2500", "kg", "2.50t"],
    ["2500", "kg", "2.50 tonnes"],
    ["4.0015", "u", "4.00u"],
    ["181", "kJ", "+181kJ"],
    ["25", "°C", "+25.0°C"],
  ])("%s %s is %s", (key, unit, answer) => expect(says(quantity(key, unit), answer)).toBe(true));

  it("says what is wrong with a right value", () => {
    const c = quantity("0.02487", "mol/L");
    expect(says(c, "0.0249")).toBe("Include the units");
    expect(says(c, "0.0249 g/L")).toBe("Check the units");
    expect(says(c, "0.02487 mol/L")).toBe("Give the answer to 3 significant figures");
    expect(says(c, "0.0250 mol/L")).toBe("Incorrect");
    expect(says(quantity("500", "J"), "500 kJ")).toBe("Incorrect");
  });
  it("tells tiny numbers apart", () => {
    expect(evaluate(parseLatex("1.6\\times10^{-19}")).re).toBeCloseTo(1.6e-19, 25);
    expect(says(quantity("1.6\\times10^{-19}", "C"), "9.00\\times10^{-19}C")).toBe("Incorrect");
  });
  it("never names the number of figures the student has to work out", () => {
    const w = quantity("1500", "g", 3, { workOutSigFigs: true });
    expect(says(w, "1500 g")).toBe("Check the number of significant figures");
    expect(says(w, "1.50\\times10^{3}g")).toBe(true);
    expect(says(w, "1.50 kg")).toBe(true);
    // When the question's figures are known, 1500 can stand for 3 of them.
    expect(says(quantity("1500", "g"), "1500 g")).toBe(true);
  });
});

describe("chemical equations", () => {
  const water = equation("2H2 + O2 -> 2H2O");
  it("takes any order, arrow and digits", () => {
    for (const a of ["2H2+O2->2H2O", "O2 + 2H2 → 2H2O", "2H₂ + O₂ = 2H₂O", "\\ce{2H2 + O2 -> 2H2O}"]) expect(says(water, a)).toBe(true);
  });
  it("says what is wrong", () => {
    expect(says(water, "H2 + O2 -> H2O")).toBe("The equation isn't balanced");
    expect(says(water, "4H2+2O2->4H2O")).toBe("Use the lowest whole numbers");
    expect(says(water, "H2 + O -> H2O")).toBe("Incorrect");
    expect(says(water, "2h2 + o2 -> 2h2o")).toBe("Check the capital letters");
  });
  it("reads charges and electrons", () => {
    const m = equation("MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O");
    expect(says(m, "MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O")).toBe(true);
    expect(says(m, "MnO4^{-}+8H^{+}+5e^{-}->Mn^{2+}+4H2O")).toBe(true);
    expect(says(m, "MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O")).toBe("Write charges with ^, like SO4^2-");
    expect(imbalance(parseChemEquation("Fe^2+ -> Fe^3+"))).toEqual(["charge"]);
  });
  it("checks states and the arrow only when asked", () => {
    const s = equation("Ag^+(aq) + Cl^-(aq) -> AgCl(s)", { states: true });
    expect(says(s, "Ag+(aq) + Cl-(aq) -> AgCl(s)")).toBe(true);
    expect(says(s, "Ag+ + Cl- -> AgCl")).toBe("Include the state symbols");
    expect(says(s, "Ag+(aq)+Cl-(aq)->AgCl(aq)")).toBe("Check the state symbols");
    expect(says(equation("N2 + 3H2 <=> 2NH3", { arrow: true }), "N2 + 3H2 -> 2NH3")).toBe("Check the arrow");
    expect(says(equation("N2 + 3H2 <=> 2NH3"), "N2 + 3H2 -> 2NH3")).toBe(true);
  });
  it("marks an ionic equation wrong when the question asks for the full one", () => {
    expect(says(equation("Zn + 2HCl -> ZnCl2 + H2"), "Zn + 2H^+ -> Zn^2+ + H2")).toBe("Incorrect");
  });
});

describe("formulas", () => {
  it("wants the usual way of writing it", () => {
    expect(says(formula("(NH4)2SO4"), "(NH4)2SO4")).toBe(true);
    expect(says(formula("(NH4)2SO4"), "N2H8SO4")).toBe("Right atoms, but write the formula the usual way");
    expect(says(formula("CuSO4·5H2O"), "CuSO4.5H2O")).toBe(true);
    expect(says(formula("SO4^2-"), "SO42-")).toBe("Write charges with ^, like SO4^2-");
    expect(says(formula("Co"), "CO")).toBe("Incorrect");
    expect(says(formula("Ca(OH)2"), "Ca(OH2")).toBe("Check the brackets");
  });
  it("wants the metal last in an organic salt, in formulas and equations", () => {
    const last = "Write the metal last in an organic salt";
    expect(says(formula("CH3COONa"), "NaCH3COO")).toBe(last);
    expect(says(formula("(CH3COO)2Ca"), "Ca(CH3COO)2")).toBe(last);
    const e = equation("CH3COOH + NaOH -> CH3COONa + H2O");
    expect(says(e, "CH3COOH + NaOH -> NaCH3COO + H2O")).toBe(last);
    expect(says(e, "CH3COOH + NaOH -> CH3COONa + H2O")).toBe(true);
    // For the content build: only organic salts, never carbonates and the like.
    const first = (f: string) => organicSaltMetalFirst(parseChemFormula(f));
    expect(["NaCH3COO", "Na(HCOO)", "KC17H35COO", "NaOCH2CH3"].every(first)).toBe(true);
    expect(["CH3COONa", "NaHCO3", "Ca(HCO3)2", "Na2C2O4", "CaCO3", "NaCN"].some(first)).toBe(false);
  });
  it("typesets what it can read", () => {
    expect(chemLatex("Fe^3+")).toBe("\\mathrm{Fe}^{3+}");
    expect(chemLatex("2H2 +")).toBeNull();
  });
});
