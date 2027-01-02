/** What a finished game's record says: its awards, and who held how many cities (docs/change-of-state.md §10.3). */
import { nameOf, type GameState, type Seat } from "@intellectify/game";
import type { TurnLog } from "./view";

export interface Award {
  seat: Seat;
  name: string;
  detail: string;
}

/** The player with the most, unless it's a tie or nobody has any. */
function most(counts: number[]): Seat | null {
  const top = Math.max(...counts);
  return top > 0 && counts.filter((n) => n === top).length === 1 ? counts.indexOf(top) : null;
}

/** Up to one award a player, in this order. `accuracy`: each player's share of questions right, if they answered any. */
export function awards(log: TurnLog[], accuracy: (number | null)[]): Award[] {
  const seats = accuracy.map((_, i) => i);
  const count = (f: (t: TurnLog, q: Seat) => number) => seats.map((q) => log.reduce((n, t) => n + f(t, q), 0));
  const taken = count((t, q) => t.events.filter((e) => e.kind === "battle" && e.outcome === "taken" && e.winner === q && t.before.cities.includes(e.at)).length);
  const lost = count((t, q) => t.before.cities.filter((c) => t.before.owner[c] === q && t.after.owner[c] !== q).length);
  const broken = count((t, q) => t.events.filter((e) => e.kind === "broke" && e.seat === q).length);
  const backing = count((t, q) => t.events.reduce((n, e) => n + (e.kind === "support" && e.seat === q && e.who !== q ? e.troops : 0), 0));
  const kept = count((t, q) => t.events.filter((e) => e.kind === "ended" && e.seats.includes(q)).length);
  const safe = seats.filter((q) => lost[q] === 0);
  const list: (Award | null)[] = [
    give(most(taken), "Most Cities Taken", (q) => `${taken[q]}`),
    give(safe.length === 1 ? safe[0]! : null, "Never Lost a City", () => ""),
    give(most(broken), "Most Alliances Broken", (q) => `${broken[q]}`),
    give(most(kept), "Most Alliances Kept", (q) => `${kept[q]}`),
    give(most(accuracy.map((a) => a ?? 0)), "Best Accuracy", (q) => `${Math.round(100 * accuracy[q]!)}%`),
    give(most(backing), "Kingmaker", (q) => `${backing[q]} troops backing others`),
  ];
  const had = new Set<Seat>();
  return list.filter((a): a is Award => a !== null && !had.has(a.seat) && !!had.add(a.seat));
}
const give = (seat: Seat | null, name: string, detail: (q: Seat) => string): Award | null => (seat === null ? null : { seat, name, detail: detail(seat) });

/** Cities held after each turn, by player, with the start first. */
export const territory = (log: TurnLog[]): number[][] => {
  const held = (s: GameState) => s.players.map((_, q) => s.cities.filter((c) => s.owner[c] === q).length);
  return log.length ? [held(log[0]!.before), ...log.map((t) => held(t.after))] : [];
};
/** The turns a home city fell or an alliance broke. */
export const landmarks = (log: TurnLog[]): { turn: number; text: string }[] =>
  log.flatMap((t) =>
    t.events.flatMap((e) => {
      if (e.kind === "broke") return [{ turn: t.turn, text: `${t.after.players[e.seat]!.name} broke with ${t.after.players[e.with]!.name}` }];
      if (e.kind === "battle" && e.outcome === "taken" && e.winner !== null && t.after.players.some((p, i) => p.home === e.at && i !== e.winner)) return [{ turn: t.turn, text: `${t.after.players[e.winner]!.name} took ${nameOf(t.after, e.at)}` }];
      return [];
    }),
  );
