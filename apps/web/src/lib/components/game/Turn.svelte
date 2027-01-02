<script lang="ts">
  /** Your turn, step by step: Supply, then orders and Submit (docs/change-of-state.md §7). */
  import { isFall, RULES, seats, type Pays, type Tier } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { seenTips } from "$lib/game/tips.svelte";
  import { listed, orderLabel } from "$lib/game/view";
  import { troopSize } from "./mapParts";
  import Tip from "./Tip.svelte";

  let { board }: { board: Board } = $props();
  const s = $derived(board.game);
  const me = $derived(s.players[board.you]!);
  const supply = $derived(board.view.supply);
  let tier = $state<Tier>(2);
  let pays = $state<Pays>("troops");
  let warned = $state(false);
  let skipping = $state(false);
  let refused = $state<string | null>(null);
  const tiers: Tier[] = [1, 2, 3, 4];
  const waiting = $derived(seats(s).filter((q) => q !== board.you && s.players[q]!.out === null && s.players[q]!.bot === null && !board.view.submitted.includes(q)));
  const shown = $derived(board.orders.map((o, i) => ({ o, i })).filter(({ o }) => o.kind !== "income"));
  const mine = $derived(board.suggesting ? [] : board.problems);
  const stuck = $derived(mine.some((w) => w !== null));
  const showTip = (id: "supply" | "order" | "placed" | "fall") => !seenTips.ids.includes(id);
  function open() {
    if (!warned) return void (warned = true);
    refused = board.do.open(tier, pays);
  }
</script>

