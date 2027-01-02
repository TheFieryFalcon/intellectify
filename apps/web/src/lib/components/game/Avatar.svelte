<script lang="ts">
  /** A player's picture: their letter on their level tier's color, or in a game on their game color (docs/change-of-state.md §11.1). */
  import { lookColor } from "./mapParts";
  let { name, tier = "basic", look = null, size = 32 }: { name: string; tier?: string; look?: number | null; size?: number } = $props();
</script>

<span class="avatar" class:playing={look !== null} style="--s: {size}px; --t: var(--lvl-{tier}); --c: {lookColor(look)}" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>

<style>
  .avatar { flex: none; display: inline-grid; place-items: center; width: var(--s); height: var(--s); border-radius: 50%; background: color-mix(in srgb, var(--t) 30%, var(--surface)); color: var(--ink); font-weight: 600; font-size: calc(var(--s) * 0.44); line-height: 1; }
  .playing { background: var(--c); color: var(--bg); }
</style>
