import { describe, expect, it } from "vitest";
import type { CourseSchedule } from "@intellectify/content";
import { courseStreak, currentStreak, dailyTarget, dailyTier, newerDaily, pickDaily, recordDay, seededRandom, dailySolved } from "./daily";
import type { DailyRecord } from "./backend/types";
import type { QuestionT } from "./content";

const sched: CourseSchedule[] = [
  {
    yearGroup: 11,
    year: 2026,
    blocks: [
      { from: 1, to: 2, name: "Proof", skills: ["logic"] },
      { from: 8, to: 9, name: "Circles", skills: ["circles"] },
      { from: 21, to: 21, name: "Vector proofs", skills: ["vproofs"] },
      { from: 22, to: 23, name: "Trig", skills: ["trig"] },
    ],
  },
];
const has = (s: string) => s !== "trig";

describe("daily problem (SPEC §8.5)", () => {
  it("ramps the tier through the week", () => {
    expect(["2026-11-23", "2026-11-24", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29"].map(dailyTier)).toEqual([1, 2, 3, 3, 4, 4]);
  });
  it("targets the block just learnt, stepping back past blocks without questions", () => {
    expect(dailyTarget(sched, 11, "2026-03-18", has, [])!.name).toBe("Proof"); // T1 W7: circles start in W8
    expect(dailyTarget(sched, 11, "2026-03-25", has, [])).toEqual({ skills: ["circles"], name: "Circles", earlier: false }); // T1 W8
  });
  it("uses the nearest earlier block with questions, in term and in the holidays", () => {
    expect(dailyTarget(sched, 11, "2026-07-01", has, [])!.name).toBe("Vector proofs"); // Term 2 holidays: trig has no questions
    expect(dailyTarget(sched, 11, "2026-11-27", has, [])).toEqual({ skills: ["vproofs"], name: "Vector proofs", earlier: true });
    expect(dailyTarget(sched, 11, "2026-02-03", has, [])!.name).toBe("Proof");
  });
  it("lets a year group without an outline revise everything", () => {
    expect(dailyTarget(sched, 12, "2026-11-27", has, ["logic", "trig", "circles"])).toEqual({ skills: ["logic", "circles"], name: "Everything so far", earlier: false });
  });
  it("picks the same question for the same seed, at the day's tier or the nearest", () => {
    const q = (id: string, rating: number) => ({ id, rating }) as QuestionT;
    const pool = [q("a", 1100), q("b", 1300), q("c", 1320), q("d", 1600)];
    expect(pickDaily(pool, 2, seededRandom("2026-11-27:11"))!.id).toBe(pickDaily(pool, 2, seededRandom("2026-11-27:11"))!.id);
    expect(pickDaily(pool, 3, seededRandom("x"))!.id).toMatch(/^[bc]$/);
  });
  it("keeps a streak alive through yesterday only", () => {
    expect(currentStreak({ lastSolved: "2026-11-26", streak: 4 }, "2026-11-27")).toBe(4);
    expect(currentStreak({ lastSolved: "2026-11-25", streak: 4 }, "2026-11-27")).toBe(0);
  });
});

describe("dailySolved", () => {
  it("counts only full marks, since a daily problem can be tried again", () => {
    expect(dailySolved(1)).toBe(true);
    expect(dailySolved(0.999)).toBe(false);
    expect(dailySolved(0.7)).toBe(false);
    expect(dailySolved(0)).toBe(false);
  });
});

describe("daily streaks", () => {
  const empty: DailyRecord = { lastSolved: null, streak: 0, best: 0, done: {} };
  const play = (d: DailyRecord, ...plays: [day: string, course: string, year: 11 | 12, state: "solved" | "tried" | "revealed", own?: 11 | 12][]) =>
    plays.reduce((r, [day, course, year, state, own = 11]) => recordDay(r, `2026-11-${day}:${course}:${year}`, state, own), d);
  const streak = (d: DailyRecord, course: string) => courseStreak(d, course).streak;

  it("counts each course on its own", () => {
    const d = play(empty, ["23", "specialist", 11, "solved"], ["23", "methods", 11, "solved"], ["24", "specialist", 11, "solved"], ["25", "specialist", 11, "solved"], ["25", "methods", 11, "solved"]);
    expect([streak(d, "specialist"), streak(d, "methods"), streak(d, "physics")]).toEqual([3, 1, 0]);
    expect(d).toMatchObject({ lastSolved: "2026-11-25", streak: 3, best: 3 });
  });

  it("isn't saved by the other year group's problem", () => {
    const d = play(empty, ["23", "specialist", 11, "solved"], ["24", "specialist", 12, "solved"], ["25", "specialist", 11, "solved"]);
    expect(streak(d, "specialist")).toBe(1);
    // Looking at the other year's problem first doesn't cost the day.
    expect(streak(play(empty, ["23", "specialist", 11, "solved"], ["24", "specialist", 12, "revealed"], ["24", "specialist", 11, "solved"]), "specialist")).toBe(2);
  });

  it("isn't saved by changing year in Settings after a try", () => {
    const start = play(empty, ["23", "specialist", 11, "solved"]);
    for (const first of ["tried", "revealed"] as const) expect(courseStreak(play(start, ["24", "specialist", 11, first], ["24", "specialist", 12, "solved", 12]), "specialist")).toMatchObject({ lastSolved: "2026-11-23", streak: 1 });
    // A real move to Year 12 carries on from the next problem.
    expect(streak(play(start, ["24", "specialist", 12, "solved", 12]), "specialist")).toBe(2);
  });

  it("joins up when a written answer is marked after the next day's solve", () => {
    const d = play(empty, ["22", "specialist", 11, "solved"], ["23", "specialist", 11, "solved"], ["24", "specialist", 11, "tried"], ["25", "specialist", 11, "solved"]);
    expect(streak(d, "specialist")).toBe(1);
    expect(courseStreak(play(d, ["24", "specialist", 11, "solved"]), "specialist")).toMatchObject({ lastSolved: "2026-11-25", streak: 4 });
  });

  it("splits an old shared streak by the course of each solve", () => {
    const done = { "2026-11-23:specialist:11": "solved", "2026-11-24:specialist:11": "solved", "2026-11-24:methods:11": "solved", "2026-11-25:specialist:11": "solved" } as const;
    const old: DailyRecord = { lastSolved: "2026-11-25", streak: 3, best: 5, done: { ...done } };
    expect(courseStreak(old, "specialist")).toMatchObject({ streak: 3, best: 5 });
    expect(courseStreak(old, "methods")).toMatchObject({ lastSolved: "2026-11-24", streak: 1, best: 1 });
    // Older days have dropped off the list: the only course solved every listed day keeps the whole streak.
    expect(courseStreak({ ...old, streak: 60, best: 60 }, "specialist")).toMatchObject({ streak: 60, best: 60 });
    expect(streak(play(old, ["26", "methods", 11, "solved"]), "specialist")).toBe(3);
  });

  it("merges two copies course by course", () => {
    const base = play(empty, ["23", "specialist", 11, "solved"], ["23", "methods", 11, "solved"]);
    const a = play(base, ["24", "specialist", 11, "solved"]), b = play(base, ["24", "methods", 11, "solved"], ["25", "methods", 11, "solved"]);
    for (const m of [newerDaily(a, b)!, newerDaily(b, a)!]) expect([streak(m, "specialist"), streak(m, "methods")]).toEqual([2, 3]);
  });
});
