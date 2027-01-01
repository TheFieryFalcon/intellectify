import { clone, player } from "./state.js";
import type { Alliance, GameEvent, GameState, Seat } from "./types.js";

/**
 * The game as one player may see it (or, with null, someone who isn't playing). The Worker sends only this: what's
 * taken out here can't be read from the page. When the game is over, everything shows.
 */
export function viewFor(s: GameState, seat: Seat | null): GameState {
  const v = clone(s);
  if (v.result) return v;
  v.players.forEach((p, i) => {
    if (i === seat) return;
    p.reserve = p.shownReserve;
    p.insight = 0;
    p.correct = 0;
    p.cityPay = "troops";
    p.supply = { opened: 0, open: null, done: false };
  });
  const mine = (list: readonly Seat[]) => seat !== null && list.includes(seat);
  v.proposals = v.proposals.filter((x) => mine([x.from, x.to]));
  v.agreed = v.agreed.filter((x) => mine(x.seats));
  // That two players are allied is public; the terms, and that it's ending, are theirs.
  v.alliances = v.alliances.map((a): Alliance => (mine(a.seats) ? a : { seats: a.seats, stakes: [0, 0], infamy: 0, ends: null, ending: false }));
  return v;
}

/** The events a player may see. All of them once the game is over. */
export const eventsFor = (s: GameState, events: readonly GameEvent[], seat: Seat | null): GameEvent[] =>
  events.filter((e) => s.result || !e.only || (seat !== null && player(s, seat) && e.only.includes(seat)));
