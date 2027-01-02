<script lang="ts">
  /** The nine techs, left to right along what each needs (docs/change-of-state.md §13). */
  import { RULES, scienceCost, seats, type Tech } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { TECH_EFFECTS } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";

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
      <span class="who">{#each owners(t) as q}<Avatar name={board.view.people[q]!.name} tier={board.view.people[q]!.level.tier.key} look={board.look(q)} size={20} />{/each}</span>
      {#if x.state === "yours"}<span class="muted">Yours</span>
      {:else if x.state === "ordered"}<button class="btn" onclick={() => board.research(t)}>Cancel</button>
      {:else if x.state === "open"}<button class="btn primary" disabled={!board.ordering} title={board.ordering ? undefined : "Opens with your orders"} onclick={() => board.research(t)}>Research</button>
      {:else}<span class="muted">{x.why}</span>{/if}
    </div>
  </div>
{/snippet}

<p class="have"><span class="muted">Insight</span> <b>{have}</b></p>
<div class="tree">
  {#each ROWS as [a, b]}
    {@render node(a)}
    {#if b}<svg viewBox="0 0 40 10" aria-hidden="true"><path d="M0 5H33M28 1L34 5L28 9" /></svg>{@render node(b)}{:else}<span></span><span></span>{/if}
  {/each}
</div>

<style>
  .have { margin: 0 0 10px; }
  .have b { font-size: 17px; }
  .tree { display: grid; grid-template-columns: 1fr 36px 1fr; gap: 10px 0; align-items: center; }
  svg { width: 36px; height: 10px; fill: none; stroke: var(--edge); stroke-width: 1.6; }
  .tech { border: 1px solid var(--line); border-radius: 10px; padding: 8px 12px; display: grid; gap: 4px; background: var(--surface); }
  .tech.yours { background: var(--accent-soft); border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }
  .tech.ordered { border-color: var(--accent); border-style: dashed; }
  .top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  h3 { margin: 0; font-size: 16px; }
  .cost { font-weight: 600; font-variant-numeric: tabular-nums; }
  p { margin: 0; font-size: 13px; color: var(--muted); line-height: 1.35; }
  .have { color: var(--ink); }
  .foot { display: flex; justify-content: space-between; align-items: center; min-height: 28px; font-size: 13px; }
  .foot .btn { padding: 3px 11px; font-size: 13px; }
  .who { display: flex; gap: 3px; }
  .bar { position: relative; height: 7px; border-radius: 4px; background: var(--track); margin: 4px 0 2px; }
  .bar i { position: absolute; inset: 0 auto 0 0; background: var(--accent); border-radius: 4px; }
  .bar em { position: absolute; top: -3px; width: 2px; height: 13px; background: var(--ink); }
</style>
