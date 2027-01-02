import { describe, expect, it } from "vitest";
import { sampleGame, sampleView, SAMPLE_TURN } from "./sample";

describe("the sample game", () => {
  const log = sampleGame();
  it("is played to a result by the real rules, past the turn the board shows", () => {
    expect(log.length).toBeGreaterThan(SAMPLE_TURN);
    expect(log.at(-1)!.after.result).not.toBeNull();
    for (const [i, t] of log.entries()) expect(t.turn).toBe(i);
  });
  it("has a broken alliance and battles in the turn before the board's, for the replay", () => {
    const kinds = log[SAMPLE_TURN - 1]!.events.map((e) => e.kind);
    expect(kinds).toContain("broke");
    expect(kinds).toContain("battle");
  });
  it("leaves the turn open: the question unanswered, and nothing spent", () => {
    const v = sampleView(log);
    expect(v.game.turn).toBe(SAMPLE_TURN);
    expect(v.game.players[v.you]!.supply.done).toBe(false);
  });
});
