import { describe, expect, it } from "vitest";
import { draftTurn, newDraft, newGame, pickForThem, pickStart, type GameMap, type Region, type Seat, type StartDraft } from "../src/index.js";

const STARTS = ["ur", "elea", "vienna", "fez", "toledo"];
const map = (starts: Region[]): GameMap => ({
  id: "test", version: "1.0", names: {}, near: Object.fromEntries(starts.map((r) => [r, []])), sea: {}, cities: starts, starts,
});
/** A die that gives these rolls in turn. */
const die = (...rolls: number[]) => () => rolls.shift()!;
const pick = (d: StartDraft, seat: Seat, choice: number | Region): StartDraft => {
  const r = pickStart(d, seat, choice);
  if (!r.ok) throw new Error(r.why);
  return r.draft;
};

describe("choosing starts", () => {
  it("lets the highest roll choose their slot first, then picks starts in slot order", () => {
    let d = newDraft(map(STARTS), 4, die(7, 19, 3, 12));
    expect(d.order).toEqual([1, 3, 0, 2]);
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

  it("rolls ties again, among those who tied only", () => {
    const d = newDraft(map(STARTS), 4, die(9, 15, 9, 9, /* seats 0, 2, 3 */ 4, 20, 4, /* seats 0, 3 */ 1, 2));
    expect(d.order).toEqual([1, 2, 3, 0]);
    expect(d.rolls).toEqual([[9, 4, 1], [15], [9, 20], [9, 4, 2]]);
  });

  it("gives the last player the last start when there's one each", () => {
    let d = newDraft(map(STARTS.slice(0, 3)), 3, die(3, 2, 1));
    d = pick(pick(d, 0, 0), 1, 1);
    d = pick(pick(d, 0, "elea"), 1, "ur");
    expect([d.homes, draftTurn(d)]).toEqual([["elea", "ur", "vienna"], null]);
  });

  it("refuses a pick out of turn or already taken, and picks the first free one for a player who's gone", () => {
    const d = pick(newDraft(map(STARTS), 3, die(3, 2, 1)), 0, 1);
    expect(pickStart(d, 2, 0)).toEqual({ ok: false, why: "Not your pick" });
    expect(pickStart(d, 1, 1)).toEqual({ ok: false, why: "Already taken" });
    let gone = d;
    while (draftTurn(gone)) gone = pickForThem(gone);
    expect([gone.slots, gone.homes]).toEqual([[1, 0, 2], ["elea", "ur", "vienna"]]);
    expect(pickForThem(gone)).toBe(gone);
  });
});
