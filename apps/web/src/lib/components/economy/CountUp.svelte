<script lang="ts">
  /**
   * A number that rolls from its old value to the new one, ease-out, and glows while it rolls (SPEC §13.11).
   * The tooltip shows the final value at once; reduced motion swaps instantly.
   */
  import { lemmasLong, lemmasShort } from "@intellectify/engine";
  import { tweened } from "$lib/tween.svelte";

  let { value }: { value: number } = $props();
  const shown = tweened(() => value);
</script>

<span class="count" class:rolling={shown.rolling} title={lemmasLong(value)}>{lemmasShort(Math.round(shown.current)).replace(/ ?∴$/, "")}</span>

<style>
  .count { display: inline-block; font-variant-numeric: lining-nums tabular-nums; transition: color 0.3s ease-out, transform 0.3s ease-out; }
  .rolling { color: var(--accent); transform: scale(1.12); }
</style>
