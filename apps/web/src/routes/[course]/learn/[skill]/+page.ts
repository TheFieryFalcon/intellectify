import { indexSkills, loadTutorial } from "$lib/content";

// Rendered at build time, the tutorial included, so search engines read it without running the app (SPEC §16.5b).
export const ssr = true;
export const prerender = true;

/** The tutorial, and its title and description for search results and link previews: the skill's summary (SPEC §3.1). */
export async function load({ parent, params, fetch }) {
  const { course } = await parent();
  const entry = indexSkills(course).get(params.skill);
  const tutorial = await loadTutorial(fetch, course.id, params.skill).catch(() => null);
  // Named the way students search: the skill, its section, WACE and the course (SPEC §16.5b).
  return {
    tutorial,
    meta: entry
      ? {
          title: `${entry.skill.name}: ${entry.section.name}, WACE ${course.name} Tutorial`,
          description: `Free WACE ATAR ${course.name} tutorial on ${entry.skill.name} (Unit ${entry.unit}, ${entry.section.name}): ${entry.skill.summary}`,
        }
      : { title: undefined, description: undefined },
  };
}
