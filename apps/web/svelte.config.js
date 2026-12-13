import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/**
 * Static SPA: content ships as static JSON, all logic runs client-side (docs/SPEC.md §16, §17.2). The public
 * pages (home, privacy policy, tutorials) are also prerendered, found by following links from the home page,
 * so search engines read them as built (§16.5b). Every other path gets the app shell, 200.html: the Worker
 * serves it for any path that isn't a file (worker/index.ts).
 */
export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({ fallback: "200.html" }),
    // Notice a new deploy within a minute, so an open tab switches to it at the next page change (SPEC §17.2).
    version: { pollInterval: 60_000 },
    // Small stylesheets go in the page itself, so the browser doesn't wait on a dozen requests before drawing it.
    inlineStyleThreshold: 4096,
  },
};
