import { describe, expect, it } from "vitest";
import {
  alliance, answerOffer, answerQuestion, botOrders, canVoteOut, checkOrders, endSupply, eventsFor, forecast, freeTroops, hexBorders, hexCorners, leave, likelySlips, mapProblems,
  newGame, offerAlliance, offerEnd, openQuestion, resolve, season, targets, threat, viewFor, winWarnings,
  type GameMap, type GameState, type Order, type Outcome, type Region, type Seat, type Tech,
} from "../src/index.js";

// A chain of regions with a spur, and a sea crossing:
//   ur - samos - elea - toledo - fez - vienna        kyoto hangs off samos; ur ~ vienna across the sea
const LINKS: [Region, Region][] = [["ur", "samos"], ["samos", "elea"], ["elea", "toledo"], ["toledo", "fez"], ["fez", "vienna"], ["samos", "kyoto"]];
const REGIONS = ["ur", "samos", "elea", "toledo", "fez", "vienna", "kyoto"];
const near = Object.fromEntries(REGIONS.map((r) => [r, LINKS.flatMap(([a, b]) => (a === r ? [b] : b === r ? [a] : []))]));
const MAP: GameMap = {
  id: "test",
  version: "1.0",
  names: { ur: "Ur", samos: "Samos", elea: "Elea", toledo: "Toledo", fez: "Fez", vienna: "Vienna", kyoto: "Kyoto" },
  near,
  sea: { ur: ["vienna"], vienna: ["ur"] },
  scienceCost: 260,
  cities: ["ur", "elea", "vienna", "kyoto", "toledo"],
  starts: ["ur", "elea", "vienna"],
};
const [A, B, C] = [0, 1, 2];

/** Ann in Ur, Bo in Elea, Cy in Vienna, then whatever the test needs. */
function game(set: { own?: Record<Region, [Seat | null, number]>; techs?: Partial<Record<Seat, Tech[]>>; turn?: number; reserve?: number[]; insight?: number[] } = {}): GameState {
  const s = newGame(MAP, ["Ann", "Bo", "Cy"], ["ur", "elea", "vienna"]);
  for (const [r, [o, n]] of Object.entries(set.own ?? {})) {
    s.owner[r] = o;
    s.troops[r] = n;
    if (o !== null) s.heldSince[r] ??= 0;
  }
  s.turn = set.turn ?? 0;
  s.players.forEach((p, i) => {
    p.techs = [...(set.techs?.[i] ?? [])];
    p.reserve = p.shownReserve = set.reserve?.[i] ?? 0;
    p.insight = set.insight?.[i] ?? 0;
  });
  return s;
}
const must = (o: Outcome): GameState => {
  if (!o.ok) throw new Error(o.why);
  return o.state;
};
const move = (from: Region, to: Region, troops: number): Order => ({ kind: "move", from, to, troops });
const play = (s: GameState, a: Order[] = [], b: Order[] = [], c: Order[] = []) => resolve(s, { [A]: a, [B]: b, [C]: c });
const allied = (s: GameState, infamy = 3): GameState => {
  s.alliances.push({ seats: [A, B], stakes: [4, 2], infamy, ends: null, ending: false });
  return s;
};

describe("turns", () => {
  it("names the season", () => expect([season(0), season(1), season(34)]).toEqual(["Year 1 Spring", "Year 1 Fall", "Year 18 Spring"]));

  it("never depends on who submitted first, or on the order battles are played", () => {
    // Ann's 10 stand off in Samos while Cy walks into the Ur they left.
    const s = game({ own: { ur: [A, 10], samos: [B, 10], vienna: [C, 4] }, techs: { [C]: ["Navigation"] } });
    const orders = { [A]: [move("ur", "samos", 10)], [C]: [move("vienna", "ur", 4)] };
    const one = resolve(s, { [A]: orders[A]!, [B]: [], [C]: orders[C]! });
    const two = resolve(s, { [C]: orders[C]!, [B]: [], [A]: orders[A]! });
    expect(one).toEqual(two);
    expect([one.state.owner.ur, one.state.troops.ur]).toEqual([C, 4]);
    expect(one.state.players[A]!.reserve).toBe(10); // nowhere to go back to
    expect(one.events).toContainEqual({ kind: "returned", seat: A, from: "ur", troops: 10 });
  });

  it("doesn't change the state it's given", () => {
    const s = game({ own: { ur: [A, 10] } });
    const before = structuredClone(s);
    play(s, [move("ur", "samos", 4)]);
    expect(s).toEqual(before);
  });

  it("drops orders that can't work and holds a skipped player's troops", () => {
    const { state, orders, events } = resolve(game({ own: { ur: [A, 10] } }), { [A]: [move("ur", "toledo", 3), move("ur", "samos", 2)], [B]: [] });
    expect(orders[A]).toEqual([move("ur", "samos", 2)]);
    expect(state.players.map((p) => p.missed)).toEqual([0, 0, 1]);
    expect(events).toContainEqual({ kind: "skipped", seat: C, missed: 1 });
  });
});

