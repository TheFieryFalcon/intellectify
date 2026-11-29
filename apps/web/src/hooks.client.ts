import type { HandleClientError } from "@sveltejs/kit";
import { isChunkLoadError, shouldReload } from "$lib/stale-chunk";

export const handleError: HandleClientError = ({ error, event, message }) => {
  // A route's code couldn't be fetched (a new deploy, or a lapsed preview login): load the page in full instead of a 500.
  if (isChunkLoadError(error)) {
    let storage: Storage | null = null;
    try {
      storage = sessionStorage;
    } catch {
      /* blocked */
    }
    if (shouldReload(event.url.href, Date.now(), storage)) {
      location.href = event.url.href;
      return { message: "Loading the latest version…" };
    }
  }
  console.error(error);
  return { message };
};
