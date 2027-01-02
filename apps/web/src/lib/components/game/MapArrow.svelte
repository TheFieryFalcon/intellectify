<svelte:options namespace="svg" />

<script lang="ts">
  /** An order on the map (docs/change-of-state.md §7.2), in its player's color: a solid line moves, a dashed one supports, and a dotted one bombards. */
  import { SHAFT, type Arrow } from "./mapParts";
  let { arrow, color, faint = false }: { arrow: Arrow; color: string; /** Last turn's. */ faint?: boolean } = $props();
</script>

<g class="arrow {arrow.kind}" class:faint style:--c={color} style:--shaft="{SHAFT}px">
  <path class="edge" d={arrow.whole} />
  <path class="line" d={arrow.line} /><path class="head" d={arrow.head} />
  <text x={arrow.label[0]} y={arrow.label[1] + 7}>{arrow.troops}</text>
</g>

<style>
  .arrow { pointer-events: none; }
  .edge { fill: var(--bg); stroke: var(--bg); stroke-width: 6; stroke-linejoin: round; }
  .line { fill: none; stroke: var(--c); stroke-width: var(--shaft); }
  .support .line { stroke-dasharray: 10 5; }
  .bombard .line { stroke-dasharray: 3 5; }
  .head { fill: var(--c); }
  text { font-size: 20px; font-weight: 600; text-anchor: middle; font-variant-numeric: tabular-nums; fill: var(--c); stroke: var(--bg); stroke-width: 9; stroke-linejoin: round; paint-order: stroke; }
  .faint { opacity: 0.55; }
</style>
