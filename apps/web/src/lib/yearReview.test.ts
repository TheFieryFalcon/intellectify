import { describe, expect, it } from "vitest";
import { emptyProgress, type StoredSkillState } from "./backend/types";
import type { CourseBundle } from "./content";
import { buildYearReview, type ReviewInputs } from "./yearReview";
import { rankLine, reviewRows } from "./components/year/reviewImage";

const skill = (id: string) => ({ id, name: id.toUpperCase(), summary: "", size: "medium" as const, dotPoints: [], reviewDotPoints: [], prereqs: [], external: [], subsections: [], weight: 1, questionCount: 1, hasTutorial: false });
const bundle = {
  schedules: [],
  id: "specialist",
  name: "Specialist",
  versions: [],
  responseSkills: [],
  units: [{ number: 1, year: 11, sections: [{ id: "s", code: "1.1", name: "S", hours: 1, skills: ["a", "b", "c", "d", "e"].map(skill) }] }],
} as unknown as CourseBundle;
const st = (rank: number, theta: number) => ({ rank, theta, resolved: 5 }) as unknown as StoredSkillState;

const inputs = (over: Partial<ReviewInputs> = {}): ReviewInputs => ({
  due: { schoolYear: 2026, from: { problems: 40, xp: 500 }, to: { problems: 340, xp: 6500 }, sinceJoining: false },
  jobs: [
    { createdAt: 2_000, status: "marked" },
    { createdAt: 3_000, status: "pending" },
    { createdAt: 500, status: "marked" },
  ],
  jobLimit: 100,
  window: { from: 1_000, to: 10_000 },
  courses: [{ bundle, progress: { ...emptyProgress(), skills: { a: st(3, 1500), b: st(4, 1600), c: st(4, 1650), d: st(1, 1200) } } }],
  economy: { cards: 12, axioms: 3 },
  at: 1,
  ...over,
});

describe("Year in Review (SPEC §5.3a)", () => {
  it("counts the school year by difference, and only marked answers within it", () => {
    const r = buildYearReview(inputs());
    expect(r).toMatchObject({ schoolYear: 2026, questions: 300, xp: 6000, written: 1, writtenCapped: false, cards: 12, axioms: 3 });
  });
  it("ranks the best three skills by rank, then score, and counts ranks", () => {
    const r = buildYearReview(inputs());
    expect(r.best.map((b) => b.skill)).toEqual(["c", "b", "a"]);
    expect(r.ranks).toEqual({ 1: 1, 3: 1, 4: 2 });
    expect(rankLine(r.ranks)).toBe("Platinum 2, Gold 1, Bronze 1");
  });
  it("covers everything since joining when the student joined before the school year", () => {
    const r = buildYearReview(inputs({ due: { schoolYear: 2026, from: null, to: { problems: 10, xp: 100 }, sinceJoining: true } }));
    expect(r).toMatchObject({ questions: 10, xp: 100, written: 2, sinceJoining: true });
  });
  it("marks the written count as capped when the job list was full", () => {
    const jobs = Array.from({ length: 100 }, (_, i) => ({ createdAt: 2_000 + i, status: "marked" }));
    expect(buildYearReview(inputs({ jobs })).writtenCapped).toBe(true);
  });
  it("hides cards and Axioms when rewards are off", () => {
    const r = buildYearReview(inputs());
    expect(reviewRows(r, false).map(([l]) => l)).not.toContain("Axioms");
    expect(reviewRows(r, true).map(([l]) => l)).toEqual(expect.arrayContaining(["Thinker cards", "Axioms"]));
  });
});
