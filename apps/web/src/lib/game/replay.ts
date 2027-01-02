/** What happened in a turn, in the order that matters to one player (docs/change-of-state.md §10.1). */
import { nameOf, type GameEvent, type GameState, type Order, type Region, type Seat } from "@intellectify/game";
import { eventLine, listed, type TurnLog } from "./view";

export type Broke = Extract<GameEvent, { kind: "broke" }>;
type Battle = Extract<GameEvent, { kind: "battle" }>;
type Border = Extract<GameEvent, { kind: "border" }>;

/** A fight, or a region someone walked into, which the map can show on its own. */
export interface Fight {
  at: Region;
  title: string;
  /** Everyone who fought and with how many, the winner first. Empty where nobody was there to fight. */
  sides: { seat: Seat | null; troops: number; support: number }[];
  /** How it ended, in a few words: "2 left", "Tied, both turned back". */
  end: string;
  /** Regions it's about: where it was, and where everyone came from. */
  regions: Region[];
  orders: Partial<Record<Seat, Order[]>>;
  /** The numbers that fought, where they came from: reinforcements are in, and whoever left is gone. */
  troops: Record<Region, number>;
}
export interface Recap {
  /** Alliances broken, yours first, each a toast. */
  broken: Broke[];
  yours: Fight[];
  others: Fight[];
  /** Regions walked into, a line a player. */
  walked: string[];
  alliances: string[];
  news: string[];
  income: string[];
  /** Regions with a new owner. */
  changed: Region[];
}

const nobody = (s: GameState, at: Region): string => (s.cities.includes(at) ? "the city-state" : "neutral troops");
const strength = (f: Fight): number => f.sides.reduce((n, x) => n + x.troops + x.support, 0);

/** Who did what, from the player's side: "You lost Baghdad to Cal". */
function headline(s: GameState, b: Battle, you: Seat | null): string {
  const place = nameOf(s, b.at);
  const who = (q: Seat | null) => (q === null ? nobody(s, b.at) : q === you ? "you" : s.players[q]!.name);
  const first = (t: string) => t[0]!.toUpperCase() + t.slice(1);
  const attackers = b.attackers.map((a) => a.seat);
  if (b.outcome === "taken") {
    if (b.holder !== null && b.holder === you) return `You lost ${place} to ${who(b.winner)}`;
    if (you !== null && b.winner !== you && attackers.includes(you)) return `${first(who(b.winner))} beat you to ${place}`;
    return `${first(who(b.winner))} took ${place}${b.holder === null ? "" : ` from ${who(b.holder)}`}`;
  }
  if (b.outcome === "held") return `${first(who(b.holder))} held ${place} against ${listed(attackers.map(who))}`;
  // Equal numbers turn attackers back, so whoever was there stays.
  if (b.garrison.troops) return `${first(who(b.holder))} held ${place} against ${listed(attackers.map(who))}`;
  const both = attackers.sort((x, y) => Number(y === you) - Number(x === you)).map(who);
  return `${first(listed(both))} tied over ${place}${b.holder !== null && b.holder === you ? ", still yours" : ""}`;
}

