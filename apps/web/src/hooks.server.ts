import type { Handle } from "@sveltejs/kit";

/**
 * Runs when public pages are prerendered at build time (SPEC §16.5b). app.html has a default
 * <title>Intellectify</title> for pages that render in the browser; a prerendered page that sets its own title
 * keeps only that one.
 */
export const DEFAULT_TITLE = "<title>Intellectify</title>";

export function oneTitle(html: string): string {
  return (html.match(/<title>/g) ?? []).length > 1 ? html.replace(DEFAULT_TITLE, "") : html;
}

export const handle: Handle = ({ event, resolve }) => resolve(event, { transformPageChunk: ({ html }) => oneTitle(html) });
