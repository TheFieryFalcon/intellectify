import { error } from "@sveltejs/kit";
import { topics } from "$lib/topics";
import { loadPastPapersIndex } from "$lib/pastPapers";
import { PRERENDER_REFERENCE } from "$lib/backend/context";

// Rendered at build time so search engines read it without running the app (SPEC §16.5b, §16.5d).
export const ssr = true;
export const prerender = PRERENDER_REFERENCE;

/** A topic page's title and description for search results and link previews. */
export async function load({ parent, params, fetch }) {
  const { course } = await parent();
  const topic = topics(course).find((t) => t.section.id === params.section);
  if (!topic) error(404, "No such topic");
  const s = topic.section;
  const skills = s.skills.map((k) => k.name).join(", ");
  const pastPapers = await loadPastPapersIndex(fetch, course.id).catch(() => null);
  return {
    pastParts: Object.fromEntries(s.skills.map((k) => [k.id, pastPapers?.bySkill[k.id] ?? []])),
    meta: {
      title: `${s.name}: WACE ${course.name} Tutorials and Practice Questions`,
      description: `Free WACE ATAR ${course.name} tutorials and ${topic.questions} practice questions on ${s.name.toLowerCase()} (Unit ${topic.unit}, Year ${topic.year}): ${skills}.`,
    },
  };
}
