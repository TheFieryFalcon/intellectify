<script lang="ts">
  /** A line-up card's background, drawn in the player's game color (docs/change-of-state.md §11.2). */
  import { lookColor } from "./mapParts";
  let { id, look }: { id: string; look: number } = $props();
  const uid = Math.random().toString(36).slice(2, 8);
  const n = (count: number) => Array.from({ length: count }, (_, i) => i);
  const wave = (y: number, k: number) => `M-10 ${y}` + n(12).map((i) => `q15 ${(i + k) % 2 ? 13 : -13} 30 0`).join("");
</script>

<svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style:--c={lookColor(look)}>
  <rect width="240" height="300" class="base" />
  {#if id === "meridians"}{#each n(7) as i}<ellipse cx="120" cy="92" rx={i * 27} ry="162" />{/each}{#each n(7) as i}<path d="M-50 {-50 + i * 48}Q120 {-15 + i * 36} 290 {-50 + i * 48}" />{/each}
  {:else if id === "compass"}
    <circle cx="120" cy="92" r="84" /><circle cx="120" cy="92" r="66" /><circle cx="120" cy="92" r="128" />
    {#each n(16) as i}<path transform="rotate({i * 22.5} 120 92)" class:solid={i % 4 === 0} d={i % 4 === 0 ? "M120 -40L130 82H110Z" : i % 2 ? "M120 10V26" : "M120 4L125 82H115Z"} />{/each}
  {:else if id === "contours"}{#each n(9) as i}<path d="M{-30 + i * 6} {300 - i * 30}C{40 + i * 4} {190 - i * 32} {110 - i * 2} {270 - i * 34} {170 + i * 2} {150 - i * 28}S{250 - i * 3} {110 - i * 24} 280 {60 - i * 30}" />{/each}
  {:else if id === "coastline"}{#each n(13) as i}<path d={wave(10 + i * 24, i)} />{/each}
  {:else}
    <defs><pattern id="t{uid}" width="48" height="83.1" patternUnits="userSpaceOnUse"><path d="M24 0L48 13.9V41.6L24 55.4L0 41.6V13.9ZM24 55.4V83.1M24 13.9V27.7M24 27.7L12 34.6M24 27.7L36 34.6" /></pattern></defs>
    <rect width="240" height="300" fill="url(#t{uid})" />
  {/if}
</svg>

<style>
  svg { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; }
  svg :global(*) { vector-effect: non-scaling-stroke; }
  .base { fill: color-mix(in srgb, var(--c) 14%, var(--bg)); stroke: none; }
  ellipse, circle, path { fill: none; stroke: var(--c); stroke-opacity: 0.22; stroke-width: 1; }
  .solid { fill: var(--c); fill-opacity: 0.06; }
</style>
