/**
 * The manual's diagrams (docs/change-of-state.md §12.1). Each is a position on one small map and the orders given in
 * it. What happens next is worked out by the game's own rules, never written by hand.
 */
import { checkOrders, forecast, hexBorders, hexCenter, hexCorners, newGame, resolve, threat, type Forecast, type GameMap, type GameState, type Order, type Region, type Seat, type Tile } from "@intellectify/game";

type Point = [number, number];

/** One hexagon a region, with a gap of sea before Kyoto. Borders follow from the tiles. */
const TILES: Record<Region, Tile> = { elea: [0, 0], samos: [2, 0], miletus: [4, 0], ur: [1, 1], fez: [3, 1], kyoto: [7, 1] };
/** Each place's name where it's a city in the scene, and where it isn't (docs/change-of-state.md §5.1). */
const NAMED: Record<Region, { city: string; region: string }> = {
  elea: { city: "Elea", region: "Lucania" },
  samos: { city: "Samos", region: "Ionia" },
  miletus: { city: "Miletus", region: "Caria" },
  ur: { city: "Ur", region: "Sumer" },
  fez: { city: "Fez", region: "Maghreb" },
  kyoto: { city: "Kyoto", region: "Kansai" },
};
/** A place's name in a scene, set by what it is before the turn: a new colony keeps its region's name. */
export const nameIn = (id: SceneId, r: Region): string => NAMED[r]![(SCENES[id] as Scene).at[r]?.city ? "city" : "region"];
const TILE = 80;
const MARGIN: Point = [74, 84];

const HEIGHT = 288;
/** The mainland's width, and the whole map's with Kyoto. */
const WIDTH = { mainland: 426, all: 634 };
const shift = ([x, y]: Point): Point => [x + MARGIN[0], y + MARGIN[1]];
/** Each region's tile, and where its troops stand: left of center, to leave room for a city. Arrows leave Ur past its name, so that's further left. */
const REGIONS: Record<Region, { outline: Point[]; at: Point; nameX: number }> = Object.fromEntries(
  Object.entries(TILES).map(([r, tile]) => {
    const [x, y] = shift(hexCenter(tile, TILE));
    return [r, { outline: hexCorners(tile, TILE).map(shift), at: [x - 8, y + 2] as Point, nameX: r === "ur" ? x - 34 : x - 8 }];
  }),
);
const NEAR = hexBorders(TILES);
/** The part of the map a scene needs: Kyoto is drawn only where it matters, so the rest can be bigger. */
export function frame(id: SceneId): { regions: Record<Region, { name: string; outline: Point[]; at: Point; nameX: number }>; size: { width: number; height: number } } {
  const all = "kyoto" in SCENES[id].at;
  const drawn = Object.entries(REGIONS).filter(([r]) => all || r !== "kyoto");
  return { regions: Object.fromEntries(drawn.map(([r, x]) => [r, { ...x, name: nameIn(id, r) }])), size: { width: all ? WIDTH.all : WIDTH.mainland, height: HEIGHT } };
}
const SEA: Record<Region, Region[]> = { elea: [], samos: [], ur: [], miletus: ["kyoto"], fez: ["kyoto"], kyoto: ["miletus", "fez"] };

export const YOU: Seat = 0;
export const BO: Seat = 1;
export const CAL: Seat = 2;
export const NAMES = ["You", "Bo", "Cal"];

interface Scene {
  /** What's there: owner (null for neutral), troops, and what's built. Anything left out is neutral and empty. */
  at: Record<Region, { who: Seat | null; troops: number; city?: boolean; home?: boolean; fort?: boolean }>;
  orders?: Partial<Record<Seat, Order[]>>;
  set?: (s: GameState) => void;
  /** Draw sea crossings. */
  sea?: boolean;
  /** Mark threats to your cities. */
  threats?: boolean;
  /** Draw only the position, not what comes next. */
  still?: boolean;
  /** One short line, with any numbers taken from what happened. */
  caption: (x: Played) => string;
}
/** A scene with its turn played. */
export interface Played {
  before: GameState;
  after: GameState;
  orders: Partial<Record<Seat, Order[]>>;
  sea: boolean;
  still: boolean;
  /** The most one rival could bring to each of your cities, where the scene marks them. */
  threats: Record<Region, number>;
  forecast: (at: Region) => Forecast;
}

