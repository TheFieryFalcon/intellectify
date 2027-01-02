import { RULES } from "./rules.js";
import { clone } from "./state.js";
import type { GameMap, Region, Seat } from "./types.js";

/**
 * Choosing starts (docs/change-of-state.md §4.3). Everyone rolls. From the highest roll down, each player picks a slot
 * in the order (1st, 2nd, ... last), then they pick their starts in slot order.
 */
export interface StartDraft {
  /** Each seat's rolls: one, and one more for each tie they were in. */
  rolls: number[][];
  /** Seats from the highest roll down: the order slots are picked in. */
  order: Seat[];
  /** Who has each slot, or null while it's free. */
  slots: (Seat | null)[];
  /** The map's starts, in its own order. */
  starts: Region[];
  /** Each seat's start, or null until they pick. */
  homes: (Region | null)[];
}

/** Whose pick it is, and what they can choose: slots (from 0) until all are taken, then starts. */
export type DraftTurn = { seat: Seat; picks: "slot"; from: number[] } | { seat: Seat; picks: "start"; from: Region[] };

/** Rolls for every seat with `die`, which gives 1 to RULES.startDie. Players who tie roll again among themselves. */
function rollForOrder(players: number, die: () => number): Pick<StartDraft, "rolls" | "order"> {
  const rolls: number[][] = Array.from({ length: players }, () => []);
  const rank = (tied: Seat[]): Seat[] => {
    if (tied.length < 2) return tied;
    for (const q of tied) rolls[q]!.push(die());
    const last = (q: Seat): number => rolls[q]!.at(-1)!;
    // Grouped before anyone rolls again, so a later roll can't move a player past someone who beat them.
    const groups = [...new Set(tied.map(last))].sort((a, b) => b - a).map((n) => tied.filter((q) => last(q) === n));
    return groups.flatMap(rank);
  };
  const order = rank(rolls.map((_, i) => i));
  return { rolls, order };
}

export function newDraft(map: GameMap, players: number, die: () => number): StartDraft {
  if (players < RULES.minPlayers || players > RULES.maxPlayers) throw new Error("A game has 3 to 7 players");
  if (map.starts.length < players) throw new Error("Too few starts for its players");
  return { ...rollForOrder(players, die), slots: Array(players).fill(null), starts: [...map.starts], homes: Array(players).fill(null) };
}

/** Null once everyone has a start: `homes` is then ready for newGame. */
export function draftTurn(d: StartDraft): DraftTurn | null {
  const free = d.slots.flatMap((q, i) => (q === null ? [i] : []));
  if (free.length) return { seat: d.order.find((q) => !d.slots.includes(q))!, picks: "slot", from: free };
  const seat = d.slots.find((q) => d.homes[q!] === null);
  return seat == null ? null : { seat, picks: "start", from: d.starts.filter((r) => !d.homes.includes(r)) };
}

/** A player's pick. Once only one choice is left, it's made for whoever is next. */
export function pickStart(d: StartDraft, seat: Seat, choice: number | Region): { ok: true; draft: StartDraft } | { ok: false; why: string } {
  const turn = draftTurn(d);
  if (turn?.seat !== seat) return { ok: false, why: "Not your pick" };
  if (!(turn.from as (number | Region)[]).includes(choice)) return { ok: false, why: "Already taken" };
  let draft = clone(d);
  if (turn.picks === "slot") draft.slots[choice as number] = seat;
  else draft.homes[seat] = choice as Region;
  const next = draftTurn(draft);
  if (next?.from.length === 1) draft = pickForThem(draft);
  return { ok: true, draft };
}

/** The pick made for a player who runs out of time or has left: the first choice still free. */
export function pickForThem(d: StartDraft): StartDraft {
  const turn = draftTurn(d);
  if (!turn) return d;
  const r = pickStart(d, turn.seat, turn.from[0]!);
  return r.ok ? r.draft : d;
}
