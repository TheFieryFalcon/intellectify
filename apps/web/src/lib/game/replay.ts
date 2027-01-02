/** A played turn cut into the steps its replay shows (docs/change-of-state.md §10.1). */
import { nameOf, season, type GameEvent, type GameState, type Region, type Seat } from "@intellectify/game";
import { eventLine, type TurnLog } from "./view";

export interface ReplayStep {
  title: string;
  lines: string[];
  /** The position to draw, and whether the orders are on it. */
  state: GameState;
  arrows: boolean;
  focus: Region | null;
  /** Shown full screen to the player it was broken with. */
  broken?: Extract<GameEvent, { kind: "broke" }>;
  ms: number;
}
type Battle = Extract<GameEvent, { kind: "battle" }>;
const MOST_ALONE = 6;
const size = (b: Battle): number => b.garrison.troops + b.garrison.support + b.attackers.reduce((n, a) => n + a.troops + a.support, 0);

export function battleLine(s: GameState, b: Battle): string {
  const who = (q: Seat | null) => (q === null ? (s.cities.includes(b.at) ? "City-state" : "Neutral") : s.players[q]!.name);
  const sum = (n: number, back: number) => (back ? `${n} + ${back}` : `${n}`);
  const sides = b.attackers.map((a) => `${who(a.seat)} ${sum(a.troops, a.support)}`);
  if (b.garrison.troops) sides.push(`${who(b.holder)} ${sum(b.garrison.troops, b.garrison.support)}`);
  const place = nameOf(s, b.at);
  const end = b.outcome === "taken" ? `${who(b.winner)} takes ${place}, ${b.left} left` : b.outcome === "standoff" ? `Standoff in ${place}` : `${who(b.holder)} holds ${place}, ${b.left} left`;
  // Nobody was there to fight.
  return sides.length > 1 ? `${sides.join(", ")}: ${end}` : end;
}

export function replaySteps(t: TurnLog, you: Seat | null): ReplayStep[] {
  const out: ReplayStep[] = [];
  const s = t.after;
  const pick = (kinds: GameEvent["kind"][]) => t.events.filter((e) => kinds.includes(e.kind));
  const lines = (kinds: GameEvent["kind"][]) => pick(kinds).map((e) => eventLine(s, e)).filter((l): l is string => l !== null);

  const broken = pick(["broke"]) as Extract<GameEvent, { kind: "broke" }>[];
  for (const b of broken.filter((x) => x.with === you)) out.push({ title: "Alliance broken", lines: [eventLine(s, b)!], state: t.before, arrows: false, focus: null, broken: b, ms: 3200 });
  const talks = lines(["allied", "ended", "broke"]);
  if (talks.length) out.push({ title: "Alliances", lines: talks, state: t.before, arrows: false, focus: null, ms: 2600 });

  out.push({ title: "Orders", lines: [], state: t.before, arrows: true, focus: null, ms: 3500 });

  const battles = (pick(["battle"]) as Battle[]).sort((a, b) => size(a) - size(b));
  const yours = battles.filter((b) => you !== null && (b.holder === you || b.attackers.some((a) => a.seat === you)));
  const rest = battles.filter((b) => !yours.includes(b));
  const alone = [...yours.slice(-MOST_ALONE), ...rest.slice(-Math.max(0, MOST_ALONE - yours.length) || rest.length)].slice(0, MOST_ALONE);
  const together = battles.filter((b) => !alone.includes(b));
  // The map takes each result as its battle is shown.
  const now: GameState = structuredClone(t.before);
  const settle = (r: Region) => {
    now.owner[r] = t.after.owner[r]!;
    now.troops[r] = t.after.troops[r]!;
  };
  const moved = new Set(t.orders.flatMap((l) => l.flatMap((o) => (o.kind === "move" ? [o.from, o.to] : []))));
  for (const r of moved) if (!battles.some((b) => b.at === r)) settle(r);
  for (const b of alone) {
    settle(b.at);
    out.push({ title: nameOf(t.before, b.at), lines: [battleLine(t.before, b)], state: structuredClone(now), arrows: false, focus: b.at, ms: 2400 });
  }
  if (together.length) out.push({ title: "Other battles", lines: together.map((b) => battleLine(t.before, b)), state: t.after, arrows: false, focus: null, ms: 2600 });

  const strikes = lines(["struck", "willStrike", "armUp"]);
  if (strikes.length) out.push({ title: "City-states", lines: strikes, state: t.after, arrows: false, focus: null, ms: 2400 });
  const income = lines(["income"]);
  if (income.length) out.push({ title: `${season(t.turn)} income`, lines: income, state: t.after, arrows: false, focus: null, ms: 2600 });
  const news = lines(["sacked", "tech", "alert", "revolution", "scienceWaits", "scienceFell", "fallenHeld", "gift", "fort", "colony", "skipped", "bot", "out"]);
  if (news.length) out.push({ title: "News", lines: news, state: t.after, arrows: false, focus: null, ms: 3000 });
  return out;
}
