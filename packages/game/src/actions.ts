/** What players do between resolutions: Supply answers, alliance talks, and leaving a seat. Each returns a new state. */
import { RULES, type Pays, type Tier } from "./rules.js";
import { allianceBlocked, remaining } from "./orders.js";
import { alliance, clone, isPlaying, player, seats, stakeOf } from "./state.js";
import type { GameState, Order, Outcome, Seat, Terms } from "./types.js";
import { finish } from "./wins.js";

const no = (why: string): Outcome => ({ ok: false, why });
const playing = (s: GameState, seat: Seat): string | null =>
  s.result ? "The game is over" : s.players[seat] && isPlaying(s, seat) ? null : "Not playing";

// ───────────── Supply ─────────────

/** Opening the turn's question uses it up, whatever comes of it. */
export function openQuestion(s: GameState, seat: Seat, tier: Tier, pays: Pays): Outcome {
  const stop = playing(s, seat);
  if (stop) return no(stop);
  const { supply } = player(s, seat);
  if (supply.open) return no("Answer the open question first");
  if (supply.done) return no("No question left this turn");
  const state = clone(s);
  Object.assign(player(state, seat).supply, { opened: supply.opened + 1, open: { tier, pays } });
  return { ok: true, state };
}

/** What a right answer pays. The Printing Press counts only once it's researched, so from the turn after. */
export function answerPay(s: GameState, seat: Seat, tier: Tier, pays: Pays): { troops: number; insight: number } {
  const n = RULES.pay[tier];
  if (pays === "insight") return { troops: 0, insight: n };
  return { troops: n, insight: player(s, seat).techs.includes("Printing Press") ? Math.floor(n * RULES.printingPressShare) : 0 };
}

/** Marks the open question. Giving it up is a wrong answer. */
export function answerQuestion(s: GameState, seat: Seat, correct: boolean): Outcome {
  const stop = playing(s, seat);
  if (stop) return no(stop);
  const open = player(s, seat).supply.open;
  if (!open) return no("No open question");
  const state = clone(s);
  const p = player(state, seat);
  if (correct) {
    const pay = answerPay(s, seat, open.tier, open.pays);
    p.reserve += pay.troops;
    p.insight += pay.insight;
    p.correct += 1;
  }
  p.supply.open = null;
  p.supply.done = p.supply.opened >= RULES.questionsPerTurn;
  return { ok: true, state };
}

/** Goes to orders, giving up the question if it wasn't opened. There's no coming back this turn. */
export function endSupply(s: GameState, seat: Seat): Outcome {
  const stop = playing(s, seat);
  if (stop) return no(stop);
  if (player(s, seat).supply.open) return no("Answer the open question first");
  const state = clone(s);
  player(state, seat).supply.done = true;
  return { ok: true, state };
}

// ───────────── Alliances ─────────────
// `orders` is what the player has ordered or submitted so far, so a stake never takes troops already promised.

export function offerAlliance(s: GameState, from: Seat, to: Seat, terms: Terms, orders: readonly Order[] = []): Outcome {
  const stop = playing(s, from) ?? allianceBlocked(s, from, to);
  if (stop) return no(stop);
  const { minTurns, maxTurns, maxInfamy } = RULES.alliance;
  const within = (n: number, lo: number, hi: number) => Number.isInteger(n) && n >= lo && n <= hi;
  if (terms.turns !== null && !within(terms.turns, minTurns, maxTurns)) return no(`${minTurns} to ${maxTurns} turns, or until ended`);
  if (!within(terms.infamy, 0, maxInfamy)) return no(`Infamy of 0 to ${maxInfamy} turns`);
  const state = clone(s);
  // A new offer between the same two replaces the old one, whoever made it, and its stake goes back.
  dropOffers(state, from, to);
  const free = remaining(state, from, orders).reserve;
  if (!within(terms.stake, 0, Math.max(0, free))) return no(`Only ${Math.max(0, free)} in reserve`);
  player(state, from).reserve -= terms.stake;
  state.proposals.push({ kind: "ally", from, to, terms: { ...terms } });
  return { ok: true, state };
}

/** Takes back every alliance offer between two players, returning the stakes. */
function dropOffers(s: GameState, a: Seat, b: Seat): void {
  s.proposals = s.proposals.filter((x) => {
    if (x.kind !== "ally" || !(x.from === a && x.to === b) && !(x.from === b && x.to === a)) return true;
    player(s, x.from).reserve += x.terms.stake;
    return false;
  });
}

