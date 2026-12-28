import { parseSmiles } from "@intellectify/checker";
import { describe, expect, it } from "vitest";
import { diagramErrors } from "../src/diagram-check.js";
import { layoutStructure, renderMolecule } from "../src/molecule.js";

describe("molecule blocks (SPEC §9.4)", () => {
  it("lays out keys with no two atoms or bonds on top of each other", () => {
    for (const smiles of ["CC(=O)O", "CCC(C)CO", "CC(C)(C)CC", "CC(C)C(C)C", "*OCCOC(=O)CCC(*)=O", "CC(N)C(=O)NCC(=O)O", "C1CCCCC1", "C1=CC=CC=C1", "CC1=CC=CC=C1", "FS(F)(F)(F)(F)F", "CCCCCCCC"]) {
      const s = layoutStructure(parseSmiles(smiles));
      s.atoms.forEach((a, i) => s.atoms.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y), smiles).toBeGreaterThan(0.6)));
      for (const b of s.bonds)
        s.atoms.forEach((c, i) => {
          if (i === b.a || i === b.b) return;
          const [p, q] = [s.atoms[b.a]!, s.atoms[b.b]!];
          const direct = Math.hypot(p.x - q.x, p.y - q.y);
          expect(Math.hypot(p.x - c.x, p.y - c.y) + Math.hypot(q.x - c.x, q.y - c.y), `${smiles}: atom on a bond`).toBeGreaterThan(direct + 0.05);
        });
    }
  });
  it("puts the open bonds of a repeating unit at its two ends", () => {
    for (const smiles of ["*CC(*)C#N", "*CC(*)(C)C", "*CC(*)CC", "*OCCCOC(=O)CC(*)=O"]) {
      const s = layoutStructure(parseSmiles(smiles));
      const [a, b] = s.atoms.filter((x) => x.el === "*");
      const xs = s.atoms.map((x) => x.x);
      expect([a!.y, a!.x, b!.x], smiles).toEqual([b!.y, Math.min(...xs), Math.max(...xs)]);
    }
  });
  it("puts an ion's charge outside its brackets only in a Lewis structure", () => {
    const m = { smiles: "[OH-]", alt: "Hydroxide", lonePairs: true };
    expect(renderMolecule(m).match(/<circle/g)).toHaveLength(6);
    expect(renderMolecule(m)).toContain("<path");
    expect(renderMolecule({ ...m, lonePairs: false })).not.toContain("<path");
  });
  it("reports a block it can't draw", () => {
    const block = (y: string) => diagramErrors("Text\n\n```molecule\n" + y + "\n```\n\nMore");
    expect(block("smiles: CCO\nalt: Ethanol")).toEqual([]);
    expect(block("smiles: CCO")[0]).toContain("alt");
    expect(block("smiles: CC(\nalt: Broken")[0]).toContain("isn't finished");
  });
});
