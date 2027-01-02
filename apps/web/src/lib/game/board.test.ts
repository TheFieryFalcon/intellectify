// @vitest-environment jsdom
import { alliance, bordering, reach, regionsOf, troopsIn } from "@intellectify/game";
import { describe, expect, it } from "vitest";
import { Board } from "./board.svelte";
import { sampleGame, sampleView } from "./sample";
import type { GameActions } from "./view";

describe("the regions that light up", () => {
  it("leaves out an ally's that no order can use", () => {
    const view = sampleView(sampleGame());
    view.supply = { step: "done" } as typeof view.supply;
    view.game.players[0]!.techs = ["Embassies", "Cavalry", "Post Roads"];
    const board = new Board(() => view, () => ({}) as GameActions);
    const { game } = view;
    const techs = game.players[0]!.techs;
    const from = regionsOf(game, 0).find((r) => troopsIn(game, r) > 0 && reach(game, 0, r, techs).size > bordering(game, techs, r).length)!;
    const near = bordering(game, techs, from);
    const far = [...reach(game, 0, from, techs)].filter((r) => !near.includes(r));
    // Ada's ally holds everything around that army.
    for (const r of [...near, ...far]) game.owner[r] = 1;
    board.selected = from;
    expect(alliance(game, 0, 1)).toBeTruthy();
    expect(far.length).toBeGreaterThan(0);
    expect([...board.lit!].sort()).toEqual([...near].sort());
  });
});
