<script lang="ts">
  import "./game.css";
  /** What happened in a turn: every fight in plain words, and the one picked shown on the map (docs/change-of-state.md §10.1). */
  import { season, type GameState, type Order, type Seat } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import { recap, type Broke, type Fight } from "$lib/game/replay";
  import { plural, type Person, type TurnLog } from "$lib/game/view";
  import BrokenToast from "./BrokenToast.svelte";
  import GameMap from "./GameMap.svelte";
  import { lookColor } from "./mapParts";

  let { turns, start = 0, people, you, drawn, done = "Your turn", onclose }: { turns: TurnLog[]; start?: number; people: Person[]; you: Seat | null; drawn: DrawnMap; done?: string; onclose: () => void } = $props();
  // svelte-ignore state_referenced_locally
  let at = $state(start);
  const turn = $derived(turns[at]!);
  const what = $derived(recap(turn, you));
  const fights = $derived([...what.yours, ...what.others]);
  /** What the map shows: who holds what now, everyone's orders, or one fight by its place in the list. */
  let show = $state<"changes" | "orders" | number>("changes");
  const fight = $derived(typeof show === "number" ? (fights[show] ?? null) : null);
  let playing = $state(false);
  /** A fight shows the armies on their way, then the result. */
  let landed = $state(false);
  $effect(() => {
    void show;
    void at;
    landed = false;
    if (typeof show !== "number") return;
    const t = setTimeout(() => (landed = true), 1300);
    return () => clearTimeout(t);
  });
  $effect(() => {
    if (!playing) return;
    void show;
    const t = setTimeout(() => {
      if (typeof show === "number" && show < fights.length - 1) show += 1;
      else [show, playing] = ["changes", false];
    }, 3000);
    return () => clearTimeout(t);
  });
  const board = $derived.by((): GameState => {
    if (show === "changes") return turn.after;
    if (!fight || !landed) return turn.before;
    const s: GameState = { ...turn.before, owner: { ...turn.before.owner }, troops: { ...turn.before.troops } };
    for (const r of fight.regions) [s.owner[r], s.troops[r]] = [turn.after.owner[r]!, turn.after.troops[r]!];
    return s;
  });
  const all = $derived(Object.fromEntries(turn.orders.map((l, i) => [i, l])) as Record<Seat, Order[]>);
  const orders = $derived(fight ? fight.orders : show === "orders" ? all : {});
  const lit = $derived(fight ? new Set(fight.regions) : show === "changes" && what.changed.length ? new Set(what.changed) : null);
  const sea = $derived(Object.values(orders).some((l) => l?.some((o) => "from" in o && turn.before.map.sea[o.from]?.includes(o.to))));

  let list = $state<HTMLElement | null>(null);
  $effect(() => {
    if (typeof show === "number") list?.querySelector(`[data-fight="${show}"]`)?.scrollIntoView({ block: "nearest" });
  });
  function go(by: number) {
    if (!turns[at + by]) return;
    at += by;
    show = "changes";
    playing = false;
    list?.scrollTo(0, 0);
  }
  function pick(to: typeof show) {
    playing = false;
    show = to;
  }
  function play() {
    if (playing) return void (playing = false);
    if (typeof show !== "number") show = 0;
    playing = true;
  }
  function key(e: KeyboardEvent) {
    if (e.key === "Escape") onclose();
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && fights.length) {
      e.preventDefault();
      const was = typeof show === "number" ? show : e.key === "ArrowDown" ? -1 : fights.length;
      pick(Math.min(fights.length - 1, Math.max(0, was + (e.key === "ArrowDown" ? 1 : -1))));
    }
  }

  /** Broken alliances on show, which stay up a while. */
  let broken = $state.raw<Broke[]>([]);
  $effect(() => {
    broken = what.broken;
    const t = setTimeout(() => (broken = []), 7000);
    return () => clearTimeout(t);
  });
  const name = (q: Seat | null) => (q === null ? "Neutral" : people[q]!.name);
</script>

<svelte:window onkeydown={key} />

