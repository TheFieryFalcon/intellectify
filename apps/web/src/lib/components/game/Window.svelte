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

<div class="holder">
  <div class="window" role="dialog" aria-label={title} tabindex="-1" bind:this={box} style="max-width: {width}px">
    <header><h2>{title}</h2>{@render tools?.()}<button class="close" aria-label="Close" onclick={onclose}>×</button></header>
    <div class="body">{@render children()}</div>
  </div>
</div>

<style>
  .holder { position: absolute; inset: 0; z-index: 6; display: grid; place-items: center; padding: 16px; pointer-events: none; }
  .window { pointer-events: auto; width: 100%; max-height: 100%; display: flex; flex-direction: column; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 12px 40px rgb(0 0 0 / 0.2); outline: none; overflow: hidden; }
  header { flex: none; display: flex; align-items: center; gap: 12px; padding: 10px 10px 10px 18px; border-bottom: 1px solid var(--line); }
  h2 { flex: 1; margin: 0; font-size: 19px; }
  .close { width: 32px; height: 32px; border: 0; border-radius: 8px; background: none; color: var(--muted); font-size: 21px; line-height: 1; cursor: pointer; }
  .close:hover { background: var(--region); color: var(--ink); }
  .body { overflow-y: auto; padding: 16px 18px; }
</style>
