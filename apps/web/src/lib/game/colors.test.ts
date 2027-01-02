/** The seven player colors (docs/change-of-state.md §5.2): readable on the page, and apart from each other, color-blind or not. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const css = readFileSync(fileURLToPath(new URL("../../app.css", import.meta.url)), "utf8");
const NAMES = ["blue", "orange", "green", "purple", "pink", "gold", "teal"];
const all = (name: string) => [...css.matchAll(new RegExp(`--${name}: (#[0-9a-f]{6})`, "g"))].map((m) => m[1]!);

const linear = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
const luminance = (hex: string) => linear(hex).reduce((t, c, i) => t + c * [0.2126, 0.7152, 0.0722][i]!, 0);
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
};
const times = (m: number[][], v: number[]) => m.map((row) => row.reduce((t, k, i) => t + k * v[i]!, 0));
// Machado, Oliveira, and Fernandes (2009), at full strength.
const SIGHT: Record<string, number[][]> = {
  normal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const oklab = (rgb: number[]) => {
  const lms = times([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]], rgb.map((c) => Math.max(0, Math.min(1, c)))).map(Math.cbrt);
  return times([[0.2104542553, 0.793617785, -0.0040720468], [1.9779984951, -2.428592205, 0.4505937099], [0.0259040371, 0.7827717662, -0.808675766]], lms);
};

describe.each([["light", 0], ["dark", 1]] as const)("player colors, %s", (_, mode) => {
  const colors = NAMES.map((n) => all(`game-${n}`)[mode]!);
  const surface = all("surface")[mode]!;
  it("are 3:1 or better on the page", () => {
    for (const [i, c] of colors.entries()) expect(contrast(c, surface), NAMES[i]).toBeGreaterThanOrEqual(3);
  });
  it.each(Object.keys(SIGHT))("are at least 8 apart, %s sight", (sight) => {
    const seen = colors.map((c) => oklab(times(SIGHT[sight]!, linear(c))));
    for (let i = 0; i < 7; i++) for (let j = 0; j < i; j++) expect(100 * Math.hypot(...seen[i]!.map((x, k) => x - seen[j]![k]!)), `${NAMES[i]}, ${NAMES[j]}`).toBeGreaterThanOrEqual(8);
  });
});
