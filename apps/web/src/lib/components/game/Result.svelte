<script lang="ts">
  import "./game.css";
  /** Places, ratings, awards, and the whole game to look back on (docs/change-of-state.md §10.3). */
  import { eloTier } from "@intellectify/engine";
  import { season } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import type { Award } from "$lib/game/record";
  import type { Person, TurnLog } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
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
  /** Turns played by the board on show, so 0 is the start. */
  let at = $state(-1);
  const shown = $derived(at < 0 ? log.length : at);
  const when = $derived(shown ? season(shown - 1) : "Start");
  let record = $state<HTMLElement>();
  /** Picking a turn on the chart shows the board then, with the chart still in view above it. */
  function jump(i: number) {
    playing = false;
    at = i;
    record?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  let watching = $state<number | null>(null);
  /** The map runs through the whole game, a turn at a time. */
  let playing = $state(false);
  $effect(() => {
    if (!playing) return;
    // Read here, not in the timer, so each turn shown starts the wait for the next.
    const next = shown + 1;
    if (next > log.length) return void (playing = false);
    const t = setTimeout(() => (at = next), 900);
    return () => clearTimeout(t);
  });
  function play() {
    if (!playing && shown >= log.length) at = 0;
    playing = !playing;
  }
</script>

<div class="scroll plain" style:--me={lookColor(people[you]!.look)}>
  <div class="result">
    <header class="bar">
      <a class="back" href={games}>← Games</a>
      <div class="title"><h1>Result</h1></div>
      <button class="btn primary end" onclick={onrematch}>Rematch</button>
    </header>
    <table>
      <thead><tr><th>Place</th><th>Player</th><th class="n">Score</th><th class="n">Rating</th><th>Award</th></tr></thead>
      <tbody>
        {#each order as q}
          {@const p = people[q]!}
          {@const rating = p.rating + ratings[q]!}
          {@const mine = awards.filter((a) => a.seat === q)}
          <tr class="block" style:--c={lookColor(p.look)}>
            <td>{ordinal(result.places[q]!)}</td>
            <td class="who"><Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={28} on />{p.name}{#if q === you}<i>you</i>{/if}</td>
            <td class="n who">{result.scores[q]}</td>
            <td class="n">{eloTier(rating).name} {rating}{p.provisional ? "?" : ""} <span>{ratings[q]! < 0 ? "−" : "+"}{Math.abs(ratings[q]!)}</span></td>
            <td>{#each mine as a}{a.name} <span class="for">({a.detail})</span>{/each}</td>
          </tr>
        {/each}
      </tbody>
    </table>

    <h2 bind:this={record}>Cities</h2>
    <div class="wide"><Territory {log} {people} {shown} onpick={jump} /></div>

    <h2>Replay</h2>
    <div class="map"><GameMap state={shown ? log[shown - 1]!.after : log[0]!.before} {drawn} looks={people.map((p) => p.look)} /></div>
    <div class="timeline">
      <button class="btn play" onclick={play}>{playing ? "Pause" : "Play"}</button>
      <input type="range" min="0" max={log.length} value={shown} aria-label="Turn" aria-valuetext={when} oninput={(e) => { playing = false; at = Number(e.currentTarget.value); }} />
      <span>{when}</span>
      <button class="btn" disabled={!shown} onclick={() => { playing = false; watching = shown - 1; }}>What happened</button>
    </div>
  </div>
</div>
{#if watching !== null}<Replay turns={log} start={watching} {people} you={null} {drawn} done="Done" onclose={() => (watching = null)} />{/if}

<style>
  .scroll { position: absolute; inset: 0; overflow-y: auto; background: var(--bg); }
  h1 { margin: 0; font-size: 24px; }
  h2 { scroll-margin-top: 14px; margin: 40px 20px 16px; font-size: 18px; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-weight: 400; padding: 4px 0; }
  td { padding: 9px 0; }
  td:last-child, th:last-child { padding-right: 20px; }
  td:first-child, th:first-child { padding-left: 20px; width: 110px; }
  .who { font-weight: 600; }
  td { vertical-align: middle; line-height: 28px; }
  .who :global(.avatar) { margin-right: 10px; vertical-align: top; }
  .who i { font-size: 13px; font-style: normal; font-weight: 400; margin-left: 10px; }
  .n { white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
  .n + td:not(.n), .n + th:not(.n) { padding-left: 56px; }
  .n span { display: inline-block; min-width: 34px; }
  .wide { padding: 0 20px; }
  .map { position: relative; height: clamp(380px, calc(100vh - 430px), 600px); }
  .for { white-space: nowrap; }
  .timeline { display: flex; align-items: baseline; gap: 20px; margin: 16px 20px 40px; }
  .play { min-width: 44px; text-align: left; }
  .timeline input { flex: 1; align-self: center; }
  .timeline span { min-width: 110px; }
</style>
