import { clearTalks, seatBot } from "./actions.js";
import { fight } from "./battle.js";
import { botOrders } from "./bot.js";
import { legalOrders } from "./orders.js";
import { RULES, techCost } from "./rules.js";
import { alliance, citiesOf, clone, isFall, isInfamous, isPlaying, nextFall, player, regionsOf, score, scienceAlert, seats, stakeOf, troopsIn } from "./state.js";
import type { Army, GameEvent, GameState, Order, Region, Seat, WinKind } from "./types.js";
import { best, citiesToWin, finish, hasScienceCities, homesHeld, homesToWin } from "./wins.js";

/** Submitted orders by seat. A player with no entry was skipped: their troops hold. Bots give their own. */
export type Submissions = Partial<Record<Seat, readonly Order[]>>;

export interface Resolved {
  state: GameState;
  events: GameEvent[];
  /** Every seat's orders as they were played, for the replay. */
  orders: Order[][];
}

type Say = (e: GameEvent) => void;
type Over = { how: WinKind; winners: Seat[] };
type Moving = { seat: Seat; from: Region; to: Region; troops: number };

/**
 * Plays a turn. Everything happens at once: no result depends on who submitted first, or on the order the players or
 * regions are listed in.
 */
export function resolve(before: GameState, submissions: Submissions): Resolved {
  if (before.result) throw new Error("The game is over");
  const s = clone(before);
  const { owner, troops, turn } = s;
  const events: GameEvent[] = [];
  const say: Say = (e) => void events.push(e);

  // Orders that can't work are dropped: the interface never submits one.
  const orders: Order[][] = seats(s).map((seat) => {
    const p = player(s, seat);
    if (p.out !== null) return [];
    const given = p.bot !== null ? botOrders(before, seat) : submissions[seat];
    if (given) {
      p.missed = 0;
      return clone(legalOrders(before, seat, given));
    }
    p.missed += 1;
    say({ kind: "skipped", seat, missed: p.missed });
    return [];
  });
  const each = <K extends Order["kind"]>(kind: K, act: (o: Extract<Order, { kind: K }>, seat: Seat) => void) =>
    orders.forEach((list, seat) => {
      for (const o of list) if (o.kind === kind) act(o as Extract<Order, { kind: K }>, seat);
    });

  const breaks: { seat: Seat; who: Seat }[] = [];
  each("break", (o, seat) => void breaks.push({ seat, who: o.who }));
  breakAlliances(s, breaks, say);
  each("income", (o, seat) => {
    player(s, seat).cityPay = o.pays;
  });
  each("tech", (o, seat) => {
    const p = player(s, seat);
    p.insight -= techCost(o.tech, s.players.length);
    p.techs.push(o.tech);
    if (o.tech === "Scientific Revolution") p.scienceTurn = turn;
  });
  each("gift", (o, seat) => {
    player(s, seat).reserve -= o.troops;
    player(s, o.who).reserve += o.troops;
    say({ kind: "gift", from: seat, to: o.who, troops: o.troops });
  });
  each("fort", (o, seat) => {
    player(s, seat).reserve -= RULES.fort.cost;
    s.forts.push(o.at);
    say({ kind: "fort", seat, at: o.at });
  });
  each("colony", (o, seat) => {
    const p = player(s, seat);
    p.reserve -= RULES.colony.cost;
    p.colonies += 1;
    s.cities.push(o.at);
    s.heldSince[o.at] = turn;
    say({ kind: "colony", seat, at: o.at });
  });
  each("place", (o, seat) => {
    player(s, seat).reserve -= o.troops;
    troops[o.at] = troopsIn(s, o.at) + o.troops;
  });

  strikeBack(s, say);

  // Bombardments land together, before anyone moves.
  const hits = new Map<Region, number>();
  each("bombard", (o, seat) => {
    const n = Math.min(o.troops, troopsIn(s, o.from));
    if (!n) return;
    const kills = Math.floor(Math.floor(n / RULES.bombardPerKill) / (s.forts.includes(o.to) ? 2 : 1));
    hits.set(o.to, (hits.get(o.to) ?? 0) + kills);
    say({ kind: "bombarded", seat, from: o.from, at: o.to, troops: n });
  });
  for (const [r, n] of hits) if (troopsIn(s, r) > 0) troops[r] = Math.max(1, troopsIn(s, r) - n);

  // Moves leave, as many as are still there.
  const moving = new Map<string, Moving>();
  const key = (from: Region, to: Region) => `${from}>${to}`;
  each("move", (o, seat) => {
    const n = Math.min(o.troops, troopsIn(s, o.from));
    if (!n) return;
    troops[o.from] = troopsIn(s, o.from) - n;
    const m = moving.get(key(o.from, o.to)) ?? { seat, from: o.from, to: o.to, troops: 0 };
    m.troops += n;
    moving.set(key(o.from, o.to), m);
  });
  // Armies moving into each other's regions meet on the border: the stronger carries on, less the weaker's number.
  for (const a of moving.values()) {
    const b = moving.get(key(a.to, a.from));
    if (!b || a.seat === b.seat || a.from > b.from || !a.troops || !b.troops) continue;
    say({ kind: "border", seats: [a.seat, b.seat], regions: [a.from, b.from], troops: [a.troops, b.troops] });
    const [na, nb] = [a.troops, b.troops];
    if (na === nb) for (const m of [a, b]) troops[m.from] = troopsIn(s, m.from) + m.troops;
    a.troops = Math.max(0, na - nb);
    b.troops = Math.max(0, nb - na);
  }
  const arriving = new Map<Region, Moving[]>();
  for (const m of moving.values()) if (m.troops) arriving.set(m.to, [...(arriving.get(m.to) ?? []), m]);

  // A support is cut if anyone else attacks the region it comes from.
  const backing = { ...troops };
  const support = new Map<Region, Map<Seat, number>>();
  each("support", (o, seat) => {
    if (owner[o.from] !== seat) return;
    const cut = (arriving.get(o.from) ?? []).some((m) => m.seat !== seat);
    const n = Math.min(o.troops, backing[o.from] ?? 0);
    if (!n) return;
    say({ kind: "support", seat, from: o.from, to: o.to, who: o.who, troops: n, cut });
    if (cut) return;
    backing[o.from]! -= n; // no troop counts twice
    const into = support.get(o.to) ?? new Map<Seat, number>();
    into.set(o.who, (into.get(o.who) ?? 0) + n);
    support.set(o.to, into);
  });

  battles(s, arriving, support, say);

  let over = endOfSeason(s, say);

  // Alliances that run out or were ended by agreement, then the ones agreed this turn.
  s.alliances = s.alliances.filter((a) => {
    const ranOut = a.ends !== null && turn >= a.ends;
    if (!ranOut && !a.ending) return true;
    for (const q of a.seats) player(s, q).reserve += stakeOf(a, q);
    say({ kind: "ended", seats: a.seats, ranOut: !a.ending });
    return false;
  });
  for (const q of seats(s)) {
    const p = player(s, q);
    if (p.out !== null || regionsOf(s, q).length) continue;
    p.out = turn;
    clearTalks(s, q);
    say({ kind: "out", seat: q });
  }
  for (const a of s.agreed) {
    // Someone became Infamous this very turn: the agreement falls through.
    if (a.seats.some((q) => isInfamous(s, q, turn + 1))) {
      a.seats.forEach((q, i) => (player(s, q).reserve += a.stakes[i]!));
      continue;
    }
    const ends = a.terms.turns === null ? null : turn + a.terms.turns;
    s.alliances.push({ seats: a.seats, stakes: a.stakes, infamy: a.terms.infamy, ends, ending: false });
    say({ kind: "allied", seats: a.seats });
  }
  s.agreed = [];
  s.proposals = s.proposals.filter((x) => x.kind !== "end" || alliance(s, x.from, x.to));

  each("tech", (o, seat) => {
    say({ kind: "tech", seat, tech: o.tech });
    if (o.tech === "Scientific Revolution") say({ kind: "revolution", seat, winsTurn: nextFall(turn) });
  });
  for (const q of seats(s)) {
    const p = player(s, q);
    const level = p.out === null && p.bot === null ? scienceAlert(s, q) : 0;
    if (level > p.alert) say({ kind: "alert", seat: q, percent: level });
    p.alert = level;
  }

  // Three skipped turns in a row: a bot has the seat from the next turn.
  if (!over)
    for (const q of seats(s))
      if (isPlaying(s, q) && player(s, q).missed >= RULES.missedForBot) {
        seatBot(s, q);
        say({ kind: "bot", seat: q });
      }
  const left = seats(s).filter((q) => isPlaying(s, q));
  if (!over && left.length <= 1) over = { how: "last", winners: left };

  s.turn += 1;
  if (!over && s.turn >= s.turns) {
    over = { how: "score", winners: best(s, left, (q) => score(s, q)) };
  }
  if (over) {
    s.result = finish(s, over.how, over.winners);
    say({ kind: "over", result: s.result });
  }
  for (const p of s.players) {
    p.shownReserve = p.reserve;
    p.supply = { opened: 0, open: null, done: p.bot !== null || p.out !== null };
  }
  return { state: s, events, orders };
}

