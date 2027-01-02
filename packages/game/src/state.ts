import { RULES, scienceCost, type Tech } from "./rules.js";
import type { Alliance, GameMap, GameState, Player, Region, Seat } from "./types.js";

export const isFall = (turn: number): boolean => turn % 2 === 1;
/** "Year 4 Spring". */
export const season = (turn: number): string => `Year ${Math.floor(turn / 2) + 1} ${isFall(turn) ? "Fall" : "Spring"}`;
/** The first Fall after a turn. */
export const nextFall = (turn: number): number => (isFall(turn) ? turn + 2 : turn + 1);

export const clone = <T>(x: T): T => structuredClone(x);

/** A new Campaign game. `homes` are the starts the players picked (starts.ts), in seat order; starts nobody picked are neutral. */
export function newGame(map: GameMap, names: string[], homes: Region[], turns: number = RULES.turns): GameState {
  if (names.length < RULES.minPlayers || names.length > RULES.maxPlayers) throw new Error("A game has 3 to 7 players");
  if (homes.length !== names.length || new Set(homes).size !== homes.length) throw new Error("Each player needs a start of their own");
  const stray = homes.find((h) => !map.starts.includes(h));
  if (stray !== undefined) throw new Error(`${stray} isn't a start`);
  const regions = Object.keys(map.near);
  const state: GameState = {
    map,
    turn: 0,
    turns,
    players: names.map((name, i) => newPlayer(name, homes[i]!)),
    owner: Object.fromEntries(regions.map((r) => [r, null])),
    troops: Object.fromEntries(regions.map((r) => [r, map.cities.includes(r) ? RULES.cityState.start : 0])),
    cities: [...map.cities],
    forts: [],
    heldSince: {},
    alliances: [],
    agreed: [],
    proposals: [],
    infamy: [],
    strikes: {},
    fallen: [],
    result: null,
  };
  homes.forEach((h, i) => {
    state.owner[h] = i;
    state.troops[h] = RULES.startTroops;
    state.heldSince[h] = 0;
  });
  return clone(state);
}

const newPlayer = (name: string, home: Region): Player => ({
  name,
  home,
  reserve: 0,
  shownReserve: 0,
  insight: 0,
  techs: [],
  colonies: 0,
  correct: 0,
  cityPay: "troops",
  supply: { opened: 0, open: null, done: false },
  scienceTurn: null,
  alert: 0,
  missed: 0,
  bot: null,
  out: null,
});

export function player(s: GameState, seat: Seat): Player {
  const p = s.players[seat];
  if (!p) throw new Error(`No seat ${seat}`);
  return p;
}
export const seats = (s: GameState): Seat[] => s.players.map((_, i) => i);
/** Whether a person is still playing this seat: not out, and no bot. */
export const isPlaying = (s: GameState, seat: Seat): boolean => player(s, seat).out === null && player(s, seat).bot === null;
export const regionsOf = (s: GameState, seat: Seat): Region[] => Object.keys(s.owner).filter((r) => s.owner[r] === seat);
export const citiesOf = (s: GameState, seat: Seat): Region[] => s.cities.filter((c) => s.owner[c] === seat);
export const troopsIn = (s: GameState, r: Region): number => s.troops[r] ?? 0;

export const alliance = (s: GameState, a: Seat, b: Seat): Alliance | undefined =>
  a === b ? undefined : s.alliances.find((x) => x.seats.includes(a) && x.seats.includes(b));
export const stakeOf = (a: Alliance, seat: Seat): number => (a.seats[0] === seat ? a.stakes[0] : a.stakes[1]);

/** Regions bordering `r`, across seas too with Navigation. */
export function bordering(s: GameState, techs: readonly Tech[], r: Region): Region[] {
  const near = s.map.near[r] ?? [];
  return techs.includes("Navigation") ? [...near, ...(s.map.sea[r] ?? [])] : near;
}

/** Where an army in `r` can go: next door, two steps with Cavalry, any way through own land with Post Roads. */
export function reach(s: GameState, seat: Seat, r: Region, techs: readonly Tech[] = player(s, seat).techs): Set<Region> {
  const steps = techs.includes("Post Roads") ? Infinity : techs.includes("Cavalry") ? 1 : 0;
  const via = new Set([r]);
  let edge = [r];
  for (let i = 0; i < steps && edge.length; i++) {
    const next: Region[] = [];
    for (const x of edge)
      for (const y of bordering(s, techs, x))
        if (s.owner[y] === seat && !via.has(y)) {
          via.add(y);
          next.push(y);
        }
    edge = next;
  }
  const out = new Set<Region>();
  for (const x of via) for (const y of bordering(s, techs, x)) out.add(y);
  out.delete(r);
  return out;
}

/** The troops `rival` could bring into `r` next turn: those that can reach it, reserve not counted. */
export const canBring = (s: GameState, rival: Seat, r: Region): number =>
  regionsOf(s, rival)
    .filter((x) => x !== r && reach(s, rival, x).has(r))
    .reduce((n, x) => n + troopsIn(s, x), 0);

/** The most troops one rival could bring into `r` next turn (SPEC §15.4). Allies can't attack, so they don't count. */
export function threat(s: GameState, viewer: Seat, r: Region): { troops: number; by: Seat | null } {
  let best: { troops: number; by: Seat | null } = { troops: 0, by: null };
  for (const q of seats(s)) {
    if (q === viewer || player(s, q).out !== null || alliance(s, viewer, q)) continue;
    const n = canBring(s, q, r);
    if (n > best.troops) best = { troops: n, by: q };
  }
  return best;
}

export const isInfamous = (s: GameState, seat: Seat, turn: number = s.turn): boolean =>
  s.infamy.some((i) => i.breaker === seat && i.until > turn);

/** How strongly `victim` counts against `breaker` this turn, in percent. */
export function betrayalPercent(s: GameState, victim: Seat, breaker: Seat): number {
  let m = 100;
  for (const i of s.infamy) {
    if (i.breaker !== breaker || i.victim !== victim) continue;
    if (i.turn === s.turn) m = Math.max(m, RULES.betrayal.breakTurnPercent);
    else if (i.until > s.turn) m = Math.max(m, RULES.betrayal.infamyPercent);
  }
  return m;
}

/** 15 points a city, 5 another region, less 10 for each turn of Infamy left when the game ends. */
export function score(s: GameState, seat: Seat): number {
  const cities = citiesOf(s, seat).length;
  const other = regionsOf(s, seat).length - cities;
  const left = Math.max(0, ...s.infamy.filter((i) => i.breaker === seat).map((i) => i.until - s.turns));
  return RULES.points.city * cities + RULES.points.region * other - RULES.betrayal.pointsPerTurnLeft * left;
}

/** The science alert a player has reached, in percent, or 0. Only the Printing Press gives one away. */
export function scienceAlert(s: GameState, seat: Seat): number {
  const p = player(s, seat);
  if (!p.techs.includes("Printing Press") || p.techs.includes("Scientific Revolution")) return 0;
  const cost = scienceCost(s.players.length);
  return Math.max(0, ...RULES.scienceAlerts.filter((a) => p.insight * 100 >= a * cost));
}

export const nameOf = (s: GameState, r: Region): string => (s.cities.includes(r) && s.map.cityNames?.[r]) || s.map.names[r] || r;
