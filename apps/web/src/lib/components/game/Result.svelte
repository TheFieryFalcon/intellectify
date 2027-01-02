<script lang="ts">
  /** Places, ratings, awards, and the whole game to look back on (docs/change-of-state.md §10.3). */
  import { season } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import type { Award } from "$lib/game/record";
  import type { Person, TurnLog } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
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

<div class="scroll">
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
            <td class="place">{ordinal(result.places[q]!)}</td>
            <td><span class="player"><Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={34} /><b>{p.name}</b><Marker look={p.look} /></span></td>
            <td class="n">{result.scores[q]}</td>
            <td class="n">{p.rating + ratings[q]!}{p.provisional ? "?" : ""} <span class={ratings[q]! < 0 ? "down" : "up"}>{ratings[q]! < 0 ? "−" : "+"}{Math.abs(ratings[q]!)}</span></td>
            <td>{#each mine as a}<span class="award"><b>{a.name}</b>{#if a.detail}<span class="muted">{a.detail}</span>{/if}</span>{/each}</td>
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
      <b>{season(shown)}</b>
      <button class="btn" onclick={() => { turn = 0; watching = -1; }}>Play them all</button>
    </div>
  </div>
</div>
{#if watching !== null}<Replay turns={watching < 0 ? log : [log[watching]!]} {people} you={null} {drawn} done="Done" onclose={() => (watching = null)} />{/if}

<style>
  .scroll { position: absolute; inset: 0; overflow-y: auto; background: var(--bg); }
  .result { max-width: 980px; margin: 0 auto; padding: 20px 24px 60px; }
  header { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; margin-bottom: 18px; }
  header .btn { justify-self: end; }
  .back { color: var(--muted); text-decoration: none; font-weight: 500; }
  h1 { margin: 0; font-size: 32px; }
  h2 { margin: 34px 0 10px; font-size: 21px; }
  table { width: 100%; border-collapse: collapse; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; border-spacing: 0; overflow: hidden; }
  th { text-align: left; font-size: 12.5px; font-weight: 500; color: var(--muted); padding: 9px 14px; border-bottom: 1px solid var(--line); }
  td { padding: 10px 14px; }
  tr + tr td { border-top: 1px solid var(--line); }
  .you td { background: var(--accent-soft); }
  .n { text-align: right; font-variant-numeric: tabular-nums; }
  td.n { font-weight: 600; }
  .n span { font-weight: 500; font-size: 13px; }
  .up { color: var(--good); }
  .down { color: var(--bad); }
  .place { font-family: var(--font-display); font-size: 21px; }
  .player { display: flex; align-items: center; gap: 9px; }
  .award { display: grid; line-height: 1.35; }
  .award .muted { font-size: 13px; }
  .map { position: relative; height: 470px; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
  .timeline { display: flex; align-items: center; gap: 14px; margin-top: 10px; }
  .timeline input { flex: 1; accent-color: var(--accent); }
  .timeline b { min-width: 108px; font-variant-numeric: tabular-nums; }
</style>
