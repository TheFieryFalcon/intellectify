import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  answerOffer, answerQuestion, checkOrders, isPlaying, newGame, offerAlliance, offerEnd, openQuestion, resolve, RULES, scienceCities, score, seats,
  TECHS, techCost, techNeeds, type GameState, type Order, type Outcome, type Pays, type Region, type Seat, type Tech, type Tier,
} from "../src/index.js";

// Whole games from the Python prototype (scripts/frontline_fixture.py), replayed here turn by turn.

type Compact = [string, ...(string | number)[]];
interface Turn {
  answers: Record<string, [Tier, Pays, boolean][]>;
  orders: Record<string, Compact[]>;
  deals: [Seat, Seat, number | null, number, number][];
  ends: [Seat, Seat][];
  after: Record<string, unknown>;
}
interface Game {
  players: number;
  seed: number;
  near: Record<Region, Region[]>;
  sea: Record<Region, Region[]>;
  cities: Region[];
  homes: Region[];
  turns: Turn[];
  result: { how: string; winner: Seat };
}
interface Fixture {
  rules: {
    points: [number, number, number];
    pay: Record<Tier, number>;
    questions: number;
    techs: Record<Tech, [number, Tech | null]>;
    fort: number;
    colony: [number, number];
    gift: number;
    betrayal: [number, number];
    science: Record<string, [number, number]>;
    alerts: number[];
    fallenFalls: number;
    cityState: [number, number, number, number];
  };
  games: Game[];
}
const fixture = JSON.parse(readFileSync(new URL("./parity.json", import.meta.url), "utf8")) as Fixture;

function toOrder([kind, a, b, c, d]: Compact): Order {
  const [s, t] = [a as string, b as string];
  switch (kind) {
    case "place": return { kind, at: s, troops: b as number };
    case "move": return { kind, from: s, to: t, troops: c as number };
    case "support": return { kind, from: s, to: t, troops: c as number, who: d as Seat };
    case "bombard": return { kind, from: s, to: t, troops: c as number };
    case "fort": return { kind, at: s };
    case "colony": return { kind, at: s };
    case "gift": return { kind, who: a as Seat, troops: b as number };
    case "tech": return { kind, tech: a as Tech };
    case "break": return { kind, who: a as Seat };
    case "income": return { kind, pays: a as Pays };
  }
  throw new Error(`Unknown order ${kind}`);
}

const must = (o: Outcome): GameState => {
  if (!o.ok) throw new Error(o.why);
  return o.state;
};

/** The same summary the prototype writes after each turn. */
function digest(s: GameState): Record<string, unknown> {
  const regions = Object.keys(s.owner).sort();
  return {
    owner: regions.map((r) => s.owner[r] ?? ".").join(""),
    troops: regions.map((r) => s.troops[r]),
    reserve: s.players.map((p) => p.reserve),
    insight: s.players.map((p) => p.insight),
    techs: s.players.map((p) => p.techs.length),
    alert: s.players.map((p) => p.alert),
    out: s.players.map((p) => p.out),
    score: seats(s).map((i) => score(s, i)),
    cities: s.cities.length,
    forts: [...s.forts].sort(),
    strikes: s.strikes,
    allies: s.alliances.map((a) => [...a.seats].sort((x, y) => x - y)).sort((x, y) => x[0]! - y[0]! || x[1]! - y[1]!),
  };
}

describe("the same rules as the prototype", () => {
  it("has the same numbers", () => {
    const r = fixture.rules;
    expect([RULES.points.city, RULES.points.region, RULES.betrayal.pointsPerTurnLeft]).toEqual(r.points);
    expect(RULES.pay).toEqual(r.pay);
    expect(RULES.questionsPerTurn).toBe(r.questions);
    expect([RULES.fort.cost, RULES.giftCap, RULES.fallenCityFalls]).toEqual([r.fort, r.gift, r.fallenFalls]);
    expect([RULES.colony.cost, RULES.colony.max]).toEqual(r.colony);
    expect([RULES.betrayal.breakTurnPercent, RULES.betrayal.infamyPercent]).toEqual(r.betrayal);
    expect([...RULES.scienceAlerts]).toEqual(r.alerts);
    const c = RULES.cityState;
    expect([c.start, c.perFall, c.max, c.armUp]).toEqual(r.cityState);
    for (const t of TECHS) expect([t, techCost(t, { scienceCost: r.techs[t][0] }), techNeeds(t)]).toEqual([t, ...r.techs[t]]);
    for (const [n, x] of Object.entries(r.science)) expect(scienceCities(Number(n))).toBe(x[1]);
  });

  it("covers every kind of win but last, and every order", () => {
    expect([...new Set(fixture.games.map((g) => g.result.how))].sort()).toEqual(["fallen", "outright", "science", "score"]);
    const orders = new Set(fixture.games.flatMap((g) => g.turns.flatMap((t) => Object.values(t.orders).flat().map((o) => o[0]))));
    expect([...orders].sort()).toEqual(["bombard", "break", "colony", "fort", "gift", "income", "move", "place", "support", "tech"]);
  });

  for (const g of fixture.games)
    it(`plays ${g.players} players, seed ${g.seed} (${g.result.how}) the same way`, () => {
      const names = Object.fromEntries(Object.keys(g.near).map((r) => [r, r]));
      const map = { id: "grid", version: "1", names, near: g.near, sea: g.sea, cities: g.cities, starts: g.homes, scienceCost: fixture.rules.science[g.players]![0] };
      let s = newGame(map, [..."ABCDEFG".slice(0, g.players)], g.homes);
      g.turns.forEach((t, n) => {
        for (const [i, answers] of Object.entries(t.answers))
          for (const [tier, pays, right] of answers) s = must(answerQuestion(must(openQuestion(s, Number(i), tier, pays)), Number(i), right));
        const orders: Record<Seat, Order[]> = Object.fromEntries(Object.entries(t.orders).map(([i, list]) => [i, list.map(toOrder)]));
        for (const [i, list] of Object.entries(orders)) {
          const why = checkOrders(s, Number(i), list);
          expect(why.map((w, k) => w && `turn ${n}, seat ${i}: ${JSON.stringify(list[k])}: ${w}`).filter(Boolean)).toEqual([]);
        }
        for (const [a, b, turns, stake, infamy] of t.deals) {
          s = must(offerAlliance(s, a, b, { turns, stake, infamy }, orders[a]));
          s = must(answerOffer(s, b, a, "ally", true, orders[b]));
        }
        for (const [a, b] of t.ends) s = must(answerOffer(must(offerEnd(s, a, b)), b, a, "end", true));
        s = resolve(s, orders).state;
        expect({ turn: n, ...digest(s) }).toEqual({ turn: n, ...t.after });
      });
      expect(s.result?.how).toBe(g.result.how);
      expect(s.result?.winners).toContain(g.result.winner);
      expect(seats(s).every((i) => s.players[i]!.out !== null || isPlaying(s, i))).toBe(true);
    });
});
