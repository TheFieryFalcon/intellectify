/** Site colors per mode, and difficulty and tier colors that follow each mode's scheme (SPEC §13.8, §16.1). */
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { emptyEquipped, equippedColors, STEP_COLORS, type EconomyConfig } from "@intellectify/engine";
import type { CourseBundle } from "./content";
import { PROFILE_ROWS, PROFILE_SLOTS, profileItems, themeCss } from "./cosmetics";
import { sampleProgress } from "./sampleProgress";

const sunflower = { kind: "theme", hue: 45, sat: 0.8 } as const;
const midnight = { kind: "theme", hue: 225, sat: 0.5, mode: "dark" } as const;
const steps = (css: string) => [...css.matchAll(/--step-\d:\s*(#[0-9a-f]{6})/g)].map((m) => m[1]);

describe("step colors", () => {
  it("app.css has the same light and dark sets as the engine", () => {
    const css = readFileSync(fileURLToPath(new URL("../app.css", import.meta.url)), "utf8");
    expect(steps(css)).toEqual([...STEP_COLORS.light, ...STEP_COLORS.dark]);
  });
  it("a color gets light steps in light mode and dark steps in dark mode", () => {
    const css = themeCss(sunflower, sunflower);
    expect(steps(css)).toEqual([...STEP_COLORS.light, ...STEP_COLORS.dark]);
    expect(css).toContain("@media not (prefers-color-scheme: dark)");
  });
  it("an always-dark color gets dark steps in light mode too", () => {
    const css = themeCss(midnight, midnight);
    expect(steps(css)).toEqual([...STEP_COLORS.dark, ...STEP_COLORS.dark]);
    expect(css).not.toContain("color-scheme:light");
  });
});

describe("colors per mode (SPEC §13.8)", () => {
  it("applies each mode's color only in that mode, and the default where none is picked", () => {
    expect(themeCss(null, null)).toBe("");
    const lightOnly = themeCss(sunflower, null);
    expect(lightOnly).toMatch(/^@media not \(prefers-color-scheme: dark\)\{[^}]*\}\}$/);
    const darkOnly = themeCss(null, midnight);
    expect(darkOnly).toMatch(/^@media \(prefers-color-scheme: dark\)\{[^}]*\}\}$/);
  });
  it("reads a copy saved before dark mode had its own pick as one color for both", () => {
    expect(equippedColors({ ...emptyEquipped(), theme: "rose", themeDark: undefined })).toEqual({ light: "rose", dark: "rose" });
    expect(equippedColors({ ...emptyEquipped(), theme: "rose", themeDark: null })).toEqual({ light: "rose", dark: null });
    expect(equippedColors({ ...emptyEquipped(), theme: null, themeDark: "eclipse" })).toEqual({ light: null, dark: "eclipse" });
  });
});

describe("theme preview (/dev/themes)", () => {
  const file = fileURLToPath(new URL("../../static/content/physics/course.json", import.meta.url));
  it.skipIf(!existsSync(file))("its sample progress shows every rank", () => {
    const course = JSON.parse(readFileSync(file, "utf8")) as CourseBundle;
    const ranks = new Set(Object.values(sampleProgress(course).skills).map((s) => s.rank));
    expect([...ranks].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

describe("the profile editor's choices (SPEC §13.11)", () => {
  const cfg = {
    shop: [
      { id: "rings", slot: "banner", name: "Rings", description: "", price: 5 },
      { id: "waves", slot: "banner", name: "Waves", description: "", price: 9 },
    ],
    axioms: { list: [{ id: "pairing", name: "Pairing", at: 1000, cosmetics: [{ id: "glow", slot: "nameOrnament", name: "Glow", description: "" }] }] },
    eras: [{ id: "antiquity", name: "Antiquity" }],
  } as unknown as EconomyConfig;
  it("covers every cosmetic a profile shows, name ornaments and picture frames included", () => {
    expect([...PROFILE_SLOTS].sort()).toEqual(["banner", "frame", "nameOrnament", "pictureFrame", "title"]);
  });
  it("has each of them in exactly one row", () => {
    expect(PROFILE_ROWS.flatMap((r) => [...r.slots]).sort()).toEqual([...PROFILE_SLOTS].sort());
  });
  it("lists owned items first and keeps locked ones with how to get them", () => {
    expect(profileItems(cfg, {}, "banner", ["waves"]).map((x) => [x.item.id, x.owned])).toEqual([["waves", true], ["rings", false]]);
    expect(profileItems(cfg, {}, "nameOrnament", [])).toMatchObject([{ owned: false, item: { id: "glow", condition: expect.stringContaining("Axiom Pairing") } }]);
    expect(profileItems(cfg, {}, "frame", [])).toMatchObject([{ owned: false, item: { id: "frame-antiquity", condition: "Antiquity set" } }]);
  });
});
