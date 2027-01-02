<script lang="ts">
  import "./game.css";
  /** Everyone's cards, one at a time, before the starts (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import LineUpCard from "./LineUpCard.svelte";
  let { people, map, ondone }: { people: Person[]; map: string; ondone: () => void } = $props();
  const STEP = 1100;
  $effect(() => {
    const t = setTimeout(() => ondone(), people.length * STEP + 4500);
    return () => clearTimeout(t);
  });
</script>

<div class="line-up plain" style:--n={people.length} aria-label="Line-up, {map}" role="group">
  {#each people as p, i (p.uid)}<LineUpCard person={p} delay={300 + i * STEP} />{/each}
</div>

<style>
  .line-up { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); background: var(--bg); overflow: hidden; }
</style>
