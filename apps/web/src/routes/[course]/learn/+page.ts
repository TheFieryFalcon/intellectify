// Rendered at build time so search engines read it without running the app (SPEC §16.5b).
export const ssr = true;
export const prerender = true;

/** The tutorials index's title and description for search results and link previews (SPEC §3.1, §16.5b). */
export async function load({ parent }) {
  const { course } = await parent();
  return {
    meta: {
      title: `${course.name} Tutorials`,
      description: `Free ${course.name} tutorials for WACE ATAR students in Western Australia. Each one teaches a skill from scratch, up to a typical exam question.`,
    },
  };
}