export function offerEnd(s: GameState, from: Seat, to: Seat): Outcome {
  const stop = playing(s, from);
  if (stop) return no(stop);
  const a = alliance(s, from, to);
  if (!a) return no("You aren't allied");
  if (a.ending) return no("Already ending");
  if (s.proposals.some((x) => x.kind === "end" && x.from === from && x.to === to)) return no("Already offered");
  const state = clone(s);
  state.proposals.push({ kind: "end", from, to });
  return { ok: true, state };
}

/** Answers, or takes back, an offer. Changing the terms is a new offerAlliance. */
export function answerOffer(s: GameState, seat: Seat, other: Seat, kind: "ally" | "end", accept: boolean, orders: readonly Order[] = []): Outcome {
  const stop = playing(s, seat);
  if (stop) return no(stop);
  const state = clone(s);
  const offer = state.proposals.find((x) => x.kind === kind && x.from === other && x.to === seat);
  if (!offer) {
    // Taking back your own.
    const own = state.proposals.find((x) => x.kind === kind && x.from === seat && x.to === other);
    if (!own || accept) return no("No offer to answer");
    if (kind === "ally") dropOffers(state, seat, other);
    else state.proposals = state.proposals.filter((x) => x !== own);
    return { ok: true, state };
  }
  if (!accept) {
    if (kind === "ally") dropOffers(state, seat, other);
    else state.proposals = state.proposals.filter((x) => x !== offer);
    return { ok: true, state };
  }
  if (offer.kind === "end") {
    const a = alliance(state, seat, other);
    if (!a) return no("You aren't allied");
    a.ending = true;
    state.proposals = state.proposals.filter((x) => x.kind !== "end" || !a.seats.includes(x.from) || !a.seats.includes(x.to));
    return { ok: true, state };
  }
  const blocked = allianceBlocked(state, seat, other);
  if (blocked) return no(blocked);
  const { stake } = offer.terms;
  const free = Math.max(0, remaining(state, seat, orders).reserve);
  if (stake > free) return no(`Only ${free} in reserve`);
  player(state, seat).reserve -= stake;
  state.agreed.push({ seats: [other, seat], stakes: [stake, stake], terms: offer.terms });
  state.proposals = state.proposals.filter((x) => x !== offer);
  return { ok: true, state };
}

// ───────────── Seats ─────────────

/** Ends a player's talks: alliances, agreements, and offers. Every stake goes back, except an eliminated player's own. */
export function clearTalks(s: GameState, seat: Seat): void {
  const give = (q: Seat, n: number) => {
    if (player(s, q).out === null) player(s, q).reserve += n;
  };
  for (const a of s.alliances) if (a.seats.includes(seat)) for (const q of a.seats) give(q, stakeOf(a, q));
  s.alliances = s.alliances.filter((a) => !a.seats.includes(seat));
  for (const a of s.agreed) if (a.seats.includes(seat)) a.seats.forEach((q, i) => give(q, a.stakes[i]!));
  s.agreed = s.agreed.filter((a) => !a.seats.includes(seat));
  for (const x of s.proposals) if (x.kind === "ally" && (x.from === seat || x.to === seat)) give(x.from, x.terms.stake);
  s.proposals = s.proposals.filter((x) => x.from !== seat && x.to !== seat);
}

/** Gives a seat to a bot for good, in place. */
export function seatBot(s: GameState, seat: Seat): void {
  const p = player(s, seat);
  clearTalks(s, seat);
  p.bot = s.turn;
  p.scienceTurn = null;
  p.supply = { opened: 0, open: null, done: true };
}

/** A player leaves, or is voted out: a bot takes the seat. The last person left wins. */
export function leave(s: GameState, seat: Seat): Outcome {
  const stop = playing(s, seat);
  if (stop) return no(stop);
  const state = clone(s);
  seatBot(state, seat);
  const left = seats(state).filter((q) => isPlaying(state, q));
  if (left.length <= 1) state.result = finish(state, "last", left);
  return { ok: true, state };
}

/** Whether the others may vote a player out: only while their most recent turn was skipped. */
export const canVoteOut = (s: GameState, seat: Seat): boolean => !s.result && isPlaying(s, seat) && player(s, seat).missed > 0;
