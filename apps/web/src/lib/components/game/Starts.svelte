<script lang="ts">
  import "./game.css";
  /** Roll for the order of picking, pick a slot, then pick a start (docs/change-of-state.md §4.3). */
  import { draftTurn, newGame, rollOrder, type GameState, type Region, type Seat, type StartDraft } from "@intellectify/game";
  import { flip } from "svelte/animate";
  import type { DrawnMap } from "$lib/game/maps";
  import { listed, ordinal, type Person } from "$lib/game/view";
  import GameMap from "./GameMap.svelte";
  import Marker from "./Marker.svelte";
  import { reduceMotion } from "./motion";
  import RollNumber from "./RollNumber.svelte";

  let { draft, people, you, drawn, seconds, onroll, onpick }: {
    draft: StartDraft;
    people: Person[];
    you: Seat;
    drawn: DrawnMap;
    /** Left to act. */
    seconds: number;
    onroll: () => void;
    onpick: (choice: number | Region) => void;
  } = $props();
  const map = $derived(drawn.map);
  const turn = $derived(draftTurn(draft));
  const mine = $derived(turn?.picks === "roll" ? turn.seats.includes(you) : turn?.seat === you);
  // The rolls keep their places until everyone's has landed.
  let settled = $state(false);
  $effect(() => {
    if (turn?.picks === "roll") return void (settled = false);
    const t = setTimeout(() => (settled = true), settled ? 0 : reduceMotion() ? 0 : 1900);
    return () => clearTimeout(t);
  });
  const order = $derived(settled ? rollOrder(draft) : draft.rolls.map((_, q) => q));
  const tied = (q: Seat) => (turn?.picks === "roll" && draft.rolls[q]!.length > 0 && turn.seats.includes(q) ? draft.rolls[q]!.at(-1)! : null);
  let look = $state<Region | null>(null);

  /** The map as it stands: starts taken so far, and the rest as they'd be found. */
  const position = $derived.by((): GameState => {
    const taken = draft.homes.flatMap((h, q) => (h ? [{ h, q }] : []));
    const s = newGame(map, map.starts.slice(0, 3), map.starts.slice(0, 3));
    for (const r of map.starts) [s.owner[r], s.troops[r]] = [null, 0];
    s.players = people.map((p, q) => ({ ...s.players[0]!, name: p.name, home: draft.homes[q] ?? "" }));
    for (const { h, q } of taken) [s.owner[h], s.troops[h]] = [q, 3];
    return s;
  });
  const steps = $derived.by(() => {
    if (!look) return null;
    const far = new Map<Region, number>([[look, 0]]);
    const queue = [look];
    for (const r of queue) for (const n of map.near[r]!) if (!far.has(n)) { far.set(n, far.get(r)! + 1); queue.push(n); }
    const states = map.cities.filter((c) => !map.starts.includes(c) && far.get(c)! <= 2);
    const rivals = draft.homes.flatMap((h, q) => (h && h !== look ? [{ q, n: far.get(h)! }] : [])).sort((a, b) => a.n - b.n);
    return { states, rival: rivals[0] ?? null, near: map.near[look]! };
  });
  const free = $derived(turn?.picks === "start" ? turn.from : []);
  const lit = $derived(look && steps ? new Set([look, ...steps.near, ...steps.states]) : mine && free.length ? new Set(free) : null);
  const say = $derived.by(() => {
    if (!settled && turn?.picks !== "roll") return "";
    if (!turn) return "Everyone has a start";
    if (turn.picks === "roll") {
      if (mine) return draft.rolls[you]!.length ? "Tied, roll again" : "Roll for the first pick";
      return `Waiting for ${listed(turn.seats.map((q) => people[q]!.name))}`;
    }
    if (mine) return turn.picks === "slot" ? "Pick your slot" : "Pick your start";
    return `${people[turn.seat]!.name} is picking ${turn.picks === "slot" ? "a slot" : "a start"}`;
  });
  $effect(() => {
    if (turn?.picks === "start") return;
    look = null;
  });
</script>