{#snippet fightRow(f: Fight, i: number)}
  <li>
    <button class="fight" class:now={show === i} data-fight={i} aria-pressed={show === i} onclick={() => pick(i)}>
      <b>{f.title}</b>
      <span class="sides">{#each f.sides as x}<span class="side" class:block={x.seat !== null} style:--c={x.seat === null ? null : lookColor(people[x.seat]!.look)}>{name(x.seat)} {x.troops}{x.support ? ` + ${x.support}` : ""}</span>{/each}<span class="end">{f.end}</span></span>
    </button>
  </li>
{/snippet}
{#snippet lines(title: string, l: string[])}{#if l.length}<section><h2>{title}</h2><ul class="lines">{#each l as x}<li>{x}</li>{/each}</ul></section>{/if}{/snippet}

<div class="replay plain" style:--me={you === null ? null : lookColor(people[you]!.look)}>
  <header class="bar">
    <div class="title"><h1>{season(turn.turn)}</h1><span class="muted">Turn {turn.turn + 1} of {turn.before.turns}</span></div>
    {#if turns.length > 1}
      <button class="btn" disabled={at === 0} onclick={() => go(-1)}>Previous turn</button>
      <button class="btn" disabled={at === turns.length - 1} onclick={() => go(1)}>Next turn</button>
    {/if}
    <button class="btn primary end" onclick={onclose}>{done}</button>
  </header>
  <div class="cols">
    <main>
      <GameMap state={board} {drawn} looks={people.map((p) => p.look)} {orders} {lit} troops={fight && !landed ? fight.troops : {}} focus={fight?.at ?? null} {sea} />
      {#each broken.slice(0, 1) as b (b)}
        <BrokenToast breaker={people[b.seat]!} victim={people[b.with]!} yours={b.with === you} stake={turn.events.reduce((n, e) => n + (e.kind === "stake" && e.to === b.with ? e.troops : 0), 0)} infamy={b.infamy} onclose={() => (broken = broken.slice(1))} />
      {/each}
    </main>
    <aside bind:this={list}>
      <div class="views">
        <div class="choice" role="radiogroup" aria-label="On the map">
          <button role="radio" aria-checked={show === "changes"} onclick={() => pick("changes")}>{what.changed.length ? `${plural(what.changed.length, "region")} changed` : "After"}</button>
          <button role="radio" aria-checked={show === "orders"} onclick={() => pick("orders")}>All orders</button>
        </div>
        {#if fights.length}<button class="btn" onclick={play}>{playing ? "Pause" : "Play"}</button>{/if}
      </div>
      {#if what.yours.length}<section><h2>Your battles</h2><ul>{#each what.yours as f, i}{@render fightRow(f, i)}{/each}</ul></section>{/if}
      {@render lines("Alliances", what.alliances)}
      {#if what.others.length}<section><h2>{what.yours.length ? "Other battles" : "Battles"}</h2><ul>{#each what.others as f, i}{@render fightRow(f, what.yours.length + i)}{/each}</ul></section>{/if}
      {@render lines("Empty regions", what.walked)}
      {@render lines("News", what.news)}
      {@render lines("City income", what.income)}
    </aside>
  </div>
</div>

<style>
  .replay { position: absolute; inset: 0; z-index: 8; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
  h1 { margin: 0; font-size: 24px; }
  .cols { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) 340px; }
  main { position: relative; overflow: hidden; }
  aside { overflow-y: auto; padding: 0 20px 20px; }
  .views { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 8px 0 12px; background: var(--bg); }
  section { margin-top: 12px; }
  section + section { margin-top: 24px; }
  h2 { margin: 0 0 8px; font-size: 18px; }
  ul { list-style: none; margin: 0; padding: 0; }
  .lines li { padding: 2px 0; }
  .fight { width: 100%; display: grid; justify-items: start; gap: 6px; padding: 8px 0; border: 0; background: none; color: inherit; font: inherit; line-height: 1.4; text-align: left; cursor: pointer; }
  .fight b { font-weight: 600; text-decoration-thickness: 1px; text-underline-offset: 4px; }
  .fight:hover b { text-decoration-line: underline; }
  .now b { text-decoration-line: underline; text-decoration-thickness: 2px; }
  .sides { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 6px; font-size: 13px; }
  .side { padding: 1px 7px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .side:not(.block) { background: var(--region); }
  .end { margin-left: 4px; }
  @media (max-width: 1199px) { .cols { grid-template-columns: minmax(0, 1fr) 300px; } }
</style>
