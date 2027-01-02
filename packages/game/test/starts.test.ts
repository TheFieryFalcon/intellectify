import { describe, expect, it } from "vitest";
import { draftTurn, newDraft, newGame, pickForThem, pickStart, rollOrder, rollStart, type GameMap, type Region, type Seat, type StartDraft } from "../src/index.js";

const STARTS = ["ur", "elea", "vienna", "fez", "toledo"];
const map = (starts: Region[]): GameMap => ({
  id: "test", version: "1.0", names: {}, near: Object.fromEntries(starts.map((r) => [r, []])), sea: {}, scienceCost: 260, cities: starts, starts,
});
const roll = (d: StartDraft, seat: Seat, n: number): StartDraft => {
  const r = rollStart(d, seat, n);
  if (!r.ok) throw new Error(r.why);
  return r.draft;
};
/** A draft where each seat rolled these, with no ties. */
const rolled = (starts: Region[], ...rolls: number[]): StartDraft => rolls.reduce((d, n, seat) => roll(d, seat, n), newDraft(map(starts), rolls.length));
const pick = (d: StartDraft, seat: Seat, choice: number | Region): StartDraft => {
  const r = pickStart(d, seat, choice);
  if (!r.ok) throw new Error(r.why);
  return r.draft;
};

describe("choosing starts", () => {
  it("lets the highest roll choose their slot first, then picks starts in slot order", () => {
    let d = rolled(STARTS, 37, 91, 8, 64);
    expect(rollOrder(d)).toEqual([1, 3, 0, 2]);
    expect(draftTurn(d)).toEqual({ seat: 1, picks: "slot", from: [0, 1, 2, 3] });
    d = pick(d, 1, 3); // the winner would rather see everyone else's start
    d = pick(d, 3, 0);
    d = pick(d, 0, 2);
    expect(d.slots).toEqual([3, 2, 0, 1]); // the last slot goes to the lowest roll without asking
    expect(draftTurn(d)).toEqual({ seat: 3, picks: "start", from: STARTS });
    d = pick(pick(pick(d, 3, "vienna"), 2, "ur"), 0, "toledo");
    expect(draftTurn(d)).toEqual({ seat: 1, picks: "start", from: ["elea", "fez"] });
    d = pick(d, 1, "fez");
    expect(draftTurn(d)).toBeNull();
    expect(newGame(map(STARTS), ["Ann", "Bo", "Cy", "Di"], d.homes as Region[]).players.map((p) => p.home)).toEqual(["toledo", "fez", "ur", "vienna"]);
  });

  it("rolls ties again, among those who tied only, once all of them have rolled", () => {
    let d = newDraft(map(STARTS), 4);
    expect(draftTurn(d)).toEqual({ picks: "roll", seats: [0, 1, 2, 3] });
    d = roll(roll(d, 3, 64), 0, 64);
    expect(draftTurn(d)).toEqual({ picks: "roll", seats: [1, 2] }); // the tie waits: either of them could join it
    expect(rollStart(d, 0, 50)).toEqual({ ok: false, why: "Nothing to roll" });
    expect(pickStart(d, 0, 0)).toEqual({ ok: false, why: "Not your pick" });
    d = roll(roll(d, 1, 92), 2, 64);
    expect(draftTurn(d)).toEqual({ picks: "roll", seats: [0, 2, 3] });
    d = roll(roll(d, 0, 5), 3, 5);
    expect(draftTurn(d)).toEqual({ picks: "roll", seats: [2] });
    d = roll(d, 2, 99);
    expect(draftTurn(d)).toEqual({ picks: "roll", seats: [0, 3] });
    d = roll(roll(d, 0, 1), 3, 100);
    expect([rollOrder(d), d.rolls]).toEqual([[1, 2, 3, 0], [[64, 5, 1], [92], [64, 99], [64, 5, 100]]]);
    expect(draftTurn(d)).toEqual({ picks: "slot", seat: 1, from: [0, 1, 2, 3] });
  });

  it("takes rolls from 1 to 100 only", () => {
    for (const n of [0, 101, 2.5]) expect(() => rollStart(newDraft(map(STARTS), 3), 0, n)).toThrow("A roll is 1 to 100");
  });

  it("gives the last player the last start when there's one each", () => {
    let d = rolled(STARTS.slice(0, 3), 30, 20, 10);
    d = pick(pick(d, 0, 0), 1, 1);
    d = pick(pick(d, 0, "elea"), 1, "ur");
    expect([d.homes, draftTurn(d)]).toEqual([["elea", "ur", "vienna"], null]);
  });

  it("refuses a pick out of turn or already taken, and picks the first free one for a player who's gone", () => {
    const d = pick(rolled(STARTS, 30, 20, 10), 0, 1);
    expect(pickStart(d, 2, 0)).toEqual({ ok: false, why: "Not your pick" });
    expect(pickStart(d, 1, 1)).toEqual({ ok: false, why: "Already taken" });
    let gone = d;
    while (draftTurn(gone)) gone = pickForThem(gone);
    expect([gone.slots, gone.homes]).toEqual([[1, 0, 2], ["elea", "ur", "vienna"]]);
    expect(pickForThem(gone)).toBe(gone);
  });
});
