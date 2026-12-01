/**
 * The archive's stage (SPEC §13.11): the latest era whose own institute is built (Antiquity until then; the
 * Golden Age look waits for a House of Wisdom, not the Academy that opens it); then night with each proven
 * large cardinal once every era's institute is built; then constellations with each Conjecture once all 18
 * Axioms are proven.
 */
import { copiesOf } from "@intellectify/engine";
import type { EconomyConfig, EconomyState } from "@intellectify/engine";

export function stageOf(cfg: EconomyConfig, s: EconomyState): { era: string; night: number; stars: number } {
  const built = cfg.eras.filter((e) => copiesOf(s, e.id) >= 1);
  const all = built.length === cfg.eras.length;
  return {
    era: built.at(-1)?.id ?? cfg.eras[0]?.id ?? "antiquity",
    night: all ? Math.max(0, Math.min(9, s.axiomsProven - 9)) : 0,
    stars: all && s.axiomsProven >= cfg.axioms.list.length ? s.conjectures : 0,
  };
}

export function archiveStage(economy: { config: EconomyConfig | null; state: EconomyState } | null): { era: string; night: number; stars: number } {
  const cfg = economy?.config;
  if (!economy || !cfg) return { era: "antiquity", night: 0, stars: 0 };
  return stageOf(cfg, economy.state);
}