{#if me.out !== null}
  <div class="pad"><h2>Out on turn {me.out + 1}</h2><p class="muted">Map, replays, and chat stay open</p></div>
{:else if me.bot !== null}
  <div class="pad"><h2>A bot has your seat</h2><p class="muted">Map, replays, and chat stay open</p></div>
{:else}
  <ol class="steps" aria-label="Your turn">
    <li class:on={supply.step !== "done"} class:done={supply.step === "done"}>Supply</li>
    <li class:on={supply.step === "done" && !board.submitted} class:done={board.submitted}>Orders</li>
    <li class:on={board.submitted}>Submitted</li>
  </ol>

  {#if supply.step === "choose"}
    <div class="pad">
      {#if showTip("supply")}<Tip id="supply" />{/if}
      <div class="tiers" role="radiogroup" aria-label="Tier">
        {#each tiers as t}
          <button role="radio" aria-checked={tier === t} disabled={!board.view.questions[t]} onclick={() => { tier = t; warned = false; }}><span>Tier {t}</span><span style:font-size="{14 + RULES.pay[t] * 1.3}px">{board.view.questions[t] ? `+${RULES.pay[t]}` : "None left"}</span></button>
        {/each}
      </div>
      <div class="choice" role="radiogroup" aria-label="Paid in">
        <button role="radio" aria-checked={pays === "troops"} onclick={() => (pays = "troops")}>Troops</button>
        <button role="radio" aria-checked={pays === "insight"} onclick={() => (pays = "insight")}>Insight</button>
      </div>
      <button class="btn primary big" disabled={!board.view.questions[tier]} onclick={open}>{warned ? `Open it, your one question this turn` : "Open question"}</button>
      {#if refused}<p class="bad" role="alert">{refused}</p>{/if}
      {#if skipping}
        <div class="sure"><span>Skip this turn's question?</span><button class="btn" onclick={() => board.do.toOrders()}>Skip</button><button class="btn quiet" onclick={() => (skipping = false)}>Keep</button></div>
      {:else}<button class="btn link" onclick={() => (skipping = true)}>Go to orders</button>{/if}
    </div>
  {:else if supply.step !== "done"}
    <div class="pad">
      <p>Tier {supply.tier} for {RULES.pay[supply.tier]} {supply.pays === "troops" ? "troops" : "Insight"}</p>
      {#if board.away}<button class="btn primary big" onclick={() => (board.away = false)}>Back to the question</button>{/if}
      {#if supply.step === "answered" && board.away}<button class="btn" onclick={() => board.do.toOrders()}>Go to orders</button>{/if}
    </div>
  {:else}
    <div class="pad orders">
      {#if showTip("order")}<Tip id="order" />{:else if shown.some((x) => x.o.kind === "place") && showTip("placed")}<Tip id="placed" />{:else if isFall(s.turn) && showTip("fall")}<Tip id="fall" />{/if}
      {#if shown.length}
        <ul>
          {#each shown as { o, i } (i)}
            {@const x = orderLabel(s, o, board.you)}
            <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
            <li class:wrong={!!mine[i]} onpointerenter={() => (board.pointed = i)} onpointerleave={() => (board.pointed = null)}>
              <button class="order" onclick={() => board.edit(i)}>
                <span class="what">{x.what}</span>
                <span class="where">{x.where}</span>
                {#if x.count}<b style:font-size="{troopSize(x.count) * 0.8}px">{x.count}</b>{/if}
                {#if mine[i]}<span class="why">{mine[i]}</span>{/if}
              </button>
              <button class="x" aria-label="Remove {x.what}, {x.where}" onclick={() => board.remove(i)}>×</button>
            </li>
          {/each}
        </ul>
        <p class="muted">The rest hold</p>
      {:else}<p class="muted">Select one of your regions, then where to send it</p>{/if}
      {#if board.canUndo}<button class="btn" title="Ctrl+Z" onclick={() => board.undo()}>Undo</button>{/if}
      {#if isFall(s.turn)}
        <div class="income"><span>City income</span>
          <div class="choice" role="radiogroup" aria-label="City income">
            <button role="radio" aria-checked={board.income === "troops"} onclick={() => (board.income = "troops")}>Troops</button>
            <button role="radio" aria-checked={board.income === "insight"} onclick={() => (board.income = "insight")}>Insight</button>
          </div>
        </div>
      {/if}
    </div>
    <footer>
      {#each board.slips as x}<p class="slip">{x}</p>{/each}
      {#if board.submitted}
        <p class="waiting">{waiting.length ? `Waiting for ${listed(waiting.map((q) => board.view.people[q]!.name))}` : "Resolving the turn"}</p>
        {#if board.changed}<button class="btn primary big" disabled={stuck} onclick={() => board.submit()}>Submit changes</button>{/if}
      {:else}<button class="btn primary big" disabled={stuck} onclick={() => board.submit()}>Submit</button>{/if}
    </footer>
  {/if}
{/if}

<style>
  .steps { flex: none; list-style: none; margin: 0; padding: 8px 20px 0; display: flex; gap: 11px; align-items: baseline; }
  .steps .on { font-size: 26px; line-height: 1.1; letter-spacing: -0.02em; font-weight: 600; }
  .steps .done { text-decoration: line-through; }
  .pad { padding: 10px 20px; display: grid; gap: 14px; align-content: start; }
  .orders { flex: 1; min-height: 90px; overflow-y: auto; gap: 8px; }
  h2 { margin: 0; font-size: 28px; }
  p { margin: 0; }
  /* The more a tier pays, the bigger its number. */
  .tiers { margin: 0 -20px; }
  .tiers button { width: 100%; display: flex; justify-content: space-between; align-items: baseline; padding: 0 20px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
  .tiers button span:last-child { font-weight: 600; line-height: 1.12; letter-spacing: -0.04em; }
  .tiers button:disabled { opacity: 0.4; cursor: default; }
  .tiers button:hover:not(:disabled, [aria-checked="true"]) { background: var(--region); }
  .tiers button[aria-checked="true"] { background: var(--ink); color: var(--bg); }
  .pad .btn.big, footer .btn.big { margin: 0 -20px; width: calc(100% + 40px); min-height: 76px; padding: 12px 20px 14px; align-items: flex-end; justify-content: flex-start; font-size: 30px; line-height: 1; letter-spacing: -0.025em; font-weight: 600; background: var(--me); color: var(--bg); }
  .pad > .btn:not(.primary) { justify-self: start; }
  .sure { display: flex; flex-wrap: wrap; gap: 0 18px; }
  .sure span { width: 100%; }
  ul { list-style: none; margin: 0; padding: 0; }
  li.wrong .order { color: var(--bad); }
  .orders li { display: flex; align-items: baseline; }
  .order { flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr auto; align-items: baseline; text-align: left; border: 0; background: none; color: inherit; font: inherit; line-height: 1.25; padding: 5px 0; cursor: pointer; }
  .order:hover .where { text-decoration: underline; text-underline-offset: 3px; }
  .what { order: 2; font-style: italic; }
  .where { font-weight: 600; }
  .order b { grid-row: span 2; font-weight: 600; line-height: 1; letter-spacing: -0.03em; }
  .why { order: 3; grid-column: 1 / -1; }
  .orders .x { margin-right: -4px; padding-left: 10px; }
  .income { display: flex; justify-content: space-between; align-items: baseline; margin-top: 8px; }
  footer { flex: none; margin-top: auto; display: grid; gap: 10px; padding: 10px 20px 0; }
  .slip { line-height: 1.25; }
  .waiting { padding-bottom: 20px; font-size: 20px; }
  .bad { color: var(--bad); }
</style>
