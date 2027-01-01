<script lang="ts">
  /**
   * A question to read, not answer: its stem, then each part's prompt and options (lettered A, B, …). Used by
   * the worksheets (SPEC §16.5c) and by a shared problem opened signed out (§16.4c). Never shows the solution. The pages are
   * built ahead of time, so the options have one fixed shuffled order.
   */
  import { shownOptions } from "$lib/options";
  import Markdown from "./Markdown.svelte";

  interface Part {
    id: string;
    prompt?: string;
    options?: { id: string; text: string }[];
  }
  let { id, stem, parts }: { id: string; stem: string; parts: Part[] } = $props();
</script>

<Markdown text={stem} />
{#each parts as p (p.id)}
  {#if p.prompt || p.options?.length}
    <div class="part">
      {#if parts.length > 1}<span class="pid">({p.id})</span>{/if}
      {#if p.prompt}<Markdown text={p.prompt} inline />{/if}
      {#if p.options?.length}
        <ol class="options">{#each shownOptions(id, p.options, "") as o (o.id)}<li><Markdown text={o.text} inline /></li>{/each}</ol>
      {/if}
    </div>
  {/if}
{/each}

<style>
  .part { margin: 8px 0; }
  .pid { color: var(--muted); margin-right: 4px; }
  .options { list-style: upper-alpha; padding-left: 28px; margin: 6px 0 0; }
  .options li { margin: 4px 0; }
</style>
