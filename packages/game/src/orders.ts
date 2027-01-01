import { RULES, techCost, techNeeds, type Tech } from "./rules.js";
import { alliance, bordering, isInfamous, nameOf, player, reach, regionsOf, troopsIn } from "./state.js";
import type { GameState, Order, Region, Seat } from "./types.js";

const whole = (n: number): boolean => Number.isInteger(n) && n >= 1;
const has = (s: GameState, r: Region): boolean => Object.hasOwn(s.owner, r);

/** What a list of orders has used so far. */
interface Spent {
  techs: Tech[];
  insight: number;
  reserve: number;
  gifts: number;
  troops: Map<Region, number>;
  breaks: Set<Seat>;
  forts: Set<Region>;
  colonies: Region[];
  income: boolean;
}

const start = (s: GameState, seat: Seat): Spent => ({
  techs: [...player(s, seat).techs],
  insight: 0,
  reserve: 0,
  gifts: 0,
  troops: new Map(),
  breaks: new Set(),
  forts: new Set(),
  colonies: [],
  income: false,
});

/**
 * Why each order can't work, or null where it can. Techs and breaks count first, whatever their place in the list, so
 * an army can use a tech, or attack a former ally, on the same turn. The rest count in order.
 */
export function checkOrders(s: GameState, seat: Seat, orders: readonly Order[]): (string | null)[] {
  const spent = start(s, seat);
  const out: (string | null)[] = orders.map(() => null);
  const pass = (kinds: (o: Order) => boolean) =>
    orders.forEach((o, i) => {
      if (kinds(o)) out[i] = tryOrder(s, seat, o, spent);
    });
  const early = (o: Order) => o.kind === "tech" || o.kind === "break";
  pass(early);
  pass((o) => !early(o));
  return out;
}

/** The orders that can work, dropping any that can't. */
export function legalOrders(s: GameState, seat: Seat, orders: readonly Order[]): Order[] {
  const why = checkOrders(s, seat, orders);
  return orders.filter((_, i) => why[i] === null);
}

function tally(s: GameState, seat: Seat, orders: readonly Order[]): Spent {
  const spent = start(s, seat);
  for (const o of orders) if (o.kind === "tech" || o.kind === "break") tryOrder(s, seat, o, spent);
  for (const o of orders) if (o.kind !== "tech" && o.kind !== "break") tryOrder(s, seat, o, spent);
  return spent;
}

/** What's left to order with: reserve, Insight, gifts, and the techs these orders would have. */
export function remaining(s: GameState, seat: Seat, orders: readonly Order[]): { reserve: number; insight: number; gifts: number; techs: Tech[] } {
  const p = player(s, seat);
  const spent = tally(s, seat, orders);
  return { reserve: p.reserve - spent.reserve, insight: p.insight - spent.insight, gifts: RULES.giftCap - spent.gifts, techs: spent.techs };
}

/** Troops in a region that can still be ordered. Troops placed this turn hold until the next. */
export const freeTroops = (s: GameState, seat: Seat, orders: readonly Order[], r: Region): number =>
  troopsIn(s, r) - (tally(s, seat, orders).troops.get(r) ?? 0);

/** Regions an army in `from` could move into, with the techs and breaks already ordered. */
export function targets(s: GameState, seat: Seat, orders: readonly Order[], from: Region): Region[] {
  const spent = tally(s, seat, orders);
  return [...reach(s, seat, from, spent.techs)].filter((r) => !alliedAgainst(s, seat, s.owner[r] ?? null, spent));
}

const alliedAgainst = (s: GameState, seat: Seat, other: Seat | null, spent: Spent): boolean =>
  other !== null && !!alliance(s, seat, other) && !spent.breaks.has(other);