/** Each breaker's stake goes to the player they broke with, who gets their own back too. */
function breakAlliances(s: GameState, breaks: { seat: Seat; who: Seat }[], say: Say): void {
  for (const { seat, who } of breaks) {
    const a = alliance(s, seat, who);
    if (!a) continue;
    const both = breaks.some((b) => b.seat === who && b.who === seat);
    const stake = stakeOf(a, seat);
    player(s, who).reserve += stake + (both ? 0 : stakeOf(a, who));
    // Recorded even with no Infamy agreed: the turn of the break always counts.
    s.infamy.push({ breaker: seat, victim: who, turn: s.turn, until: s.turn + a.infamy });
    say({ kind: "broke", seat, with: who, infamy: a.infamy });
    say({ kind: "stake", from: seat, to: who, troops: stake, only: [seat, who] });
  }
  s.alliances = s.alliances.filter((a) => !breaks.some((b) => a.seats.includes(b.seat) && a.seats.includes(b.who)));
}

/** City-states attacked last turn send half their troops at the attacker's weakest region next door. */
function strikeBack(s: GameState, say: Say): void {
  for (const c of Object.keys(s.strikes).sort()) {
    const seat = s.strikes[c]!;
    const near = (s.map.near[c] ?? []).filter((r) => s.owner[r] === seat);
    const at = near.sort((a, b) => troopsIn(s, a) - troopsIn(s, b) || (a < b ? -1 : 1))[0];
    const force = Math.floor(troopsIn(s, c) / 2);
    if (s.owner[c] !== null || at === undefined || !force) continue;
    const lost = Math.min(force, troopsIn(s, at));
    s.troops[c] = troopsIn(s, c) - lost;
    s.troops[at] = troopsIn(s, at) - lost;
    const fell = force > lost;
    if (fell) {
      s.owner[at] = null;
      delete s.heldSince[at];
    }
    say({ kind: "struck", from: c, at, seat, lost, fell });
  }
  s.strikes = {};
}

