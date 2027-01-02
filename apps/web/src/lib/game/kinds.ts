/** What an order from one region at another can be (docs/change-of-state.md §7.2). */
import { bordering, type GameState, type Region, type Seat, type Tech } from "@intellectify/game";

/** Cavalry and Post Roads only carry a move, so support and bombardment are offered next door and no further. */
export function aimedKinds(s: GameState, seat: Seat, techs: readonly Tech[], from: Region, to: Region): ("move" | "support" | "bombard")[] {
  if (!bordering(s, techs, from).includes(to)) return ["move"];
  const holder = s.owner[to] ?? null;
  return ["move", "support", ...(techs.includes("Cannon") && holder !== null && holder !== seat ? ["bombard" as const] : [])];
}