const move = (from: Region, to: Region, troops: number): Order => ({ kind: "move", from, to, troops });
const back = (from: Region, to: Region, troops: number, who: Seat): Order => ({ kind: "support", from, to, troops, who });
const place = (at: Region, troops: number): Order => ({ kind: "place", at, troops });
const left = (x: Played, r: Region): number => x.after.troops[r]!;

export const SCENES = {
  overview: {
    at: {
      ur: { who: YOU, troops: 12, city: true, home: true },
      elea: { who: YOU, troops: 4 },
      samos: { who: BO, troops: 5, city: true, fort: true },
      miletus: { who: BO, troops: 9, city: true, home: true },
      fez: { who: null, troops: 12, city: true },
      kyoto: { who: CAL, troops: 7, city: true, home: true },
    },
    still: true,
    caption: () => "Three players' land, and a city-state in Fez",
  },
  move: {
    at: { ur: { who: YOU, troops: 12, city: true }, elea: { who: YOU, troops: 2 }, fez: { who: null, troops: 0 } },
    orders: { [YOU]: [move("ur", "fez", 4), move("ur", "elea", 5)] },
    caption: (x) => `One army split two ways: ${left(x, "fez")} take empty Maghreb, 5 join Lucania, and ${left(x, "ur")} stay`,
  },
  cavalry: {
    at: { ur: { who: YOU, troops: 2 }, elea: { who: YOU, troops: 8 }, fez: { who: null, troops: 0 } },
    orders: { [YOU]: [move("elea", "fez", 8)] },
    set: (s) => void (s.players[YOU]!.techs = ["Cavalry"]),
    caption: () => "With Cavalry, the army in Lucania rides through Sumer to reach Maghreb",
  },
  place: {
    at: { ur: { who: YOU, troops: 4, city: true }, samos: { who: BO, troops: 7 } },
    orders: { [YOU]: [place("ur", 5)], [BO]: [move("samos", "ur", 7)] },
    set: (s) => void (s.players[YOU]!.reserve = 5),
    caption: (x) => `Bo attacks with 7. The 5 placed troops defend at once, so you hold Ur with ${left(x, "ur")} left`,
  },
  battle: {
    at: { ur: { who: YOU, troops: 12, city: true }, samos: { who: BO, troops: 5 } },
    orders: { [YOU]: [move("ur", "samos", 12)] },
    caption: (x) => `12 beats 5. You take Ionia and lose 5, so ${left(x, "samos")} are left`,
  },
  threeWay: {
    at: { ur: { who: YOU, troops: 9 }, miletus: { who: CAL, troops: 6 }, samos: { who: BO, troops: 4 } },
    orders: { [YOU]: [move("ur", "samos", 9)], [CAL]: [move("miletus", "samos", 6)] },
    caption: (x) => `Three armies, 9, 6, and 4. You win and lose 6, the next strongest, so ${left(x, "samos")} are left`,
  },
  support: {
    at: { ur: { who: YOU, troops: 8 }, elea: { who: YOU, troops: 6 }, samos: { who: BO, troops: 10 } },
    orders: { [YOU]: [move("ur", "samos", 8), back("elea", "samos", 6, YOU)] },
    caption: (x) => `8 attack with 6 behind them, so 14 beats 10. The attackers keep 1, and the supporters lose nothing: ${left(x, "elea")} still in Lucania`,
  },
  cut: {
    at: { ur: { who: YOU, troops: 8 }, elea: { who: YOU, troops: 6 }, samos: { who: BO, troops: 11 } },
    orders: { [YOU]: [move("ur", "samos", 8), back("elea", "samos", 6, YOU)], [BO]: [move("samos", "elea", 1)] },
    caption: (x) => `Bo sends 1 into Lucania, which cuts its support. Now 8 attack 10 alone, and Bo holds Ionia with ${left(x, "samos")}`,
  },
  standoff: {
    at: { ur: { who: YOU, troops: 6 }, miletus: { who: CAL, troops: 6 }, samos: { who: BO, troops: 3 } },
    orders: { [YOU]: [move("ur", "samos", 6)], [CAL]: [move("miletus", "samos", 6)] },
    caption: (x) => `You and Cal tie at 6, so both go home unharmed and Bo keeps Ionia with all ${left(x, "samos")}`,
  },
  border: {
    at: { ur: { who: YOU, troops: 9 }, samos: { who: BO, troops: 4 } },
    orders: { [YOU]: [move("ur", "samos", 9)], [BO]: [move("samos", "ur", 4)] },
    caption: (x) => `9 and 4 meet on the border. Your army carries on with ${left(x, "samos")} and takes Ionia`,
  },
  bombard: {
    at: { ur: { who: YOU, troops: 9 }, elea: { who: YOU, troops: 9 }, samos: { who: BO, troops: 10 } },
    orders: { [YOU]: [{ kind: "bombard", from: "elea", to: "samos", troops: 9 }, move("ur", "samos", 9)] },
    set: (s) => void (s.players[YOU]!.techs = ["Cannon"]),
    caption: (x) => `9 bombard and destroy 3. That leaves 7 against your 9, so you take Ionia with ${left(x, "samos")}`,
  },
  cityState: {
    at: { ur: { who: YOU, troops: 9, city: true }, fez: { who: null, troops: 12, city: true } },
    orders: { [YOU]: [move("ur", "fez", 9), place("ur", 4)] },
    set: (s) => void (s.players[YOU]!.reserve = 4),
    caption: (x) => `9 attack 12 and lose. Fez has ${left(x, "fez")} left, and strikes back next turn with half of them`,
  },
  fort: {
    at: { ur: { who: YOU, troops: 8, city: true, fort: true }, samos: { who: BO, troops: 11 } },
    orders: { [BO]: [move("samos", "ur", 11)] },
    caption: (x) => `8 in a fort fight as 12, so Bo's 11 fail. You have ${left(x, "ur")} left`,
  },
  colony: {
    at: { elea: { who: YOU, troops: 5, city: true }, fez: { who: YOU, troops: 3 }, miletus: { who: BO, troops: 4 } },
    orders: { [YOU]: [{ kind: "colony", at: "fez" }] },
    set: (s) => {
      s.players[YOU]!.techs = ["Navigation", "Colonies"];
      s.players[YOU]!.reserve = 10;
    },
    caption: () => "Maghreb touches Sumer, Ionia, and Caria, and none of them is a city, so it can become one",
  },
  sea: {
    at: { fez: { who: YOU, troops: 8 }, kyoto: { who: BO, troops: 3, city: true } },
    orders: { [YOU]: [move("fez", "kyoto", 8)] },
    set: (s) => void (s.players[YOU]!.techs = ["Navigation"]),
    sea: true,
    caption: (x) => `With Navigation, Maghreb borders Kyoto across the sea, and 8 land to beat 3 with ${left(x, "kyoto")} left`,
  },
  threats: {
    at: { ur: { who: YOU, troops: 5, city: true }, elea: { who: YOU, troops: 9, city: true }, samos: { who: BO, troops: 7 }, fez: { who: CAL, troops: 4 } },
    threats: true,
    still: true,
    caption: (x) => `Bo could bring ${x.threats.ur} to either city. That beats the 5 in Ur, but not the 9 in Elea`,
  },
  betrayal: {
    at: { ur: { who: YOU, troops: 14 }, samos: { who: BO, troops: 8 } },
    orders: { [YOU]: [{ kind: "break", who: BO }, move("ur", "samos", 14)] },
    set: (s) => void s.alliances.push({ seats: [YOU, BO], stakes: [4, 4], infamy: 3, ends: null, ending: false }),
    caption: (x) => `You break with Bo and attack in the same turn. Bo's 8 fight as 12, so you win with ${left(x, "samos")} left instead of 6`,
  },
  forecast: {
    at: { ur: { who: YOU, troops: 12, city: true }, samos: { who: CAL, troops: 5 }, miletus: { who: CAL, troops: 9 }, elea: { who: BO, troops: 6 } },
    orders: { [YOU]: [move("ur", "samos", 12)] },
    still: true,
    caption: () => "You order all 12 troops in Ur into Ionia",
  },
} satisfies Record<string, Scene>;
export type SceneId = keyof typeof SCENES;

