/** What the game's screens are given to show (docs/change-of-state.md), whether it comes from the server or a sample. */
import { alliance, isInfamous, nameOf, season, techCost, winWarnings, type GameEvent, type GameState, type Order, type Pays, type Region, type Seat, type Tech, type Terms, type Tier } from "@intellectify/game";
import type { LevelProgress } from "@intellectify/engine";

export interface Person {
  uid: string;
  name: string;
  /** Index into PLAYER_LOOKS: their color and marker shape. */
  look: number;
  level: LevelProgress;
  title: string | null;
  rating: number;
  provisional: boolean;
  banner: string;
  entrance: string;
}

/** A turn that has been played: the position before and after, and what happened. */
export interface TurnLog {
  turn: number;
  before: GameState;
  after: GameState;
  events: GameEvent[];
  orders: Order[][];
}

export interface Suggested {
  seat: Seat;
  order: Order;
}
export interface Message {
  id: number;
  from: Seat | null;
  /** The seats it was sent to, or null for the table. */
  to: Seat[] | null;
  text: string;
  orders?: Suggested[];
}

export interface Notes {
  page: string;
  rivals: Record<Seat, string>;
}

export type Supply =
  | { step: "choose" }
  | { step: "question"; tier: Tier; pays: Pays }
  | { step: "answered"; tier: Tier; pays: Pays; correct: boolean }
  | { step: "done" };

export interface GameView {
  you: Seat;
  people: Person[];
  game: GameState;
  log: TurnLog[];
  submitted: Seat[];
  /** Hours since the turn opened. */
  hours: number;
  skipVotes: Partial<Record<Seat, Seat[]>>;
  kickVotes: Partial<Record<Seat, Seat[]>>;
  typing: Seat[];
  messages: Message[];
  blocked: Seat[];
  notes: Notes;
  forecasts: boolean;
  supply: Supply;
  /** Questions nobody in this game has seen, by tier. */
  questions: Record<Tier, number>;
}

/** What the board can ask for. Each returns why it can't be done, or null. */
export interface GameActions {
  open(tier: Tier, pays: Pays): string | null;
  answer(correct: boolean): void;
  toOrders(): void;
  submit(orders: Order[]): void;
  send(to: Seat[] | null, text: string, orders: Suggested[]): void;
  offer(to: Seat, terms: Terms, orders: Order[]): string | null;
  reply(to: Seat, kind: "ally" | "end", accept: boolean, orders: Order[]): string | null;
  end(to: Seat): string | null;
  block(seat: Seat, on: boolean): void;
  note(notes: Notes): void;
  vote(kind: "skip" | "kick", seat: Seat): void;
  leave(): void;
}

// ───────────── Words ─────────────

export const TECH_EFFECTS: Record<Tech, string> = {
  Embassies: "Make alliances",
  Navigation: "Cross seas",
  Cavalry: "Cross one region of your own, then move",
  "Printing Press": "Troop answers also pay half in Insight",
  Cannon: "Bombard from next door",
  "Star Forts": "Build forts",
  Colonies: "Found cities",
  "Post Roads": "Cross any distance through your own land",
  "Scientific Revolution": "Wins at the next Fall",
};

