/**
 * Topics (SPEC §16.5d): one public page per syllabus section, with its skills' tutorials and practice
 * questions, for searches that name a topic ("vectors mathematics specialist", "complex numbers wace").
 * A section has a page once any of its skills has a tutorial or practice questions.
 */
import type { CourseBundle } from "./content";

type Unit = CourseBundle["units"][number];
type Section = Unit["sections"][number];

export interface Topic {
  unit: number;
  year: number;
  section: Section;
  tutorials: number;
  questions: number;
}

/** Whether a section has a topic page. */
export const hasTopic = (s: Pick<Section, "skills">) => s.skills.some((k) => k.hasTutorial || k.questionCount > 0);

/** The sections with a topic page, in syllabus order. */
export function topics(course: CourseBundle): Topic[] {
  return course.units.flatMap((u) =>
    u.sections.filter(hasTopic).map((s) => ({
      unit: u.number,
      year: u.year,
      section: s,
      tutorials: s.skills.filter((k) => k.hasTutorial).length,
      questions: s.skills.reduce((n, k) => n + k.questionCount, 0),
    })),
  );
}

export const topicPath = (course: string, section: string) => `/${course}/topics/${section}`;
