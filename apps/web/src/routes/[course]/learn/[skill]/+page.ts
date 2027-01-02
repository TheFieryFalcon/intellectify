import { indexSkills, loadTutorial } from "$lib/content";
import { loadPastPapersIndex } from "$lib/pastPapers";
import { PRERENDER_REFERENCE } from "$lib/backend/context";

// Rendered at build time, the tutorial included, so search engines read it without running the app (SPEC §16.5b).
export const ssr = true;
export const prerender = PRERENDER_REFERENCE;

/** The tutorial, and its title and description for search results and link previews: the skill's summary (SPEC §3.1). */
export async function load({ parent, params, fetch }) {
  const { course } = await parent();
  const entry = indexSkills(course).get(params.skill);
  const [tutorial, pastPapers] = await Promise.all([loadTutorial(fetch, course.id, params.skill).catch(() => null), loadPastPapersIndex(fetch, course.id).catch(() => null)]);
  // Named the way students search: the skill, its section, WACE and the course (SPEC §16.5b).
  return {
    tutorial,
    pastParts: pastPapers?.bySkill[params.skill] ?? [],
    meta: entry
      ? {
          title: `${entry.skill.name}: ${entry.section.name}, WACE ${course.name} Tutorial`,
          description: `Free WACE ATAR ${course.name} tutorial on ${entry.skill.name} (Unit ${entry.unit}, ${entry.section.name}): ${entry.skill.summary}`,
        }
      : { title: undefined, description: undefined },
  };
}
