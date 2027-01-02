import { describe, expect, it } from "vitest";
import { awards, landmarks, territory } from "./record";
import { battleLine, replaySteps } from "./replay";
import { SAMPLE_TURN, sampleGame } from "./sample";

const log = sampleGame();
const turn = log[SAMPLE_TURN - 1]!;

describe("a turn's replay", () => {
  it("goes alliances, orders, battles, then income", () => {
    const titles = replaySteps(turn, 0).map((s) => s.title);
    expect(titles.slice(0, 2)).toEqual(["Alliances", "Orders"]);
    expect(titles.findIndex((t) => t.endsWith("income"))).toBeGreaterThan(titles.indexOf("Other battles"));
  });
  it("shows six battles at most on their own, and every one somewhere", () => {
    const steps = replaySteps(turn, 0);
    expect(steps.filter((s) => s.focus)).toHaveLength(6);
    const battles = turn.events.filter((e) => e.kind === "battle");
    expect(steps.filter((s) => s.focus || s.title === "Other battles").flatMap((s) => s.lines)).toHaveLength(battles.length);
  });
  it("opens with the broken alliance for the player it was broken with, and nobody else", () => {
    const broke = turn.events.find((e) => e.kind === "broke")!;
    if (broke.kind !== "broke") throw new Error("no break");
    expect(replaySteps(turn, broke.with)[0]!.broken).toEqual(broke);
    expect(replaySteps(turn, broke.seat).some((s) => s.broken)).toBe(false);
  });
  it("names no fight where nobody fought", () => {
    for (const e of turn.events) if (e.kind === "battle" && e.attackers.length === 1 && !e.garrison.troops) expect(battleLine(turn.before, e)).not.toContain(":");
  });
});

describe("a finished game's record", () => {
  const answers = [[34, 24], [33, 19], [28, 18], [0, 0]].map(([asked, right]) => ({ asked: asked!, right: right!, hard: 0 }));
  it("gives every player one award, with its figure", () => {
    const list = awards(log, answers);
    expect(list.map((a) => a.seat)).toEqual([0, 1, 2, 3]);
    for (const a of list) expect(a.detail).toMatch(/\d|Scientific Revolution|No City Lost/);
  });
  it("counts what it names", () => {
    const broke = log.flatMap((t) => t.events).filter((e) => e.kind === "broke").length;
    const ruler = awards(log, answers).find((a) => a.name === "Machiavellian Ruler");
    if (ruler) expect(Number.parseInt(ruler.detail)).toBeLessThanOrEqual(broke);
  });
  it("still has one for everybody when nothing tells them apart", () => {
    const { before } = log[0]!;
    const quiet = [{ turn: 0, before, after: before, events: [], orders: before.players.map(() => []) }];
    const list = awards(quiet, before.players.map(() => ({ asked: 0, right: 0, hard: 0 })));
    expect(list.map((a) => a.detail)).toEqual(before.players.map(() => "Lasted 1 Turn"));
  });
  it("counts cities from the start to the last turn", () => {
    const held = territory(log);
    expect(held).toHaveLength(log.length + 1);
    expect(held[0]).toEqual([1, 1, 1, 1]);
  });
  it("marks the break", () => expect(landmarks(log).some((l) => l.turn === SAMPLE_TURN - 1 && l.text.includes("broke with"))).toBe(true));
});
