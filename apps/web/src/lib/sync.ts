/**
 * Keeping open tabs and devices in step (SPEC §17.2a). The profile document carries a change mark, so one
 * listener on it says when another device has saved something; each store then reads only what it needs.
 */
type Pull = () => unknown;
const pulls = new Set<Pull>();
let timer: ReturnType<typeof setTimeout> | null = null;
/** Another device saved something while this page was hidden: read it when the page shows again. */
let waiting = false;

/** Run `pull` whenever another device has saved something. Returns a function that stops it. */
export function onRemoteChange(pull: Pull): () => void {
  pulls.add(pull);
  return () => void pulls.delete(pull);
}

const hidden = () => typeof document !== "undefined" && document.visibilityState === "hidden";

/** Another device saved something: tell every store, once for a burst of saves and not while the page is hidden. */
export function remoteChanged() {
  if (hidden()) {
    waiting = true;
    return;
  }
  if (timer) return;
  timer = setTimeout(() => {
    timer = null;
    for (const pull of pulls) void Promise.resolve(pull()).catch(() => {});
  }, 300);
}

/** Runs `fn` when the page is shown again or the connection returns, at most once a `gap`. */
export function onReturn(fn: () => void, gap = 60_000): () => void {
  if (typeof document === "undefined") return () => {};
  let last = Date.now();
  const back = () => {
    if (hidden() || Date.now() - last < gap) return;
    last = Date.now();
    fn();
  };
  const shown = () => {
    if (!hidden() && waiting) {
      waiting = false;
      remoteChanged();
    }
    back();
  };
  // Back online always runs: saves that failed are waiting.
  const online = () => {
    last = Date.now();
    fn();
  };
  document.addEventListener("visibilitychange", shown);
  addEventListener("online", online);
  return () => {
    document.removeEventListener("visibilitychange", shown);
    removeEventListener("online", online);
  };
}

/** `p`, or a rejection after `ms`: a slow read never holds up an answer. */
export function within<T>(p: Promise<T>, ms: number): Promise<T> {
  let t: ReturnType<typeof setTimeout>;
  return Promise.race([p, new Promise<never>((_, no) => (t = setTimeout(() => no(new Error("timeout")), ms)))]).finally(() => clearTimeout(t));
}

const DEVICE_KEY = "intellectify:device";
/**
 * This tab's id, taken out of storage while the tab is open and put back as it closes: a reload gets the same
 * id, and a duplicated tab (which copies the storage) gets its own.
 */
export function takeDevice(open: () => Pick<Storage, "getItem" | "removeItem">): string {
  const fresh = Math.random().toString(36).slice(2, 12);
  try {
    const storage = open();
    const had = storage.getItem(DEVICE_KEY);
    storage.removeItem(DEVICE_KEY);
    return had ?? fresh;
  } catch {
    return fresh; // no storage: a new id each load
  }
}
/** Tells this tab's own saves from another tab's or device's. */
export const DEVICE: string = takeDevice(() => sessionStorage);
if (typeof window !== "undefined")
  addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem(DEVICE_KEY, DEVICE);
    } catch {
      /* storage blocked */
    }
  });
