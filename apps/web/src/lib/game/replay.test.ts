import { describe, expect, it } from "vitest";
import { awards, landmarks, territory } from "./record";
import { recap } from "./replay";
import { SAMPLE_TURN, sampleGame } from "./sample";

const log = sampleGame();
const turn = log[SAMPLE_TURN - 1]!;

describe("a turn's replay", () => {
  it("shows every battle once, yours apart from the rest", () => {
    for (const t of log) {
      const r = recap(t, 0);
      const all = [...r.yours, ...r.others].filter((f) => !f.title.includes(" met "));
      const battles = t.events.filter((e) => e.kind === "battle");
      const walked = battles.filter((b) => b.kind === "battle" && b.holder === null && b.attackers.length < 2 && !b.garrison.troops && !b.garrison.support);
      expect(all.length + walked.length).toBe(battles.length);
      for (const f of r.yours) expect(f.title).toMatch(/\b[Yy]ou(rs?)?\b/);
      for (const f of r.others) expect(f.title).not.toMatch(/\b[Yy]ou\b/);
    }
  });
  it("puts what you lost first, and says who took it", () => {
    const t = log.find((x) => Object.keys(x.before.owner).some((r) => x.before.owner[r] === 0 && x.after.owner[r] !== 0))!;
    expect(recap(t, 0).yours[0]!.title).toMatch(/^You lost .+ to (Bo|Cal|Dev)$/);
  });
  it("draws only the orders behind a fight, and lights where they came from", () => {
    for (const f of [...recap(turn, 0).yours, ...recap(turn, 0).others].filter((x) => !x.title.includes(" met ")))
      for (const o of Object.values(f.orders).flatMap((l) => l ?? [])) {
        if (!("from" in o)) throw new Error("not on the map");
        expect(o.to).toBe(f.at);
        expect(f.regions).toContain(o.from);
      }
  });
  it("shows the numbers that fought on the map", () => {
    for (const f of [...recap(turn, 0).yours, ...recap(turn, 0).others].filter((x) => !x.title.includes(" met "))) {
      const holder = turn.before.owner[f.at] ?? null;
      expect(f.troops[f.at]).toBe(f.sides.find((x) => x.seat === holder)?.troops ?? 0);
    }
  });
  it("lists every region that changed hands", () => {
    for (const r of recap(turn, 0).changed) expect(turn.before.owner[r]).not.toBe(turn.after.owner[r]);
    expect(recap(turn, 0).changed.length).toBeGreaterThan(0);
  });
  it("says whose home city was sacked, not that they did it", () => {
    for (const t of log)
      for (const e of t.events)
        if (e.kind === "sacked") {
          expect(e.at).toBe(t.before.players[e.seat]!.home);
          expect(recap(t, null).news).toContain(`${t.before.players[e.seat]!.name}'s home city fell, half their Insight lost`);
        }
  });
  it("has the broken alliance, for everyone", () => {
    const broke = turn.events.find((e) => e.kind === "broke")!;
    if (broke.kind !== "broke") throw new Error("no break");
    for (const you of [broke.with, broke.seat, null]) expect(recap(turn, you).broken).toEqual([broke]);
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
