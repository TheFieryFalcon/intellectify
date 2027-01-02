import { error } from "@sveltejs/kit";
import { loadPastPaper } from "$lib/pastPapers";
import { PRERENDER_REFERENCE } from "$lib/backend/context";

// Rendered at build time so search engines read the paper and its key (SPEC §8.7, §16.5b).
export const ssr = true;
export const prerender = PRERENDER_REFERENCE;

export async function load({ fetch, params, parent }) {
  const { course } = await parent();
  const paper = /^\d{4}$/.test(params.year) ? await loadPastPaper(fetch, course.id, Number(params.year)) : null;
  if (!paper) error(404, "No such paper");
  const total = paper.sections.reduce((t, s) => t + s.points, 0);
  const [one, two] = paper.sections;
  return {
    paper,
    meta: {
      title: `${paper.year} WACE ${course.name} Exam and Marking Key`,
      description: `The ${paper.year} WACE ATAR ${course.name} exam with SCSA's marking key: ${one!.name} (${one!.calculator ? "calculator-assumed" : "calculator-free"}, ${one!.points} points) and ${two!.name} (${two!.calculator ? "calculator-assumed" : "calculator-free"}, ${two!.points} points), ${total} points in all. Every question tagged by skill.`,
    },
  };
}
