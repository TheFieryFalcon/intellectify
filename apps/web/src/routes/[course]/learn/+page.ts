/** The tutorials index's description for search results (SPEC §3.1, §16.5b). */
export async function load({ parent }) {
  const { course } = await parent();
  return { meta: { description: `Free ${course.name} tutorials for WACE ATAR students in Western Australia. Each one teaches a skill from scratch, up to a typical exam question.` } };
}
