import { describe, expect, it } from "vitest";
import { checkAnswer, geometryOf, parseSmiles, readStructure, structureFromReading, structureKey, withLonePairs, writeStructure, type Structure, type StructureSpec } from "../src/index.js";

type A = [string, number?, number?, number?, number?];
/** A drawing: atoms as [label, lone pairs, charge, x, y], bonds as [a, b, order]. */
const draw = (atoms: A[], bonds: [number, number, number?][], charge = 0) =>
  writeStructure({ atoms: atoms.map(([el, lone = 0, c = 0, x = 0, y = 0]) => ({ el, lone, charge: c, x, y })), bonds: bonds.map(([a, b, order = 1]) => ({ a, b, order })), charge });
const check = (spec: Omit<StructureSpec, "type">, answer: string) => {
  const v = checkAnswer({ type: "structure", ...spec }, answer);
  return v.correct ? "ok" : v.message;
};
/** The key drawn back, with its atoms in another order. */
const fromKey = (smiles: string, lone = false) => {
  const s = parseSmiles(smiles);
  const full: Structure = lone ? withLonePairs(s) : s;
  const n = full.atoms.length;
  const at = (i: number) => (i * 7 + 3) % n;
  const usable = new Set(full.atoms.map((_, i) => at(i))).size === n ? at : (i: number) => n - 1 - i;
  const atoms = [...full.atoms];
  full.atoms.forEach((a, i) => (atoms[usable(i)] = a));
  return writeStructure({ atoms, bonds: full.bonds.map((b) => ({ a: usable(b.b), b: usable(b.a), order: b.order })), charge: 0 });
};

