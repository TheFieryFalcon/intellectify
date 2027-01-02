<script lang="ts">
  /** A panel over the map: techs, an alliance, notes, the manual (docs/change-of-state.md §6.1). Escape closes it. */
  import type { Snippet } from "svelte";
  let { title, width = 720, onclose, back, tools, children }: { title: string; width?: number; onclose: () => void; back?: () => void; tools?: Snippet; children: Snippet } = $props();
  let box = $state<HTMLElement | null>(null);
  $effect(() => {
    const before = document.activeElement as HTMLElement | null;
    box?.focus();
    return () => before?.focus?.();
  });
</script>

<div class="window" role="dialog" aria-label={title} tabindex="-1" bind:this={box}>
  <header class="bar">{#if back}<button class="btn back" onclick={back}>← Back</button>{/if}<div class="title"><h2>{title}</h2></div>{@render tools?.()}<button class="btn quiet" onclick={onclose}>Close</button></header>
  <div class="in" style="max-width: {width}px">{@render children()}</div>
</div>

<style>
  .window { position: absolute; inset: 0; z-index: 6; overflow-y: auto; background: var(--bg); outline: none; }
  .in { box-sizing: content-box; padding: 12px 20px 40px; }
  header { position: sticky; top: 0; z-index: 1; background: var(--bg); }
  h2 { margin: 0; font-size: 24px; }
</style>
