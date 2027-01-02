<script lang="ts">
  /** A roll that spins, slows, and lands on its number in about 1.5 seconds (docs/change-of-state.md §4.3). */
  import { RULES } from "@intellectify/game";
  import { untrack } from "svelte";
  import { reduceMotion } from "./motion";
  let { value, still = false, onland }: {
    value: number;
    /** It landed before this page opened, so it's just shown. */
    still?: boolean;
    onland: () => void;
  } = $props();
  const MS = 1500;
  let shown = $state(0);
  let landed = $state(false);
  $effect(() => {
    const to = value;
    const land = () => {
      shown = to;
      landed = true;
      untrack(onland);
    };
    if (untrack(() => still) || reduceMotion()) return land();
    landed = false;
    const from = performance.now();
    let t: ReturnType<typeof setTimeout>;
    const spin = () => {
      const k = (performance.now() - from) / MS;
      if (k >= 1) return land();
      shown = 1 + Math.floor(Math.random() * RULES.rollMax);
      t = setTimeout(spin, 35 + 230 * k ** 3);
    };
    spin();
    return () => clearTimeout(t);
  });
</script>

<span class:landed aria-label={landed ? String(value) : "Rolling"}>{shown}</span>

<style>
  span { display: inline-block; font-weight: 600; }
  .landed { animation: land 0.3s ease-out; }
  @keyframes land { from { transform: scale(1.35); } }
  @media (prefers-reduced-motion: reduce) { .landed { animation: none; } }
</style>
