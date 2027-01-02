<script lang="ts">
  /** The game's own bar: the turn, your resources, and your way to an outright win (docs/change-of-state.md §6.1). */
  import { citiesOf, citiesToWin, cityPays, homesHeld, homesToWin, isFall, season } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  let { board, games = "/games", onreplay, onleave }: { board: Board; games?: string; onreplay: () => void; onleave: () => void } = $props();
  const s = $derived(board.game);
  const me = $derived(s.players[board.you]!);
  const fall = $derived({ ...s, turn: isFall(s.turn) ? s.turn : s.turn + 1 });
  const pays = $derived(citiesOf(s, board.you).reduce((n, c) => n + cityPays(fall, c), 0));
  const left = $derived(board.suggesting ? { reserve: me.reserve, insight: me.insight } : board.left);
  let menu = $state(false);
  const open = (kind: "techs" | "notes" | "manual") => (board.panel = board.panel?.kind === kind ? null : { kind });
  const pick = (f: () => void) => () => { menu = false; f(); };
</script>

<svelte:window onclick={() => (menu = false)} />
<header class="bar">
  <a class="back" href={games}>← Games</a>
  <div class="title"><b>{season(s.turn)}</b><span class="muted">Turn {s.turn + 1} of {s.turns}</span></div>
  <ul>
    <li title="Troops in reserve"><b>{left.reserve}</b> troops{#if board.income === "troops" && pays}{" "}<span title="Next Fall">+{pays}</span>{/if}</li>
    <li><b>{left.insight}</b> Insight{#if board.income === "insight" && pays}{" "}<span title="Next Fall">+{pays}</span>{/if}</li>
    <li data-tip="goal" title="To win outright at a Fall"><b>{citiesOf(s, board.you).length}</b> of {citiesToWin(s)} cities</li>
    <li title="Rivals' home cities, to win outright at a Fall"><b>{homesHeld(s, board.you)}</b> of {homesToWin(s)} homes</li>
  </ul>
  <nav>
    <button data-tip="techs" aria-pressed={board.panel?.kind === "techs"} onclick={() => open("techs")}>Techs</button>
    <button aria-pressed={board.panel?.kind === "notes"} onclick={() => open("notes")}>Notes</button>
    <button aria-pressed={board.panel?.kind === "manual"} onclick={() => open("manual")}>Manual</button>
    <div class="more">
      <button aria-label="More" aria-expanded={menu} onclick={(e) => { e.stopPropagation(); menu = !menu; }}>⋯</button>
      {#if menu}
        <div class="popup menu" role="menu">
          <button role="menuitem" onclick={pick(onreplay)}>Replay last turn</button>
          <button role="menuitemcheckbox" aria-checked={board.lastTurn} onclick={pick(() => (board.lastTurn = !board.lastTurn))}>Last turn's arrows <kbd>L</kbd></button>
          <button role="menuitemcheckbox" aria-checked={board.sea} onclick={pick(() => (board.sea = !board.sea))}>Sea crossings</button>
          <button role="menuitem" class="bad" onclick={pick(onleave)}>Leave game</button>
        </div>
      {/if}
    </div>
  </nav>
</header>

<style>
  .title { margin-right: 8px !important; }
  b { font-size: 18px; line-height: 1.4; font-weight: 600; }
  .title .muted, li { font-size: 13px; }
  ul { list-style: none; display: flex; gap: 24px; margin: 0 auto 0 0; padding: 0; }
  li { color: var(--muted); }
  li b { margin-right: 2px; color: var(--ink); font-variant-numeric: tabular-nums; }
  nav { display: flex; gap: 20px; }
  nav button { border: 0; background: none; color: inherit; padding: 0; font: inherit; cursor: pointer; }
  nav button:hover { text-decoration: underline; text-underline-offset: 3px; }
  nav > button[aria-pressed="true"] { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
  .more { position: relative; }
  .menu { position: absolute; right: 0; top: calc(100% + 9px); z-index: 20; min-width: 230px; padding: 16px 20px; display: grid; gap: 10px; }
  .menu button { text-align: left; display: flex; align-items: baseline; gap: 8px; }
  .menu button[aria-checked="true"]::after { content: "✓"; margin-left: auto; }
  kbd { font: inherit; opacity: 0.7; }
  @media (max-width: 1199px) { header { --gap: 16px !important; } ul, nav { gap: 14px; } }
</style>