describe("battles", () => {
  const outcome = (s: GameState, ...o: Order[][]) => {
    const { state } = play(s, ...o);
    return [state.owner.samos, state.troops.samos];
  };
  it("loses as many as the next strongest had, and keeps 1", () => {
    expect(outcome(game({ own: { ur: [A, 12], samos: [B, 5] } }), [move("ur", "samos", 12)])).toEqual([A, 7]);
    expect(outcome(game({ own: { ur: [A, 12], samos: [B, 11] } }), [move("ur", "samos", 12)])).toEqual([A, 1]);
  });
  it("is a standoff on a tie", () => {
    const { state } = play(game({ own: { ur: [A, 5], samos: [B, 5] } }), [move("ur", "samos", 5)]);
    expect([state.owner.samos, state.troops.samos, state.troops.ur]).toEqual([B, 5, 5]);
  });
  it("counts support, and cuts it when the supporter is attacked", () => {
    const s = game({ own: { ur: [A, 6], samos: [B, 8], kyoto: [C, 4], elea: [B, 3] } });
    const support: Order = { kind: "support", from: "kyoto", to: "samos", troops: 4, who: A };
    expect(outcome(s, [move("ur", "samos", 6)], [], [support])).toEqual([A, 1]);
    expect(outcome(s, [move("ur", "samos", 6)], [move("samos", "kyoto", 1)], [support])).toEqual([B, 1]);
  });
  it("counts forts 1.5 times", () => {
    const s = game({ own: { samos: [A, 14], elea: [B, 10] } });
    s.forts.push("elea");
    expect(play(s, [move("samos", "elea", 14)]).state).toMatchObject({ owner: { elea: B }, troops: { elea: 1 } });
  });
  it("makes a city-state strike back, and arms the others when one falls", () => {
    const hit = play(game({ own: { samos: [A, 5] } }), [move("samos", "kyoto", 5)]);
    expect(hit.events).toContainEqual({ kind: "willStrike", from: "kyoto", seat: A });
    expect(hit.state.troops.kyoto).toBe(7);
    const next = play(hit.state);
    expect(next.events).toContainEqual({ kind: "struck", from: "kyoto", at: "samos", seat: A, lost: 0, fell: true });
    const took = play(game({ own: { samos: [A, 20] } }), [move("samos", "kyoto", 20)]);
    expect([took.state.owner.kyoto, took.state.troops.toledo]).toEqual([A, 15]);
  });
});

