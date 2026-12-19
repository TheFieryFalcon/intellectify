/**
 * Course sign-up and the default course (SPEC §2.2). A student is signed up to one or more courses; the default
 * one opens after sign-in. Signing up never locks anything: any course can still be opened by its address.
 */
import type { MarkSource } from "@intellectify/engine";
import type { QuestionCounts } from "@intellectify/content/question-index";
import type { Profile } from "./backend";

/** A course in the site's course list (/content/index.json), in course order. */
export interface CourseEntry {
  id: string;
  name: string;
  shortName?: string;
  questions?: QuestionCounts;
}

/** Students who joined before course sign-up existed are signed up to this course alone. */
export const FIRST_COURSE = "specialist";

type CourseFields = Pick<Profile, "courses" | "defaultCourse">;

/** The courses the student is signed up to, in the order they signed up. */
export function enrolledIds(p: CourseFields | null | undefined): string[] {
  return p?.courses?.length ? p.courses : [FIRST_COURSE];
}

/** The course that opens after sign-in: the chosen default while signed up to it, else the first course signed up to. */
export function defaultCourseId(p: CourseFields | null | undefined): string {
  const ids = enrolledIds(p);
  return p?.defaultCourse && ids.includes(p.defaultCourse) ? p.defaultCourse : ids[0]!;
}

/**
 * Sign up to or leave a course. Leaving the last course is refused (null); leaving the default course makes the
 * first remaining one the default.
 */
export function withCourse(p: CourseFields, id: string, on: boolean): Required<CourseFields> | null {
  const ids = enrolledIds(p);
  const courses = on ? (ids.includes(id) ? ids : [...ids, id]) : ids.filter((c) => c !== id);
  if (!courses.length) return null;
  const current = defaultCourseId(p);
  return { courses, defaultCourse: courses.includes(current) ? current : courses[0]! };
}

/** Make a course the default, signing up to it if needed. */
export function withDefault(p: CourseFields, id: string): Required<CourseFields> {
  const ids = enrolledIds(p);
  return { courses: ids.includes(id) ? ids : [...ids, id], defaultCourse: id };
}

/**
 * Onboarding's first guess from where the maths mark is from: Specialist students also take Methods (SCSA
 * requires it), Methods students take Methods, and a Year 10 mark says nothing, so it starts with Specialist.
 */
export function suggestedCourses(source: MarkSource | null, available: readonly string[]): string[] {
  const pick = source === "y11-specialist" || source === "y12-specialist" ? ["specialist", "methods"] : source === "y11-methods" || source === "y12-methods" ? ["methods"] : [FIRST_COURSE];
  const out = pick.filter((c) => available.includes(c));
  return out.length ? out : available.slice(0, 1);
}

/** The total questions in a course entry, over every pool. */
export const questionTotal = (c: CourseEntry): number => Object.values(c.questions ?? {}).reduce((a, n) => a + (n ?? 0), 0);

/** A course's short name ("Specialist"), from the course list or, before it loads, from its ID. */
export function courseLabel(id: string, list: readonly CourseEntry[]): string {
  const c = list.find((e) => e.id === id);
  return c?.shortName ?? c?.name ?? id.charAt(0).toUpperCase() + id.slice(1);
}

let indexPromise: Promise<CourseEntry[]> | null = null;
/** Every course on the site, in course order (built by `pnpm content`). An empty list if it can't be read. */
export function loadCourseIndex(fetchFn: typeof fetch): Promise<CourseEntry[]> {
  indexPromise ??= fetchFn("/content/index.json")
    .then((r) => (r.ok ? (r.json() as Promise<CourseEntry[]>) : Promise.reject(new Error(String(r.status)))))
    .catch(() => {
      // Not kept, so the next call tries again.
      indexPromise = null;
      return [];
    });
  return indexPromise;
}
