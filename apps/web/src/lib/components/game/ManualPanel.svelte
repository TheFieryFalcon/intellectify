<script lang="ts">
  /** The manual beside your turn, with Back (docs/change-of-state.md §12.1). */
  import { articleById } from "$lib/manual/manual";
  import ManualArticle from "./ManualArticle.svelte";
  import ManualContents from "./ManualContents.svelte";
  let { trail = $bindable([]) }: { trail?: string[] } = $props();
  const BASE = "#manual/";
  const article = $derived(articleById(trail.at(-1) ?? ""));
  let box = $state<HTMLElement | null>(null);
  /** Links stay in the panel. */
  function follow(e: MouseEvent) {
    const href = (e.target as HTMLElement).closest("a")?.getAttribute("href");
    if (!href?.startsWith(BASE)) return;
    e.preventDefault();
    trail = [...trail, href.slice(BASE.length)];
    box?.parentElement?.scrollTo(0, 0);
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div bind:this={box} onclick={follow}>
  {#if article}
    <p class="nav"><button class="btn link" onclick={() => (trail = trail.slice(0, -1))}>← Back</button><button class="btn link" onclick={() => (trail = [])}>Contents</button></p>
    <h2>{article.title}</h2>
    <ManualArticle {article} base={BASE} />
  {:else}<ManualContents base={BASE} />{/if}
</div>

<style>
  .nav { display: flex; gap: 18px; margin: 0 0 6px; }
  h2 { margin: 0 0 10px; font-size: 24px; }
</style>