/** Checks one order against what's spent so far and, if it works, spends it. */
function tryOrder(s: GameState, seat: Seat, o: Order, spent: Spent): string | null {
  const p = player(s, seat);
  const mine = (r: Region): boolean => has(s, r) && s.owner[r] === seat;
  const ally = (other: Seat | null): boolean => alliedAgainst(s, seat, other, spent);
  const reserve = p.reserve - spent.reserve;
  const allyName = (other: Seat | null): string => `You're allied with ${s.players[other ?? -1]?.name}`;
  /** Takes troops from a region for a move, support, or bombardment. */
  const take = (r: Region, n: number): string | null => {
    const free = troopsIn(s, r) - (spent.troops.get(r) ?? 0);
    if (!whole(n) || n > free) return free > 0 ? `Only ${free} troops free` : "No troops free";
    spent.troops.set(r, (spent.troops.get(r) ?? 0) + n);
    return null;
  };

  switch (o.kind) {
    case "tech": {
      const needs = techNeeds(o.tech);
      const cost = techCost(o.tech, s.players.length);
      if (spent.techs.includes(o.tech)) return "You have it";
      if (needs && !spent.techs.includes(needs)) return `Needs ${needs}`;
      const short = cost - (p.insight - spent.insight);
      if (short > 0) return `Needs ${short} more Insight`;
      spent.insight += cost;
      spent.techs.push(o.tech);
      return null;
    }
    case "break":
      if (!alliance(s, seat, o.who)) return "You aren't allied";
      if (spent.breaks.has(o.who)) return "Already ordered";
      spent.breaks.add(o.who);
      return null;
    case "place":
      if (!mine(o.at)) return "Not your region";
      if (!whole(o.troops) || o.troops > reserve) return `Only ${Math.max(0, reserve)} in reserve`;
      spent.reserve += o.troops;
      return null;
    case "move":
      if (!mine(o.from)) return "Not your region";
      if (!has(s, o.to) || !reach(s, seat, o.from, spent.techs).has(o.to)) return "Out of reach";
      if (ally(s.owner[o.to] ?? null)) return allyName(s.owner[o.to] ?? null);
      return take(o.from, o.troops);
    case "support": {
      if (!mine(o.from)) return "Not your region";
      if (!has(s, o.to) || !bordering(s, spent.techs, o.from).includes(o.to)) return "Out of reach";
      if (s.players[o.who]?.out !== null) return "Nobody to support";
      const holder = s.owner[o.to] ?? null;
      if (holder !== o.who && ally(holder)) return allyName(holder);
      return take(o.from, o.troops);
    }
    case "bombard": {
      if (!spent.techs.includes("Cannon")) return "Needs Cannon";
      if (!mine(o.from)) return "Not your region";
      if (!has(s, o.to) || !bordering(s, spent.techs, o.from).includes(o.to)) return "Out of reach";
      const holder = s.owner[o.to] ?? null;
      if (holder === null || holder === seat) return "Only a rival's region";
      if (ally(holder)) return allyName(holder);
      return take(o.from, o.troops);
    }
    case "fort":
      if (!spent.techs.includes("Star Forts")) return "Needs Star Forts";
      if (!mine(o.at) || !s.cities.includes(o.at)) return "Only in your cities";
      if (s.forts.includes(o.at) || spent.forts.has(o.at)) return "Already has a fort";
      if (reserve < RULES.fort.cost) return `Costs ${RULES.fort.cost} from your reserve`;
      spent.reserve += RULES.fort.cost;
      spent.forts.add(o.at);
      return null;
    case "colony": {
      if (!spent.techs.includes("Colonies")) return "Needs Colonies";
      if (!mine(o.at) || s.cities.includes(o.at) || spent.colonies.includes(o.at)) return "Only in your regions without a city";
      if ((s.map.near[o.at] ?? []).some((n) => s.cities.includes(n) || spent.colonies.includes(n))) return "Next to another city";
      if (p.colonies + spent.colonies.length >= RULES.colony.max) return `At most ${RULES.colony.max} colonies`;
      if (reserve < RULES.colony.cost) return `Costs ${RULES.colony.cost} from your reserve`;
      spent.reserve += RULES.colony.cost;
      spent.colonies.push(o.at);
      return null;
    }
    case "gift":
      if (o.who === seat || s.players[o.who]?.out !== null) return "Nobody to give to";
      if (!whole(o.troops) || spent.gifts + o.troops > RULES.giftCap) return `At most ${RULES.giftCap} troops a turn`;
      if (o.troops > reserve) return `Only ${Math.max(0, reserve)} in reserve`;
      spent.gifts += o.troops;
      spent.reserve += o.troops;
      return null;
    case "income":
      if (spent.income) return "Already ordered";
      spent.income = true;
      return null;
  }
}

/** Likely slips in orders that do work. They never stop a turn (docs/change-of-state.md §7.4). */
export function likelySlips(s: GameState, seat: Seat, orders: readonly Order[]): string[] {
  const out: string[] = [];
  const legal = legalOrders(s, seat, orders);
  const p = player(s, seat);
  const left = (r: Region): number =>
    troopsIn(s, r) -
    legal.reduce((n, o) => n + (o.kind === "move" && o.from === r ? o.troops : 0), 0) +
    legal.reduce((n, o) => n + ((o.kind === "place" && o.at === r) || (o.kind === "move" && o.to === r) ? o.troops : 0), 0);
  if (s.owner[p.home] === seat && left(p.home) <= 0) out.push("Your home city is empty");
  for (const o of legal)
    if (o.kind === "support" && o.who === seat && s.owner[o.to] !== seat && !legal.some((m) => m.kind === "move" && m.to === o.to))
      out.push(`You support your own attack on ${nameOf(s, o.to)}, but none is ordered`);
  const spare = p.reserve - tally(s, seat, legal).reserve;
  if (spare > 0 && regionsOf(s, seat).length) out.push(`${spare} troops still in reserve`);
  return out;
}

/** Why two players can't ally, or null. Counts only what both have already researched. */
export function allianceBlocked(s: GameState, a: Seat, b: Seat): string | null {
  for (const q of [a, b]) {
    const p = s.players[q];
    if (!p || p.out !== null || p.bot !== null || a === b) return "Nobody to ally with";
  }
  for (const q of [a, b]) if (!player(s, q).techs.includes("Embassies")) return `${player(s, q).name} needs Embassies`;
  for (const q of [a, b]) if (isInfamous(s, q)) return `${player(s, q).name} is Infamous`;
  if (alliance(s, a, b) || s.agreed.some((x) => x.seats.includes(a) && x.seats.includes(b))) return "Already allied";
  return null;
}
