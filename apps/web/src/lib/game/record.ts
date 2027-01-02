/** What a finished game's record says: its awards, and who held how many cities (docs/change-of-state.md §10.3). */
import { nameOf, type GameEvent, type GameState, type Seat } from "@intellectify/game";
import { plural, type TurnLog } from "./view";

export interface Award {
  seat: Seat;
  name: string;
  /** The figure it's for, in title case. */
  detail: string;
}

/** How a player did on the game's questions. */
export interface Answers {
  asked: number;
  right: number;
  /** Right answers at tier 4. */
  hard: number;
}

interface Kind {
  name: string;
  /** Each player's count, highest wins. Nobody wins with none. */
  counts: number[];
  detail: (n: number, q: Seat) => string;
}

const sum = (list: number[]): number => list.reduce((a, b) => a + b, 0);

/**
 * One award a player: the first below that they lead. Tied players share it, unless it's everyone.
 * The names come from history, and the figure says what each is for.
 */
export function awards(log: TurnLog[], answers: Answers[]): Award[] {
  const end = log.at(-1)!.after;
  const seats = answers.map((_, q) => q);
  const events = <K extends GameEvent["kind"]>(kind: K) => log.flatMap((t) => t.events.flatMap((e) => (e.kind === kind ? [{ t, e: e as Extract<GameEvent, { kind: K }> }] : [])));
  const battles = events("battle");
  /** Counts of something, by player. */
  const tally = <T>(list: T[], f: (x: T, q: Seat) => number | boolean) => seats.map((q) => sum(list.map((x) => Number(f(x, q)))));
  const highest = (f: (t: TurnLog, q: Seat) => number) => seats.map((q) => Math.max(0, ...log.map((t) => f(t, q))));
  const orders = (f: (o: TurnLog["orders"][number][number]) => number) => seats.map((q) => sum(log.flatMap((t) => (t.orders[q] ?? []).map(f))));
  const taken = battles.filter(({ e }) => e.outcome === "taken");
  const heldOff = battles.filter(({ e }) => e.outcome === "held" && e.holder !== null);
  const isCity = ({ t, e }: (typeof battles)[number]) => t.before.cities.includes(e.at);
  const lost = tally(log, (t, q) => t.before.cities.filter((c) => t.before.owner[c] === q && t.after.owner[c] !== q).length);
  const count = (one: string, many = `${one}s`) => (n: number) => `${n} ${n === 1 ? one : many}`;
  /** The longest anyone held a city that wasn't their home, and which. */
  const reigns = seats.map((q) => {
    let best = { turns: 0, city: "" };
    for (const c of end.cities) {
      if (c === end.players[q]!.home) continue;
      let run = 0;
      for (const t of log) {
        run = t.after.owner[c] === q ? run + 1 : 0;
        if (run > best.turns) best = { turns: run, city: nameOf(end, c) };
      }
    }
    return best;
  });
  /** Their best defense against more troops than they had. */
  const stands = seats.map((q) =>
    heldOff.filter(({ e }) => e.holder === q).map(({ e }) => ({ had: e.garrison.troops, against: sum(e.attackers.map((a) => a.troops)) })).sort((a, b) => b.against - b.had - (a.against - a.had))[0],
  );

  const kinds: Kind[] = [
    { name: "Napoleonic Conqueror", counts: tally(taken.filter(isCity), ({ e }, q) => e.winner === q), detail: count("City Taken", "Cities Taken") },
    { name: "Machiavellian Ruler", counts: tally(events("broke"), ({ e }, q) => e.seat === q), detail: count("Alliance Broken", "Alliances Broken") },
    { name: "Virtuoso", counts: answers.map((a) => (a.asked ? a.right / a.asked : 0)), detail: (n) => `${Math.round(100 * n)}% Accuracy` },
    { name: "Newtonian Genius", counts: tally(events("revolution"), ({ e }, q) => e.seat === q), detail: () => "Scientific Revolution" },
    { name: "Visigoth Raider", counts: tally(taken, ({ t, e }, q) => e.winner === q && t.before.players.some((p, i) => i !== q && p.home === e.at && e.holder === i)), detail: count("Home City Sacked", "Home Cities Sacked") },
    { name: "Warwick the Kingmaker", counts: tally(events("support"), ({ e }, q) => (e.seat === q && e.who !== q ? e.troops : 0)), detail: count("Troop Backing Others", "Troops Backing Others") },
    { name: "Byzantine Defender", counts: tally(heldOff.filter(isCity), ({ e }, q) => e.holder === q), detail: count("Siege Held Off", "Sieges Held Off") },
    { name: "Archimedean Solver", counts: answers.map((a) => a.hard), detail: count("Tier 4 Question Right", "Tier 4 Questions Right") },
    { name: "Westphalian Diplomat", counts: tally(events("ended"), ({ e }, q) => e.seats.includes(q)), detail: count("Alliance Kept", "Alliances Kept") },
    { name: "Spartan Defender", counts: stands.map((s) => (s ? s.against - s.had : 0)), detail: (_, q) => `Held ${stands[q]!.had} Against ${stands[q]!.against}` },
    { name: "Bourbon Restorer", counts: tally(taken.filter(isCity), ({ t, e }, q) => e.winner === q && log.some((x) => x.turn < t.turn && x.before.owner[e.at] === q)), detail: count("City Retaken", "Cities Retaken") },
    { name: "Mongol Khan", counts: highest((t, q) => Object.values(t.after.owner).filter((o) => o === q).length), detail: count("Region at Once", "Regions at Once") },
    { name: "Vauban's Apprentice", counts: tally(events("fort"), ({ e }, q) => e.seat === q), detail: count("Fort Built", "Forts Built") },
    { name: "Phoenician Founder", counts: tally(events("colony"), ({ e }, q) => e.seat === q), detail: count("Colony Founded", "Colonies Founded") },
    { name: "Ottoman Gunner", counts: tally(events("bombarded"), ({ e }, q) => (e.seat === q ? e.troops : 0)), detail: count("Troop Bombarding", "Troops Bombarding") },
    { name: "Medici Patron", counts: end.players.map((p) => p.techs.length), detail: count("Tech") },
    { name: "Malian Benefactor", counts: tally(events("gift"), ({ e }, q) => (e.from === q ? e.troops : 0)), detail: count("Troop Given Away", "Troops Given Away") },
    { name: "Egyptian Pharaoh", counts: reigns.map((r) => r.turns), detail: (n, q) => `${plural(n, "Turn")} Holding ${reigns[q]!.city}` },
    { name: "Persian Commander", counts: seats.map((q) => Math.max(0, ...battles.flatMap(({ e }) => e.attackers.filter((a) => a.seat === q).map((a) => a.troops)))), detail: (n) => `${n} Troops in One Attack` },
    { name: "Hanseatic Merchant", counts: tally(events("income"), ({ e }, q) => (e.seat === q ? e.amount : 0)), detail: (n) => `${n} Income from Cities` },
    { name: "Alexandrian Scholar", counts: answers.map((a) => a.right), detail: count("Question Right", "Questions Right") },
    { name: "Betrayed Caesar", counts: tally(events("broke"), ({ e }, q) => e.with === q), detail: count("Ally Turned", "Allies Turned") },
    { name: "Hundred Years' Warrior", counts: tally(battles.filter(({ e }) => e.holder !== null), ({ e }, q) => e.holder === q || e.attackers.some((a) => a.seat === q)), detail: count("Battle") },
    { name: "Pyrrhic Victor", counts: tally(battles, ({ e }, q) => (e.winner === q ? Math.max(0, (e.holder === q ? e.garrison.troops : (e.attackers.find((a) => a.seat === q)?.troops ?? 0)) - e.left) : 0)), detail: (n) => `${n} Troops Lost in Victory` },
    { name: "Trojan Exile", counts: tally(log, (t, q) => t.after.players[q]!.out === null && t.after.owner[end.players[q]!.home] !== q), detail: (n) => `${plural(n, "Turn")} Without a Home` },
    { name: "Parthian Rider", counts: orders((o) => Number(o.kind === "move")), detail: count("Move") },
    { name: "Prussian Drillmaster", counts: orders((o) => (o.kind === "place" ? o.troops : 0)), detail: (n) => `${n} Troops Placed` },
    { name: "Fabian Strategist", counts: highest((t, q) => t.after.players[q]!.reserve), detail: (n) => `${n} Troops in Reserve` },
    { name: "Venetian Doge", counts: lost.map((n) => Number(n === 0)), detail: () => "No City Lost" },
  ];
  return seats.map((q) => {
    const kind = kinds.find(({ counts }) => {
      const top = Math.max(...counts);
      return top > 0 && counts[q] === top && counts.some((n) => n < top);
    });
    if (kind) return { seat: q, name: kind.name, detail: kind.detail(kind.counts[q]!, q) };
    const out = end.players[q]!.out;
    return out === null ? { seat: q, name: "Stoic Philosopher", detail: `Lasted ${plural(log.length, "Turn")}` } : { seat: q, name: "Last of the Romans", detail: `Held Out ${plural(out + 1, "Turn")}` };
  });
}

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
