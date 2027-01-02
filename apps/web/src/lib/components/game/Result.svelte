<script lang="ts">
  import "./game.css";
  /** Places, ratings, awards, and the whole game to look back on (docs/change-of-state.md §10.3). */
  import { season } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import type { Award } from "$lib/game/record";
  import type { Person, TurnLog } from "$lib/game/view";
  import Marker from "./Marker.svelte";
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
          <tr class:you={q === you}>
            <td>{ordinal(result.places[q]!)}</td>
            <td><span class="player"><Marker look={p.look} size={13} />{p.name}</span></td>
            <td class="n">{result.scores[q]}</td>
            <td class="n">{p.rating + ratings[q]!}{p.provisional ? "?" : ""} <span>{ratings[q]! < 0 ? "−" : "+"}{Math.abs(ratings[q]!)}</span></td>
            <td>{#each mine as a}{a.name}{a.detail ? `, ${a.detail}` : ""}{/each}</td>
          </tr>
        {/each}
      </tbody>
    </table>

    <h2>Cities</h2>
    <Territory {log} {people} />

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
  .result { max-width: 920px; margin: 0 auto; padding: 24px 24px 64px; }
  header { display: flex; align-items: baseline; gap: 24px; margin-bottom: 24px; }
  header .btn { margin-left: auto; }
  .back { color: var(--muted); text-decoration: none; }
  h1 { margin: 0; font-size: 15px; }
  h2 { margin: 48px 0 14px; font-size: 15px; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-weight: 400; color: var(--muted); padding: 6px 0; }
  td { padding: 10px 0; border-top: 1px solid var(--line); }
  .you td { font-weight: 600; }
  .n { text-align: right; font-variant-numeric: tabular-nums; }
  .n + td:not(.n), .n + th:not(.n) { padding-left: 48px; }
  .n span { display: inline-block; min-width: 30px; color: var(--muted); font-weight: 400; }
  .player { display: flex; align-items: center; gap: 9px; }
  .map { position: relative; height: 470px; }
  .timeline { display: flex; align-items: baseline; gap: 20px; margin-top: 12px; }
  .timeline input { flex: 1; align-self: center; height: 2px; accent-color: var(--ink); }
  .timeline span { min-width: 100px; }
</style>
