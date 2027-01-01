import { fight } from "./battle.js";
import { legalOrders } from "./orders.js";
import { RULES } from "./rules.js";
import { bordering, canBring, clone, player, seats, alliance, troopsIn } from "./state.js";
import type { Army, GameState, Order, Region, Seat } from "./types.js";

export interface Outlook {
  outcome: "taken" | "held" | "standoff";
  /** Troops left in the region, whoever holds it. */
  left: number;
  /** Whether you hold it after. */
  yours: boolean;
}
export interface Forecast {
  /** If nobody else acts. */
  quiet: Outlook;
  /** The worst one rival could do, or null when none can make it worse. */
  worst: (Outlook & { by: Seat }) | null;
  /** Regions your orders leave open to a stronger attack. */
  open: { at: Region; troops: number; by: Seat; brings: number }[];
}

/**
 * What an attack on `at` does against what the player can see (docs/change-of-state.md §7.3), with all their orders
 * counted. It says nothing of what anyone plans, and uses only public numbers: a rival's troops, and their reserve as
 * the last turn left it. Null when no order of theirs moves into `at`, or it's already theirs.
 */
export function forecast(s: GameState, seat: Seat, orders: readonly Order[], at: Region): Forecast | null {
  const legal = legalOrders(s, seat, orders);
  const holder = s.owner[at] ?? null;
  const sum = (pick: (o: Order) => number) => legal.reduce((n, o) => n + pick(o), 0);
  const army: Army = {
    seat,
    troops: sum((o) => (o.kind === "move" && o.to === at ? o.troops : 0)),
    support: sum((o) => (o.kind === "support" && o.to === at && o.who === seat ? o.troops : 0)),
  };
  if (holder === seat || !army.troops) return null;

  // A break ordered this turn already counts in the battle.
  const now = clone(s);
  for (const o of legal)
    if (o.kind === "break") now.infamy.push({ breaker: seat, victim: o.who, turn: s.turn, until: s.turn });
  const hit = sum((o) => (o.kind === "bombard" && o.to === at ? Math.floor(Math.floor(o.troops / RULES.bombardPerKill) / (s.forts.includes(at) ? 2 : 1)) : 0));
  const standing = troopsIn(s, at);

  const look = (garrisonExtra: number, others: Army[]): Outlook => {
    const placedAndStanding = standing + garrisonExtra;
    const garrison = placedAndStanding > 0 ? Math.max(1, placedAndStanding - hit) : 0;
    const r = fight(now, { at, holder, attackers: [army, ...others], garrison: { troops: garrison, support: 0 } });
    return { outcome: r.outcome, left: r.left, yours: r.winner === seat };
  };
  const quiet = look(0, []);
  const worth = (o: Outlook): number => (o.yours ? 1 + o.left : o.outcome === "standoff" ? 0.5 : -1 - (o.outcome === "held" ? o.left : 0) / 1e6);

  let worst: Forecast["worst"] = null;
  for (const q of seats(s)) {
    if (q === seat || player(s, q).out !== null) continue;
    const moves = canBring(s, q, at);
    let o: Outlook;
    if (q === holder) o = look(moves + player(s, q).shownReserve, []);
    else if (moves && !(holder !== null && alliance(s, q, holder))) o = look(0, [{ seat: q, troops: moves, support: 0 }]);
    else if (holder !== null) {
      // A rival's ally can't attack them, but can back them from next door.
      const from = bordering(s, player(s, q).techs, at).filter((r) => s.owner[r] === q);
      const n = from.reduce((t, r) => t + troopsIn(s, r), 0);
      if (!n) continue;
      const garrison = standing > 0 ? Math.max(1, standing - hit) : 0;
      const r = fight(now, { at, holder, attackers: [army], garrison: { troops: garrison, support: n } });
      o = { outcome: r.outcome, left: r.left, yours: r.winner === seat };
    } else continue;
    if (worth(o) < worth(worst ?? quiet)) worst = { ...o, by: q };
  }
  return { quiet, worst, open: openings(s, seat, legal) };
}

/** Regions these orders leave weaker than what one rival could bring into them, that weren't before. */
function openings(s: GameState, seat: Seat, legal: readonly Order[]): Forecast["open"] {
  const out: Forecast["open"] = [];
  const from = new Set(legal.flatMap((o) => (o.kind === "move" ? [o.from] : [])));
  for (const at of from) {
    const was = troopsIn(s, at);
    let left = was;
    for (const o of legal) {
      if (o.kind === "move" && o.from === at) left -= o.troops;
      if ((o.kind === "move" && o.to === at) || (o.kind === "place" && o.at === at)) left += o.troops;
    }
    let top: { by: Seat; brings: number } | null = null;
    for (const q of seats(s)) {
      if (q === seat || player(s, q).out !== null || alliance(s, seat, q)) continue;
      const brings = canBring(s, q, at);
      if (brings > (top?.brings ?? 0)) top = { by: q, brings };
    }
    if (top && top.brings > left && left < was) out.push({ at, troops: left, ...top });
  }
  return out;
}