describe("orders", () => {
  it("says why an order can't work", () => {
    const s = allied(game({ own: { ur: [A, 4], samos: [A, 4] }, reserve: [3, 0, 0] }));
    const why = checkOrders(s, A, [
      move("samos", "elea", 2), move("ur", "toledo", 1), move("ur", "samos", 9), move("fez", "toledo", 1), { kind: "place", at: "ur", troops: 4 },
      { kind: "bombard", from: "samos", to: "elea", troops: 3 }, { kind: "tech", tech: "Star Forts" }, { kind: "gift", who: B, troops: 6 },
    ]);
    expect(why).toEqual(["You're allied with Bo", "Out of reach", "Only 4 troops free", "Not your region", "Only 3 in reserve", "Needs Cannon", "Needs Cannon", "At most 5 troops a turn"]);
  });
  it("lets a tech ordered this turn be used at once, wherever it is in the list", () => {
    const s = game({ own: { ur: [A, 4] }, insight: [20, 0, 0] });
    const orders: Order[] = [move("ur", "vienna", 4), { kind: "tech", tech: "Navigation" }];
    expect(checkOrders(s, A, orders)).toEqual([null, null]);
    expect(targets(s, A, orders, "ur").sort()).toEqual(["samos", "vienna"]);
    expect(play(s, orders).state.owner.vienna).toBe(A);
  });
  it("takes two techs in one turn when one needs the other, and only if both are paid for", () => {
    const two: Order[] = [{ kind: "tech", tech: "Cannon" }, { kind: "tech", tech: "Star Forts" }];
    expect(checkOrders(game({ insight: [60, 0, 0] }), A, two)).toEqual([null, null]);
    expect(checkOrders(game({ insight: [50, 0, 0] }), A, two)).toEqual([null, "Needs 10 more Insight"]);
  });
  it("counts troops already ordered away, and holds the ones placed this turn", () => {
    const s = game({ own: { ur: [A, 5] }, reserve: [9, 0, 0] });
    expect(freeTroops(s, A, [move("ur", "samos", 2), { kind: "place", at: "ur", troops: 9 }], "ur")).toBe(3);
  });
  it("founds a colony only away from other cities", () => {
    const s = game({ own: { samos: [A, 1], fez: [A, 1] }, techs: { [A]: ["Navigation", "Colonies"] }, reserve: [20, 0, 0] });
    expect(checkOrders(s, A, [{ kind: "colony", at: "samos" }])).toEqual(["Next to another city"]);
    s.cities = ["ur"];
    const { state } = play(s, [{ kind: "colony", at: "fez" }]);
    expect(state.cities).toContain("fez");
    expect([state.players[A]!.colonies, state.players[A]!.reserve]).toEqual([1, 10]);
  });
  it("points out likely slips without stopping them", () => {
    const s = game({ own: { ur: [A, 4] }, reserve: [2, 0, 0] });
    expect(likelySlips(s, A, [move("ur", "samos", 4)])).toEqual(["Your home city is empty", "2 troops still in reserve"]);
    expect(likelySlips(game({ own: { samos: [A, 4] } }), A, [{ kind: "support", from: "samos", to: "elea", troops: 2, who: A }])).toEqual([
      "You support your own attack on Elea, but none is ordered",
    ]);
  });
});

describe("Supply", () => {
  it("pays a right answer, one a turn, and keeps it from the others until the turn resolves", () => {
    const s = must(answerQuestion(must(openQuestion(game(), A, 4, "troops")), A, true));
    expect(s.players[A]).toMatchObject({ reserve: 30, shownReserve: 0, correct: 1, supply: { opened: 1, done: true } });
    expect(openQuestion(s, A, 1, "troops")).toEqual({ ok: false, why: "No question left this turn" });
    expect(viewFor(s, B).players[A]!.reserve).toBe(0);
    expect(viewFor(play(s).state, B).players[A]!.reserve).toBe(30);
  });
  it("pays nothing for a wrong answer, and still uses the question up", () => {
    const s = must(answerQuestion(must(openQuestion(game(), A, 4, "troops")), A, false));
    expect(s.players[A]).toMatchObject({ reserve: 0, insight: 0, correct: 0, supply: { opened: 1, done: true } });
  });
  it("uses a question up when it's opened, and can't go to orders past one", () => {
    const s = must(openQuestion(game(), A, 3, "insight"));
    expect(endSupply(s, A)).toEqual({ ok: false, why: "Answer the open question first" });
    expect(openQuestion(s, A, 3, "insight").ok).toBe(false);
    expect(openQuestion(must(endSupply(game(), A)), A, 1, "troops").ok).toBe(false);
  });
  it("adds half in Insight with the Printing Press, rounded down", () => {
    const s = must(answerQuestion(must(openQuestion(game({ techs: { [A]: ["Printing Press"] } }), A, 2, "troops")), A, true));
    expect([s.players[A]!.reserve, s.players[A]!.insight]).toEqual([9, 4]);
  });
});

