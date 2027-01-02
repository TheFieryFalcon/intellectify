<script lang="ts">
  import { untrack } from "svelte";
  import { seenTips } from "$lib/game/tips.svelte";
  /** One manual article's text and diagrams. The site's page wraps it, and the game's panel will. */
  import { articleParts, type Article } from "$lib/manual/manual";
  import { forecastLines, play, type SceneId } from "$lib/manual/scenes";
  import ManualScene from "./ManualScene.svelte";
  import MapKey from "./MapKey.svelte";

  let { article, base = "/manual/" }: { article: Article; base?: string } = $props();
  const parts = $derived(articleParts(article, base));
  $effect(() => {
    const { id } = article;
    untrack(() => seenTips.read(id));
  });
  /** The scene a forecast belongs to: the last one before it. */
  const sceneBefore = (i: number): SceneId => parts.slice(0, i).flatMap((p) => (p.kind === "scene" ? [p.id] : [])).at(-1)!;
</script>

<div class="manual">
  {#each parts as p, i}
    {#if p.kind === "scene"}<ManualScene id={p.id} />
    {:else if p.kind === "key"}<MapKey />
    {:else if p.kind === "forecast"}
      <dl class="forecast">{#each forecastLines(play(sceneBefore(i))) as [when, what]}<dt>{when}</dt><dd>{what}</dd>{/each}</dl>
    {:else}{@html p.html}{/if}
  {/each}
</div>

<style>
  .manual { font-size: 15px; line-height: 1.6; }
  .manual :global(p) { margin: 0 0 12px; max-width: 68ch; }
  .manual :global(:is(ul, ol):not([class])) { margin: 0 0 14px; padding-left: 22px; max-width: 68ch; }
  .manual :global(li) { margin: 4px 0; }
  .manual :global(h2) { margin: 28px 0 8px; font-size: 18px; }
  .manual :global(strong) { font-weight: 600; }
  .manual :global(.table) { overflow-x: auto; margin: 4px 0 16px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); }
  .manual :global(table) { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.45; }
  .manual :global(:is(th, td)) { padding: 8px 12px; text-align: left; vertical-align: top; }
  .manual :global(th) { font-size: 13px; font-weight: 500; color: var(--muted); border-bottom: 1px solid var(--line); }
  .manual :global(tr + tr td) { border-top: 1px solid var(--line); }
  .manual :global(td:first-child) { font-weight: 500; }
  .forecast { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 4px 20px; margin: 0 0 18px; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); width: fit-content; max-width: 100%; font-size: 15px; }
  .forecast dt { color: var(--muted); }
  .forecast dd { margin: 0; font-weight: 500; }
</style>