export function play(id: SceneId): Played {
  const scene: Scene = SCENES[id];
  const has = (pick: "city" | "home" | "fort") => Object.keys(REGIONS).filter((r) => scene.at[r]?.[pick]);
  const regions = Object.keys(REGIONS);
  const map: GameMap = {
    id: "manual",
    version: "1",
    names: Object.fromEntries(regions.map((r) => [r, nameIn(id, r)])),
    near: NEAR,
    sea: SEA,
    cities: has("city"),
    starts: regions,
  };
  // Players with no home in the scene get one of the regions nobody else has as theirs, which isn't drawn.
  const homes = NAMES.map((_, seat) => has("home").find((r) => scene.at[r]!.who === seat));
  const spare = regions.filter((r) => !homes.includes(r) && !(scene.at[r]?.troops && scene.at[r]!.who !== null)).concat(regions);
  for (const seat of NAMES.keys()) homes[seat] ??= spare.find((r) => !homes.includes(r))!;
  const before = newGame(map, NAMES, homes as Region[]);
  for (const r of regions) {
    before.owner[r] = scene.at[r]?.who ?? null;
    before.troops[r] = scene.at[r]?.troops ?? 0;
    if (before.owner[r] === null) delete before.heldSince[r];
    else before.heldSince[r] = 0;
  }
  before.forts = has("fort");
  scene.set?.(before);
  const orders = scene.orders ?? {};
  for (const [seat, list] of Object.entries(orders)) {
    const why = checkOrders(before, Number(seat), list!).find((w) => w !== null);
    if (why) throw new Error(`Manual scene ${id}: ${why}`);
  }
  const mine = scene.threats ? before.cities.filter((c) => before.owner[c] === YOU) : [];
  return {
    before,
    after: resolve(before, { [YOU]: [], [BO]: [], [CAL]: [], ...orders }).state,
    orders,
    sea: !!scene.sea,
    still: !!scene.still,
    threats: Object.fromEntries(mine.map((c) => [c, threat(before, YOU, c).troops])),
    forecast: (at) => forecast(before, YOU, orders[YOU] ?? [], at)!,
  };
}

export const caption = (id: SceneId, x: Played): string => (SCENES[id] as Scene).caption(x);

/** The forecast for a scene's attack, in the words the order sheet uses (docs/change-of-state.md §7.3). */
export function forecastLines(x: Played): [string, string][] {
  const order = x.orders[YOU]!.find((o) => o.kind === "move")!;
  const f = x.forecast(order.to);
  const name = (r: Region) => x.before.map.names[r]!;
  const says = (o: { outcome: string; left: number; yours: boolean }, holder: string) =>
    o.yours ? `You take ${name(order.to)}, ${o.left} left` : o.outcome === "standoff" ? "Standoff" : `${holder} holds, ${o.left} left`;
  const holder = NAMES[x.before.owner[order.to]!]!;
  return [
    ["If nobody else acts", says(f.quiet, holder)],
    ...(f.worst ? [[`If ${NAMES[f.worst.by]} backs ${name(order.to)}`, says(f.worst, holder)] as [string, string]] : []),
    ...f.open.map((o): [string, string] => [`${name(o.at)} is left ${o.troops ? `with ${o.troops}` : "empty"}`, `${NAMES[o.by]} can bring ${o.brings}`]),
  ];
}