/** All battles at once: troops sent back and city-states arming up wait until every battle is done. */
function battles(s: GameState, arriving: Map<Region, Moving[]>, support: Map<Region, Map<Seat, number>>, say: Say): void {
  const back: Moving[] = [];
  const after: GameEvent[] = [];
  let citiesFallen = 0;
  for (const at of [...arriving.keys()].sort()) {
    const holder = s.owner[at] ?? null;
    const armies = new Map<Seat, number>();
    for (const m of arriving.get(at)!) {
      if (m.seat === holder) s.troops[at] = troopsIn(s, at) + m.troops; // joins the garrison
      else armies.set(m.seat, (armies.get(m.seat) ?? 0) + m.troops);
    }
    if (!armies.size) continue;
    const backed = (seat: Seat): number => support.get(at)?.get(seat) ?? 0;
    const attackers: Army[] = [...armies].map(([seat, troops]) => ({ seat, troops, support: backed(seat) })).sort((a, b) => a.seat - b.seat);
    const garrison = { troops: troopsIn(s, at), support: holder === null ? 0 : backed(holder) };
    const { outcome, winner, left, leader } = fight(s, { at, holder, attackers, garrison });
    say({ kind: "battle", at, holder, attackers, garrison, outcome, winner, left });
    s.troops[at] = left;
    if (outcome === "standoff") back.push(...arriving.get(at)!.filter((m) => m.seat !== holder));
    else if (outcome === "held") {
      if (holder === null && s.cities.includes(at) && left) {
        s.strikes[at] = leader;
        after.push({ kind: "willStrike", from: at, seat: leader });
      }
    } else {
      const loser = holder === null ? null : player(s, holder);
      if (loser && loser.home === at) {
        loser.insight -= Math.floor(loser.insight / 2);
        say({ kind: "sacked", seat: holder!, at });
      }
      if (holder === null && s.cities.includes(at)) citiesFallen += 1;
      s.owner[at] = winner;
      s.heldSince[at] = s.turn;
    }
  }
  for (const m of back) {
    // Home again, or to the reserve if the region they left has fallen behind them.
    if (s.owner[m.from] === m.seat) s.troops[m.from] = troopsIn(s, m.from) + m.troops;
    else {
      player(s, m.seat).reserve += m.troops;
      say({ kind: "returned", seat: m.seat, from: m.from, troops: m.troops });
    }
  }
  after.forEach(say);
  if (citiesFallen) {
    const troops = RULES.cityState.armUp * citiesFallen;
    for (const c of s.cities) if (s.owner[c] === null) s.troops[c] = Math.min(RULES.cityState.max, troopsIn(s, c) + troops);
    say({ kind: "armUp", troops });
  }
}

