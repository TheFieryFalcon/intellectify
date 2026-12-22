<script lang="ts">
  /** A tutorial's text, on its page and beside a question: subheadings for ideas, worked steps folded (SPEC §3.1). */
  import Markdown from "./Markdown.svelte";
  import { layOutTutorial } from "$lib/tutorial";

  let { markdown }: { markdown: string } = $props();
</script>

<div class="tutorial"><Markdown text={layOutTutorial(markdown)} /></div>

<style>
  .tutorial :global(h3) { font-family: var(--font-body); font-size: 1.08em; font-weight: 600; line-height: 1.35; margin: 26px 0 6px; }
  .tutorial :global(h2 + h3) { margin-top: 12px; }
  .tutorial :global(details.steps) { margin: 10px 0 18px; }
  .tutorial :global(.steps summary) {
    display: inline-flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 14px; box-sizing: border-box;
    border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--accent);
    font-size: 14px; font-weight: 600; cursor: pointer; list-style: none; user-select: none;
  }
  .tutorial :global(.steps summary::-webkit-details-marker) { display: none; }
  .tutorial :global(.steps summary::before) { content: ""; width: 6px; height: 6px; border: solid currentColor; border-width: 0 2px 2px 0; transform: rotate(-45deg); }
  .tutorial :global(.steps[open] summary::before) { transform: translateY(-2px) rotate(45deg); }
  .tutorial :global(.steps summary:hover) { border-color: var(--accent); }
  .tutorial :global(.steps summary:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
  .tutorial :global(.steps .hide), .tutorial :global(.steps[open] .show) { display: none; }
  .tutorial :global(.steps[open] .hide) { display: inline; }
  .tutorial :global(.steps[open] summary) { margin-bottom: 8px; }
  @media (pointer: coarse) {
    .tutorial :global(.steps summary) { min-height: 44px; }
  }
</style>
