<script lang="ts">
  import "./game.css";
  /** Everyone's cards, one at a time up to the highest level, before the starts (docs/change-of-state.md §4.2). */
  import { arrivals, cardWidth, isGrand } from "$lib/game/standing";
  import type { Person } from "$lib/game/view";
  import LineUpCard from "./LineUpCard.svelte";
  let { people, map, ondone }: { people: Person[]; map: string; ondone: () => void } = $props();
  const times = $derived(arrivals(people.map((p) => p.level)));
  $effect(() => {
    const t = setTimeout(() => ondone(), times.end);
    return () => clearTimeout(t);
  });
</script>

<div class="line-up plain" style:grid-template-columns={people.map((p) => `minmax(0, ${cardWidth(p.level.tier.key)}fr)`).join(" ")} aria-label="Line-up, {map}" role="group">
  {#each people as p, i (p.uid)}
    {#if isGrand(p.level.tier.key)}<i class="hush" style:--at="{times.at[i]}ms" style:z-index={Math.round(times.at[i]! / 100)}></i>{/if}
    <LineUpCard person={p} delay={times.at[i]!} />
  {/each}
</div>

<style>
  .line-up { position: absolute; inset: 0; display: grid; background: var(--bg); overflow: hidden; }
  /* The others go dark for someone grand. Later cards are in front, so each covers those before it. */
  .hush { position: absolute; inset: 0; background: #000; opacity: 0; pointer-events: none; animation: hush 2.2s ease-in-out var(--at); }
  @keyframes hush { 15%, 70% { opacity: 0.72; } }
  @media (prefers-reduced-motion: reduce) { .hush { display: none; } }
</style>
