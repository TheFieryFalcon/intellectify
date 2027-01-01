/** What the home page shows (SPEC §16.5b), from the content files: counts, gallery, skill tree and thinkers. */
import { loadCourse, type CourseBundle } from "./content";
import { loadPastPapersIndex } from "./pastPapers";
import { loadShowcase, loadThinkers, type ShowcaseItem, type Thinker } from "./showcase";
import type { QuestionCounts } from "@intellectify/content/question-index";

type CourseEntry = { id: string; name: string; questions?: QuestionCounts; public?: boolean };

export async function loadHome(fetch: typeof globalThis.fetch) {
  const index = await fetch("/content/index.json")
    .then((r) => (r.ok ? (r.json() as Promise<CourseEntry[]>) : []))
    .catch(() => [] as CourseEntry[]);
  // A course still being written isn't shown yet (SPEC §2.2).
  const ready = index.filter((c) => c.public);
  const courses = (await Promise.all(ready.map((c) => loadCourse(fetch, c.id).catch(() => null)))).filter((c): c is CourseBundle => !!c);
  // Only some courses have past papers yet (SPEC §8.7).
  const [papers, gallery, thinkers] = await Promise.all([
    Promise.all(courses.map((c) => loadPastPapersIndex(fetch, c.id).then((p) => p.papers.length > 0).catch(() => false))),
    Promise.all(courses.map((c) => loadShowcase(fetch, c).catch(() => [] as ShowcaseItem[]))).then((g) => g.flat()),
    loadThinkers(fetch).catch(() => ({ people: [] as Thinker[], cards: 0 })),
  ]);
  return { index, courses, withPapers: courses.filter((_, i) => papers[i]).map((c) => c.id), gallery, people: thinkers.people, cardCount: thinkers.cards };
}

export type HomeData = Awaited<ReturnType<typeof loadHome>>;
