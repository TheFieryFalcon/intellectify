import { indexSkills } from "$lib/content";

/** The tutorial's description for search results: the skill's summary (SPEC §3.1, §16.5b). */
export async function load({ parent, params }) {
  const { course } = await parent();
  const skill = indexSkills(course).get(params.skill)?.skill;
  return { meta: { description: skill?.summary ? `${skill.name}: ${skill.summary}` : undefined } };
}
