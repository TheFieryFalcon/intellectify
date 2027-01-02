import { levelProgress, xpForLevel } from "@intellectify/engine";
import { describe, expect, it } from "vitest";
import { arrivals, cardWidth, hasArt, hasMedal, isGrand } from "./standing";

const at = (level: number) => levelProgress(xpForLevel(level));
describe("line-up cards by level", () => {
  it("get grander as the level goes up", () => {
    const shows = [1, 49, 50, 149, 150, 199, 200, 750].map((l) => { const { key } = at(l).tier; return [hasMedal(key), hasArt(key), isGrand(key)].filter(Boolean).length; });
    expect(shows).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
    expect(cardWidth("gold")).toBe(1);
    expect(cardWidth("antimatter")).toBeGreaterThan(cardWidth("ruby"));
  });
  it("come in lowest level first, and hold a grand one longer", () => {
    const { at: t, end } = arrivals([at(297), at(20), at(54)]);
    expect(t[1]!).toBeLessThan(t[2]!);
    expect(t[2]!).toBeLessThan(t[0]!);
    expect(end - t[0]!).toBeGreaterThan(5000);
  });
});
