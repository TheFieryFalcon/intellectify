<script lang="ts">
  /** This turn's question over the map, then what it paid and how it's done (docs/change-of-state.md §7.1). */
  import { RULES } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import type { QuestionT } from "$lib/content";
  import type { Supply } from "$lib/game/view";
  import Markdown from "../Markdown.svelte";
  import QuestionCard from "../QuestionCard.svelte";
  import ResultRow from "../ResultRow.svelte";

  type Result = Pick<import("svelte").ComponentProps<typeof ResultRow>, "theta" | "deltaTheta" | "rankBefore" | "rankAfter" | "xp">;
  let { board, supply, question, result }: { board: Board; supply: Exclude<Supply, { step: "choose" | "done" }>; question: QuestionT | null; result: Result | null } = $props();
  const what = $derived(supply.pays === "troops" ? "troops" : "Insight");
</script>

<div class="over">
  <div class="sheet" role="dialog" aria-label="This turn's question">
    <header>
      <p class="stake"><b>{RULES.pay[supply.tier]}</b> {what}</p>
      <button class="btn" onclick={() => (board.away = true)}>Map</button>
    </header>
    {#if supply.step === "answered"}
      <p class="paid" role="status">{supply.correct ? `+${RULES.pay[supply.tier]} ${what}` : "Incorrect"}</p>
      {#if result}<ResultRow outcome={supply.correct ? 1 : 0} {...result} lemmas={0} peeked={false} />{/if}
    {/if}
    {#if question}
      <!-- One card for the question before and after, so the answer given stays on it. -->
      <QuestionCard {question} attempts={1} onresolve={(parts) => board.do.answer(parts.every((p) => p.solvedOn !== null))} />
      {#if supply.step === "answered"}
        <section class="solution"><h3>Solution</h3><Markdown text={question.solution} /></section>
        <button class="btn primary" onclick={() => board.do.toOrders()}>Go to orders</button>
      {/if}
    {:else}<p class="muted">Loading the question</p>{/if}
  </div>
</div>

<style>
  .over { position: absolute; inset: 0; z-index: 5; overflow-y: auto; padding: 10px 36px 36px; background: var(--bg); }
  .sheet { max-width: 720px; display: grid; gap: 18px; }
  header { display: flex; justify-content: space-between; align-items: baseline; }
  header p { margin: 0; }
  .stake { font-size: 24px; }
  .stake b { font-size: 72px; line-height: 0.95; letter-spacing: -0.05em; }
  .paid { margin: 0; font-size: 56px; font-weight: 600; line-height: 1; letter-spacing: -0.04em; }
  h3 { margin: 0 0 8px; font-size: 24px; }
  .sheet :global(.step-chip) { border: 0; padding: 0; background: none; color: var(--ink); }
  .sheet :global(math-field::part(menu-toggle)) { color: var(--ink); }
  .sheet > :global(article.question) { border: 0; padding: 0; background: none; box-shadow: none; }
  .sheet > .btn { justify-self: start; }
</style>
