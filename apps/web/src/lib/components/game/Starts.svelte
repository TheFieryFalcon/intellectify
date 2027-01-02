<script lang="ts">
  import "./game.css";
  /** Roll for the order of picking, pick a slot, then pick a start (docs/change-of-state.md §4.3). */
  import { draftTurn, newGame, rollOrder, type GameState, type Region, type Seat, type StartDraft } from "@intellectify/game";
  import { flip } from "svelte/animate";
  import type { DrawnMap } from "$lib/game/maps";
  import { listed, ordinal, type Person } from "$lib/game/view";
  import GameMap from "./GameMap.svelte";
  import Avatar from "./Avatar.svelte";
  import { lookColor } from "./mapParts";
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
  // How many of each player's rolls have landed. Those made before the page opened already have.
  // svelte-ignore state_referenced_locally
  const before = draft.rolls.map((r) => r.length);
  let landed = $state([...before]);
  const spinning = $derived(draft.rolls.some((r, q) => landed[q]! < r.length));
  // The rolls keep their places until everyone's has landed.
  let settled = $state(false);
  $effect(() => {
    if (turn?.picks === "roll" || spinning) return void (settled = false);
    const t = setTimeout(() => (settled = true), settled ? 0 : reduceMotion() ? 0 : 400);
    return () => clearTimeout(t);
  });
  const order = $derived(settled ? rollOrder(draft) : draft.rolls.map((_, q) => q));
  /** What they tied on, once every roll in it has landed. */
  const tied = (q: Seat) => (turn?.picks === "roll" && !turn.seats.some((x) => landed[x]! < draft.rolls[x]!.length) && draft.rolls[q]!.length > 0 && turn.seats.includes(q) ? draft.rolls[q]!.at(-1)! : null);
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
      if (mine && !draft.rolls[you]!.length) return "Roll for the first pick";
      if (mine) return tied(you) === null ? "" : "Tied, roll again";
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

<div class="starts plain" style:--me={you === null ? null : lookColor(people[you]!.look)}>
  <header>
    <h1>Starts</h1>
    <ol class="slots" aria-label="Order of picking starts">
      {#each draft.slots as q, i}
        {@const open = turn?.picks === "slot" && mine && q === null && settled}
        <li class:now={turn?.picks === "start" && turn.seat === q} class:block={q !== null} style:--c={q === null ? null : lookColor(people[q]!.look)}>
          <button disabled={!open} class:open onclick={() => onpick(i)}><span>{i === draft.slots.length - 1 ? "Last" : ordinal(i + 1)}</span><b>{#if q !== null}<Avatar name={people[q]!.name} tier={people[q]!.level.tier.key} look={people[q]!.look} size={20} on />{people[q]!.name}{:else if open}Pick{/if}</b></button>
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
    <div class="side">
    <ul class="rolls" aria-label="Rolls">
      {#each order as q (q)}
        {@const p = people[q]!}
        <li animate:flip={{ duration: reduceMotion() ? 0 : 600 }} class="block" style:--c={lookColor(p.look)}>
          <Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={34} on />
          <span class="name">{p.name}{#if tied(q) !== null}<em>Tied</em>{/if}</span>
          <span class="numbers">{#each draft.rolls[q]! as n, i (i)}<RollNumber value={n} still={i < before[q]!} onland={() => (landed[q] = Math.max(landed[q]!, i + 1))} />{/each}</span>
          {#if q === you && mine && turn?.picks === "roll" && (!draft.rolls[q]!.length || tied(q) !== null)}<button class="btn primary" onclick={onroll}>{draft.rolls[q]!.length ? "Roll again" : "Roll"}</button>{/if}
        </li>
      {/each}
    </ul>
    {#if look && steps}
      <div class="card">
        <h2>{map.names[look]}</h2>
        {#if draft.homes.includes(look)}<p class="who">{people[draft.homes.indexOf(look)]!.name}'s</p>{/if}
        <dl>
          <dt>City-states within 2</dt><dd>{steps.states.length ? steps.states.map((c) => map.names[c]).join(", ") : "None"}</dd>
          <dt>Borders</dt><dd>{steps.near.map((n) => map.names[n]).join(", ")}</dd>
          <dt>Nearest rival</dt><dd>{steps.rival ? `${people[steps.rival.q]!.name}, ${steps.rival.n} away` : "Nobody has picked yet"}</dd>
        </dl>
        {#if mine && turn?.picks === "start" && free.includes(look)}<button class="btn primary" onclick={() => { onpick(look!); look = null; }}>Start in {map.names[look]}</button>{/if}
      </div>
    {/if}
    </div>
  </main>
</div>

<style>
  .starts { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
  header { flex: none; height: 64px; display: flex; align-items: stretch; gap: 32px; padding-left: 20px; }
  h1 { margin: 0; align-self: center; width: 216px; font-size: 24px; }
  .slots { list-style: none; display: flex; margin: 0; padding: 0; }
  .slots li { display: grid; width: 112px; }
  .slots button { display: grid; align-content: center; text-align: left; padding: 0 14px; border: 0; background: var(--region); color: inherit; font: inherit; line-height: 1.4; }
  .slots li:not(.block) + li:not(.block) button { box-shadow: inset 5px 0 var(--bg); }
  .slots .block button { background: none; }
  .slots b { display: flex; align-items: center; gap: 6px; min-height: 22px; font-size: 15px; font-weight: 600; }
  .slots .open { cursor: pointer; background: var(--region-lit); }
  .slots .now b { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 2px; }
  .now-what { margin-left: auto; padding-right: 20px; align-self: center; display: flex; align-items: center; gap: 16px; font-size: 15px; }
  .now-what span { min-width: 48px; text-align: right; font-size: 18px; line-height: 1.4; font-weight: 600; }
  .now-what .low { color: var(--bad); }
  main { position: relative; flex: 1; overflow: hidden; }
  .side { position: absolute; inset: 0 auto 0 0; width: 268px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; background: var(--bg); overflow-y: auto; }
  .rolls { list-style: none; margin: 0; padding: 0; }
  .rolls li { display: flex; align-items: center; gap: 9px; min-height: 50px; padding: 4px 20px 6px; }
  .name { flex: 1; display: grid; font-size: 15px; line-height: 1.4; font-weight: 600; }
  em { white-space: nowrap; font-style: normal; font-weight: 400; font-size: 13px; }
  .numbers { font-size: 18px; display: flex; align-items: baseline; gap: 10px; }
  .numbers > :global(span:not(:last-child)) { font-size: 13px; font-weight: 400; text-decoration: line-through; }
  .rolls .btn { font-size: 15px; }
  .card { padding: 0 0 0 20px; }
  h2 { margin: 0 0 6px; font-size: 18px; }
  .who { display: flex; gap: 6px; align-items: center; margin: 0 0 6px; }
  dl { margin: 0 0 14px; line-height: 1.4; }
  dt { color: var(--muted); margin-top: 6px; }
  dd { margin: 0; }
  .card .btn { margin-left: -20px; width: calc(100% + 20px); min-height: 52px; align-items: center; justify-content: flex-start; padding: 0 20px; font-size: 18px; font-weight: 600; background: var(--me); color: var(--bg); }
</style>
