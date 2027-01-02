<script lang="ts">
  /** A tip beside what it's about (docs/change-of-state.md §12.2). Closing it is for good. */
  import { seenTips, TIPS, type TipId } from "$lib/game/tips.svelte";
  let { id }: { id: TipId } = $props();
</script>

<p class="tip" role="note"><span>{TIPS[id]}</span><button aria-label="Close tip" onclick={() => seenTips.close(id)}>×</button></p>

<style>
  .tip { display: flex; gap: 8px; align-items: flex-start; margin: 0; padding: 7px 6px 7px 10px; border-radius: 8px; background: var(--accent-soft); font-size: 13px; line-height: 1.4; }
  span { flex: 1; }
  button { border: 0; background: none; color: var(--muted); font-size: 16px; line-height: 1; padding: 2px 5px; cursor: pointer; }
  button:hover { color: var(--ink); }
</style>
