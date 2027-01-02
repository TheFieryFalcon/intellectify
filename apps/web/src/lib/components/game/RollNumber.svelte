<script lang="ts">
  /** A roll that spins, slows, and lands on its number in about 1.5 seconds, drawn bigger the higher it is (docs/change-of-state.md §4.3). */
  import { RULES } from "@intellectify/game";
  import { reduceMotion } from "./motion";
  let { value }: { value: number } = $props();
  const MS = 1500;
  let shown = $state(0);
  let landed = $state(false);
  $effect(() => {
    const to = value;
    if (reduceMotion()) {
      shown = to;
      landed = true;
      return;
    }
    landed = false;
    const from = performance.now();
    let t: ReturnType<typeof setTimeout>;
    const spin = () => {
      const k = (performance.now() - from) / MS;
      if (k >= 1) {
        shown = to;
        landed = true;
        return;
      }
      shown = 1 + Math.floor(Math.random() * RULES.rollMax);
      t = setTimeout(spin, 35 + 230 * k ** 3);
    };
    spin();
    return () => clearTimeout(t);
  });
</script>

<span class:landed style:font-size="{22 + shown * 0.58}px" aria-label={landed ? String(value) : "Rolling"}>{shown}</span>

<style>
  span { display: inline-block; font-weight: 600; line-height: 0.9; letter-spacing: -0.05em; }
  .landed { animation: land 0.3s ease-out; }
  @keyframes land { from { transform: scale(1.35); } }
  @media (prefers-reduced-motion: reduce) { .landed { animation: none; } }
</style>