export function recap(t: TurnLog, you: Seat | null): Recap {
  const s = t.after;
  const lines = (...kinds: GameEvent["kind"][]) => t.events.filter((e) => kinds.includes(e.kind)).map((e) => eventLine(s, e)).filter((l): l is string => l !== null);
  const broken = (t.events.filter((e) => e.kind === "broke") as Broke[]).sort((a, b) => Number(b.with === you) - Number(a.with === you));

  const into = (to: Region, keep: (o: Order) => boolean = () => true): Fight["orders"] =>
    Object.fromEntries(t.orders.map((l, seat) => [seat, l.filter((o) => (o.kind === "move" || o.kind === "support" || o.kind === "bombard") && o.to === to && keep(o))]));
  const from = (orders: Fight["orders"]): Region[] => Object.values(orders).flatMap((l) => (l ?? []).flatMap((o) => ("from" in o ? [o.from] : [])));

  const sent = (orders: Fight["orders"]): Record<Region, number> => {
    const n: Record<Region, number> = {};
    for (const o of Object.values(orders).flatMap((l) => l ?? [])) if ("from" in o && o.kind !== "bombard") n[o.from] = (n[o.from] ?? 0) + o.troops;
    return n;
  };
  /** Supports that counted, by who gave them. */
  const helped = (at: Region): Seat[] => t.events.flatMap((e) => (e.kind === "support" && e.to === at && !e.cut ? [e.seat] : []));

  const battles = t.events.filter((e) => e.kind === "battle") as Battle[];
  const fights: (Fight & { seats: (Seat | null)[] })[] = [];
  const walks = new Map<Seat, Region[]>();
  for (const b of battles) {
    const sides: Fight["sides"] = b.attackers.map(({ seat, troops, support }) => ({ seat, troops, support }));
    if (b.garrison.troops || b.garrison.support) sides.push({ seat: b.holder, ...b.garrison });
    // Nobody to fight, and nobody of anyone's to lose it: a line is enough.
    if (sides.length < 2 && b.holder === null && b.winner !== null) {
      walks.set(b.winner, [...(walks.get(b.winner) ?? []), b.at]);
      continue;
    }
    sides.sort((x, y) => Number(y.seat === b.winner) - Number(x.seat === b.winner) || y.troops + y.support - x.troops - x.support);
    const orders = into(b.at);
    const seats = [b.holder, ...b.attackers.map((a) => a.seat)];
    const aid = you !== null && !seats.includes(you) && helped(b.at).includes(you);
    const fort = b.outcome === "held" && b.garrison.troops > 0 && t.before.forts.includes(b.at);
    fights.push({
      at: b.at,
      title: headline(s, b, you) + (aid ? ", with your support" : ""),
      sides,
      end: b.outcome === "standoff" ? (b.garrison.troops ? "Tied, nobody lost troops" : "Nobody got in") : sides.length < 2 ? `Nobody there, ${b.left} moved in` : `${fort ? "Behind a fort, " : ""}${b.left} left`,
      regions: [b.at, ...from(orders)],
      orders,
      troops: { ...sent(orders), [b.at]: b.garrison.troops },
      seats: aid ? [...seats, you] : seats,
    });
  }
  for (const e of t.events.filter((x) => x.kind === "border") as Border[]) {
    const [a, b] = e.regions;
    const mine = e.seats.indexOf(you as Seat);
    const names = (mine === 1 ? [e.seats[1], e.seats[0]] : e.seats).map((q, i) => (q === you ? (i ? "you" : "You") : s.players[q]!.name));
    const sides = e.seats.map((seat, i) => ({ seat, troops: e.troops[i]!, support: 0 })).sort((x, y) => y.troops - x.troops);
    const gap = sides[0]!.troops - sides[1]!.troops;
    const orders = { [e.seats[0]]: into(b, (o) => "from" in o && o.from === a)[e.seats[0]], [e.seats[1]]: into(a, (o) => "from" in o && o.from === b)[e.seats[1]] };
    fights.push({ at: a, title: `${names[0]} met ${names[1]} between ${nameOf(s, a)} and ${nameOf(s, b)}`, sides, end: gap ? `${gap} went on` : "Nobody went on", regions: [a, b], orders, troops: { [a]: e.troops[0], [b]: e.troops[1] }, seats: e.seats });
  }
  // What a player lost comes first, then what they took, then the rest, and the biggest first in each.
  const weight = (f: (typeof fights)[number]) => (s.owner[f.at] !== you && t.before.owner[f.at] === you ? 2 : s.owner[f.at] === you && t.before.owner[f.at] !== you ? 1 : 0);
  const ranked = fights.sort((a, b) => weight(b) - weight(a) || strength(b) - strength(a));
  const mine = (f: (typeof fights)[number]) => you !== null && f.seats.includes(you);
  const bare = ({ seats: _, ...f }: (typeof fights)[number]): Fight => f;
  const own = (x: string) => (you !== null && x.startsWith(`${s.players[you]!.name} `) ? 0 : 1);
  return {
    broken,
    yours: ranked.filter(mine).map(bare),
    others: ranked.filter((f) => !mine(f)).map(bare),
    walked: [...walks].sort(([a], [b]) => Number(b === you) - Number(a === you)).map(([q, l]) => `${q === you ? "You" : s.players[q]!.name} moved into ${listed(l.map((r) => nameOf(s, r)))}`),
    alliances: lines("broke", "allied", "ended"),
    news: lines("out", "bot", "skipped", "revolution", "scienceFell", "fallenHeld", "alert", "sacked", "struck", "willStrike", "armUp", "tech", "gift", "fort", "colony"),
    income: lines("income").sort((a, b) => own(a) - own(b)),
    changed: Object.keys(s.owner).filter((r) => (s.owner[r] ?? null) !== (t.before.owner[r] ?? null)),
  };
}