describe("alliances", () => {
  const both = { techs: { [A]: ["Embassies"], [B]: ["Embassies"] } as Partial<Record<Seat, Tech[]>> };
  const terms = { turns: 2, stake: 5, infamy: 2 };
  it("starts when the turn resolves, and lasts the turns agreed", () => {
    let s = must(offerAlliance(game({ ...both, reserve: [8, 6, 0] }), A, B, terms));
    expect(s.players[A]!.reserve).toBe(3);
    s = must(answerOffer(s, B, A, "ally", true));
    expect(alliance(s, A, B)).toBeUndefined();
    s = play(s).state;
    expect(alliance(s, A, B)).toMatchObject({ stakes: [5, 5], ends: 2 });
    s = play(play(s).state).state;
    expect(s.alliances).toEqual([]);
    expect(s.players[A]!.reserve).toBe(8 + 2); // and the home's first Fall
  });
  it("needs Embassies, and never takes troops already ordered", () => {
    expect(offerAlliance(game(), A, B, terms)).toEqual({ ok: false, why: "Ann needs Embassies" });
    const s = game({ ...both, reserve: [8, 0, 0] });
    expect(offerAlliance(s, A, B, terms, [{ kind: "place", at: "ur", troops: 6 }])).toEqual({ ok: false, why: "Only 2 in reserve" });
  });
  it("can't be accepted with a smaller reserve than the stake, or with troops already ordered", () => {
    const short = must(offerAlliance(game({ ...both, reserve: [8, 3, 0] }), A, B, terms));
    expect(answerOffer(short, B, A, "ally", true)).toEqual({ ok: false, why: "Only 3 in reserve" });
    const s = must(offerAlliance(game({ ...both, reserve: [8, 6, 0] }), A, B, terms));
    const at = Object.keys(s.owner).find((r) => s.owner[r] === B)!;
    expect(answerOffer(s, B, A, "ally", true, [{ kind: "place", at, troops: 2 }])).toEqual({ ok: false, why: "Only 4 in reserve" });
    expect(must(answerOffer(s, B, A, "ally", true)).players[B]!.reserve).toBe(1);
  });
  it("gives the stake back when an offer is declined, replaced, or taken back", () => {
    const s = must(offerAlliance(game({ ...both, reserve: [8, 8, 0] }), A, B, terms));
    expect(must(answerOffer(s, B, A, "ally", false)).players[A]!.reserve).toBe(8);
    expect(must(answerOffer(s, A, B, "ally", false)).players[A]!.reserve).toBe(8);
    const countered = must(offerAlliance(s, B, A, { ...terms, stake: 1 }));
    expect([countered.players[A]!.reserve, countered.players[B]!.reserve, countered.proposals.length]).toEqual([8, 7, 1]);
  });
  it("breaks as a secret order, in time to attack, at a price", () => {
    const s = allied(game({ own: { samos: [A, 20], elea: [B, 10] } }));
    const orders: Order[] = [{ kind: "break", who: B }, move("samos", "elea", 20)];
    expect(checkOrders(s, A, [orders[1]!])).toEqual(["You're allied with Bo"]);
    const { state, events } = play(s, orders);
    expect([state.owner.elea, state.troops.elea]).toEqual([A, 5]); // Bo's 10 count 1.5 times
    expect(state.players[B]!.reserve).toBe(6);
    const stake = events.find((e) => e.kind === "stake");
    expect(stake).toMatchObject({ from: A, to: B, troops: 4, only: [A, B] });
    expect(eventsFor(state, events, C)).not.toContainEqual(stake);
  });
  it("swaps the stakes when both break at once", () => {
    const { state } = play(allied(game()), [{ kind: "break", who: B }], [{ kind: "break", who: A }]);
    expect(state.players.map((p) => p.reserve)).toEqual([2, 4, 0]);
    expect(state.infamy.length).toBe(2);
  });
  it("ends by agreement when the turn resolves", () => {
    const s = must(answerOffer(must(offerEnd(allied(game()), A, B)), B, A, "end", true));
    expect(s.alliances.length).toBe(1);
    const { state } = play(s);
    expect([state.alliances.length, state.players[A]!.reserve, state.infamy.length]).toEqual([0, 4, 0]);
  });
});

