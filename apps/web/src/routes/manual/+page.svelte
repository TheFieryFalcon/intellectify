<script lang="ts">
  /** The Change of State manual's contents (docs/change-of-state.md §12.1). Public. */
  import ManualContents from "$lib/components/game/ManualContents.svelte";
  import { SITE } from "$lib/seo";
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.meta.title} · Intellectify</title>
  <link rel="canonical" href="{SITE}/manual" />
  <!-- Until the game can be played: then this goes, and the manual joins the sitemap (docs/change-of-state.md §16). -->
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="wrap manual-index">
  <h1>Change of State Manual</h1>
  <ManualContents summaries />
</div>

<style>
  .manual-index { max-width: 1000px; }
  h1 { font-size: 32px; margin: 6px 0 16px; }
</style>
