<script lang="ts">
  /** A tip beside what it's about (docs/change-of-state.md §12.2). Closing it is for good. */
  import { seenTips, TIPS, type TipId } from "$lib/game/tips.svelte";
  let { id }: { id: TipId } = $props();
</script>

<p class="tip" role="note"><span>{TIPS[id]}</span><button class="x" aria-label="Close tip" onclick={() => seenTips.close(id)}>×</button></p>

<style>
  .tip { display: flex; gap: 6px; align-items: baseline; margin: 0; color: var(--muted); font-size: 13px; line-height: 1.45; }
  span { flex: 1; }
</style>
