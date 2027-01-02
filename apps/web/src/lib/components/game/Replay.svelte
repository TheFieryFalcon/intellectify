<script lang="ts">
  import "./game.css";
  /** What happened in a turn, step by step, with the same in words beside it (docs/change-of-state.md §10.1). */
  import { season, type Order, type Seat } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import { replaySteps, type Broke } from "$lib/game/replay";
  import type { Person, TurnLog } from "$lib/game/view";
  import BrokenToast from "./BrokenToast.svelte";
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
  /** Broken alliances on show, which stay up a while as the replay carries on. */
  let broken = $state.raw<Broke[]>([]);
  $effect(() => {
    void at;
    return () => (broken = []);
  });
  $effect(() => {
    if (now.broken?.length) broken = now.broken;
  });
  $effect(() => {
    if (!broken.length) return;
    const t = setTimeout(() => (broken = []), 7000);
    return () => clearTimeout(t);
  });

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
      {#each broken.slice(0, 1) as b (b)}
        <BrokenToast breaker={people[b.seat]!} victim={people[b.with]!} yours={b.with === you} stake={turn.events.reduce((n, e) => n + (e.kind === "stake" && e.to === b.with ? e.troops : 0), 0)} infamy={b.infamy} onclose={() => (broken = broken.slice(1))} />
      {/each}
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
</div>

<style>
  .replay { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
  header { flex: none; height: 58px; display: flex; align-items: baseline; gap: 22px; padding: 11px 0 0 20px; z-index: 8; }
  h1 { margin: 0; font-size: 24px; }
  .controls { display: flex; align-items: baseline; gap: 16px; margin-left: auto; }
  .controls .btn { text-decoration: none; font-size: 15px; }
  header > .btn.primary { background: var(--region); color: var(--ink); display: grid; place-content: center; align-self: stretch; margin-top: -11px; min-width: 120px; padding: 0 20px; font-size: 15px; }
  .cols { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) 320px; }
  main { position: relative; overflow: hidden; }
  aside { overflow-y: auto; }
  ol { list-style: none; margin: 0; padding: 0 0 12px; }
  li button { width: 100%; display: grid; text-align: left; border: 0; background: none; color: inherit; padding: 5px 20px 7px; cursor: pointer; font: inherit; line-height: 1.4; }
  li button:hover { background: var(--region); }
  li.now button { background: var(--region); }
    .caption { position: absolute; left: 0; right: 0; bottom: 0; padding: 4px 20px 14px; background: var(--bg); font-size: 15px; line-height: 1.4; animation: in 0.2s ease-out; }
  .caption b { margin-right: 14px; font-size: 18px; }
  @keyframes in { from { opacity: 0; } }
  @media (max-width: 1199px) { .cols { grid-template-columns: minmax(0, 1fr) 270px; } }
</style>
