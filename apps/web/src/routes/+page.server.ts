import { loadHome } from "$lib/home";

/**
 * The home page is rendered at build time so search engines read it without running the app (SPEC §16.5b).
 * Its counts, gallery, skill tree and thinkers come from the content files, read here at build time: the built
 * page carries only what it shows, not the files it was read from.
 */
export const ssr = true;
export const prerender = true;

export const load = ({ fetch }) => loadHome(fetch);
