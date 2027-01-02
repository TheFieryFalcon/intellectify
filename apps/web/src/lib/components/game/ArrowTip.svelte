<svelte:options namespace="svg" />

<script lang="ts">
  /** How many troops an arrow is, over its middle while it's pointed at (docs/change-of-state.md §7.2). */
  import { plural } from "$lib/game/view";
  import type { Arrow } from "./mapParts";
  let { arrow, scale = 1 }: { arrow: Arrow; /** Undoes the map's zoom, so the text keeps its size. */ scale?: number } = $props();
  const [x, y] = $derived(arrow.points[arrow.points.length >> 1]!);
  const text = $derived(plural(arrow.troops, "troop"));
  const wide = $derived(text.length * 8 + 20);
</script>

<g class="tip" transform="translate({x} {y}) scale({scale}) translate(0 -30)">
  <rect x={-wide / 2} y="-14" width={wide} height="28" />
  <text y="5">{text}</text>
</g>

<style>
  .tip { pointer-events: none; }
  rect { fill: var(--bg, var(--surface)); stroke: var(--edge, var(--ink)); stroke-width: 1; }
  text { font-size: 15px; font-weight: 600; text-anchor: middle; font-variant-numeric: tabular-nums; fill: var(--ink); }
</style>