export const listed = (names: string[]): string => (names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`);
export const plural = (n: number, what: string, many = `${what}s`): string => `${n} ${n === 1 ? what : many}`;

/** An order as the list shows it: where, what, and how many. */
export function orderLabel(s: GameState, o: Order, you: Seat): { where: string; what: string; count?: number } {
  const at = (r: Region) => nameOf(s, r);
  const who = (q: Seat) => (q === you ? "you" : s.players[q]!.name);
  switch (o.kind) {
    case "move":
      return { where: `${at(o.from)} → ${at(o.to)}`, what: "Move", count: o.troops };
    case "support":
      return { where: `${at(o.from)} → ${at(o.to)}`, what: `Support ${who(o.who)}`, count: o.troops };
    case "bombard":
      return { where: `${at(o.from)} → ${at(o.to)}`, what: "Bombard", count: o.troops };
    case "place":
      return { where: at(o.at), what: "Place", count: o.troops };
    case "fort":
      return { where: at(o.at), what: "Fort" };
    case "colony":
      return { where: at(o.at), what: "Colony" };
    case "gift":
      return { where: s.players[o.who]!.name, what: "Gift", count: o.troops };
    case "tech":
      return { where: o.tech, what: `Research, ${techCost(o.tech, s.players.length)} Insight` };
    case "break":
      return { where: s.players[o.who]!.name, what: "Break alliance" };
    case "income":
      return { where: "City income", what: o.pays === "troops" ? "Troops" : "Insight" };
  }
}

export interface Tag {
  text: string;
  tone?: "good" | "bad" | "warn";
}
/** What goes under a player's name (docs/change-of-state.md §6.2, §10.2). */
export function tagsOf(s: GameState, seat: Seat, you: Seat | null): Tag[] {
  const p = s.players[seat]!;
  if (p.bot !== null) return [{ text: "Bot" }];
  if (p.out !== null) return [{ text: `Out on turn ${p.out + 1}` }];
  const out: Tag[] = [];
  const mine = you === null ? undefined : alliance(s, you, seat);
  if (mine) out.push({ text: mine.ending ? "Ally, ending" : mine.ends === null ? "Ally" : `Ally, ${plural(mine.ends - s.turn + 1, "turn")} left`, tone: "good" });
  const others = s.alliances.filter((a) => a.seats.includes(seat) && a !== mine).map((a) => s.players[a.seats.find((q) => q !== seat)!]!.name);
  if (others.length) out.push({ text: `Allied with ${listed(others)}` });
  const until = Math.max(0, ...s.infamy.filter((i) => i.breaker === seat).map((i) => i.until));
  if (isInfamous(s, seat)) out.push({ text: `Infamous, ${plural(until - s.turn, "turn")}`, tone: "warn" });
  if (p.missed) out.push({ text: `Missed ${p.missed} of 3`, tone: "warn" });
  for (const w of winWarnings(s).filter((x) => x.seat === seat))
    out.push({
      tone: "bad",
      text: w.kind === "city" ? "1 city from winning" : w.kind === "home" ? "1 home city from winning" : w.kind === "thisFall" ? "Wins this Fall" : w.kind === "science" ? `Wins at the end of ${season(w.winsTurn)}` : "Wins next Fall if held",
    });
  if (p.alert && p.scienceTurn === null) out.push({ text: `Science ${p.alert}%`, tone: "bad" });
  return out;
}

/** What a turn's events say, as a line of text. Null for ones that are shown another way. */
export function eventLine(s: GameState, e: GameEvent): string | null {
  const who = (q: Seat | null) => (q === null ? "City-state" : s.players[q]!.name);
  const at = (r: Region) => nameOf(s, r);
  switch (e.kind) {
    case "broke": return `${who(e.seat)} broke the alliance with ${who(e.with)}`;
    case "ended": return `${who(e.seats[0])} and ${who(e.seats[1])}'s alliance ${e.ranOut ? "ran out" : "ended"}`;
    case "allied": return `${who(e.seats[0])} and ${who(e.seats[1])} are allied`;
    case "skipped": return `${who(e.seat)} missed the turn`;
    case "fort": return `${who(e.seat)} built a fort in ${at(e.at)}`;
    case "colony": return `${who(e.seat)} founded ${at(e.at)}`;
    case "struck": return `${at(e.from)} struck back at ${at(e.at)}, ${plural(e.lost, "troop")} lost`;
    case "willStrike": return `${at(e.from)} strikes back at ${who(e.seat)} next turn`;
    case "sacked": return `${who(e.seat)}'s home city fell, half their Insight lost`;
    case "armUp": return `City-states arm up, +${e.troops} each`;
    case "gift": return `${who(e.from)} gave ${who(e.to)} ${plural(e.troops, "troop")}`;
    case "income": return `${who(e.seat)} +${e.amount} ${e.pays === "troops" ? "troops" : "Insight"}`;
    case "tech": return `${who(e.seat)} researched ${e.tech}`;
    case "revolution": return `${who(e.seat)} wins at the end of ${season(e.winsTurn)}`;
    case "alert": return `${who(e.seat)} is ${e.percent}% of the way to the Scientific Revolution`;
    case "scienceFell": return `${at(e.at)} fell, and ${who(e.seat)}'s science win with it`;
    case "fallenHeld": return `${who(e.seat)} holds ${at(e.at)}, ${e.falls} of 2 Falls`;
    case "out": return `${who(e.seat)} is out`;
    case "bot": return `A bot took ${who(e.seat)}'s seat`;
    default: return null;
  }
}

export const ordinal = (n: number): string => `${n}${n % 100 > 10 && n % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th")}`;
