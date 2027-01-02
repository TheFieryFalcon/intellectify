<script lang="ts">
  /** The game on a laptop: everyone else on the left, the map, and your turn on the right (docs/change-of-state.md §6.1). */
  import { nameOf, type GameState, type Region, type Seat } from "@intellectify/game";
  import type { ComponentProps } from "svelte";
  import type { DrawnMap } from "$lib/game/maps";
  import { Board, MOST_SUGGESTED } from "$lib/game/board.svelte";
  import { seenTips, tipDone, tipFor, type TipId } from "$lib/game/tips.svelte";
  import type { GameActions, GameView, Suggested } from "$lib/game/view";
  import type { QuestionT } from "$lib/content";
  import "./game.css";
  import { articleById } from "$lib/manual/manual";
  import { lookColor } from "./mapParts";
  import AlliancePanel from "./AlliancePanel.svelte";
  import Chat from "./Chat.svelte";
  import GameMap from "./GameMap.svelte";
  import LineUpCard from "./LineUpCard.svelte";
  import ManualPanel from "./ManualPanel.svelte";
  import NotesPanel from "./NotesPanel.svelte";
  import OrderSheet from "./OrderSheet.svelte";
  import Players from "./Players.svelte";
  import Question from "./Question.svelte";
  import RegionCard from "./RegionCard.svelte";
  import Techs from "./Techs.svelte";
  import TipPanel from "./TipPanel.svelte";
  import TopBar from "./TopBar.svelte";
  import Turn from "./Turn.svelte";
  import Window from "./Window.svelte";

  let { view, actions, drawn, question, result, games, onreplay }: {
    view: GameView;
    actions: GameActions;
    drawn: DrawnMap;
    question: QuestionT | null;
    result: ComponentProps<typeof Question>["result"];
    games?: string;
    onreplay: () => void;
  } = $props();
  const board = new Board(() => view, () => actions);
  const shown: GameState = $derived(view.game);
  let map = $state<ReturnType<typeof GameMap> | null>(null);
  let root = $state<HTMLElement | null>(null);
  let tall = $state(false);
  let leaving = $state(false);
  let finding = $state<string | null>(null);
  let trail = $state<string[]>([]);
  let mapWidth = $state(0);
  let mapHeight = $state(0);
  let sheetHeight = $state(0);

  const bySeat = (list: Suggested[]) => {
    const out: Record<Seat, Suggested["order"][]> = {};
    for (const o of list) (out[o.seat] ??= []).push(o.order);
    return out;
  };
  /** Your orders on the map, with the one in the sheet, or only the one being pointed at. */
  const drawing = $derived.by(() => {
    if (board.suggesting) return bySeat([...board.suggesting.orders, ...(board.sheet && board.sheet.index === null && !board.why ? [{ seat: board.actor, order: board.sheet.draft }] : [])]);
    const list = board.orders.map((o, i) => (board.sheet?.index === i ? board.sheet.draft : o)).filter((_, i) => board.pointed === null || board.pointed === i);
    return { [view.you]: [...list, ...(board.sheet && board.sheet.index === null && !board.why ? [board.sheet.draft] : [])] };
  });
  const last = $derived(view.log.at(-1));
  const faint = $derived(board.lastTurn && last ? Object.fromEntries(last.orders.map((l, i) => [i, l])) : {});
  const numbers = $derived(board.ordering ? board.numbers : {});

  // The order sheet sits beside its target, inside the map.
  const SHEET = 268;
  const spot = $derived.by(() => {
    const r = board.sheet?.to;
    if (!map || !r) return { x: (mapWidth - SHEET) / 2, y: 20 };
    const [x, y] = map.where(r);
    const gap = 62;
    const left = x + gap + SHEET < mapWidth - 8 ? x + gap : x - gap - SHEET;
    return { x: Math.max(8, Math.min(mapWidth - SHEET - 8, left)), y: Math.max(8, Math.min(mapHeight - sheetHeight - 8, y - 70)) };
  });
  const tip = $derived(leaving ? null : tipFor(board, seenTips));
  const subject = () => (tip ? (root?.querySelector(tip.region ? `[data-region="${tip.region}"]` : `[data-tip~="${tip.id}"]`) ?? null) : null);
  // Doing what a tip explains closes it.
  let was: TipId | null = null;
  $effect(() => {
    if (was && was !== tip?.id && tipDone(board, was)) seenTips.close(was);
    was = tip?.id ?? null;
  });
  const asking = $derived(view.supply.step === "question" || view.supply.step === "answered");
  const found = $derived.by((): Region | null => {
    const q = finding?.trim().toLowerCase();
    if (!q) return null;
    return Object.keys(shown.map.names).find((r) => [shown.map.names[r], shown.map.cityNames?.[r]].some((n) => n?.toLowerCase().startsWith(q))) ?? null;
  });
  // A place chosen from chat or a list is brought into view.
  let seen: Region | null = null;
  $effect(() => {
    const r = board.selected;
    if (!map || !r || r === seen) return void (seen = r);
    seen = r;
    const [x, y] = map.where(r);
    if (x < 30 || y < 30 || x > mapWidth - 30 || y > mapHeight - 30) map.show(r);
  });

  function key(e: KeyboardEvent) {
    const typing = (e.target as HTMLElement).closest?.("input, textarea, select, math-field, [contenteditable]");
    if (e.key === "Escape") {
      if (finding !== null) finding = null;
      else if (board.sheet) board.sheet = null;
      else if (board.panel) board.panel = null;
      else if (leaving) leaving = false;
      else if (board.suggesting) board.finishSuggesting(false);
      else board.selected = null;
      return;
    }
    if (typing) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      board.undo();
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "f") map?.fit();
    else if (k === "h") map?.show(shown.players[view.you]!.home);
    else if (k === "l") board.lastTurn = !board.lastTurn;
    else if (k === "?") board.panel = { kind: "manual" };
    else if (k === "/") {
      e.preventDefault();
      finding = "";
    }
  }
  const panelTitle = $derived.by(() => {
    const p = board.panel;
    if (!p) return "";
    return p.kind === "techs" ? "Techs" : p.kind === "notes" ? "Notes" : p.kind === "manual" ? (articleById(trail.at(-1) ?? "")?.title ?? "Manual") : p.kind === "ally" ? `Alliance with ${view.people[p.seat]!.name}` : `${view.people[p.seat]!.name}'s line-up card`;
  });
  const WIDTH = { techs: 700, notes: 560, manual: 720, ally: 540, card: 300 };
