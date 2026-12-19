import { describe, expect, it } from "vitest";
import { emptyProfile } from "./backend/types";
import { mergeProfile } from "./claim";
import { advance, currentYear, fogOn, ownYearGroup, schoolYearAt, schoolYearNow, schoolYearWindow, storedYear } from "./yearGroup";

const perth = (day: string, time = "12:00") => Date.parse(`${day}T${time}:00+08:00`);
const placed = (source: "y10" | "y11-methods" | "y12-specialist", at = perth("2026-03-01")) => ({ ...emptyProfile(), placement: { mark: 70, source, tiers: {}, at } });

describe("year groups (SPEC §5.3a)", () => {
  it("starts a school year the day after the last school day, in Perth", () => {
    // With no calendar loaded, Term 4 2026 ends on the WA rule's last Friday.
    const last = schoolYearWindow(2026).to;
    expect(schoolYearAt(last - 60_000)).toBe(2026);
    expect(schoolYearAt(last)).toBe(2027);
    expect(schoolYearAt(perth("2026-06-01"))).toBe(2026);
  });

  it("derives a year for students from before the question, from where their mark is from", () => {
    expect(storedYear(placed("y12-specialist"))).toMatchObject({ year: 12, schoolYear: 2026, start: { problems: 0, xp: 0 } });
    expect(storedYear(placed("y10"))!.year).toBe(11);
    expect(storedYear(emptyProfile())).toBeNull();
    const stored = { year: 10 as const, schoolYear: 2026, start: null };
    expect(storedYear({ ...placed("y12-specialist"), yearGroup: stored })).toBe(stored);
  });

  it("counts Year 10s as Year 11 for daily and monthly problems, and fogs Year 12 for both", () => {
    const p = (year: 10 | 11 | 12, schoolYear = schoolYearNow()) => ({ ...emptyProfile(), yearGroup: { year, schoolYear, start: null } });
    expect(ownYearGroup(p(10))).toBe(11);
    expect(ownYearGroup(p(12))).toBe(12);
    expect(ownYearGroup(null)).toBe(11);
    expect(fogOn(p(10))).toBe(true);
    expect(fogOn(p(11))).toBe(true);
    expect(fogOn({ ...p(11), hideYear12: false })).toBe(false);
    expect(fogOn(p(12))).toBe(false);
    expect(fogOn(null)).toBe(false);
    // A Year 11 from three school years ago is Year 12 now: the fog has lifted.
    expect(currentYear(p(11, 2020), 2026)).toBe(12);
  });

  it("moves Year 11s up with a WACE Rewind, and nothing else gets one", () => {
    const totals = { problems: 500, xp: 9000 };
    const y11 = { year: 11 as const, schoolYear: 2026, start: { problems: 100, xp: 1000 } };
    const step = advance(y11, 2027, totals)!;
    expect(step.next).toEqual({ year: 12, schoolYear: 2027, start: totals });
    expect(step.due).toEqual({ schoolYear: 2026, from: y11.start, to: totals, sinceJoining: false });
    // The same school year, a clock set back, or a Year 12: nothing changes.
    expect(advance(y11, 2026, totals)).toBeNull();
    expect(advance(y11, 2025, totals)).toBeNull();
    expect(advance({ year: 12, schoolYear: 2025, start: null }, 2027, totals)).toBeNull();
    // Year 10 to Year 11: no review.
    expect(advance({ year: 10, schoolYear: 2026, start: null }, 2027, totals)).toEqual({ next: { year: 11, schoolYear: 2027, start: totals }, due: null });
    // Away for two years: Year 10 to Year 12, and the review covers since they joined.
    expect(advance({ year: 10, schoolYear: 2025, start: null }, 2027, totals)!.due).toMatchObject({ schoolYear: 2026, sinceJoining: true });
    // Stored without a start (joined before year groups): since joining.
    expect(advance({ ...y11, start: null }, 2027, totals)!.due!.sinceJoining).toBe(true);
  });

  it("keeps the account's year group when claiming an anonymous one, else takes it", () => {
    const day = "2026-12-13";
    const a = { ...emptyProfile(), yearGroup: { year: 11 as const, schoolYear: 2026, start: null } };
    const b = { ...emptyProfile(), yearGroup: { year: 12 as const, schoolYear: 2026, start: null }, hideYear12: false };
    expect(mergeProfile(a, b, day).yearGroup!.year).toBe(11);
    expect(mergeProfile(emptyProfile(), b, day)).toMatchObject({ yearGroup: { year: 12 }, hideYear12: false });
  });
});
