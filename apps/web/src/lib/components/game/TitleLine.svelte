<script lang="ts">
  /** A title on a player's color: its rarity's gem, and italics in its color (docs/change-of-state.md §4.2). */
  import { loadTitles, titles } from "$lib/titles.svelte";
  import Title from "$lib/components/economy/Title.svelte";
  import TierGem from "$lib/components/TierGem.svelte";
  let { title }: { title: string } = $props();
  loadTitles();
  const rarity = $derived(titles.map[title]?.kind);
</script>

{#if rarity === "axiom"}<span class="axiom"><Title {title} /></span>{:else if rarity}<span class="rare {rarity}"><TierGem tier={rarity} size={12} /><em>{title}</em></span>{:else}<em>{title}</em>{/if}

<style>
  em { font-family: var(--font-display); font-style: italic; font-weight: 600; }
  .axiom { --ink: currentColor; }
  .axiom :global(.in) { color: inherit; }
  .rare { display: inline-flex; align-items: center; gap: 7px; }
  .rare em { filter: drop-shadow(1px 0 #111) drop-shadow(-1px 0 #111) drop-shadow(0 1px #111) drop-shadow(0 -1px #111); letter-spacing: 0.02em; padding-right: 3px; }
  .tanzanite em { color: #c3bdff; }
  .vibranium em { color: #e4e1f7; }
  .solarium em, .antimatter em { color: transparent; -webkit-background-clip: text; background-clip: text; animation: flow 5s linear infinite; }
  .solarium em { background-image: linear-gradient(100deg, #ffc640 42%, #fffbe0 50%, #ffc640 58%); background-size: 200% 100%; }
  .antimatter em { background-image: linear-gradient(100deg, #ff9be8, #c3adff, #9cebff, #b3ffd3, #fff0a3, #ff9be8); background-size: 200% 100%; }
  @keyframes flow { from { background-position: 200% 0; } to { background-position: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .rare em { animation: none; } }
</style>
