// Static SPA: pages render in the browser (docs/SPEC.md §17.2), except the public pages, which turn on ssr and
// prerender in their own +page.ts so search engines read them as built (§16.5b).
export const ssr = false;
export const prerender = false;
