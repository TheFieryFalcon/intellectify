/**
 * A made-up game on Strait for looking at the screens (/dev/game). Four simple players play it by the real rules, so
 * every position, battle, and replay could have happened.
 */
import { levelProgress, xpForLevel } from "@intellectify/engine";
import { alliance, bordering, checkOrders, citiesOf, freeTroops, newGame, offerAlliance, answerOffer, regionsOf, remaining, resolve, targets, techCost, threat, troopsIn, eventsFor, nameOf, viewFor, type GameState, type Order, type Region, type Seat, type Tech } from "@intellectify/game";
import { mapFor } from "./maps";
import type { GameView, Message, Person, TurnLog } from "./view";

export const STRAIT = mapFor(4)!;

export const PEOPLE: Person[] = [
  { uid: "ada", name: "Ada", look: 0, level: levelProgress(46_000), title: "Twin Prime", rating: 1312, provisional: false, banner: "meridians", entrance: "slide" },
  { uid: "bo", name: "Bo", look: 1, level: levelProgress(9_800), title: null, rating: 1204, provisional: true, banner: "compass", entrance: "fold" },
  { uid: "cal", name: "Cal", look: 2, level: levelProgress(120_000), title: "Helios", rating: 1412, provisional: false, banner: "contours", entrance: "draw" },
  { uid: "dev", name: "Dev", look: 3, level: levelProgress(21_500), title: null, rating: 1176, provisional: true, banner: "coastline", entrance: "scatter" },
];
/** For a full table: three more, with the other colors. */
export const MORE_PEOPLE: Person[] = [
  { uid: "eve", name: "Eve", look: 4, level: levelProgress(33_000), title: "Cartographer", rating: 1250, provisional: false, banner: "tessellation", entrance: "slide" },
  { uid: "finn", name: "Finn", look: 5, level: levelProgress(5_200), title: null, rating: 1200, provisional: true, banner: "meridians", entrance: "fold" },
  { uid: "gia", name: "Gia", look: 6, level: levelProgress(71_000), title: null, rating: 2041, provisional: false, banner: "compass", entrance: "draw" },
];
/** A table of very high levels, to see what those earn. */
export const TOP_PEOPLE: Person[] = [
  { uid: "hana", name: "Hana", look: 6, level: levelProgress(xpForLevel(340)), title: "Geodesic", rating: 1535, provisional: false, banner: "tessellation", entrance: "slide" },
  { uid: "ivo", name: "Ivo", look: 4, level: levelProgress(xpForLevel(455)), title: "Totality", rating: 1688, provisional: false, banner: "coastline", entrance: "fold" },
  { uid: "jun", name: "Jun", look: 0, level: levelProgress(xpForLevel(610)), title: "Huge", rating: 1874, provisional: false, banner: "meridians", entrance: "slide" },
  { uid: "kit", name: "Kit", look: 3, level: levelProgress(xpForLevel(812)), title: "Singularity", rating: 2104, provisional: false, banner: "contours", entrance: "draw" },
];
export const HOMES: Region[] = ["baghdad", "florence", "alexandria", "samarkand"];
const WANTS: Tech[][] = [
  ["Embassies", "Printing Press", "Cavalry", "Scientific Revolution"],
  ["Embassies", "Cavalry", "Cannon", "Post Roads"],
  ["Embassies", "Navigation", "Cavalry", "Post Roads"],
  ["Embassies", "Cannon", "Star Forts", "Cavalry"],
];

