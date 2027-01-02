import { afterEach, describe, expect, it, vi } from "vitest";
import { emptyProgress } from "./backend/types";
import type { CourseBundle, QuestionT } from "./content";
import { activePeek, addPeek, clearPeek, mergePeeks, PEEK_LIMIT, PEEK_WINDOW_MS, peekKey, setPeekSource } from "./peeks.svelte";
import { serveOne } from "./practice";
import { recordResult } from "./record";
import { pickNext, specFromParams } from "./revision";
import type { ProfileStore } from "./profile.svelte";
import type { CourseProgressStore } from "./session.svelte";

const DAY = 86_400_000;

const q = (over: Partial<QuestionT> = {}): QuestionT => ({
  id: "spec.a.one.q1",
  version: 1,
  status: "draft",
  skills: { primary: "spec.a.one", secondary: [] },
  rating: 1500,
  responseSkills: { calculation: 1450 },
  requiresCalculator: false,
  pool: "practice",
  requires: [],
  stem: "n = {{n}}",
  parts: [{ id: "a", marks: 2, answer: { type: "numeric", key: 1 } }],
  solution: "It.",
  ...over,
});

const course: CourseBundle = {
  schedules: [],
  id: "c",
  name: "C",
  shortName: "C",
  order: 1,
  versions: [],
  responseSkills: [],
  units: [
    {
      number: 1,
      year: 11,
      sections: [
        {
          id: "a",
          code: "1.1",
          name: "A",
          hours: 1,
          skills: [{ id: "spec.a.one", name: "one", summary: "", size: "medium" as const, dotPoints: ["1.1.1"], reviewDotPoints: [], prereqs: [], external: [], subsections: [], weight: 1, questionCount: 1, hasTutorial: false }],
        },
      ],
    },
  ],
} as unknown as CourseBundle;

afterEach(() => setPeekSource(() => ({})));

describe("peek keys and the 7-day window", () => {
  it("keys a generated question by its generation, and a fixed or written one by the question", () => {
    expect(peekKey("q", null, null)).toBe("q");
    expect(peekKey("q", null, {})).toBe("q");
    expect(peekKey("q", 0, { b: 1, a: 0 })).toBe("q#0:a=0,b=1");
    expect(peekKey("q", 1, null)).not.toBe(peekKey("q", 0, null));
    expect(peekKey("q", 2, { a: 1 }, true)).toBe("q");
  });

  it("counts a peek for 7 days, only before the answer, and keeps the newest PEEK_LIMIT", () => {
    const t = 1_000 * DAY;
    const p = addPeek({}, "q", t);
    expect(activePeek(p, "q", t + 6 * DAY)).toBe(true);
    expect(activePeek(p, "q", t + PEEK_WINDOW_MS)).toBe(false);
    expect(activePeek(p, "q", t - 1)).toBe(false); // a written answer submitted before the peek
    expect(addPeek(p, "q", t + DAY).q).toBe(t); // the first peek's time is kept
    expect(clearPeek(p, "q")).toEqual({});
    let many = {};
    for (let i = 0; i < PEEK_LIMIT + 5; i++) many = addPeek(many, `q${i}`, t + i);
    expect(Object.keys(many)).toHaveLength(PEEK_LIMIT);
    expect("q0" in many).toBe(false);
    expect(mergePeeks({ a: 5, b: 1 }, { b: 3 })).toEqual({});
    expect(mergePeeks({ a: Date.now() - 5 }, { a: Date.now() - 1 }).a).toBeGreaterThan(Date.now() - 5);
  });
});

describe("serving around a peek", () => {
  it("serves another generation of a peeked question, but never changes a seeded serve", () => {
    const question = q({ variants: [{ n: 1 }, { n: 2 }, { n: 3 }] });
    setPeekSource(() => ({ [peekKey(question.id, 0, null)]: Date.now() }));
    for (let i = 0; i < 30; i++) expect(serveOne(question).variant).not.toBe(0);
    expect(serveOne(question, () => 0).variant).toBe(0);
  });

  it("leaves a peeked fixed question in revision until no other remains", () => {
    const entry = (id: string) => ({ id, title: id, skill: "a", skills: ["a"], subsection: "One", section: "s1", unit: 1, year: 11, rating: 1000, tier: 2, kind: "auto" as const, answerTypes: ["numeric"], tags: [], pool: "practice" as const, later: false, calculator: false, variants: 0, source: "x" });
    const spec = specFromParams(new URLSearchParams({ mode: "custom" }));
    const pool = [entry("a"), entry("b")];
    const avoid = (id: string) => id === "a";
    expect(pickNext(pool, spec, new Set(), new Set(), () => 0, avoid)!.id).toBe("b");
    expect(pickNext([entry("a")], spec, new Set(), new Set(), () => 0, avoid)!.id).toBe("a");
  });
});

describe("a peeked answer", () => {
  function fakes(peeks: Record<string, number>) {
    const store = { progress: emptyProgress(), freshen: vi.fn().mockResolvedValue(undefined), save: vi.fn().mockResolvedValue(undefined) };
    const profile = {
      profile: { peeks },
      answeredPeek: vi.fn(),
      countProblem: vi.fn(),
      publishCourse: vi.fn(),
      grantQuestion: vi.fn().mockResolvedValue(10),
      grant: vi.fn().mockResolvedValue(undefined),
    };
    return { store: store as unknown as CourseProgressStore, profile: profile as unknown as ProfileStore, raw: { store, profile } };
  }
  const solved = [{ id: "a", marks: 2, solvedOn: 1 }];

  it("leaves θ alone, earns nothing, and uses the peek up", async () => {
    const question = q();
    const f = fakes({ [question.id]: Date.now() - DAY });
    const r = await recordResult({ course, store: f.store, profile: f.profile, served: { question, variant: null, words: null }, parts: solved, answers: ["1"] });
    expect(r.peeked).toBe(true);
    expect(r.xp).toBe(0);
    expect(r.summary.primary.deltaTheta).toBe(0);
    expect(f.raw.store.save.mock.calls[0]![0].skills).toEqual({});
    expect(f.raw.profile.grantQuestion).not.toHaveBeenCalled();
    expect(f.raw.profile.answeredPeek).toHaveBeenCalledWith(question.id);
  });

  it("counts in full for another generation, or once the 7 days are up", async () => {
    const question = q({ variants: [{ n: 1 }, { n: 2 }] });
    const f = fakes({ [peekKey(question.id, 0, null)]: Date.now() - DAY });
    const other = await recordResult({ course, store: f.store, profile: f.profile, served: { question, variant: 1, words: null }, parts: solved, answers: ["1"] });
    expect(other.peeked).toBe(false);
    expect(other.summary.primary.deltaTheta).toBeGreaterThan(0);
    const g = fakes({ [question.id]: Date.now() - 8 * DAY });
    const late = await recordResult({ course, store: g.store, profile: g.profile, served: { question: q(), variant: null, words: null }, parts: solved, answers: ["1"] });
    expect(late.peeked).toBe(false);
    expect(g.raw.profile.grantQuestion).toHaveBeenCalled();
  });
});
