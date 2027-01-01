<script lang="ts">
  /** A manual article (docs/change-of-state.md §12.1). Public. */
  import ManualArticle from "$lib/components/game/ManualArticle.svelte";
  import ManualContents from "$lib/components/game/ManualContents.svelte";
  import { ARTICLES, articleById } from "$lib/manual/manual";
  import { SITE } from "$lib/seo";

  let { data } = $props();
  const article = $derived(articleById(data.id)!);
  const at = $derived(ARTICLES.indexOf(article));
  const [before, after] = $derived([ARTICLES[at - 1], ARTICLES[at + 1]]);
</script>

<svelte:head>
  <title>{data.meta.title} · Intellectify</title>
  <link rel="canonical" href="{SITE}/manual/{article.id}" />
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="wrap page">
  <aside><ManualContents current={article.id} /></aside>
  <article>
    <a class="back" href="/manual">← Manual</a>
    <h1>{article.title}</h1>
    <p class="muted lead">{article.summary}</p>
    {#key article.id}<ManualArticle {article} />{/key}
    <nav class="turn" aria-label="Previous and next">
      {#if before}<a href="/manual/{before.id}">← {before.title}</a>{/if}
      {#if after}<a class="next" href="/manual/{after.id}">{after.title} →</a>{/if}
    </nav>
  </article>
</div>

<style>
  .page { max-width: 1080px; display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 44px; align-items: start; }
  .back { display: none; font-size: 13px; color: var(--muted); text-decoration: none; }
  h1 { font-size: 32px; margin: 0 0 4px; }
  .lead { font-size: 15px; margin: 0 0 18px; }
  .turn { display: flex; justify-content: space-between; gap: 16px; margin-top: 32px; padding-top: 14px; border-top: 1px solid var(--line); }
  .turn a { text-decoration: none; }
  .turn .next { margin-left: auto; text-align: right; }
  /* Phones: the contents are their own page. */
  @media (max-width: 860px) {
    .page { grid-template-columns: minmax(0, 1fr); }
    aside { display: none; }
    .back { display: inline-block; margin-bottom: 6px; }
  }
</style>