describe("absent players", () => {
  it("hands the seat to a bot after three skips in a row, for good", () => {
    let s = game();
    const skip = (x: GameState) => resolve(x, { [A]: [], [B]: [] });
    s = skip(skip(s).state).state;
    expect([s.players[C]!.missed, s.players[C]!.bot]).toEqual([2, null]);
    expect(play(s).state.players[C]!.missed).toBe(0);
    const { state, events } = skip(s);
    expect(state.players[C]!.bot).toBe(2);
    expect(events).toContainEqual({ kind: "bot", seat: C });
    expect(openQuestion(state, C, 1, "troops")).toEqual({ ok: false, why: "Not playing" });
  });
  it("allows a votekick only after a skipped turn", () => {
    const s = game();
    expect(canVoteOut(s, C)).toBe(false);
    const skipped = resolve(s, { [A]: [], [B]: [] }).state;
    expect([canVoteOut(skipped, C), canVoteOut(skipped, A)]).toEqual([true, false]);
    expect(canVoteOut(play(skipped).state, C)).toBe(false);
  });
  it("returns both stakes, and places the seat last", () => {
    const s = must(leave(allied(game({ own: { kyoto: [B, 3], toledo: [B, 3] } })), B));
    expect([s.alliances.length, s.players[A]!.reserve, s.players[B]!.reserve]).toEqual([0, 4, 2]);
    const over = must(leave(s, C)); // the last person left wins, whatever the score
    expect(over.result).toMatchObject({ how: "last", winners: [A], places: [1, 2, 2] });
  });
  it("defends its most threatened city and never attacks", () => {
    const s = game({ own: { fez: [A, 9], toledo: [C, 1] }, reserve: [0, 0, 12] });
    s.players[C]!.bot = 0;
    const orders = botOrders(s, C);
    expect(orders.filter((o) => o.kind !== "place" && o.kind !== "income")).toEqual([]);
    expect(orders).toContainEqual({ kind: "place", at: "vienna", troops: 7 }); // beats 9, home first
    expect(orders).toContainEqual({ kind: "place", at: "toledo", troops: 5 });
    expect(checkOrders(s, C, orders).every((w) => w === null)).toBe(true);
  });
});

describe("winning", () => {
  it("warns when a player is one capture away, and when they already have enough", () => {
    // 5 cities, so 3 win, with both rival homes.
    const s = game({ own: { toledo: [A, 3], elea: [A, 3] } });
    expect(winWarnings(s)).toEqual([{ seat: A, kind: "home" }]);
    s.owner.vienna = A;
    expect(winWarnings(s)).toEqual([{ seat: A, kind: "thisFall" }]);
    s.turn = 1;
    s.owner.fez = C;
    expect(play(s).state.result).toMatchObject({ how: "outright", winners: [A] });
  });
  it("wins by science at the next Fall, before an outright win", () => {
    const s = game({ insight: [260, 0, 0], techs: { [A]: ["Printing Press"] } });
    const done = play(s, [{ kind: "tech", tech: "Scientific Revolution" }]);
    expect(done.events).toContainEqual({ kind: "revolution", seat: A, winsTurn: 1 });
    expect(winWarnings(done.state)).toEqual([{ seat: A, kind: "science", winsTurn: 1 }]);
    expect(play(done.state).state.result).toMatchObject({ how: "science", winners: [A], places: [1, 2, 2] });
  });
  it("counts an outright win ahead of a fallen science city", () => {
    // Cy has held a fallen science city for one Fall, and Bo has 3 of the 5 cities.
    const s = game({ own: { ur: [C, 9], elea: [B, 3], vienna: [B, 3], kyoto: [B, 3], toledo: [A, 3] }, turn: 3 });
    s.fallen = [{ at: "ur", holder: C, falls: 1 }];
    expect(play(s).state.result).toMatchObject({ how: "fallen", winners: [C] }); // Bo holds one rival home only
    s.players[A]!.home = "kyoto"; // now Bo holds two
    expect(play(s).state.result).toMatchObject({ how: "outright", winners: [B] });
  });
  it("shares a place when every tie-break is level", () => {
    const s = game({ turn: 34 });
    expect(play(s).state.result).toMatchObject({ how: "score", winners: [A, B, C], places: [1, 1, 1] });
  });
  it("never lets a bot win", () => {
    const s = game({ own: { toledo: [C, 9], kyoto: [C, 9] }, turn: 34 });
    s.players[C]!.bot = 30;
    expect(play(s).state.result).toMatchObject({ winners: [A, B], places: [1, 1, 3] });
  });
  it("charges Infamy left when the game ends", () => {
    const s = allied(game({ turn: 34 }), 4);
    expect(play(s, [{ kind: "break", who: B }]).state.result!.scores).toEqual([15 - 30, 15, 15]);
  });
});

