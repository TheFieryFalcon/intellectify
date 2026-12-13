/**
 * Year in Review (SPEC §5.3a): a Year 11's school year in one card, made the first time they open the app as a
 * Year 12. Totals come by difference from the moment the school year began for them; ranks, cards and Axioms
 * are as they stand.
 */
import type { CourseProgress, YearReview, YearReviewDue } from "./backend";
import type { CourseBundle } from "./content";

export interface ReviewInputs {
  due: YearReviewDue;
  /** The student's latest marking jobs (at most `jobLimit`), for written answers marked in the school year. */
  jobs: { createdAt: number; status: string }[];
  jobLimit: number;
  /** The school year's span (ms): from the day after the previous last school day to the end of its own. */
  window: { from: number; to: number };
  courses: { bundle: CourseBundle; progress: CourseProgress }[];
  /** Owned thinker cards and Axioms proven; null when the economy didn't load. */
  economy: { cards: number; axioms: number } | null;
  at: number;
}

export function buildYearReview(i: ReviewInputs): YearReview {
  const from = i.due.from ?? { problems: 0, xp: 0 };
  const inYear = (t: number) => (i.due.sinceJoining || t >= i.window.from) && t <= i.window.to;
  const written = i.jobs.filter((j) => j.status === "marked" && inYear(j.createdAt)).length;
  const skills = i.courses.flatMap(({ bundle, progress }) =>
    bundle.units.flatMap((u) =>
      u.sections.flatMap((s) =>
        s.skills.map((k) => {
          const st = progress.skills[k.id];
          return { course: bundle.id, skill: k.id, name: k.name, rank: st?.rank ?? 0, theta: st && st.resolved > 0 ? st.theta : 0 };
        }),
      ),
    ),
  );
  const ranked = skills.filter((k) => k.rank > 0);
  const ranks: Record<string, number> = {};
  for (const k of ranked) ranks[k.rank] = (ranks[k.rank] ?? 0) + 1;
  const best = [...ranked]
    .sort((a, b) => b.rank - a.rank || b.theta - a.theta)
    .slice(0, 3)
    .map(({ course, skill, name, rank }) => ({ course, skill, name, rank }));
  return {
    schoolYear: i.due.schoolYear,
    sinceJoining: i.due.sinceJoining,
    questions: Math.max(0, i.due.to.problems - from.problems),
    written,
    writtenCapped: i.jobs.length >= i.jobLimit && written > 0,
    xp: Math.max(0, i.due.to.xp - from.xp),
    best,
    ranks,
    cards: i.economy?.cards ?? 0,
    axioms: i.economy?.axioms ?? 0,
    at: i.at,
  };
}
