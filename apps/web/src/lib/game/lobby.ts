/** What a lobby holds (docs/change-of-state.md §4.1). */
import type { QuestionIndexEntry } from "$lib/content";
import { RULES, type Seat, type Tier } from "@intellectify/game";
import type { Person } from "./view";

export interface Scope {
  course: string;
  by: "course" | "units" | "sections";
  /** Unit numbers or section ids, as text. Empty for the whole course. */
  picks: string[];
}
export interface LobbyView {
  code: string;
  you: Seat;
  host: Seat;
  people: (Person & { ready: boolean })[];
  scope: Scope;
  forecasts: boolean;
}

/** Questions a game can use from a scope: the auto-marked practice ones of Tier 1 to 4, by tier. */
export function supplyOf(index: QuestionIndexEntry[], scope: Scope): Record<Tier, number> {
  const out: Record<Tier, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const q of index) {
    if (q.kind !== "auto" || q.pool !== "practice" || q.tier > 4) continue;
    if (scope.by === "units" && !scope.picks.includes(String(q.unit))) continue;
    if (scope.by === "sections" && !scope.picks.includes(`${q.unit}/${q.section}`)) continue;
    out[q.tier as Tier]++;
  }
  return out;
}
/** What a full game could use. */
export const fullGame = (players: number): number => players * RULES.turns * RULES.questionsPerTurn;
