/**
 * A number that eases from its old value to each new one (SPEC §13.11), for header counters. Call it while a
 * component initialises. `rolling` is true while it moves, so the counter can mark the change. Reduced motion
 * swaps at once.
 */
import { untrack } from "svelte";

export function tweened(get: () => number, ms = 1100): { readonly current: number; readonly rolling: boolean } {
  let current = $state(get());
  let rolling = $state(false);
  const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  $effect(() => {
    const to = get();
    // Read the shown value untracked: tracked, every frame re-ran this effect and restarted the tween.
    const from = untrack(() => current);
    if (reduced() || from === to) {
      current = to;
      rolling = false;
      return;
    }
    let raf = 0;
    const start = performance.now();
    rolling = true;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      current = from + (to - from) * (1 - (1 - k) ** 3);
      if (k < 1) raf = requestAnimationFrame(step);
      else rolling = false;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  });
  return {
    get current() { return current; },
    get rolling() { return rolling; },
  };
}