describe("forecasts", () => {
  it("shows the quiet result, the worst one rival could do, and what's left open", () => {
    const s = game({ own: { ur: [A, 12], samos: [B, 5], elea: [B, 9], vienna: [C, 6] }, techs: { [C]: ["Navigation"] } });
    expect(forecast(s, A, [move("ur", "samos", 12)], "samos")).toEqual({
      quiet: { outcome: "taken", left: 7, yours: true },
      worst: { outcome: "held", left: 2, yours: false, by: B },
      open: [{ at: "ur", troops: 0, by: C, brings: 6 }],
    });
  });
  it("counts the reserve a rival could place there, as the last turn left it", () => {
    const s = game({ own: { ur: [A, 12], samos: [B, 5], elea: [null, 0] }, reserve: [0, 8, 0] });
    s.players[B]!.reserve = 30; // earned since, and not ours to know
    expect(forecast(s, A, [move("ur", "samos", 12)], "samos")!.worst).toEqual({ outcome: "held", left: 1, yours: false, by: B });
  });
  it("has nothing to say with no attack ordered", () => expect(forecast(game(), A, [], "samos")).toBeNull());
  it("leaves allies and reserves out of threats", () => {
    const s = game({ own: { samos: [B, 9] }, reserve: [0, 50, 0] });
    expect(threat(s, A, "ur")).toEqual({ troops: 9, by: B });
    expect(threat(allied(s), A, "ur")).toEqual({ troops: 0, by: null });
  });
});

describe("what each player can see", () => {
  it("hides insight, offers, and alliance terms until the game ends", () => {
    const s = allied(game({ insight: [50, 0, 0], techs: { [A]: ["Embassies"], [C]: ["Embassies"] }, reserve: [5, 0, 0] }));
    const offered = must(offerAlliance(s, A, C, { turns: null, stake: 3, infamy: 1 }));
    const b = viewFor(offered, B);
    expect([b.players[A]!.insight, b.players[A]!.reserve, b.proposals.length]).toEqual([0, 5, 0]);
    expect(viewFor(offered, C).proposals.length).toBe(1);
    expect(viewFor(offered, C).alliances).toEqual([{ seats: [A, B], stakes: [0, 0], infamy: 0, ends: null, ending: false }]);
    expect(viewFor(offered, B).alliances[0]!.infamy).toBe(3);
    const over = must(leave(must(leave(offered, B)), C));
    expect(viewFor(over, null).players[A]!.insight).toBe(50);
  });
});

describe("maps", () => {
  it("take their borders from where the hexagon tiles are", () => {
    const near = hexBorders({ a: [0, 0], b: [2, 0], c: [1, 1], d: [4, 0], far: [7, 1] });
    expect(near).toEqual({ a: ["b", "c"], b: ["d", "c", "a"], c: ["a", "b"], d: ["b"], far: [] });
    expect(() => hexBorders({ a: [0, 0], b: [0, 0] })).toThrow("share a tile");
    expect(() => hexBorders({ a: [1, 0] })).toThrow("isn't on the grid");
    // Neighbors share exactly two corners.
    const a = hexCorners([0, 0], 10);
    const c = hexCorners([1, 1], 10);
    expect(a.filter((p) => c.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-9)).length).toBe(2);
  });
  it("accepts a sound one", () => expect(mapProblems(MAP)).toEqual([]));
  it("finds one-way borders, cut-off regions, and names too alike", () => {
    const bad: GameMap = { ...MAP, near: { ...near, ur: [], basel: [], basra: ["ur"] }, names: { ...MAP.names, basel: "Basel", basra: "Basra" }, starts: ["ur", "samos"] };
    const problems = mapProblems(bad);
    expect(problems).toContain("samos: border with ur goes one way");
    expect(problems).toContain("samos: a start must be a city");
    expect(problems).toContain("Too few starts");
    expect(problems).toContain("Basra and Basel: same first three letters");
    expect(problems.some((p) => p.startsWith("Not reachable, even by sea"))).toBe(true);
  });
});
