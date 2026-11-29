<script lang="ts">
  /**
   * What answering did (SPEC §6.1, §13.11): outcome, θ and its change, score, rank, XP and Lemmas. Shown after
   * an auto-marked question resolves and under a written answer's mark once it's applied.
   */
  import type { RankLevel } from "@intellectify/engine";
  import RankDot from "./RankDot.svelte";
  import { RANK_LABEL, score } from "$lib/ranks";
  import { answerLemmas } from "$lib/economy.svelte";
  import { currentEconomy } from "$lib/profile.svelte";
  import LemmaAmount from "./economy/LemmaAmount.svelte";
  import { peekedAnswer } from "$lib/peeks.svelte";

  /** `iterate`: answered in Iterate Mode (docs/proposal-iterate-mode.md §10): the row isn't shown at all. */
  let {
    outcome,
    theta,
    deltaTheta,
    rankBefore,
    rankAfter,
    xp,
    lemmas,
    peeked,
    iterate = false,
  }: { outcome: number; theta: number; deltaTheta: number; rankBefore: number; rankAfter: number; xp: number; lemmas?: number | null; peeked?: boolean; iterate?: boolean } = $props();
  const fmtDelta = (d: number) => `${d >= 0 ? "+" : "−"}${Math.abs(Math.round(d))}`;
  const economy = currentEconomy();
  // The answer just recorded, unless a stored amount was passed (a written answer's mark, shown later).
  const live = lemmas === undefined ? answerLemmas.current : null;
  // Solution seen first (docs/proposal-solution-peek.md): the answer just recorded, unless one was passed.
  const livePeeked = lemmas === undefined && peekedAnswer.current;
  const practiceOnly = $derived(peeked ?? livePeeked);
  // Ranks reached for the first time with this answer: their XP is part of the total shown.
  const rankUps = $derived(live?.rankUps ?? []);
  const total = $derived(lemmas ?? live?.parts.reduce((t, p) => t + p.lemmas, 0) ?? 0);
  const show = $derived(economy?.visible !== false && (total > 0 || !!live?.warp));
  const breakdown = $derived(
    (live?.parts ?? [])
      .filter((p) => p.lemmas > 0)
      .map((p) => [`${p.xp} XP${p.flat ? ` + ${p.flat} (Successor Function)` : ""}`, ...p.multipliers.map((m) => `× ${m.factor.toFixed(3).replace(/0+$/, "").replace(/\.$/, "")} ${m.label}`), `= ${p.lemmas} ∴`].join(" "))
      .join("\n"),
  );
</script>

{#if !iterate}
<div class="result-row" class:lemmas={show}>
  <div><span class="k">Outcome</span><span class="v">{Math.round(outcome * 100)}%</span></div>
  <div><span class="k">θ</span><span class="v">{Math.round(theta)} <span class:up={deltaTheta >= 0} class:down={deltaTheta < 0}>{fmtDelta(deltaTheta)}</span></span></div>
  <div><span class="k">Score</span><span class="v">{score(theta)}</span></div>
  <div><span class="k">Rank</span><span class="v"><RankDot rank={rankAfter as RankLevel} label /></span></div>
  <div class="earned"><span class="k">{show ? "Earned" : "XP"}</span><span class="v xp"><span>+{xp}{show ? " XP" : ""}</span>{#if show}<button type="button" class="chip" title={breakdown || undefined}><LemmaAmount value={total} sign /></button>{/if}</span></div>
</div>
{#if rankUps.length}
  <p class="rank-xp">Includes rank-up XP: {rankUps.map((u) => `${u.label} +${u.xp}`).join(", ")}</p>
{/if}
{#if practiceOnly}
  <p class="peeked">Solution seen first: counted as practice.</p>
{/if}
{#if show && live?.warp}
  <p class="warp">Time Warp +{live.warp.hours} h, <LemmaAmount value={live.warp.lemmas} sign /></p>
{/if}
{#if rankAfter > rankBefore}
  <p class="rank-up">Rank up: {RANK_LABEL[rankBefore as RankLevel]} → {RANK_LABEL[rankAfter as RankLevel]}</p>
{:else if rankAfter < rankBefore}
  <p class="muted rank-down">Rank down: {RANK_LABEL[rankBefore as RankLevel]} → {RANK_LABEL[rankAfter as RankLevel]}</p>
{/if}

{/if}
<style>
  .result-row { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
  .result-row.lemmas { grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(max-content, 2.2fr); }
  @media (max-width: 520px) {
    .result-row, .result-row.lemmas { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .result-row.lemmas .earned { grid-column: 1 / -1; }
  }
  .result-row div { display: flex; flex-direction: column; gap: 2px; }
  .k { font-size: 11px; color: var(--muted); }
  .v { font-size: 17px; font-weight: 500; font-variant-numeric: tabular-nums; }
  .up { color: var(--good); font-size: 13px; }
  .down { color: var(--bad); font-size: 13px; }
  .xp { color: var(--accent); white-space: nowrap; display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 14px; }
  .chip { font: inherit; color: var(--ink); background: none; border: 0; padding: 0; cursor: help; }
  .chip:focus-visible { outline: 2px solid var(--accent); border-radius: 4px; }
  .rank-xp { margin: 8px 0 0; font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
  .warp { margin: 8px 0 0; font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
  .rank-up { font-weight: 600; color: var(--accent); margin: 10px 0 0; }
  .rank-down { margin: 10px 0 0; }
  .peeked { margin: 8px 0 0; font-size: 13px; color: var(--muted); }
</style>
