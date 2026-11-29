import { describe, expect, it } from "vitest";
import {
  applyOutcome,
  applyParts,
  autoMarkedOutcome,
  ITERATE_SPEED,
  iterateCredit,
  maxAttempts,
  newSkillState,
  pCorrect,
  repeatXpRate,
  writtenCredit,
  writtenOutcome,
  writtenSubmissions,
  XP_REPEAT_WINDOW_MS,
  type Tier,
} from "../src/index.js";

describe("Iterate Mode credit (docs/proposal-iterate-mode.md §4.1)", () => {
  const row = (t: Tier, n: number) => Array.from({ length: n }, (_, i) => Number(iterateCredit(t, i + 1).toFixed(2)));
  it("follows the tier's table, then ×0.9 per attempt to a floor of 0.2", () => {
    expect(row(1, 7)).toEqual([1, 0.3, 0.27, 0.24, 0.22, 0.2, 0.2]);
    expect(row(3, 12)).toEqual([1, 0.5, 0.45, 0.41, 0.36, 0.33, 0.3, 0.27, 0.24, 0.22, 0.2, 0.2]);
    expect(row(4, 12)).toEqual([1, 0.7, 0.49, 0.44, 0.4, 0.36, 0.32, 0.29, 0.26, 0.23, 0.21, 0.2]);
    expect(row(5, 12)).toEqual([1, 0.9, 0.81, 0.73, 0.66, 0.59, 0.53, 0.48, 0.43, 0.39, 0.35, 0.31]);
    expect(iterateCredit(5, 100)).toBe(0.2);
  });
  it("never throws past the normal limit; an unsolved part (choice cap used up) earns the floor", () => {
    expect(autoMarkedOutcome(3, 9, "iterate")).toBeCloseTo(0.5 * 0.9 ** 7);
    expect(autoMarkedOutcome(3, null, "iterate")).toBe(0.2);
    expect(() => autoMarkedOutcome(3, 3)).toThrow();
  });
  it("gates: T5 attempt 5 still counts (0.656), attempt 6 doesn't (0.59)", () => {
    expect(autoMarkedOutcome(5, 5, "iterate")).toBeGreaterThan(0.6);
    expect(autoMarkedOutcome(5, 6, "iterate")).toBeLessThan(0.6);
  });
});

describe("Iterate Mode attempt limits (§4.2)", () => {
  it("typed answers are unlimited; MCQ and multi-select get options − 1", () => {
    expect(maxAttempts(1, "iterate")).toBe(Infinity);
    expect(maxAttempts(1, "iterate", { type: "features" })).toBe(Infinity);
    expect(maxAttempts(1, "iterate", { type: "mcq", options: 4 })).toBe(3);
    expect(maxAttempts(5, "iterate", { type: "multi-select", options: 5 })).toBe(4);
    expect(maxAttempts(3)).toBe(2);
  });
});

describe("Iterate Mode θ speed (§5)", () => {
  const s = newSkillState(3);
  it("gains ×0.5, losses ×0.25", () => {
    const win = applyOutcome(s, 1450, 1).state.theta - s.theta;
    const lose = applyOutcome(s, 1450, 0).state.theta - s.theta;
    expect(applyOutcome(s, 1450, 1, 1, "medium", ITERATE_SPEED).state.theta - s.theta).toBeCloseTo(win * 0.5, 9);
    expect(applyOutcome(s, 1450, 0, 1, "medium", ITERATE_SPEED).state.theta - s.theta).toBeCloseTo(lose * 0.25, 9);
  });
  it("multi-part: the summed update is scaled by its sign, with weight and skill size", () => {
    const parts = [
      { rating: 1500, outcome: 1, share: 0.5 },
      { rating: 1300, outcome: 0.3, share: 0.5 },
    ];
    const normal = applyParts(s, parts, 0.5, "large").state.theta - s.theta;
    const slow = applyParts(s, parts, 0.5, "large", ITERATE_SPEED).state.theta - s.theta;
    expect(slow).toBeCloseTo(normal * (normal > 0 ? 0.5 : 0.25), 9);
  });
  it("a zero update stays zero", () => {
    const p = pCorrect(s.theta, 1500);
    expect(applyOutcome(s, 1500, p, 1, "medium", ITERATE_SPEED).state.theta).toBeCloseTo(s.theta, 9);
  });
});

describe("written submissions (§6, §9.1)", () => {
  it("normal mode: two submissions, the second at the tier's attempt-2 credit", () => {
    expect(writtenSubmissions()).toBe(2);
    expect([1, 2, 3, 4, 5].map((t) => writtenCredit(t as Tier, 2))).toEqual([0.3, 0.3, 0.5, 0.7, 0.9]);
    expect(writtenCredit(4, 1)).toBe(1);
  });
  it("Iterate: 3 on the free marker, unlimited with an own key, auto-marked credit", () => {
    expect(writtenSubmissions("iterate")).toBe(3);
    expect(writtenSubmissions("iterate", true)).toBe(Infinity);
    expect(writtenCredit(3, 3, "iterate")).toBeCloseTo(0.45);
  });
  it("the pass line applies to the raw score, before the credit", () => {
    expect(writtenOutcome(0.7, 0.81)).toBeCloseTo(0.567);
    expect(writtenOutcome(0.59, 1)).toBe(0);
  });
});

describe("XP repeat rates (§9.2)", () => {
  const now = 10 * XP_REPEAT_WINDOW_MS;
  const recent = now - 1000;
  const old = now - XP_REPEAT_WINDOW_MS - 1;
  it("auto-marked: same generation 0, new generation ½ within 30 days; full after", () => {
    expect(repeatXpRate({ written: false, now })).toBe(1);
    expect(repeatXpRate({ written: false, questionAt: recent, generationAt: recent, now })).toBe(0);
    expect(repeatXpRate({ written: false, questionAt: recent, generationAt: null, now })).toBe(0.5);
    expect(repeatXpRate({ written: false, questionAt: recent, generationAt: old, now })).toBe(0.5);
    expect(repeatXpRate({ written: false, questionAt: old, generationAt: old, now })).toBe(1);
  });
  it("written: a fifth within 30 days, full after", () => {
    expect(repeatXpRate({ written: true, questionAt: recent, now })).toBe(0.2);
    expect(repeatXpRate({ written: true, questionAt: old, now })).toBe(1);
  });
});
