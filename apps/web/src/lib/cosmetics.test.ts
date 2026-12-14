/** Difficulty and tier colors follow the theme's scheme, light or dark (SPEC §13.8, §16.1). */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { STEP_COLORS } from "@intellectify/engine";
import { themeCss } from "./cosmetics";

const steps = (css: string) => [...css.matchAll(/--step-\d:\s*(#[0-9a-f]{6})/g)].map((m) => m[1]);

describe("step colors", () => {
  it("app.css has the same light and dark sets as the engine", () => {
    const css = readFileSync(fileURLToPath(new URL("../app.css", import.meta.url)), "utf8");
    expect(steps(css)).toEqual([...STEP_COLORS.light, ...STEP_COLORS.dark]);
  });
  it("a light theme gets light steps, and dark steps on dark pages", () => {
    const css = themeCss({ kind: "theme", hue: 95, sat: 0.55 });
    expect(steps(css)).toEqual([...STEP_COLORS.light, ...STEP_COLORS.dark]);
  });
  it("an always-dark theme gets dark steps on light pages too", () => {
    const css = themeCss({ kind: "theme", hue: 225, sat: 0.5, mode: "dark" });
    expect(steps(css)).toEqual([...STEP_COLORS.dark, ...STEP_COLORS.dark]);
    expect(css).not.toContain("color-scheme:light");
  });
});
