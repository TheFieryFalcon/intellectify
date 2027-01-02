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
    <div title="Troops in reserve"><dt>Troops</dt><dd>{left.reserve}{#if board.income === "troops" && pays}<small title="Next Fall">+{pays}</small>{/if}</dd></div>
    <div><dt>Insight</dt><dd>{left.insight}{#if board.income === "insight" && pays}<small title="Next Fall">+{pays}</small>{/if}</dd></div>
    <div class="win" title="To win outright at a Fall"><dt>Cities</dt><dd>{citiesOf(s, board.you).length} <span class="muted">of {citiesToWin(s)}</span></dd></div>
    <div title="Rivals' home cities, to win outright at a Fall"><dt>Homes</dt><dd>{homesHeld(s, board.you)} <span class="muted">of {homesToWin(s)}</span></dd></div>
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
  header { flex: none; height: 52px; display: flex; align-items: center; gap: 22px; padding: 0 8px 0 14px; background: var(--surface); border-bottom: 1px solid var(--line); white-space: nowrap; }
  .back { color: var(--muted); text-decoration: none; font-weight: 500; }
  .back:hover { color: var(--ink); }
  .when { display: flex; align-items: baseline; gap: 8px; }
  .when b { font-family: var(--font-display); font-size: 18px; }
  .when span { font-size: 12.5px; }
  dl { display: flex; gap: 22px; margin: 0 auto 0 0; }
  dl div { display: flex; align-items: baseline; gap: 7px; }
  dt { font-size: 12.5px; color: var(--muted); }
  dd { margin: 0; font-weight: 600; font-size: 16px; font-variant-numeric: tabular-nums; }
  dd .muted { font-size: 13px; font-weight: 400; }
  small { margin-left: 4px; font-size: 12.5px; color: var(--good); }
  .win { padding-left: 22px; border-left: 1px solid var(--line); }
  nav { display: flex; gap: 2px; }
  nav button { border: 0; border-radius: 8px; background: none; color: var(--ink); padding: 7px 11px; font-weight: 500; cursor: pointer; }
  nav button:hover { background: var(--region); }
  nav button[aria-pressed="true"] { background: var(--accent-soft); color: var(--accent); }
  .more { position: relative; }
  .menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 20; min-width: 210px; padding: 5px; display: grid; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 10px 28px rgb(0 0 0 / 0.18); }
  .menu button { text-align: left; display: flex; align-items: center; gap: 8px; }
  .menu button[aria-checked="true"]::after { content: "✓"; margin-left: auto; color: var(--accent); }
  .menu .bad { color: var(--bad); }
  kbd { font: inherit; font-size: 11.5px; color: var(--muted); }
  @media (max-width: 1160px) { header { gap: 14px; } dl { gap: 14px; } .win { padding-left: 14px; } nav button { padding: 7px 8px; } }
</style>
