// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { Board } from "./board.svelte";
import { sampleGame, sampleView } from "./sample";
import { MANUAL_PAGES, seenTips, tipDone, tipFor, TIPS, type TipId } from "./tips.svelte";
import type { GameActions, GameView } from "./view";

const log = sampleGame();
const at = (change: Partial<GameView> = {}) => {
  const view = { ...sampleView(log), ...change } as GameView;
  return new Board(() => view, () => ({}) as GameActions);
};
const done = { supply: { step: "done" } } as Partial<GameView>;
const pages = (n: number) => { for (let i = 0; i < n; i++) seenTips.read(`page-${i}`); };
beforeEach(() => seenTips.reset());

describe("the game's tips", () => {
  it("come one at a time, and not again once closed", () => {
    const board = at();
    const seen: TipId[] = [];
    for (let t = tipFor(board, seenTips); t; t = tipFor(board, seenTips)) {
      seenTips.close(t.id);
      seen.push(t.id);
    }
    expect(seen.slice(0, 2)).toEqual(["goal", "supply"]);
    expect(new Set(seen).size).toBe(seen.length);
  });
  it("never show to someone who read more than 3 manual pages first", () => {
    pages(MANUAL_PAGES);
    expect(tipFor(at(), seenTips)).not.toBeNull();
    pages(MANUAL_PAGES + 1);
    expect(tipFor(at(), seenTips)).toBeNull();
  });
  it("carry on for someone who reads the manual after seeing one", () => {
    seenTips.show("goal");
    pages(MANUAL_PAGES + 5);
    expect(tipFor(at(), seenTips)?.id).toBe("goal");
    seenTips.close("goal");
    expect(tipFor(at(), seenTips)?.id).toBe("supply");
  });
  it("stay away from a question, and close once what they explain is done", () => {
    expect(tipFor(at({ supply: { step: "question", tier: 2, pays: "troops" } } as unknown as Partial<GameView>), seenTips)).toBeNull();
    seenTips.close("goal");
    const board = at(done);
    const tip = tipFor(board, seenTips)!;
    expect(tip.id).toBe("orders");
    expect(tipDone(board, "orders")).toBe(false);
    board.put({ kind: "place", at: tip.region!, troops: 1 });
    expect(tipDone(board, "orders")).toBe(true);
    expect(tipFor(board, seenTips)).toEqual({ id: "placed", region: tip.region });
  });
  it("say what a city-state does when one is selected", () => {
    const board = at(done);
    seenTips.close("goal");
    const city = board.game.cities.find((c) => board.game.owner[c] === null && board.game.troops[c])!;
    board.selected = city;
    expect(tipFor(board, seenTips)).toEqual({ id: "cityState", region: city });
    expect(TIPS.cityState.title).toBe("City-States");
  });
});
