<script lang="ts">
  /** What a selected region is, and its past (docs/change-of-state.md §5.4). */
  import { canBring, cityPays, isFall, nameOf, season, seats, troopsIn } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { plural } from "$lib/game/view";
  import Marker from "./Marker.svelte";

  let { board }: { board: Board } = $props();
  const s = $derived(board.game);
  const r = $derived(board.selected!);
  const holder = $derived(s.owner[r] ?? null);
  const city = $derived(s.cities.includes(r));
  const who = (q: number | null) => (q === null ? (city ? "City-state" : "Neutral") : q === board.you ? "You" : board.view.people[q]!.name);
  const home = $derived(s.players.findIndex((p) => p.home === r));
  const reaching = $derived(seats(s).filter((q) => q !== holder && s.players[q]!.out === null).map((q) => ({ q, n: canBring(s, q, r) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n));
  const pays = $derived(holder === null || !city ? null : cityPays({ ...s, turn: isFall(s.turn) ? s.turn : s.turn + 1 }, r));
  let open = $state(false);

  const history = $derived(
    board.view.log.flatMap((t) =>
      t.events.flatMap((e): { turn: number; text: string }[] => {
        if (e.kind === "battle" && e.at === r) {
          const sides = e.attackers.map((a) => `${who(a.seat)} ${a.troops}${a.support ? ` + ${a.support}` : ""}`).join(", ");
          const garrison = e.garrison.troops ? `${who(e.holder)} ${e.garrison.troops}${e.garrison.support ? ` + ${e.garrison.support}` : ""}` : "";
          const result = e.outcome === "taken" ? `${who(e.winner)} took it, ${e.left} left` : e.outcome === "standoff" ? "Standoff" : `Held, ${e.left} left`;
          return [{ turn: t.turn, text: `${[sides, garrison].filter(Boolean).join(" against ")}. ${result}` }];
        }
        if (e.kind === "fort" && e.at === r) return [{ turn: t.turn, text: `${who(e.seat)} built a fort` }];
        if (e.kind === "colony" && e.at === r) return [{ turn: t.turn, text: `${who(e.seat)} founded ${nameOf(t.after, r)}` }];
        return t.before.owner[r] !== t.after.owner[r] && e === t.events[0] && !t.events.some((x) => x.kind === "battle" && x.at === r) && t.after.owner[r] !== null
          ? [{ turn: t.turn, text: `${who(t.after.owner[r]!)} took it` }]
          : [];
      }),
    ).reverse(),
  );
</script>

<section class="card" aria-label={nameOf(s, r)}>
  <header>
    <h3>{nameOf(s, r)}</h3>
    <button class="icon" aria-label="Close" onclick={() => (board.selected = null)}>×</button>
  </header>
  <p class="who">{#if holder !== null}<Marker look={board.look(holder)} />{/if}{who(holder)}{#if home >= 0}<span class="muted">{home === board.you ? "Your home city" : `${board.view.people[home]!.name}'s home city`}</span>{:else if city && holder !== null}<span class="muted">City</span>{/if}</p>
  <dl>
    <div><dt>Troops</dt><dd>{troopsIn(s, r)}{#if board.placed[r]} <span class="plus">+{board.placed[r]}</span>{/if}</dd></div>
    {#if pays !== null}<div><dt>Next Fall</dt><dd>+{pays}</dd></div>{/if}
    {#if city && holder !== null}<div><dt>Held for</dt><dd>{plural(s.turn - (s.heldSince[r] ?? 0), "turn")}</dd></div>{/if}
    {#if s.forts.includes(r)}<div><dt>Fort</dt><dd>Holds at 1.5 times</dd></div>{/if}
  </dl>
  {#if reaching.length}
    <h4>Can attack</h4>
    <ul class="reach">{#each reaching as x}<li><Marker look={board.look(x.q)} />{who(x.q)}<b>{x.n}</b></li>{/each}</ul>
  {/if}
  <h4>Borders</h4>
  <p class="near">{#each s.map.near[r]! as n, i}{i ? ", " : ""}<button onclick={() => (board.selected = n)}>{nameOf(s, n)}</button>{/each}</p>
  {#if history.length}
    <button class="btn link" aria-expanded={open} onclick={() => (open = !open)}>History {history.length} <span aria-hidden="true">{open ? "▴" : "▾"}</span></button>
    {#if open}<ul class="history">{#each history as h}<li><span class="muted">{season(h.turn).replace("Year ", "Y")}</span><span>{h.text}</span></li>{/each}</ul>{/if}
  {/if}
</section>

<style>
  .card { padding: 10px 14px 12px; border-bottom: 1px solid var(--line); background: var(--region); font-size: 13.5px; }
  header { display: flex; align-items: center; }
  h3 { flex: 1; margin: 0; font-size: 18px; }
  .icon { border: 0; background: none; font-size: 19px; line-height: 1; color: var(--muted); cursor: pointer; padding: 3px 5px; margin-right: -6px; }
  .icon:hover { color: var(--ink); }
  .who { display: flex; align-items: center; gap: 6px; margin: 2px 0 8px; font-weight: 500; }
  .who .muted { font-weight: 400; }
  dl { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 0; }
  dt { font-size: 12px; color: var(--muted); }
  dd { margin: 0; font-weight: 600; }
  .plus { color: var(--accent); }
  h4 { font-family: var(--font-body); font-size: 12px; font-weight: 400; color: var(--muted); margin: 9px 0 1px; }
  ul { list-style: none; margin: 0; padding: 0; }
  .reach { display: flex; flex-wrap: wrap; gap: 2px 14px; }
  .reach li { display: flex; align-items: center; gap: 5px; }
  .near { margin: 0 0 4px; }
  .near button { border: 0; background: none; padding: 0; color: var(--ink); cursor: pointer; text-decoration: underline; text-decoration-color: var(--edge); text-underline-offset: 3px; }
  .near button:hover { color: var(--accent); }
  .history { max-height: 170px; overflow-y: auto; }
  .history li { display: grid; grid-template-columns: 62px 1fr; padding: 3px 0; font-size: 12.5px; line-height: 1.4; }
</style>
