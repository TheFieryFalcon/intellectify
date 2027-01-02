<script lang="ts">
  import "./game.css";
  /** Everyone's cards, one at a time, before the starts (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import LineUpCard from "./LineUpCard.svelte";
  let { people, map, ondone }: { people: Person[]; map: string; ondone: () => void } = $props();
  const STEP = 1100;
  const perRow = $derived(people.length < 5 ? people.length : Math.ceil(people.length / 2));
  $effect(() => {
    const t = setTimeout(() => ondone(), people.length * STEP + 4500);
    return () => clearTimeout(t);
  });
</script>

<div class="line-up plain" class:two={people.length > 4}>
  <h1>{map}</h1>
  <div class="cards" style:--n={perRow}>{#each people as p, i (p.uid)}<LineUpCard person={p} delay={300 + i * STEP} />{/each}</div>
</div>

<style>
  .line-up { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 30px; background: var(--bg); overflow: hidden; }
  h1 { margin: 0; font-size: 22px; font-weight: 500; }
  .cards { display: grid; grid-template-columns: repeat(calc(var(--n) * 2), 118px); gap: 20px 10px; justify-content: center; }
  .cards > :global(article) { grid-column: span 2; }
  .two { gap: 14px; }
  .two h1 { font-size: 20px; }
  .two .cards { zoom: 0.84; }
  /* Seven: the second row of three sits between the first row's four. */
  .two .cards > :global(article:nth-child(5):nth-last-child(3)) { grid-column: 2 / span 2; }
  .two .cards > :global(article:nth-child(4):nth-last-child(2)) { grid-column: 2 / span 2; }
</style>
