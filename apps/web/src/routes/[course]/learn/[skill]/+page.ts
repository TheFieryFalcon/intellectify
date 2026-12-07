import { indexSkills, loadTutorial } from "$lib/content";

// Rendered at build time, the tutorial included, so search engines read it without running the app (SPEC §16.5b).
export const ssr = true;
export const prerender = true;

/** The tutorial, and its title and description for search results and link previews: the skill's summary (SPEC §3.1). */
export async function load({ parent, params, fetch }) {
  const { course } = await parent();
  const skill = indexSkills(course).get(params.skill)?.skill;
  const tutorial = await loadTutorial(fetch, course.id, params.skill).catch(() => null);
  return {
    tutorial,
    meta: { title: skill ? `Tutorial: ${skill.name}` : undefined, description: skill?.summary ? `${skill.name}: ${skill.summary}` : undefined },
  };
}
