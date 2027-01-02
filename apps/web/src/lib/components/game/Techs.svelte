<script lang="ts">
  /** The nine techs, left to right along what each needs (docs/change-of-state.md §13). */
  import { RULES, scienceCost, seats, type Tech } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { TECH_EFFECTS } from "$lib/game/view";
  import Marker from "./Marker.svelte";

  let { board }: { board: Board } = $props();
  const ROWS: [Tech, Tech | null][] = [["Embassies", null], ["Navigation", "Colonies"], ["Cavalry", "Post Roads"], ["Cannon", "Star Forts"], ["Printing Press", "Scientific Revolution"]];
  const s = $derived(board.game);
  const owners = (t: Tech) => seats(s).filter((q) => s.players[q]!.techs.includes(t));
  const have = $derived(board.left.insight);
  const cost = $derived(scienceCost(s.players.length));
</script>

{#snippet node(t: Tech)}
  {@const x = board.techState(t)}
  <div class="tech {x.state}">
    <div class="top"><h3>{t}</h3><span class="cost">{board.techPrice(t)}</span></div>
    <p>{TECH_EFFECTS[t]}</p>
    {#if t === "Scientific Revolution" && x.state !== "yours"}
      <div class="bar" role="img" aria-label="{Math.min(100, Math.floor((100 * have) / cost))}% of its cost">
        <i style:width="{Math.min(100, (100 * have) / cost)}%"></i>{#each RULES.scienceAlerts as a}<em style:left="{a}%" title="Everyone is told at {a}%"></em>{/each}
      </div>
    {/if}
    <div class="foot">
      <span class="who">{#each owners(t) as q}<span title={board.view.people[q]!.name}><Marker look={board.look(q)} size={13} /></span>{/each}</span>
      {#if x.state === "yours"}<span class="muted">Yours</span>
      {:else if x.state === "ordered"}<button class="btn" onclick={() => board.research(t)}>Cancel</button>
      {:else if x.state === "open"}<button class="btn" disabled={!board.ordering} title={board.ordering ? undefined : "Opens with your orders"} onclick={() => board.research(t)}>Research</button>
      {:else}<span class="muted">{x.why}</span>{/if}
    </div>
  </div>
{/snippet}

<p class="have">{have} Insight</p>
<div class="tree">
  {#each ROWS as [a, b]}
    {@render node(a)}
    {#if b}{@render node(b)}{:else}<span></span>{/if}
  {/each}
</div>

<style>
  .have { margin: -10px 0 18px; color: var(--muted); }
  .tree { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; }
  .tech { border-top: 1px solid var(--line); padding: 10px 0 12px; display: grid; align-content: start; gap: 2px; }
  .top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  h3 { margin: 0; font-size: 14px; }
  .cost { font-variant-numeric: tabular-nums; }
  .tech p { margin: 0; color: var(--muted); }
  .no:not(:has(.bar)) :is(h3, .cost) { color: var(--muted); font-weight: 500; }
  .foot { display: flex; justify-content: space-between; align-items: center; min-height: 28px; }
  .foot .btn { padding: 0; }
  .who { display: flex; gap: 5px; }
  .bar { position: relative; height: 3px; background: var(--line); margin: 8px 0 4px; }
  .bar i { position: absolute; inset: 0 auto 0 0; background: var(--ink); }
  .bar em { position: absolute; top: -3px; width: 1px; height: 9px; background: var(--ink); }
</style>
