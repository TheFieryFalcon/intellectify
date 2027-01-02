// @vitest-environment jsdom
import { beforeEach, expect, it } from "vitest";
import { missedTurns, type MissedTurn } from "./missed.svelte";

const miss = (game: string, turn: number, missed: number): MissedTurn => ({ game, turn, missed, rivals: ["Bo"], href: `/games/${game}` });
beforeEach(() => localStorage.clear());

it("tells of the game nearest to losing its seat first, and not of games with nothing missed", () => {
  missedTurns.tell([miss("a", 4, 1), miss("b", 9, 2), miss("c", 3, 0)]);
  expect(missedTurns.waiting.map((m) => m.game)).toEqual(["b", "a"]);
});
it("tells of each miss until it's closed, then only of a new one", () => {
  missedTurns.tell([miss("a", 4, 1)]);
  missedTurns.tell([miss("a", 4, 1)]);
  expect(missedTurns.waiting).toHaveLength(1);
  missedTurns.close(missedTurns.waiting[0]!);
  missedTurns.tell([miss("a", 4, 1)]);
  expect(missedTurns.waiting).toEqual([]);
  missedTurns.tell([miss("a", 5, 2)]);
  expect(missedTurns.waiting).toHaveLength(1);
});
