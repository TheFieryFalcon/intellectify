import { describe, expect, it } from "vitest";
import { emptyEconomy, type EconomyConfig } from "@intellectify/engine";
import { stageOf } from "./archiveStage";

const cfg = { eras: [{ id: "antiquity" }, { id: "golden-age" }, { id: "space-age" }], axioms: { list: Array.from({ length: 18 }) } } as unknown as EconomyConfig;

describe("archive stage (SPEC §13.11)", () => {
  it("takes an era's look only once that era's institute is built", () => {
    expect(stageOf(cfg, emptyEconomy()).era).toBe("antiquity");
    // The first Academy opens the Golden Age but keeps the Antiquity look.
    expect(stageOf(cfg, { ...emptyEconomy(), institutes: { antiquity: 1 } }).era).toBe("antiquity");
    expect(stageOf(cfg, { ...emptyEconomy(), institutes: { antiquity: 3, "golden-age": 1 } }).era).toBe("golden-age");
  });
  it("starts night only once every era's institute is built", () => {
    const s = { ...emptyEconomy(), axiomsProven: 12, institutes: { antiquity: 1, "golden-age": 1 } };
    expect(stageOf(cfg, s).night).toBe(0);
    expect(stageOf(cfg, { ...s, institutes: { ...s.institutes, "space-age": 1 } })).toEqual({ era: "space-age", night: 3, stars: 0 });
  });
});
