// Rendered at build time so search engines read it without running the app (SPEC §16.5b).
export const ssr = true;
export const prerender = true;

/** The tutorials index's title and description for search results and link previews (SPEC §3.1, §16.5b). */
export async function load({ parent }) {
  const { course } = await parent();
  return {
    meta: {
      title: `${course.name} Tutorials for WACE ATAR`,
      description: `Free WACE ATAR ${course.name} tutorials for Years 11 and 12 in Western Australia: vectors, complex numbers, combinatorics, proof and more, each from scratch to a typical exam question.`,
    },
  };
}
