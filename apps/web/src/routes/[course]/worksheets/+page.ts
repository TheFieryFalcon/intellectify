// Rendered at build time so search engines read it without running the app (SPEC §16.5b, §16.5c).
export const ssr = true;
export const prerender = true;

/** The worksheets index's title and description for search results and link previews. */
export async function load({ parent }) {
  const { course } = await parent();
  return {
    meta: {
      title: `${course.name} Practice Questions and Worksheets for WACE`,
      description: `Free WACE ATAR ${course.name} practice questions for Years 11 and 12, a worksheet for every skill, easiest first, to print or answer online.`,
    },
  };
}