<div class="starts plain">
  <header>
    <h1>Starts</h1>
    <ol class="slots" aria-label="Order of picking starts">
      {#each draft.slots as q, i}
        {@const open = turn?.picks === "slot" && mine && q === null && settled}
        <li class:now={turn?.picks === "start" && turn.seat === q}>
          <button disabled={!open} class:open onclick={() => onpick(i)}><span>{i === draft.slots.length - 1 ? "Last" : ordinal(i + 1)}</span><b>{#if q !== null}<Marker look={people[q]!.look} size={12} />{people[q]!.name}{:else if open}Pick{/if}</b></button>
        </li>
      {/each}
    </ol>
    <div class="now-what" aria-live="polite"><b>{say}</b>{#if turn && say}<span class:low={seconds <= 5}>{seconds}</span>{/if}</div>
  </header>
  <main>
    <GameMap
      state={position}
      {drawn}
      looks={people.map((p) => p.look)}
      homes={map.starts}
      {lit}
      selected={look}
      onselect={(r) => (look = r && map.starts.includes(r) ? r : null)}
      insets={{ left: 268 }}
    />
    <ul class="rolls" aria-label="Rolls">
      {#each order as q (q)}
        {@const p = people[q]!}
        <li animate:flip={{ duration: reduceMotion() ? 0 : 600 }} class:you={q === you}>
          <Marker look={p.look} />
          <span class="name">{p.name}{#if tied(q) !== null}<em>Tied at {tied(q)}</em>{/if}</span>
          {#if !(q === you && tied(q) !== null)}<span class="numbers">{#each draft.rolls[q]! as n, i (i)}<RollNumber value={n} />{/each}</span>{/if}
          {#if q === you && mine && turn?.picks === "roll"}<button class="btn primary" onclick={onroll}>{draft.rolls[q]!.length ? "Roll again" : "Roll"}</button>{/if}
        </li>
      {/each}
    </ul>
    {#if look && steps}
      <div class="card">
        <h2>{map.names[look]}</h2>
        {#if draft.homes.includes(look)}<p class="who"><Marker look={people[draft.homes.indexOf(look)]!.look} />{people[draft.homes.indexOf(look)]!.name}'s</p>{/if}
        <dl>
          <dt>City-states within 2</dt><dd>{steps.states.length ? steps.states.map((c) => map.names[c]).join(", ") : "None"}</dd>
          <dt>Borders</dt><dd>{steps.near.map((n) => map.names[n]).join(", ")}</dd>
          <dt>Nearest rival</dt><dd>{steps.rival ? `${people[steps.rival.q]!.name}, ${steps.rival.n} away` : "Nobody has picked yet"}</dd>
        </dl>
        {#if mine && turn?.picks === "start" && free.includes(look)}<button class="btn primary" onclick={() => { onpick(look!); look = null; }}>Start in {map.names[look]}</button>{/if}
      </div>
    {/if}
  </main>
</div>

<style>
  .starts { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
  header { flex: none; height: 64px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 20px; padding: 0 20px; border-bottom: 1px solid var(--line); }
  h1 { margin: 0; font-size: 15px; }
  .slots { list-style: none; display: flex; gap: 32px; margin: 0; padding: 0; }
  .slots button { display: grid; text-align: left; min-width: 48px; padding: 0; border: 0; background: none; color: var(--muted); line-height: 1.4; }
  .slots b { font-weight: 500; display: flex; align-items: center; gap: 6px; color: var(--ink); min-height: 20px; }
  .slots .open { cursor: pointer; }
  .slots .open b { text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--edge); }
  .slots .open:hover b { text-decoration-color: currentColor; }
  .slots .now b { font-weight: 700; }
  .now-what { justify-self: end; display: flex; align-items: baseline; gap: 14px; }
  .now-what span { min-width: 20px; text-align: right; font-variant-numeric: tabular-nums; color: var(--muted); }
  .now-what .low { color: var(--bad); font-weight: 600; }
  main { position: relative; flex: 1; overflow: hidden; }
  .rolls { position: absolute; left: 20px; top: 20px; width: 236px; list-style: none; margin: 0; padding: 0; background: var(--bg); }
  .rolls li { display: flex; align-items: center; gap: 9px; height: 46px; background: var(--bg); }
  .name { flex: 1; display: grid; line-height: 1.3; }
  .you .name { font-weight: 600; }
  em { white-space: nowrap; font-style: normal; font-weight: 400; font-size: 13px; color: var(--muted); }
  .numbers { display: flex; align-items: baseline; gap: 8px; font-size: 24px; font-weight: 600; letter-spacing: -0.02em; }
  .numbers > :global(span:not(:last-child)) { font-size: 14px; font-weight: 400; }
  .rolls .btn { padding: 6px 14px; }
  .card { position: absolute; left: 20px; bottom: 20px; width: 236px; background: var(--bg); }
  h2 { margin: 0 0 6px; font-size: 18px; }
  .who { display: flex; gap: 6px; align-items: center; margin: 0 0 6px; }
  dl { margin: 0 0 14px; }
  dt { color: var(--muted); margin-top: 6px; }
  dd { margin: 0; }
  .card .btn { width: 100%; justify-content: center; }
</style>
