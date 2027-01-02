import { loadPastPaper, loadPastPapersIndex, yearSpan } from "$lib/pastPapers";
import { PRERENDER_REFERENCE } from "$lib/backend/context";

// Rendered at build time so search engines read it (SPEC §8.7, §16.5b).
export const ssr = true;
export const prerender = PRERENDER_REFERENCE;

/** Every paper, and each paper's file for the signed-in results table. */
export async function load({ fetch, parent }) {
  const { course } = await parent();
  const index = await loadPastPapersIndex(fetch, course.id);
  const papers = (await Promise.all(index.papers.map((p) => loadPastPaper(fetch, course.id, p.year)))).filter((p) => p !== null);
  const years = index.papers.map((p) => p.year);
  const span = yearSpan(years);
  return {
    index,
    papers,
    meta: {
      title: `WACE ${course.name} Past Papers and Marking Keys${span ? `, ${span}` : ""}`,
      description: `Every WACE ATAR ${course.name} exam${span ? ` from ${span}` : ""}, with SCSA's marking key and every question tagged by skill. Mark your own paper and see your strengths and weaknesses.`,
    },
  };
}
