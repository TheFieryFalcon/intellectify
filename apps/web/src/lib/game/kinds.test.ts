import { checkOrders, reach, regionsOf, troopsIn, TECHS, type Order, type Tech } from "@intellectify/game";
import { describe, expect, it } from "vitest";
import { aimedKinds } from "./kinds";
import { sampleGame, sampleView } from "./sample";

describe("what an order can be", () => {
  const view = sampleView(sampleGame());
  it("never offers one that's out of reach, whatever's been researched", () => {
    const s = structuredClone(view.game);
    for (const techs of [[], ["Cavalry"], ["Cavalry", "Post Roads"], [...TECHS]] as Tech[][]) {
      s.players[0]!.techs = techs;
      for (const from of regionsOf(s, 0).filter((r) => troopsIn(s, r) > 0))
        for (const to of reach(s, 0, from, techs))
          for (const kind of aimedKinds(s, 0, techs, from, to)) {
            const order: Order = kind === "support" ? { kind, from, to, troops: 1, who: 0 } : { kind, from, to, troops: 1 };
            expect(checkOrders(s, 0, [order])[0], `${kind} ${from} to ${to}`).not.toBe("Out of reach");
          }
    }
  });
  it("suggests only orders that work in the sample's messages", () => {
    const suggested = view.messages.flatMap((m) => m.orders ?? []);
    expect(suggested.length).toBeGreaterThan(0);
    for (const { seat, order } of suggested) expect(checkOrders(view.game, seat, [order])).toEqual([null]);
  });
});
