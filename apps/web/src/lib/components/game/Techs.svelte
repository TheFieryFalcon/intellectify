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
    <div class="top"><h3>{t}</h3><span class="cost" style:font-size="{12 + 3 * Math.sqrt(board.techPrice(t))}px">{board.techPrice(t)}</span></div>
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
  .have { margin: -16px 0 22px; font-size: 24px; }
  .tree { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 48px; }
  .tech { display: grid; align-content: start; gap: 2px; }
  .top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  h3 { margin: 0; font-size: 24px; letter-spacing: -0.025em; }
  /* The dearer a tech, the bigger its price. */
  .cost { font-weight: 600; line-height: 1; letter-spacing: -0.04em; }
  .tech p { margin: 0; }
  .no:not(:has(.bar)) { opacity: 0.45; }
  .foot { display: flex; justify-content: space-between; align-items: center; min-height: 26px; }
  .who { display: flex; gap: 5px; }
  .bar { position: relative; height: 14px; background: var(--region); margin: 6px 0 2px; }
  .bar i { position: absolute; inset: 0 auto 0 0; background: var(--me); }
  .bar em { position: absolute; top: 0; width: 2px; height: 14px; background: var(--ink); }
</style>
