<script lang="ts">
  /** A player's map marker beside their name, so the two are easy to match. */
  import { lookColor, markerPath } from "./mapParts";
  let { look, size = 14 }: { look: number; size?: number } = $props();
</script>

<svg viewBox="-35 -35 70 70" width={size} height={size} aria-hidden="true"><path d={markerPath(look)} style:fill={lookColor(look)} /></svg>

<style>
  svg { flex: none; }
</style>
