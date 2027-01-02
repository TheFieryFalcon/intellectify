<script lang="ts">
  /** A player's picture (docs/change-of-state.md §11.1). Until they have one: the first letter of their name, in their game color or, outside a game, on their level tier's. */
  import { lookColor } from "./mapParts";
  let { name, tier, look = null, size = 32, on = false }: {
    name: string;
    tier: string;
    look?: number | null;
    size?: number;
    /** On a block of the same color, so the picture is the white part. */
    on?: boolean;
  } = $props();
</script>

<span class="avatar" class:playing={look !== null} class:on style="--s: {size}px; --t: var(--lvl-{tier}); --p: {lookColor(look)}" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>

<style>
  .avatar { flex: none; display: inline-grid; place-items: center; width: var(--s); height: var(--s); border-radius: 50%; background: color-mix(in srgb, var(--t) 30%, var(--surface)); color: var(--ink); font: 600 calc(var(--s) * 0.44)/1 var(--font-body); }
  .playing { background: var(--p); color: var(--bg); }
  .playing.on { background: var(--bg); color: var(--p); }
</style>
