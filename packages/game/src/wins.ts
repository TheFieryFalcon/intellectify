import { RULES, scienceCities } from "./rules.js";
import { citiesOf, isFall, isPlaying, regionsOf, score, seats } from "./state.js";
import type { GameState, Region, Result, Seat, WinKind } from "./types.js";

export const citiesToWin = (s: GameState): number => Math.floor(s.cities.length / 2) + 1;
export const homesToWin = (s: GameState): number => Math.min(RULES.outrightHomes, s.players.length - 1);
/** Other players' home cities a player holds. */
export const homesHeld = (s: GameState, seat: Seat): number =>
  s.players.filter((q, i) => i !== seat && s.owner[q.home] === seat).length;

export type WinWarning =
  /** One capture away, or already enough before a Fall. */
  | { seat: Seat; kind: "city" | "home" | "thisFall" }
  | { seat: Seat; kind: "science"; winsTurn: number }
  | { seat: Seat; kind: "fallen"; at: Region };

/** Who is close to winning, for everyone to see (docs/change-of-state.md §10.2). Science alerts are on the player. */
export function winWarnings(s: GameState): WinWarning[] {
  const out: WinWarning[] = [];
  if (s.result) return out;
  for (const seat of seats(s)) {
    if (!isPlaying(s, seat)) continue;
    if (s.players[seat]!.scienceTurn !== null) out.push({ seat, kind: "science", winsTurn: isFall(s.turn) ? s.turn : s.turn + 1 });
    const cities = citiesToWin(s) - citiesOf(s, seat).length;
    const homes = homesToWin(s) - homesHeld(s, seat);
    if (cities <= 0 && homes <= 0) out.push({ seat, kind: "thisFall" });
    else if (cities <= 1 && homes <= 1) out.push({ seat, kind: homes === 1 ? "home" : "city" });
  }
  for (const f of s.fallen)
    if (f.holder !== null && isPlaying(s, f.holder) && s.owner[f.at] === f.holder && (f.falls ?? 0) >= RULES.fallenCityFalls - 1)
      out.push({ seat: f.holder, kind: "fallen", at: f.at });
  return out;
}

export const hasScienceCities = (s: GameState, seat: Seat): boolean => citiesOf(s, seat).length >= scienceCities(s.players.length);

/** Everyone level on `key` with the best of `from`. Ties go by cities, then right answers; still level, they share it. */
export function best(s: GameState, from: Seat[], key: (seat: Seat) => number = () => 0): Seat[] {
  const rank = (i: Seat): number[] => [key(i), citiesOf(s, i).length, s.players[i]!.correct];
  const top = [...from].sort((a, b) => compare(rank(b), rank(a)))[0];
  return top === undefined ? [] : from.filter((i) => compare(rank(i), rank(top)) === 0);
}

const compare = (a: number[], b: number[]): number => {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i]! - b[i]!;
  return 0;
};

/**
 * The final places: winners, then those still in by score, then those knocked out (the later the better), then seats a
 * bot took (also the later the better).
 */
export function finish(s: GameState, how: WinKind, winners: Seat[]): Result {
  const rank = (i: Seat): number[] => {
    const p = s.players[i]!;
    if (winners.includes(i)) return [3];
    if (p.bot !== null) return [0, p.bot];
    if (p.out !== null) return [1, p.out];
    return [2, score(s, i), citiesOf(s, i).length, p.correct];
  };
  const ranks = seats(s).map(rank);
  const places = ranks.map((r) => 1 + ranks.filter((q) => compare(q, r) > 0).length);
  return { how, winners, places, scores: seats(s).map((i) => (regionsOf(s, i).length ? score(s, i) : 0)) };
}