/** Fall only: science first, then the outright win, then a fallen science city, then income. */
function endOfSeason(s: GameState, say: Say): Over | null {
  if (!isFall(s.turn)) return null;
  const science: Seat[] = [];
  for (const q of seats(s)) {
    const p = player(s, q);
    if (p.bot !== null || p.scienceTurn === null || p.scienceTurn >= s.turn) continue;
    if (s.owner[p.home] !== q) {
      p.scienceTurn = null;
      // Counting starts at the next Fall.
      s.fallen = [...s.fallen.filter((f) => f.at !== p.home), { at: p.home, holder: s.owner[p.home] ?? null, falls: null }];
      say({ kind: "scienceFell", seat: q, at: p.home });
    } else if (hasScienceCities(s, q)) science.push(q);
    else say({ kind: "scienceWaits", seat: q, cities: citiesOf(s, q).length });
  }
  if (science.length) return { how: "science", winners: best(s, science) };
  const outright = seats(s).filter((q) => isPlaying(s, q) && citiesOf(s, q).length >= citiesToWin(s) && homesHeld(s, q) >= homesToWin(s));
  if (outright.length) return { how: "outright", winners: outright };

  const holding: Seat[] = [];
  for (const f of s.fallen) {
    const now = s.owner[f.at] ?? null;
    if (f.falls === null) {
      f.falls = 0;
      continue;
    }
    f.falls = now === null ? 0 : now === f.holder ? f.falls + 1 : 1;
    f.holder = now;
    if (now === null || !isPlaying(s, now)) continue;
    if (f.falls >= RULES.fallenCityFalls && hasScienceCities(s, now)) holding.push(now);
    else say({ kind: "fallenHeld", seat: now, at: f.at, falls: Math.min(f.falls, RULES.fallenCityFalls) });
  }
  if (holding.length) return { how: "fallen", winners: best(s, [...new Set(holding)]) };

  const income = new Map<Seat, number>();
  for (const c of s.cities) {
    const q = s.owner[c] ?? null;
    if (q === null) s.troops[c] = Math.min(RULES.cityState.max, troopsIn(s, c) + RULES.cityState.perFall);
    else income.set(q, (income.get(q) ?? 0) + cityPays(s, c));
  }
  for (const [seat, amount] of income) {
    const p = player(s, seat);
    if (p.cityPay === "insight") p.insight += amount;
    else p.reserve += amount;
    say({ kind: "income", seat, pays: p.cityPay, amount, ...(p.cityPay === "insight" ? { only: [seat] } : {}) });
  }
  return null;
}

/** What a held city pays this year: 2, and 1 more for each full year held, up to 5. */
export const cityPays = (s: GameState, c: Region): number => {
  const { first, perYear, max } = RULES.cityIncome;
  return Math.min(max, first + perYear * Math.floor((s.turn - (s.heldSince[c] ?? 0)) / 2));
};
