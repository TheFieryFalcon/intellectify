<script lang="ts">
  /** The manual beside your turn, under its own heading and Back in the panel's bar (docs/change-of-state.md §12.1). */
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
    box?.closest(".window")?.scrollTo(0, 0);
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div bind:this={box} onclick={follow}>
  {#if article}
    <ManualArticle {article} base={BASE} />
  {:else}<ManualContents base={BASE} />{/if}
</div>