/** mulberry32: the same sample every time. */
function random(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const allied = (s: GameState, a: Seat, b: Seat): boolean => !!alliance(s, a, b);

/** Takes what it can beat, cities first, and puts its reserve where it's most threatened. */
function play(s: GameState, seat: Seat, rand: () => number): Order[] {
  const orders: Order[] = [];
  const risks = new Map<Region, number>();
  const risk = (r: Region): number => risks.get(r) ?? (risks.set(r, threat(s, seat, r).troops), risks.get(r)!);
  const add = (o: Order) => void (checkOrders(s, seat, [...orders, o]).every((w) => w === null) && orders.push(o));
  // On Continents, everyone takes to the sea first.
  const wants = [...(s.map.id === "continents" ? ["Navigation" as const] : []), ...WANTS[seat % WANTS.length]!];
  const next = wants.find((t) => !s.players[seat]!.techs.includes(t));
  if (next && techCost(next, s.players.length) <= s.players[seat]!.insight) add({ kind: "tech", tech: next });
  const goal = (r: Region): number => (s.cities.includes(r) ? 3 : 1) + (s.owner[r] !== null ? 1 : 0);
  for (const from of regionsOf(s, seat).sort((a, b) => troopsIn(s, b) - troopsIn(s, a))) {
    const free = freeTroops(s, seat, orders, from);
    const keep = s.cities.includes(from) ? Math.min(risk(from), Math.ceil(free / 2)) : 0;
    const send = free - keep;
    if (send < 1) continue;
    const open = targets(s, seat, orders, from).filter((r) => s.owner[r] !== seat && !orders.some((o) => o.kind === "move" && o.to === r));
    const best = open.filter((r) => troopsIn(s, r) * 1.2 < send).sort((a, b) => goal(b) - goal(a) || troopsIn(s, a) - troopsIn(s, b) || (a < b ? -1 : 1))[0];
    if (best) add({ kind: "move", from, to: best, troops: goal(best) > 2 ? send : Math.max(1, Math.ceil(send / 2)) });
    else {
      // Help next door, or head for the front.
      const help = open.find((r) => s.owner[r] !== null && orders.some((o) => o.kind === "move" && o.to === r));
      const ours = targets(s, seat, orders, from).filter((r) => s.owner[r] === seat && risk(r) > risk(from));
      if (help) add({ kind: "support", from, to: help, troops: send, who: seat });
      else if (ours.length && rand() < 0.6) add({ kind: "move", from, to: ours[0]!, troops: send });
    }
  }
  const spare = remaining(s, seat, orders).reserve;
  // Half beside the weakest city next door, half where a rival could hit hardest.
  const mine = regionsOf(s, seat);
  const prey = s.cities.filter((c) => s.owner[c] !== seat && mine.some((r) => s.map.near[r]!.includes(c)) && !(s.owner[c] !== null && allied(s, seat, s.owner[c]!))).sort((a, b) => troopsIn(s, a) - troopsIn(s, b))[0];
  const camp = prey && mine.filter((r) => s.map.near[r]!.includes(prey)).sort((a, b) => troopsIn(s, b) - troopsIn(s, a))[0];
  const danger = (r: Region): number => risk(r) - troopsIn(s, r);
  const front = [...citiesOf(s, seat), ...mine].sort((a, b) => danger(b) - danger(a))[0];
  const guard = camp && front && danger(front) <= 0 ? 0 : Math.ceil(spare / 2);
  if (front && guard) add({ kind: "place", at: front, troops: guard });
  if (camp && spare > guard) add({ kind: "place", at: camp, troops: spare - guard });
  return orders;
}

/** The whole sample game, turn by turn. Other tables play on the map for that many players, each from the next start. */
export function sampleGame(seed = SEED, people = PEOPLE): TurnLog[] {
  const rand = random(seed);
  let s = newGame(mapFor(people.length)!.map, people.map((p) => p.name), people === PEOPLE ? HOMES : mapFor(people.length)!.map.starts.slice(0, people.length));
  const log: TurnLog[] = [];
  const talk = (a: Seat, b: Seat, turns: number | null, stake: number, infamy: number) => {
    const offered = offerAlliance(s, a, b, { turns, stake, infamy });
    const agreed = offered.ok ? answerOffer(offered.state, b, a, "ally", true) : offered;
    if (agreed.ok) s = agreed.state;
  };
  while (!s.result) {
    s = structuredClone(s);
    s.players.forEach((p, i) => {
      if (p.out !== null) return;
      const pay = s.turn < 2 || rand() < 0.62 ? [9, 18, 18, 30][Math.floor(rand() * 4)]! : 0;
      const insight = s.turn < 2 || rand() < (i ? 0.35 : 0.6);
      if (insight) p.insight += pay;
      else p.reserve += pay;
      if (pay) p.correct += 1;
      p.supply.done = true;
    });
    if (s.turn === 6) talk(0, 1, null, 6, 4);
    if (s.turn === 8) talk(2, 3, 10, 8, 5);
    const orders = s.players.map((p, i) => (p.out === null ? play(s, i, rand) : []));
    if (s.turn === BREAK_TURN && s.alliances.some((a) => a.seats.includes(2) && a.seats.includes(3))) orders[3] = [{ kind: "break", who: 2 }, ...orders[3]!];
    const r = resolve(s, orders);
    log.push({ turn: s.turn, before: s, after: r.state, events: r.events, orders: r.orders });
    s = r.state;
  }
  return log;
}
const SEED = 302;
const BREAK_TURN = 11;
/** The turn the sample board is on: a Spring, halfway through. */
export const SAMPLE_TURN = 12;

const MESSAGES: Omit<Message, "id">[] = [
  { from: 2, to: null, text: "Dev broke our alliance with an army next to my cities. Remember that." },
  { from: 3, to: null, text: "You had it coming, Cal." },
  { from: 1, to: [0], text: "Ada, are we still good until Fall?" },
  { from: 0, to: [1], text: "Yes. Watch Constantinople, Cal is heading there." },
  { from: 1, to: [0], text: "Attack together?" },
  { from: 2, to: [0], text: "Dev will come for Baghdad next. I can help if you leave Cyrenaica alone." },
];

export function sampleView(log: TurnLog[], turn = SAMPLE_TURN, people = PEOPLE): GameView {
  const game = structuredClone(log[turn]!.before);
  // Before this turn's answers.
  const was = log[turn - 1]!.after;
  game.players.forEach((p, i) => Object.assign(p, { reserve: was.players[i]!.reserve, insight: was.players[i]!.insight, shownReserve: was.players[i]!.shownReserve, supply: { opened: 0, open: null, done: false } }));
  const me = game.players[0]!;
  me.reserve = Math.max(me.reserve, 9);
  me.insight = Math.max(me.insight, 64);
  // Bo's suggestion: a rival's region that Ada can attack and Bo can back.
  const reachable = (q: Seat) => regionsOf(game, q).filter((r) => troopsIn(game, r) > 0).flatMap((from) => targets(game, q, [], from).map((to) => ({ from, to })));
  // A support only reaches next door, whatever the player has researched.
  const backs = reachable(1).filter((x) => bordering(game, game.players[1]!.techs, x.from).includes(x.to));
  const attack = reachable(0)
    .filter((x) => ![null, 0, 1].includes(game.owner[x.to] ?? null) && backs.some((y) => y.to === x.to))
    .sort((x, y) => troopsIn(game, y.from) - troopsIn(game, x.from))[0];
  const back = backs.filter((y) => y.to === attack?.to).sort((x, y) => troopsIn(game, y.from) - troopsIn(game, x.from))[0];
  // They talk about places on Strait.
  const messages: Message[] = people === PEOPLE ? MESSAGES.map((m, id) => ({ ...m, id })) : [];
  if (attack && back && messages[4]) {
    messages[4].text = `Take ${nameOf(game, attack.to)} together?`;
    messages[4].orders = [
      { seat: 0, order: { kind: "move", ...attack, troops: Math.min(8, troopsIn(game, attack.from)) } },
      { seat: 1, order: { kind: "support", ...back, troops: troopsIn(game, back.from), who: 0 } },
    ];
  }
  // Cal has an offer waiting.
  const techs = [0, 2].map((q) => game.players[q]!.techs);
  for (const t of techs) if (!t.includes("Embassies")) t.push("Embassies");
  const offered = offerAlliance(game, 2, 0, { turns: 6, stake: Math.min(5, game.players[2]!.reserve), infamy: 3 });
  const now = offered.ok ? offered.state : game;
  // Only what you may see, as the Worker will send it.
  const seen = log.slice(0, turn).map((t) => ({ ...t, before: viewFor(t.before, 0), after: viewFor(t.after, 0), events: eventsFor(t.after, t.events, 0) }));
  return {
    you: 0, people, game: viewFor(now, 0), log: seen, submitted: [2], hours: 26, skipVotes: { 3: [1] }, kickVotes: {}, typing: [1], messages, blocked: [],
    notes: { page: "Scientific Revolution by Year 11.", rivals: { 1: "Kept every deal so far", 3: "Broke with Cal in Year 6" } },
    forecasts: true, supply: { step: "choose" }, questions: { 1: 212, 2: 318, 3: 274, 4: 70 },
  };
}
