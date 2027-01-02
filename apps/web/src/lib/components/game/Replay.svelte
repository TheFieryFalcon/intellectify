<script lang="ts">
  import "./game.css";
  /** What happened in a turn, step by step, with the same in words beside it (docs/change-of-state.md §10.1). */
  import { season, type Order, type Seat } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import { replaySteps } from "$lib/game/replay";
  import type { Person, TurnLog } from "$lib/game/view";
  import Broken from "./Broken.svelte";
  import GameMap from "./GameMap.svelte";
  import { reduceMotion } from "./motion";

  let { turns, people, you, drawn, done = "Your turn", onclose }: { turns: TurnLog[]; people: Person[]; you: Seat | null; drawn: DrawnMap; done?: string; onclose: () => void } = $props();
  let at = $state(0);
  let step = $state(0);
  let playing = $state(!reduceMotion());
  let map = $state<ReturnType<typeof GameMap> | null>(null);
  const turn = $derived(turns[at]!);
  const steps = $derived(replaySteps(turn, you));
  const now = $derived(steps[step]!);
  const last = $derived(step === steps.length - 1);
  const orders = $derived(now.arrows ? (Object.fromEntries(turn.orders.map((l, i) => [i, l])) as Record<Seat, Order[]>) : {});
  const over = $derived(last && at === turns.length - 1);
  let finished = $state(false);

  $effect(() => {
    if (!playing || finished) return;
    const t = setTimeout(next, now.ms);
    return () => clearTimeout(t);
  });
  function next() {
    if (!last) step++;
    else if (at < turns.length - 1) {
      at++;
      step = 0;
    } else {
      finished = true;
      playing = false;
    }
  }
  function back() {
    finished = false;
    if (step > 0) step--;
    else if (at > 0) {
      at--;
      step = 0;
    }
  }
  function again() {
    step = 0;
    finished = false;
    playing = true;
  }
  const go = (i: number) => {
    step = i;
    playing = false;
    finished = false;
  };
  let list = $state<HTMLElement | null>(null);
  $effect(() => {
    list?.querySelector(`[data-step="${step}"]`)?.scrollIntoView({ block: "nearest" });
  });
</script>

<svelte:window onkeydown={(e) => { if (e.key === "Escape") onclose(); else if (e.key === "ArrowRight") { playing = false; next(); } else if (e.key === "ArrowLeft") { playing = false; back(); } }} />

<div class="replay plain">
  <header>
    <h1>{season(turn.turn)}</h1>
    {#if turns.length > 1}<span class="muted">Turn {at + 1} of {turns.length}</span>{/if}
    <div class="controls">
      <button class="btn" aria-label="Back" disabled={at === 0 && step === 0} onclick={() => { playing = false; back(); }}>‹</button>
      {#if finished}<button class="btn" onclick={again}>Replay</button>{:else}<button class="btn" onclick={() => (playing = !playing)}>{playing ? "Pause" : "Play"}</button>{/if}
      <button class="btn" aria-label="Next" disabled={over} onclick={() => { playing = false; next(); }}>›</button>
    </div>
    {#if at < turns.length - 1}<button class="btn" onclick={() => { at++; step = 0; }}>Next turn</button>{/if}
    <button class="btn primary" onclick={onclose}>{finished || over ? done : turns.length > 1 ? "Skip all" : "Skip"}</button>
  </header>
  <div class="cols">
    <main>
      <GameMap bind:this={map} insets={{ bottom: 52 }} state={now.state} {drawn} looks={people.map((p) => p.look)} {orders} focus={now.focus} sea={Object.values(orders).some((l) => l.some((o) => "from" in o && turn.before.map.sea[o.from]?.includes(o.to)))} />
      {#key `${at} ${step}`}
        <div class="caption" aria-live="polite"><b>{now.title}</b>{#if now.lines.length === 1}<span>{now.lines[0]}</span>{/if}</div>
      {/key}
    </main>
    <aside>
      <ol bind:this={list}>
        {#each steps as s, i}
          <li class:now={i === step} data-step={i}>
            <button onclick={() => go(i)} aria-current={i === step ? "step" : undefined}><b>{s.title}</b>{#each s.lines as l}<span>{l}</span>{/each}</button>
          </li>
        {/each}
      </ol>
    </aside>
  </div>
  {#if now.broken}<Broken breaker={people[now.broken.seat]!} victim={people[now.broken.with]!} stake={turn.events.reduce((n, e) => n + (e.kind === "stake" && e.to === now.broken!.with ? e.troops : 0), 0)} infamy={now.broken.infamy} />{/if}
</div>

<style>
  .replay { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
  header { flex: none; height: 58px; display: flex; align-items: baseline; gap: 22px; padding: 11px 0 0 20px; z-index: 8; }
  h1 { margin: 0; font-size: 28px; }
  .controls { display: flex; align-items: baseline; gap: 16px; margin-left: auto; }
  .controls .btn { text-decoration: none; font-size: 20px; }
  header > .btn.primary { align-self: stretch; margin-top: -11px; min-width: 120px; padding: 0 20px; font-size: 24px; }
  .cols { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) 320px; }
  main { position: relative; overflow: hidden; }
  aside { overflow-y: auto; }
  ol { list-style: none; margin: 0; padding: 0 0 12px; }
  li button { width: 100%; display: grid; text-align: left; border: 0; background: none; color: inherit; padding: 5px 20px 7px; cursor: pointer; font: inherit; line-height: 1.25; }
  li button:hover { background: var(--region); }
  /* The step on screen is the one to read. */
  li.now button { background: var(--ink); color: var(--bg); font-size: 20px; padding-block: 10px 14px; }
  li.now b { font-size: 28px; line-height: 1.1; letter-spacing: -0.02em; }
  .caption { position: absolute; left: 0; right: 0; bottom: 0; padding: 4px 20px 14px; background: var(--bg); font-size: 20px; line-height: 1.2; animation: in 0.2s ease-out; }
  .caption b { margin-right: 14px; font-size: 32px; letter-spacing: -0.03em; }
  @keyframes in { from { opacity: 0; } }
  @media (max-width: 1199px) { .cols { grid-template-columns: minmax(0, 1fr) 270px; } }
</style>
