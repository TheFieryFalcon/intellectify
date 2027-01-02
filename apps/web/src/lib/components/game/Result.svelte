<script lang="ts">
  import "./game.css";
  /** Places, ratings, awards, and the whole game to look back on (docs/change-of-state.md §10.3). */
  import { season } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import type { Award } from "$lib/game/record";
  import type { Person, TurnLog } from "$lib/game/view";
  import { lookColor } from "./mapParts";
  import Replay from "./Replay.svelte";
  import GameMap from "./GameMap.svelte";
  import Territory from "./Territory.svelte";
  import { ordinal } from "$lib/game/view";

  let { log, people, you, ratings, awards, drawn, games = "/games", onrematch }: {
    log: TurnLog[];
    people: Person[];
    you: number;
    /** Each player's rating change. */
    ratings: number[];
    awards: Award[];
    drawn: DrawnMap;
    games?: string;
    onrematch: () => void;
  } = $props();
  const end = $derived(log.at(-1)!.after);
  const result = $derived(end.result!);
  const order = $derived(people.map((_, q) => q).sort((a, b) => result.places[a]! - result.places[b]!));
  let turn = $state(-1);
  const shown = $derived(turn < 0 ? log.length - 1 : turn);
  let watching = $state<number | null>(null);
</script>

<div class="scroll plain">
  <div class="result">
    <header>
      <a class="back" href={games}>← Games</a>
      <h1>Result</h1>
      <button class="btn primary" onclick={onrematch}>Rematch</button>
    </header>
    <table>
      <thead><tr><th>Place</th><th>Player</th><th class="n">Score</th><th class="n">Rating</th><th>Award</th></tr></thead>
      <tbody>
        {#each order as q}
          {@const p = people[q]!}
          {@const mine = awards.filter((a) => a.seat === q)}
          <tr class="block" style:--c={lookColor(p.look)} style:font-size="{result.places[q] === 1 ? 20 : 16}px">
            <td>{ordinal(result.places[q]!)}</td>
            <td class="who" style:font-size="{26 + 62 / result.places[q]! ** 1.6}px">{p.name}{#if q === you}<i>you</i>{/if}</td>
            <td class="n who" style:font-size="{26 + 62 / result.places[q]! ** 1.6}px">{result.scores[q]}</td>
            <td class="n">{p.rating + ratings[q]!}{p.provisional ? "?" : ""} <span>{ratings[q]! < 0 ? "−" : "+"}{Math.abs(ratings[q]!)}</span></td>
            <td>{#each mine as a}{a.name}{a.detail ? `, ${a.detail}` : ""}{/each}</td>
          </tr>
        {/each}
      </tbody>
    </table>

    <h2>Cities</h2>
    <div class="wide"><Territory {log} {people} /></div>

    <h2>Replay</h2>
    <div class="map"><GameMap state={log[shown]!.after} {drawn} looks={people.map((p) => p.look)} /></div>
    <div class="timeline">
      <button class="btn" onclick={() => (watching = shown)}>Play this turn</button>
      <input type="range" min="0" max={log.length - 1} value={shown} aria-label="Turn" aria-valuetext={season(shown)} oninput={(e) => (turn = Number(e.currentTarget.value))} />
      <span>{season(shown)}</span>
      <button class="btn" onclick={() => { turn = 0; watching = -1; }}>Play them all</button>
    </div>
  </div>
</div>
{#if watching !== null}<Replay turns={watching < 0 ? log : [log[watching]!]} {people} you={null} {drawn} done="Done" onclose={() => (watching = null)} />{/if}

<style>
  .scroll { position: absolute; inset: 0; overflow-y: auto; background: var(--bg); }
  header { display: flex; align-items: baseline; gap: 24px; padding: 11px 0 0 24px; height: 58px; }
  header .btn { align-self: stretch; margin: -11px 0 0 auto; min-width: 150px; font-size: 24px; }
  .back { color: inherit; text-decoration: none; }
  h1 { margin: 0; font-size: 28px; }
  h2 { margin: 44px 24px 10px; font-size: 40px; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-weight: 400; padding: 4px 0; }
  td { padding: 2px 0 8px; }
  td:last-child, th:last-child { padding-right: 24px; }
  td:first-child, th:first-child { padding-left: 24px; width: 110px; }
  /* First place is the biggest, and it falls away from there. */
  .who { line-height: 1; letter-spacing: -0.04em; font-weight: 600; }
  .who i { font-size: 16px; font-weight: 400; letter-spacing: 0; margin-left: 10px; }
  .n { text-align: right; font-variant-numeric: tabular-nums; }
  .n + td:not(.n), .n + th:not(.n) { padding-left: 56px; }
  .n span { display: inline-block; min-width: 34px; }
  .wide { padding: 0 24px; }
  .map { position: relative; height: 560px; }
  .timeline { display: flex; align-items: baseline; gap: 20px; margin: 12px 24px 48px; }
  .timeline input { flex: 1; align-self: center; height: 2px; accent-color: var(--ink); }
  .timeline span { min-width: 110px; }
</style>
