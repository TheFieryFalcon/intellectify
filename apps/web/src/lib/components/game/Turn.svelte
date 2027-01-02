<script lang="ts">
  /** Your turn, step by step: Supply, then orders and Submit (docs/change-of-state.md §7). */
  import { isFall, RULES, seats, type Pays, type Tier } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { seenTips } from "$lib/game/tips.svelte";
  import { listed, orderLabel } from "$lib/game/view";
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
    <li class:on={supply.step === "done" && !board.submitted}>Orders</li>
    <li class:on={board.submitted}>Submitted</li>
  </ol>

  {#if supply.step === "choose"}
    <div class="pad">
      <h2>Supply</h2>
      {#if showTip("supply")}<Tip id="supply" />{/if}
      <div class="tiers" role="radiogroup" aria-label="Tier">
        {#each tiers as t}
          <button role="radio" aria-checked={tier === t} disabled={!board.view.questions[t]} onclick={() => { tier = t; warned = false; }}><span class="step s{t}">Tier {t}</span>{#if board.view.questions[t]}<b>+{RULES.pay[t]}</b>{:else}<span class="muted">None left</span>{/if}</button>
        {/each}
      </div>
      <div class="two" role="radiogroup" aria-label="Paid in">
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
      <h2>Supply</h2>
      <p><span class="step-chip s{supply.tier}">Tier {supply.tier}</span> <span class="muted">for</span> {RULES.pay[supply.tier]} {supply.pays === "troops" ? "troops" : "Insight"}</p>
      {#if board.away}<button class="btn primary big" onclick={() => (board.away = false)}>Back to the question</button>{/if}
      {#if supply.step === "answered"}<button class="btn big" class:primary={!board.away} onclick={() => board.do.toOrders()}>Go to orders</button>{/if}
    </div>
  {:else}
    <div class="pad orders">
      <h2>Orders {#if board.canUndo}<button class="btn link" title="Ctrl+Z" onclick={() => board.undo()}>Undo</button>{/if}</h2>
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
                {#if x.count}<b>{x.count}</b>{/if}
                {#if mine[i]}<span class="why">{mine[i]}</span>{/if}
              </button>
              <button class="x" aria-label="Remove {x.what}, {x.where}" onclick={() => board.remove(i)}>×</button>
            </li>
          {/each}
        </ul>
        <p class="muted rest">The rest hold</p>
      {:else}<p class="muted">Select one of your regions, then where to send it</p>{/if}
      {#if isFall(s.turn)}
        <div class="income"><span>City income</span>
          <div class="two small" role="radiogroup" aria-label="City income">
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
  h2 .btn { font: 500 13.5px var(--font-body); }
  .steps { flex: none; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--line); font-size: 12.5px; text-align: center; color: var(--muted); }
  .steps li { padding: 8px 4px 7px; border-bottom: 2px solid transparent; }
  .steps .on { color: var(--ink); font-weight: 600; border-color: var(--accent); }
  .steps .done { color: var(--good); }
  .pad { padding: 12px 14px; display: grid; gap: 12px; align-content: start; }
  .orders { flex: 1; min-height: 90px; overflow-y: auto; gap: 8px; }
  h2 { margin: 0; font-size: 18px; display: flex; justify-content: space-between; align-items: baseline; }
  p { margin: 0; }
  .tiers { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .tiers button { display: grid; justify-items: center; gap: 2px; padding: 8px 2px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); color: var(--ink); cursor: pointer; font-size: 12.5px; }
  .tiers button:disabled { opacity: 0.55; cursor: default; }
  .tiers b { font-size: 17px; font-variant-numeric: tabular-nums; }
  .tiers button[aria-checked="true"] { border-color: var(--accent); background: var(--accent-soft); box-shadow: inset 0 0 0 1px var(--accent); }
  .two { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
  .two button { border: 0; background: none; color: var(--muted); padding: 7px 10px; cursor: pointer; font-weight: 500; }
  .two button + button { border-left: 1px solid var(--line); }
  .two button[aria-checked="true"] { background: var(--accent-soft); color: var(--accent); }
  .two.small button { padding: 4px 10px; font-size: 13px; }
  .big { width: 100%; justify-content: center; }
  .pad > .btn.link { justify-self: start; }
  .sure { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 13px; }
  .sure span { width: 100%; }
  .sure .btn { padding: 5px 12px; }
  ul { list-style: none; margin: 0 -6px; padding: 0; }
  li.wrong .order { color: var(--bad); }
  .orders li { display: flex; align-items: flex-start; border-radius: 8px; }
  .orders li:hover { background: var(--region); }
  .order { flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr auto; text-align: left; border: 0; background: none; color: inherit; padding: 5px 2px 5px 6px; cursor: pointer; line-height: 1.35; }
  .what { font-size: 12px; color: var(--muted); grid-column: 1; }
  .where { font-weight: 500; grid-column: 1; }
  .order b { grid-column: 2; grid-row: 1 / 3; align-self: center; font-size: 16px; font-variant-numeric: tabular-nums; }
  .why { grid-column: 1 / -1; font-size: 12.5px; }
  .x { border: 0; background: none; color: var(--muted); font-size: 17px; line-height: 1; padding: 9px 7px; cursor: pointer; }
  .x:hover { color: var(--bad); }
  .rest { font-size: 13px; }
  .income { display: flex; justify-content: space-between; align-items: center; padding-top: 9px; border-top: 1px solid var(--line); font-size: 13.5px; }
  footer { flex: none; margin-top: auto; display: grid; gap: 7px; padding: 10px 14px 14px; border-top: 1px solid var(--line); }
  .slip { font-size: 13px; color: var(--step-4); line-height: 1.35; }
  .waiting { text-align: center; font-weight: 500; }
  .bad { color: var(--bad); font-size: 13px; }
</style>