describe("drawn structures", () => {
  it("reads SMILES keys with their hydrogens and lone pairs", () => {
    const count = (smiles: string) => {
      const m = new Map<string, number>();
      for (const a of parseSmiles(smiles).atoms) m.set(a.el, (m.get(a.el) ?? 0) + 1);
      return [...m].sort().map(([e, n]) => `${e}${n}`).join("");
    };
    expect(count("CC(=O)O")).toBe("C2H4O2");
    expect(count("C1=CC=CC=C1")).toBe("C6H6");
    expect(count("OS(=O)(=O)O")).toBe("H2O4S1");
    expect(count("[NH4+]")).toBe("H4N1");
    expect(count("*CC(*)Cl")).toBe("*2C2Cl1H3");
    const lone = (smiles: string) => withLonePairs(parseSmiles(smiles)).atoms.map((a) => a.lone);
    expect(lone("O")).toEqual([2, 0, 0]);
    expect(lone("O=C=O")).toEqual([2, 0, 2]);
    expect(lone("[O-]N(=O)=O")).not.toBeNull();
    expect(lone("[C-]#[O+]")).toEqual([1, 1]);
    expect(lone("FB(F)F")).toEqual([3, 0, 3, 3]);
    expect(() => parseSmiles("CC(")).toThrow();
    expect(() => withLonePairs(parseSmiles("[N]=O"))).toThrow();
  });

  it("accepts a structure however its atoms are numbered", () => {
    for (const k of ["CCO", "CC(C)(C)CC", "C1=CC=CC=C1", "CC(=O)OCC", "NCC(=O)O", "C1CCCCC1", "CC(Cl)C=C"]) expect(check({ key: k }, fromKey(k)), k).toBe("ok");
    for (const k of ["N", "O=C=O", "[H]O[H]".replace(/\[H\]/g, ""), "N#N", "[NH4+]", "ClP(Cl)Cl", "S=C=S"]) expect(check({ key: k, lonePairs: true }, fromKey(k, true)), k).toBe("ok");
  });

  it("tells isomers and near misses apart", () => {
    expect(check({ key: "CCCO" }, fromKey("CC(O)C"))).toBe("Incorrect");
    expect(check({ key: "CC(=O)OC" }, fromKey("CCC(=O)O"))).toBe("Incorrect");
    expect(check({ key: "CC=C" }, fromKey("CCC"))).toBe("Incorrect");
    // Same neighbors everywhere, different rings.
    expect(check({ key: "C1CCCCC1" }, writeStructure({ atoms: [...Array(6)].map(() => ({ el: "CH2", charge: 0, lone: 0, x: 0, y: 0 })), bonds: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]].map(([a, b]) => ({ a: a!, b: b!, order: 1 })), charge: 0 }))).toBe("Bond every atom to the rest");
  });

  it("reads groups as their atoms", () => {
    expect(check({ key: "CCO" }, draw([["CH3"], ["CH2"], ["OH"]], [[0, 1], [1, 2]]))).toBe("ok");
    expect(check({ key: "CC(=O)O" }, draw([["CH3"], ["COOH"]], [[0, 1]]))).toBe("ok");
    expect(check({ key: "CC(=O)O" }, draw([["CH3"], ["C"], ["O"], ["O"], ["H"]], [[0, 1], [1, 2, 2], [1, 3], [3, 4]]))).toBe("ok");
    expect(check({ key: "CC(N)C(=O)O" }, draw([["CH"], ["NH2"], ["CH3"], ["COOH"]], [[0, 1], [0, 2], [0, 3]]))).toBe("ok");
    expect(check({ key: "CCO" }, draw([["C"], ["C"], ["OH"]], [[0, 1], [1, 2]]))).toBe("Show every hydrogen atom");
  });

  it("checks lone pairs and the charge of a Lewis structure", () => {
    const ammonia = (lone: number) => draw([["N", lone], ["H"], ["H"], ["H"]], [[0, 1], [0, 2], [0, 3]]);
    expect(check({ key: "N", lonePairs: true }, ammonia(1))).toBe("ok");
    expect(check({ key: "N", lonePairs: true }, ammonia(0))).toBe("Right bonds, but check the lone pairs");
    expect(check({ key: "N", lonePairs: true }, draw([["N", 1], ["H", 1], ["H"], ["H"]], [[0, 1], [0, 2], [0, 3]]))).toBe("Right bonds, but check the lone pairs");
    const ammonium = (q: number) => draw([["N"], ["H"], ["H"], ["H"], ["H"]], [[0, 1], [0, 2], [0, 3], [0, 4]], q);
    expect(check({ key: "[NH4+]", lonePairs: true }, ammonium(1))).toBe("ok");
    expect(check({ key: "[NH4+]", lonePairs: true }, ammonium(0))).toBe("Check the charge");
    expect(check({ key: "[OH-]", lonePairs: true }, draw([["O", 3], ["H"]], [[0, 1]], -1))).toBe("ok");
    // CO₂ with single bonds has the right atoms, but not the right bonds.
    expect(check({ key: "O=C=O", lonePairs: true }, draw([["O", 3], ["C"], ["O", 3]], [[0, 1], [1, 2]]))).toBe("Incorrect");
  });

  it("wants a charge on the right atom of a zwitterion", () => {
    const z = (n: number, o: number) => draw([["NH3", 0, n], ["CH2"], ["C"], ["O"], ["O", 0, o]], [[0, 1], [1, 2], [2, 3, 2], [2, 4]]);
    expect(check({ key: "[NH3+]CC(=O)[O-]" }, z(1, -1))).toBe("ok");
    expect(check({ key: "[NH3+]CC(=O)[O-]" }, z(0, 0))).toBe("Check the charge");
  });

  it("accepts a repeating unit cut anywhere along the chain", () => {
    const pvc = "*CC(*)Cl";
    expect(check({ key: pvc }, draw([["*"], ["CH2"], ["CH"], ["*"], ["Cl"]], [[0, 1], [1, 2], [2, 3], [2, 4]]))).toBe("ok");
    expect(check({ key: pvc }, draw([["*"], ["CH"], ["CH2"], ["*"], ["Cl"]], [[0, 1], [1, 2], [2, 3], [1, 4]]))).toBe("ok");
    expect(check({ key: pvc }, draw([["*"], ["CH"], ["CH"], ["*"], ["Cl"]], [[0, 1], [1, 2, 2], [2, 3], [1, 4]]))).toBe("Incorrect");
    expect(check({ key: pvc }, draw([["CH2"], ["CH"], ["Cl"]], [[0, 1, 1], [1, 2]]))).toBe("Show one open bond at each end");
    const pet = "*OCCOC(=O)CCC(*)=O";
    const cutElsewhere = "*C(=O)OCCOC(=O)CC*";
    expect(check({ key: pet }, fromKey(cutElsewhere))).toBe("ok");
    expect(check({ key: "*CC*" }, draw([["*"], ["CH2"], ["CH2"], ["*"]], [[0, 1], [1, 2], [2, 3]]))).toBe("ok");
    expect(check({ key: "*CC*" }, draw([["*"], ["CH"], ["CH"], ["*"]], [[0, 1], [1, 2, 2], [2, 3]]))).toBe("Incorrect");
    // Two units aren't the repeating unit.
    expect(check({ key: "*CC*" }, fromKey("*CCCC*"))).toBe("Incorrect");
  });

  it("tells cis from trans by the drawing", () => {
    const but2ene = (y1: number, y2: number) => draw([["CH3", 0, 0, -1, y1], ["CH", 0, 0, 0, 0], ["CH", 0, 0, 1, 0], ["CH3", 0, 0, 2, y2]], [[0, 1], [1, 2, 2], [2, 3]]);
    const spec = { key: "CC=CC", geometry: "cis" as const };
    expect(check(spec, but2ene(1, 1))).toBe("ok");
    expect(check(spec, but2ene(1, -1))).toBe("Right atoms and bonds, but the wrong isomer");
    expect(check({ ...spec, geometry: "trans" }, but2ene(-1, 1))).toBe("ok");
    expect(check(spec, but2ene(0, 0))).toBe("Draw the groups above or below the double bond");
    expect(geometryOf(readStructure(but2ene(-1, -1)))).toBe("cis");
    // The groups level with the bond, the hydrogens above and below it.
    const byH = draw([["CH3", 0, 0, -1, 0], ["C", 0, 0, 0, 0], ["C", 0, 0, 1, 0], ["CH3", 0, 0, 2, 0], ["H", 0, 0, 0, 1], ["H", 0, 0, 1, -1]], [[0, 1], [1, 2, 2], [2, 3], [1, 4], [2, 5]]);
    expect(geometryOf(readStructure(byH))).toBe("trans");
  });

  it("survives anything typed in place of a drawing, and spots a repeat", () => {
    for (const bad of ["", "x", "{}", "null", '{"a":[["Q",0,0]],"b":[]}', '{"a":[],"b":[]}']) expect(check({ key: "C" }, bad), bad).toBe("Draw a structure first");
    expect(structureKey(draw([["CH3"], ["OH"]], [[0, 1]]))).toBe(structureKey(draw([["O"], ["CH3", 0, 0, 5, 5], ["H"]], [[1, 0], [0, 2]])));
    expect(structureKey(draw([["CH3"], ["OH"]], [[0, 1]]))).not.toBe(structureKey(draw([["CH3"], ["NH2"]], [[0, 1]])));
  });

  it("stays quick on a large symmetrical molecule", () => {
    const k = "CC(C)(C)CC(C)(C)CC(C)(C)CC(C)(C)C";
    const t = Date.now();
    expect(check({ key: k }, fromKey(k))).toBe("ok");
    expect(Date.now() - t).toBeLessThan(500);
  });

  it("puts a photographed drawing on the pad", () => {
    const at = (el: string, x: number, y: number, more = {}) => ({ el, x, y, ...more });
    const read = (o: object, lonePairs = false) => writeStructure(structureFromReading("```json\n" + JSON.stringify(o) + "\n```", { lonePairs }));
    // Ethanoic acid with its groups written as on paper, H₃C first.
    const acid = { atoms: [at("H₃C", 100, 500), at("C", 300, 500), at("O", 400, 330), at("HO", 400, 670)], bonds: [{ a: 0, b: 1, order: 1 }, { a: 1, b: 2, order: 2 }, { a: 1, b: 3, order: 1 }], charge: 0 };
    expect(check({ key: "CC(=O)O" }, read(acid))).toBe("ok");
    const placed = structureFromReading(JSON.stringify(acid)).atoms;
    expect(Math.min(...placed.flatMap((a) => [a.x, a.y]))).toBeCloseTo(0.9);
    // A slip on paper stays a slip.
    expect(check({ key: "CC(=O)O" }, read({ ...acid, bonds: [{ a: 0, b: 1, order: 1 }, { a: 1, b: 2, order: 1 }, { a: 1, b: 3, order: 1 }] }))).not.toBe("ok");
    // A Lewis structure: lone pairs stay, and a charge beside an atom counts as the ion's charge.
    const oh = { atoms: [at("O", 400, 500, { lone: 3, charge: -1 }), at("H", 600, 500)], bonds: [{ a: 0, b: 1, order: 1 }], charge: 0 };
    expect(check({ key: "[OH-]", lonePairs: true }, read(oh, true))).toBe("ok");
    // cis and trans survive the change of scale.
    const but = (y: number) => ({ atoms: [at("CH3", 100, 300), at("CH", 300, 500), at("CH", 520, 500), at("CH3", 720, y)], bonds: [{ a: 0, b: 1, order: 1 }, { a: 1, b: 2, order: 2 }, { a: 2, b: 3, order: 1 }], charge: 0 });
    expect(check({ key: "CC=CC", geometry: "cis" }, read(but(300)))).toBe("ok");
    expect(check({ key: "CC=CC", geometry: "trans" }, read(but(700)))).toBe("ok");
    expect(check({ key: "CC=CC", geometry: "trans" }, read(but(300)))).not.toBe("ok");
    expect(() => structureFromReading('{"atoms":[],"bonds":[],"charge":0}')).toThrow("No structure found");
    expect(() => structureFromReading("I can't see a structure")).toThrow("Couldn't read");
    expect(() => structureFromReading('{"atoms":[{"el":"Qq","x":1,"y":1}],"bonds":[]}')).toThrow("Couldn't read every atom");
  });
});