</script>

<svelte:window onkeydown={key} />

<div class="game plain" bind:this={root} style:--me={lookColor(board.looks[board.you])}>
  <TopBar {board} {games} {onreplay} onleave={() => (leaving = true)} />
  <div class="cols">
    <aside class="left" aria-label="Players">
      {#if !tall}<div class="players"><Players {board} /></div>{/if}
      <div class="talk"><Chat {board} {tall} ontall={() => (tall = !tall)} /></div>
    </aside>

    <main bind:clientWidth={mapWidth} bind:clientHeight={mapHeight}>
      <GameMap
        bind:this={map}
        state={shown}
        {drawn}
        looks={board.looks}
        orders={drawing}
        {faint}
        ghosts={bySeat(board.ghosts)}
        troops={numbers}
        placed={board.placed}
        threats={board.threats}
        lit={board.lit}
        selected={board.selected}
        highlight={board.highlight}
        sea={board.sea || board.left.techs.includes("Navigation")}
        draggable={(r) => board.ordering && shown.owner[r] === board.actor && (board.numbers[r] ?? 0) > 0}
        onselect={(r) => board.select(r)}
        ongrab={(r) => { board.sheet = null; board.selected = r; }}
        ondrag={(a, b) => board.aim(a, b)}
      />
      <div class="notices">
        {#if board.suggesting}
          {@const sg = board.suggesting}
          <div class="suggesting" role="group" aria-label="Suggest orders">
            <b>Suggest orders</b>
            <label>For <select value={sg.as} onchange={(e) => { board.suggesting = { ...sg, as: Number(e.currentTarget.value) }; board.selected = null; board.sheet = null; }}>
              {#each (sg.to ?? shown.players.flatMap((p, i) => (i !== view.you && p.out === null ? [i] : []))) as q}<option value={q}>{view.people[q]!.name}</option>{/each}
              <option value={view.you}>Me</option>
            </select></label>
            <span class="muted">{sg.orders.length} of {MOST_SUGGESTED}</span>
            <button class="btn primary" disabled={!sg.orders.length} onclick={() => board.finishSuggesting(true)}>Attach</button>
            <button class="btn quiet" onclick={() => board.finishSuggesting(false)}>Cancel</button>
          </div>
        {/if}
        {#if finding !== null}
          <form class="find" onsubmit={(e) => { e.preventDefault(); if (found) { board.selected = found; map?.show(found); } finding = null; }}>
            <!-- svelte-ignore a11y_autofocus -->
            <input type="text" placeholder="Find a region" aria-label="Find a region" autofocus bind:value={finding} />
            <span class="muted">{found ? nameOf(shown, found) : finding.trim() ? "No region found" : ""}</span>
          </form>
        {/if}
      </div>
      {#if board.sheet}<div class="at" data-sheet bind:clientHeight={sheetHeight} style="left: {spot.x}px; top: {spot.y}px">{#key `${board.sheet.from} ${board.sheet.to} ${board.sheet.who}`}<OrderSheet {board} />{/key}</div>{/if}
      <!-- Hidden for a look at the map, so what's been typed stays. -->
      {#if asking && view.supply.step !== "choose" && view.supply.step !== "done"}<div class="asking" hidden={board.away}><Question {board} supply={view.supply} {question} {result} /></div>{/if}
      {#if board.panel}
        {@const p = board.panel}
        {#snippet contents()}{#if p.kind === "manual" && trail.length > 1}<button class="btn" onclick={() => (trail = [])}>Contents</button>{/if}{/snippet}
        <Window title={panelTitle} width={WIDTH[p.kind]} back={p.kind === "manual" && trail.length ? () => (trail = trail.slice(0, -1)) : undefined} tools={contents} onclose={() => (board.panel = null)}>
          {#if p.kind === "techs"}<Techs {board} />
          {:else if p.kind === "notes"}<NotesPanel {board} />
          {:else if p.kind === "manual"}<ManualPanel bind:trail />
          {:else if p.kind === "ally"}{#key p.seat}<AlliancePanel {board} seat={p.seat} />{/key}
          {:else}<LineUpCard person={view.people[p.seat]!} />{/if}
        </Window>
      {/if}
      {#if leaving}
        <Window title="Leave game" width={400} onclose={() => (leaving = false)}>
          <p class="cost">A bot takes your seat for good, and you're placed last</p>
          <div class="acts"><button class="btn danger" onclick={() => { leaving = false; actions.leave(); }}>Leave game</button><button class="btn quiet" onclick={() => (leaving = false)}>Stay</button></div>
        </Window>
      {/if}
    </main>

    <aside class="right" aria-label="Your turn">
      {#if board.selected}<div class="region" class:block={shown.owner[board.selected] != null} style:--c={shown.owner[board.selected] == null ? null : lookColor(board.look(shown.owner[board.selected]!))}><RegionCard {board} /></div>{/if}
      <Turn {board} />
    </aside>
  </div>
  {#if tip}{#key tip.id}<TipPanel id={tip.id} find={subject} onmore={(article) => { trail = [article]; board.panel = { kind: "manual", article }; }} />{/key}{/if}
</div>

<style>
  .game { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
  .cols { flex: 1; min-height: 0; display: grid; grid-template-columns: 276px minmax(0, 1fr) 270px; }
  aside { min-height: 0; display: flex; flex-direction: column; }
  .players { flex: 0 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; }
  /* Always room for the last message and a reply. With seven players, the list scrolls instead. */
  .talk { flex: 3 1 0; min-height: 190px; }
  .region { flex: none; max-height: 52%; overflow-y: auto; }
  .region:not(.block) { background: var(--region); }
  main { position: relative; overflow: hidden; }
  .at { position: absolute; z-index: 4; }
  .asking[hidden] { display: none; }
  .notices { position: absolute; top: 0; left: 0; right: 0; z-index: 5; display: grid; pointer-events: none; }
  .notices > * { pointer-events: auto; }
  .suggesting, .find { display: flex; align-items: baseline; gap: 20px; padding: 12px 20px; background: var(--bg); }
  .suggesting b { font-size: 15px; }
  .suggesting .btn.primary { margin-left: auto; padding: 4px 12px; }
  select { font: inherit; }
  option { color: #111; }
  .find input { width: 260px; }
  .cost { margin: 0 0 18px; font-size: 18px; }
  .acts { display: flex; gap: 20px; }
  @media (max-width: 1199px) { .cols { grid-template-columns: 244px minmax(0, 1fr) 236px; } }
</style>
