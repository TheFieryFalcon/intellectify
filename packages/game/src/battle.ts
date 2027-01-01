import { RULES } from "./rules.js";
import { betrayalPercent } from "./state.js";
import type { Army, GameState, Region, Seat } from "./types.js";

export interface Fight {
  at: Region;
  holder: Seat | null;
  attackers: Army[];
  garrison: { troops: number; support: number };
}
export interface Fought {
  outcome: "taken" | "held" | "standoff";
  /** Who holds the region now. */
  winner: Seat | null;
  left: number;
  /** The strongest attacker. */
  leader: Seat;
}

/**
 * One battle (SPEC §15.3). The strongest army takes or keeps the region and loses as many troops as the next
 * strongest had; a tie at the top is a standoff. Strengths are in ten-thousandths of a troop, so the 1.5 and 1.2
 * multipliers stay exact.
 */
export function fight(s: GameState, f: Fight): Fought {
  const unit = 10_000;
  const strength = (a: Army): number => (a.troops + a.support) * 100 * (f.holder === null ? 100 : betrayalPercent(s, a.seat, f.holder));
  const fort = s.forts.includes(f.at) ? RULES.fort.holdPercent : 100;
  // Holding against a betrayer counts extra too.
  const against = f.holder === null ? 100 : Math.max(...f.attackers.map((a) => betrayalPercent(s, f.holder!, a.seat)));
  const hold = (f.garrison.troops * fort + f.garrison.support * 100) * against;
  const ranked = f.attackers.map((a) => ({ a, n: strength(a) })).sort((x, y) => y.n - x.n || x.a.seat - y.a.seat);
  const top = ranked[0]!;
  const next = ranked[1]?.n ?? 0;
  const leader = top.a.seat;
  const here = { winner: f.holder, left: f.garrison.troops, leader };
  if (top.n === Math.max(hold, next)) return { outcome: "standoff", ...here };
  if (hold > top.n) {
    const lost = Math.ceil((top.n * 100) / (unit * fort));
    return { outcome: "held", ...here, left: f.garrison.troops ? Math.max(1, f.garrison.troops - lost) : 0 };
  }
  return { outcome: "taken", winner: leader, left: Math.max(1, top.a.troops - Math.ceil(Math.max(hold, next) / unit)), leader };
}
