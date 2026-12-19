import { describe, expect, it } from "vitest";
import { levelForXp, levelProgress, tierForLevel, XP, xpForLevel } from "../src/index.js";

describe("level curve", () => {
  it("matches the spec's tier table", () => {
    expect([10, 25, 50, 100, 150, 200, 300, 400, 500, 750].map(xpForLevel)).toEqual([
      1495, 4127, 8899, 21399, 38899, 61399, 121399, 201399, 301399, 638899,
    ]);
  });

  it("each level costs 101 + 2L, plus an early extra that shrinks from 60 to nothing by level 50", () => {
    const cost = (L: number) => xpForLevel(L + 1) - xpForLevel(L);
    expect([1, 2, 10, 25, 49].map(cost)).toEqual([163, 164, 170, 182, 200]); // about 10 minutes at the start
    for (const L of [50, 51, 120, 499]) expect(cost(L)).toBe(101 + 2 * L);
    for (let L = 1; L < 100; L++) expect(cost(L + 1)).toBeGreaterThanOrEqual(cost(L)); // never gets cheaper
  });

  it("inverts exactly at every boundary", () => {
    for (let L = 1; L <= 1000; L++) {
      expect(levelForXp(xpForLevel(L))).toBe(L);
      if (L > 1) expect(levelForXp(xpForLevel(L) - 1)).toBe(L - 1);
    }
  });

  it("starts at level 1 Basic", () => {
    expect(levelProgress(0)).toMatchObject({ level: 1, into: 0, needed: 163 });
    expect(levelProgress(0).tier.name).toBe("Basic");
  });

  it("maps levels to tiers", () => {
    expect([9, 10, 99, 100, 499, 500, 749, 750, 2000].map((l) => tierForLevel(l).name)).toEqual([
      "Basic", "Bronze", "Gold", "Platinum", "Vibranium", "Solarium", "Solarium", "Antimatter", "Antimatter",
    ]);
  });
});

describe("XP sources", () => {
  it("pays more XP a minute at higher tiers, by usual solve time (SPEC §4, §12.4)", () => {
    expect([1, 2, 3, 4, 5].map((t) => XP.question(t, 1))).toEqual([1, 5, 20, 65, 150]);
    expect([1, 2, 3, 4, 5].map((t) => XP.freeResponse(t, 1))).toEqual([5, 18, 45, 150, 375]);
    // Minutes per question at the middle of each tier's usual time, auto-marked and written.
    const perMinute = (xp: (t: number) => number, minutes: number[]) => minutes.map((m, i) => xp(i + 1) / m);
    for (const rates of [
      perMinute((t) => XP.question(t, 1), [0.25, 1, 3.5, 10, 20]),
      perMinute((t) => XP.freeResponse(t, 1), [1, 3.5, 7.5, 22.5, 50]),
    ]) {
      for (let i = 1; i < rates.length; i++) expect(rates[i]!).toBeGreaterThan(rates[i - 1]!);
    }
  });
  it("pays a tenth for a wrong answer, rounded down, and at least 1 for a right one", () => {
    expect([1, 2, 3, 4, 5].map((t) => XP.question(t, 0))).toEqual([0, 0, 2, 6, 15]);
    expect(XP.question(1, 0.3)).toBe(1);
    expect(XP.question(3, 0.5)).toBe(10);
    expect(XP.question(4, 0.05)).toBe(6);
    expect(XP.question(6, 1)).toBe(150);
  });
  it("pays rank-ups mostly at the top ranks, more in total than before", () => {
    const ranks = [1, 2, 3, 4, 5].map((r) => XP.rankUp(r));
    expect(ranks).toEqual([13, 27, 80, 240, 400]);
    expect(ranks.reduce((a, b) => a + b)).toBeGreaterThanOrEqual(27 + 53 + 107 + 187 + 333);
    expect([1, 2, 3, 4, 5].map((r) => XP.responseRankUp(r))).toEqual([4, 9, 27, 80, 133]);
  });
  it("pays two thirds of the earlier values (SPEC §12.4)", () => {
    expect([XP.tutorialFirstRead, XP.sectionQuiz, XP.unitQuiz, XP.sectionChallenge, XP.monthlyMilestone]).toEqual([27, 33, 67, 133, 67]);
    expect([XP.discussionPost, XP.confirmedReport, XP.firstVisitOfDay]).toEqual([13, 33, 13]);
    expect([1, 3, 5].map((t) => XP.daily(t))).toEqual([27, 40, 53]);
    expect(XP.freeResponse(3, 1)).toBe(45);
    expect(XP.achievement(30)).toBe(80);
  });
});

describe("pace (SPEC §12.4)", () => {
  it("puts Solarium at about 750 hours of 400 XP/hour", () => {
    expect(Math.abs(xpForLevel(500) / 400 - 750)).toBeLessThan(5); // ≈753 hours with the early extra
  });
});
