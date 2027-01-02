<script lang="ts">
  /** A panel over the map: techs, an alliance, notes, the manual (docs/change-of-state.md §6.1). Escape closes it. */
  import type { Snippet } from "svelte";
  let { title, width = 720, onclose, tools, children }: { title: string; width?: number; onclose: () => void; tools?: Snippet; children: Snippet } = $props();
  let box = $state<HTMLElement | null>(null);
  $effect(() => {
    const before = document.activeElement as HTMLElement | null;
    box?.focus();
    return () => before?.focus?.();
  });
</script>

<div class="window" role="dialog" aria-label={title} tabindex="-1" bind:this={box}>
  <div class="in" style="max-width: {width}px">
    <header><h2>{title}</h2>{@render tools?.()}<button class="btn quiet" onclick={onclose}>Close</button></header>
    {@render children()}
  </div>
</div>

<style>
  .window { position: absolute; inset: 0; z-index: 6; overflow-y: auto; background: var(--bg); outline: none; }
  .in { padding: 14px 36px 48px; }
  header { display: flex; align-items: baseline; gap: 16px; margin-bottom: 24px; }
  h2 { flex: 1; margin: 0; font-size: 56px; letter-spacing: -0.035em; }
</style>
