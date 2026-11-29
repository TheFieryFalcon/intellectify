/**
 * A page change whose code can't be fetched (SPEC §17.2): after a deploy the old chunks are gone, and on
 * deploy previews behind team SSO they come back 401 once the login lapses. SvelteKit then shows a bare
 * "500 Internal Error". A full load of the same address fixes both (new deploy, or the SSO login page).
 */

/** The browser's error for a failed `import()` of a route's code (Chrome, Firefox, Safari wordings). */
export function isChunkLoadError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : typeof error === "string" ? error : "";
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS|module script.*MIME type/i.test(msg);
}

const KEY = "intellectify:chunk-reload";
/** Don't reload the same address twice within this long: a chunk that's really broken shows the error. */
const WINDOW = 30_000;

/** Whether to fall back to a full load of `href`; remembers it, so a broken build can't reload forever. */
export function shouldReload(href: string, now: number, storage: Pick<Storage, "getItem" | "setItem"> | null): boolean {
  try {
    const last = JSON.parse(storage?.getItem(KEY) ?? "null") as { href: string; at: number } | null;
    if (last && last.href === href && now - last.at < WINDOW) return false;
    storage?.setItem(KEY, JSON.stringify({ href, at: now }));
  } catch {
    /* no storage: still reload once */
  }
  return true;
}
