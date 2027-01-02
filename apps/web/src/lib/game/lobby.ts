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
  /** The map the host picked, or null for the smallest with room for everyone. */
  map: string | null;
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

/** What was ticked before, so going back to it finds it as it was. Every course has the same units, so they share theirs. */
export type Ticked = Record<string, string[]>;
const slot = (s: Pick<Scope, "course" | "by">): string => (s.by === "units" ? "units" : `${s.course} ${s.by}`);
/** The scope after a change of course, or of how much of it, with what's ticked kept in `ticked`. */
export function switchScope(scope: Scope, to: Partial<Pick<Scope, "course" | "by">>, ticked: Ticked): Scope {
  ticked[slot(scope)] = scope.picks;
  const next = { ...scope, ...to };
  return { ...next, picks: next.by === "course" ? [] : (ticked[slot(next)] ?? []) };
}
