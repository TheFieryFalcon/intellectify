import { describe, expect, it } from "vitest";
import katex from "katex";
import { BASIC, FULL, GREEK, NUMERIC_ROWS, SHIFT_SLOTS, faceOf, loadShiftMap, phoneLayouts, plainFace, saveShiftMap, shiftChoices } from "./keypad";

describe("maths keypad", () => {
  it("every key's face is valid LaTeX", () => {
    const keys = [...BASIC, ...GREEK.flatMap((g) => g.keys), ...FULL.flatMap((g) => g.keys)];
    expect(keys.length).toBeGreaterThan(150);
    for (const key of keys) expect(() => katex.renderToString(faceOf(key), { throwOnError: true }), key.name).not.toThrow();
  });
  it("Basic covers Specialist: vectors, 2D matrices (2×2, 1×2, 2×1) and geometry", () => {
    const names = new Set(BASIC.map((key) => key.name));
    for (const n of ["Vector (tilde under)", "Vector between points", "Unit vector", "Unit vector i", "Unit vector j", "Unit vector k", "Absolute value", "Dot", "Times"]) expect(names.has(n), n).toBe(true);
    for (const n of ["2 by 2 matrix", "Row matrix (1 by 2)", "Column vector (2 by 1)", "Inverse", "Transpose", "Determinant"]) expect(names.has(n), n).toBe(true);
    for (const n of ["Triangle", "Angle", "Parallel", "Perpendicular", "Congruent", "Similar", "Line segment", "Degrees"]) expect(names.has(n), n).toBe(true);
    // The same keys as the Full tab's, so they behave the same.
    const full = FULL.flatMap((g) => g.keys);
    for (const key of BASIC.filter((x) => /matrix|vector|Inverse|Transpose|Determinant|Triangle|Parallel/i.test(x.name))) expect(full).toContain(key);
    // One key per name and symbol on the tab.
    expect(new Set(BASIC.map((key) => key.name + key.insert)).size).toBe(BASIC.length);
  });
  it("defaults Shift to answer notation in memorable pairs, never CAS words", () => {
    const d = Object.fromEntries(SHIFT_SLOTS.map((s) => [s.id, s.defaultShift]));
    expect([d["1"], d["2"], d["3"]]).toEqual(["\\sin\\left(#0\\right)", "\\cos\\left(#0\\right)", "\\tan\\left(#0\\right)"]);
    expect([d["4"], d["5"], d["6"]]).toEqual(["\\sin^{-1}\\left(#0\\right)", "\\cos^{-1}\\left(#0\\right)", "\\tan^{-1}\\left(#0\\right)"]); // inverses just above
    expect([d.plus, d.minus, d.eq, d.lt, d.gt, d.dot]).toEqual(["\\pm", "\\mp", "\\ne", "\\le", "\\ge", ","]);
    for (const v of Object.values(d)) expect(String(v)).not.toMatch(/solve|expand|factor|combine|Define|diff|approx\(|ans|^@/);
    // Every default is a named choice in Settings, and every slot is on the 123 tab exactly once.
    const named = new Set(shiftChoices().flatMap((g) => g.keys.map((k) => k.insert)));
    for (const v of Object.values(d)) if (v) expect(named.has(v), v).toBe(true);
    const onTab = NUMERIC_ROWS.flat().filter((id) => id !== "|" && !id.startsWith("@"));
    expect(onTab.sort()).toEqual(SHIFT_SLOTS.map((s) => s.id).sort());
  });
  it("has no ClassPad or CAS keys", () => {
    expect(FULL.map((g) => g.name)).not.toContain("ClassPad");
    const all = shiftChoices().flatMap((g) => g.keys.map((k) => k.insert)).join(" ");
    expect(all).not.toMatch(/solve|expand|factor|combine|Define|\\operatorname\{(diff|approx|ans)\}/);
  });
  it("labels each 123 key with what Shift types", () => {
    const row = (phoneLayouts() as { rows: { aside?: string }[][] }[])[0]!.rows;
    expect(row[2]!.slice(3, 6).map((c) => c.aside)).toEqual(["sin", "cos", "tan"]); // 1 2 3
    expect(row[1]!.slice(3, 6).map((c) => c.aside)).toEqual(["sin⁻¹", "cos⁻¹", "tan⁻¹"]); // 4 5 6
    expect(plainFace("\\frac{d}{dx}")).toBe("d/dx");
    expect(plainFace("\\square^{\\circ}")).toBe("°");
  });
  it("gives phones a 123 tab with x, y, < and >, letters, Basic, Greek and each Full group", () => {
    const l = phoneLayouts() as { label?: string; rows?: { latex?: string; shift?: { insert: string } }[][] }[];
    expect(l.length).toBe(4 + FULL.length);
    expect(l[1]).toBe("alphabetic");
    expect(l[0]!.rows![0]!.slice(0, 2).map((c) => c.latex)).toEqual(["x", "y"]);
    expect(l[0]!.rows![1]!.slice(0, 2).map((c) => c.latex)).toEqual(["<", ">"]);
    expect(l[0]!.rows![1]![0]!.shift!.insert).toBe("\\le");
    // Tabs are glyphs, not words, so they fit on a phone.
    for (const t of l.slice(2)) expect((t.label ?? "").replace(/<[^>]+>/g, "").length).toBeLessThanOrEqual(3);
  });
  it("keeps a student's own Shift keys over the defaults, and drops choices no longer offered", () => {
    const store = new Map<string, string>();
    globalThis.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) } as Storage;
    expect(loadShiftMap()["7"]).toBe("\\ln\\left(#0\\right)");
    saveShiftMap({ ...loadShiftMap(), "7": "\\sin\\left(#0\\right)", y: null });
    const m = loadShiftMap();
    expect(m["7"]).toBe("\\sin\\left(#0\\right)");
    expect(m.y).toBeNull(); // turned off
    expect(m.x).toBe(SHIFT_SLOTS.find((s) => s.id === "x")!.defaultShift);
    const shifted = (phoneLayouts(m) as { rows: { shift?: { insert: string } }[][] }[])[0]!.rows[0]![3]!;
    expect(shifted.shift!.insert).toBe("\\sin\\left(#0\\right)");
    // An old account's CAS word falls back to the default.
    store.set("intellectify:shift-keys", JSON.stringify({ "8": "\\operatorname{solve}\\left(#0\\right)" }));
    expect(loadShiftMap()["8"]).toBe(SHIFT_SLOTS.find((s) => s.id === "8")!.defaultShift);
  });
});
