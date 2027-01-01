<script lang="ts">
  /** The manual's contents, with search (docs/change-of-state.md §12.1). `summaries` for the contents page. */
  import { articleById, GROUPS, searchManual, type Article } from "$lib/manual/manual";

  let { current = "", base = "/manual/", summaries = false }: { current?: string; base?: string; summaries?: boolean } = $props();
  let query = $state("");
  const found = $derived(searchManual(query));
</script>

{#snippet list(articles: Article[])}
  <ul>
    {#each articles as a (a.id)}
      <li>
        <a href="{base}{a.id}" aria-current={a.id === current ? "page" : undefined}>{a.title}</a>
        {#if summaries}<p class="muted">{a.summary}</p>{/if}
      </li>
    {/each}
  </ul>
{/snippet}

<nav class:summaries aria-label="Manual">
  <input type="search" placeholder="Search the manual" aria-label="Search the manual" bind:value={query} />
  {#if query.trim()}
    <div aria-live="polite">{#if found.length}{@render list(found)}{:else}<p class="muted">No articles found</p>{/if}</div>
  {:else}
    <div class="groups">
      {#each GROUPS as g (g.name)}
        <section>
          <h2>{g.name}</h2>
          {@render list(g.articles.map((id) => articleById(id)!))}
        </section>
      {/each}
    </div>
  {/if}
</nav>

<style>
  input { font: inherit; width: 100%; padding: 9px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--ink); }
  h2 { font-family: var(--font-body); font-size: 12px; font-weight: 600; color: var(--muted); margin: 18px 0 4px; }
  ul { list-style: none; margin: 0; padding: 0; }
  a { display: block; padding: 4px 8px; margin: 0 -8px; border-radius: 6px; color: var(--ink); text-decoration: none; }
  a:hover { color: var(--accent); }
  a[aria-current] { background: var(--accent-soft); color: var(--accent); font-weight: 500; }
  ul, nav > div > p { margin-top: 4px; }
  .summaries input { max-width: 420px; }
  .summaries .groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 10px 40px; }
  .summaries h2 { font-family: var(--font-display); font-size: 20px; color: var(--ink); margin: 22px 0 6px; padding-bottom: 6px; border-bottom: 1px solid var(--line); }
  .summaries li { padding: 6px 0; }
  .summaries a { display: inline; margin: 0; padding: 0; font-weight: 600; font-size: 15px; }
  .summaries li p { margin: 1px 0 0; font-size: 14px; }
</style>
