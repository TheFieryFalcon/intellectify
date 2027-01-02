import { RULES } from "./rules.js";
import { clone } from "./state.js";
import type { GameMap, Region, Seat } from "./types.js";

/**
 * Choosing starts (docs/change-of-state.md §4.3). Each player rolls, and ties roll again. From the highest roll down,
 * each picks a slot in the order (1st, 2nd, ... last), then they pick their starts in slot order.
 */
export interface StartDraft {
  /** Each seat's rolls so far: one, and one more for each tie they were in. */
  rolls: number[][];
  /** Who has each slot, or null while it's free. */
  slots: (Seat | null)[];
  /** The map's starts, in its own order. */
  starts: Region[];
  /** Each seat's start, or null until they pick. */
  homes: (Region | null)[];
}

/** What happens next: who still has to roll, in any order, then whose pick it is among which slots (from 0) or starts. */
export type DraftTurn =
  | { picks: "roll"; seats: Seat[] }
  | { picks: "slot"; seat: Seat; from: number[] }
  | { picks: "start"; seat: Seat; from: Region[] };

type Draft = { ok: true; draft: StartDraft } | { ok: false; why: string };

export function newDraft(map: GameMap, players: number): StartDraft {
  if (players < RULES.minPlayers || players > RULES.maxPlayers) throw new Error("A game has 3 to 7 players");
  if (map.starts.length < players) throw new Error("Too few starts for its players");
  return { rolls: Array.from({ length: players }, () => []), slots: Array(players).fill(null), starts: [...map.starts], homes: Array(players).fill(null) };
}

/** Whether these rolls begin the others: the same so far, so the two are tied. */
const begins = (a: readonly number[], b: readonly number[]): boolean => a.length <= b.length && a.every((n, i) => n === b[i]);

/** Everyone who hasn't rolled, then everyone in a tie. A tie waits until all those in it have rolled the last round. */
function toRoll({ rolls }: StartDraft): Seat[] {
  return rolls.flatMap((mine, seat) => {
    if (!mine.length) return [seat];
    const others = rolls.filter((_, q) => q !== seat);
    const waiting = others.some((r) => r.length < mine.length && begins(r, mine));
    return !waiting && others.some((r) => begins(mine, r)) ? [seat] : [];
  });
}

/** Seats from the highest roll down, tiebreaks counted: the order slots are picked in. Only settled once nobody has to roll. */
export const rollOrder = ({ rolls }: StartDraft): Seat[] =>
  rolls.map((_, q) => q).sort((a, b) => {
    const i = rolls[a]!.findIndex((n, k) => n !== rolls[b]![k]);
    return i < 0 ? a - b : (rolls[b]![i] ?? 0) - rolls[a]![i]!;
  });

/** Null once everyone has a start: `homes` is then ready for newGame. */
export function draftTurn(d: StartDraft): DraftTurn | null {
  const seats = toRoll(d);
  if (seats.length) return { picks: "roll", seats };
  const free = d.slots.flatMap((q, i) => (q === null ? [i] : []));
  if (free.length) return { picks: "slot", seat: rollOrder(d).find((q) => !d.slots.includes(q))!, from: free };
  const seat = d.slots.find((q) => d.homes[q!] === null);
  return seat == null ? null : { picks: "start", seat, from: d.starts.filter((r) => !d.homes.includes(r)) };
}

/** A player pressed Roll, or ran out of time. The Worker draws `n`, from 1 to RULES.rollMax, so a page can't choose it. */
export function rollStart(d: StartDraft, seat: Seat, n: number): Draft {
  if (!Number.isInteger(n) || n < 1 || n > RULES.rollMax) throw new Error(`A roll is 1 to ${RULES.rollMax}`);
  if (!toRoll(d).includes(seat)) return { ok: false, why: "Nothing to roll" };
  const draft = clone(d);
  draft.rolls[seat]!.push(n);
  return { ok: true, draft };
}

/** A player's pick. Once only one choice is left, it's made for whoever is next. */
export function pickStart(d: StartDraft, seat: Seat, choice: number | Region): Draft {
  const turn = draftTurn(d);
  if (!turn || turn.picks === "roll" || turn.seat !== seat) return { ok: false, why: "Not your pick" };
  if (!(turn.from as (number | Region)[]).includes(choice)) return { ok: false, why: "Already taken" };
  let draft = clone(d);
  if (turn.picks === "slot") draft.slots[choice as number] = seat;
  else draft.homes[seat] = choice as Region;
  const next = draftTurn(draft);
  if (next && next.picks !== "roll" && next.from.length === 1) draft = pickForThem(draft);
  return { ok: true, draft };
}

/** The pick made for a player who runs out of time or has left: the first choice still free. Rolls are left to rollStart. */
export function pickForThem(d: StartDraft): StartDraft {
  const turn = draftTurn(d);
  if (!turn || turn.picks === "roll") return d;
  const r = pickStart(d, turn.seat, turn.from[0]!);
  return r.ok ? r.draft : d;
}
