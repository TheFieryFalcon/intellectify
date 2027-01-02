/** Picture frames (SPEC §13.8): every Shop one has artwork, and old copies save without one. */
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadEconomy } from "@intellectify/content";
import { buyCosmetic, emptyEconomy, emptyEquipped, type EconomyConfig } from "@intellectify/engine";
import { publicEquipped } from "./economy.svelte";
import { PICTURE_FRAMES, PICTURE_R } from "./pictureFrames";

const errors: string[] = [];
const cfg = loadEconomy(resolve(__dirname, "../../../../content"), new Set(), [], errors, [])!.config as EconomyConfig;
const frames = cfg.shop.filter((c) => c.slot === "pictureFrame");

describe("picture frames", () => {
  it("are in the Shop, each with its own artwork", () => {
    expect(frames.length).toBeGreaterThan(0);
    expect(frames.map((f) => f.style?.pattern).sort()).toEqual(Object.keys(PICTURE_FRAMES).sort());
  });
  it("leave the picture uncovered", () => {
    // Polygon corners and tick ends; arcs (a…) are relative, so only absolute points are read.
    for (const [id, art] of Object.entries(PICTURE_FRAMES)) {
      for (const d of art.lines.map((l) => l.d)) {
        for (const m of d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)) {
          const r = Math.hypot(Number(m[1]), Number(m[2]));
          expect(r, id).toBeGreaterThan(PICTURE_R);
          expect(r, id).toBeLessThan(50);
        }
      }
    }
  });
  it("can be bought once", () => {
    const s = buyCosmetic(cfg, { ...emptyEconomy(), lemmasEarned: 6000 }, "ring-picture");
    expect(s?.owned).toEqual(["ring-picture"]);
    expect(buyCosmetic(cfg, s!, "ring-picture")).toBeNull();
  });
  it("show on the public profile, as none for a copy saved before they existed", () => {
    expect(publicEquipped({ ...emptyEquipped(), pictureFrame: "ring-picture" }).pictureFrame).toBe("ring-picture");
    const { pictureFrame: _, ...old } = emptyEquipped();
    expect(Object.values(publicEquipped(old))).not.toContain(undefined);
  });
});
