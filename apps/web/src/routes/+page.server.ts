import { loadCourse, type CourseBundle } from "$lib/content";
import { questionTotal } from "$lib/courses";
import { loadShowcase, loadThinkers, type ShowcaseItem, type Thinker } from "$lib/showcase";
import type { QuestionCounts } from "@intellectify/content/question-index";

/**
 * The home page is rendered at build time so search engines read it without running the app (SPEC §16.5b).
 * Its counts, gallery, skill tree and thinkers come from the content files, read here at build time: the built
 * page carries only what it shows, not the files it was read from.
 */
export const ssr = true;
export const prerender = true;

type CourseEntry = { id: string; name: string; questions?: QuestionCounts };

export async function load({ fetch }) {
  const index = await fetch("/content/index.json")
    .then((r) => (r.ok ? (r.json() as Promise<CourseEntry[]>) : []))
    .catch(() => [] as CourseEntry[]);
  // Only courses with questions are shown: a course still being written has nothing to cover yet.
  const ready = index.filter((c) => questionTotal(c) > 0);
  const courses = (await Promise.all(ready.map((c) => loadCourse(fetch, c.id).catch(() => null)))).filter((c): c is CourseBundle => !!c);
  const [gallery, thinkers] = await Promise.all([
    courses[0] ? loadShowcase(fetch, courses[0]).catch(() => [] as ShowcaseItem[]) : ([] as ShowcaseItem[]),
    loadThinkers(fetch).catch(() => ({ people: [] as Thinker[], cards: 0 })),
  ]);
  return { index, courses, gallery, people: thinkers.people, cardCount: thinkers.cards };
}
