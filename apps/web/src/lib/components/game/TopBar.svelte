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
<header>
  <a class="back" href={games}>← Games</a>
  <div class="when"><b>{season(s.turn)}</b><span class="muted">{s.turn + 1} of {s.turns}</span></div>
  <dl>
    <div title="Troops in reserve"><dt>troops</dt><dd>{left.reserve}</dd>{#if board.income === "troops" && pays}<small title="Next Fall">+{pays}</small>{/if}</div>
    <div><dt>Insight</dt><dd>{left.insight}</dd>{#if board.income === "insight" && pays}<small title="Next Fall">+{pays}</small>{/if}</div>
    <div title="To win outright at a Fall"><dt>cities</dt><dd>{citiesOf(s, board.you).length} <span class="muted">of {citiesToWin(s)}</span></dd></div>
    <div title="Rivals' home cities, to win outright at a Fall"><dt>homes</dt><dd>{homesHeld(s, board.you)} <span class="muted">of {homesToWin(s)}</span></dd></div>
  </dl>
  <nav>
    <button aria-pressed={board.panel?.kind === "techs"} onclick={() => open("techs")}>Techs</button>
    <button aria-pressed={board.panel?.kind === "notes"} onclick={() => open("notes")}>Notes</button>
    <button aria-pressed={board.panel?.kind === "manual"} onclick={() => open("manual")}>Manual</button>
    <div class="more">
      <button aria-label="More" aria-expanded={menu} onclick={(e) => { e.stopPropagation(); menu = !menu; }}>⋯</button>
      {#if menu}
        <div class="menu" role="menu">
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
  header { flex: none; height: 50px; display: flex; align-items: baseline; gap: 28px; padding: 15px 20px 0; white-space: nowrap; }
  .back { color: var(--muted); text-decoration: none; }
  .back:hover { color: var(--ink); }
  .when { display: flex; align-items: baseline; gap: 8px; }
  dl { display: flex; gap: 24px; margin: 0 auto 0 0; }
  dl div { display: flex; align-items: baseline; gap: 5px; }
  dt { order: 2; color: var(--muted); }
  dd { margin: 0; font-weight: 600; font-variant-numeric: tabular-nums; }
  dd .muted { font-weight: 400; }
  small { order: 3; font-size: 13px; color: var(--muted); }
  nav { display: flex; gap: 20px; }
  nav button { border: 0; background: none; color: var(--muted); padding: 0; cursor: pointer; }
  nav button:hover, nav button[aria-pressed="true"] { color: var(--ink); }
  .more { position: relative; }
  .menu { position: absolute; right: -20px; top: calc(100% + 13px); z-index: 20; min-width: 200px; padding: 12px 20px 14px; display: grid; gap: 10px; background: var(--bg); border: solid var(--line); border-width: 0 0 1px 1px; }
  .menu button { text-align: left; display: flex; align-items: baseline; gap: 8px; color: var(--ink); }
  .menu button:hover { text-decoration: underline; text-underline-offset: 4px; }
  .menu button[aria-checked="true"]::after { content: "✓"; margin-left: auto; }
  .menu .bad { color: var(--bad); }
  kbd { font: inherit; color: var(--muted); }
  @media (max-width: 1160px) { header { gap: 16px; } dl, nav { gap: 14px; } }
</style>
