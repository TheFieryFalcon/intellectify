<script lang="ts">
  /** What a selected region is, and its past (docs/change-of-state.md §5.4). */
  import { canBring, cityPays, isFall, nameOf, season, seats, troopsIn } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { plural } from "$lib/game/view";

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
    <button class="x" aria-label="Close" onclick={() => (board.selected = null)}>×</button>
  </header>
  <p class="who">{who(holder)}{#if home >= 0}<span class="muted">{home === holder ? "Home city" : home === board.you ? "Your home city" : `${board.view.people[home]!.name}'s home city`}</span>{:else if city && holder !== null}<span class="muted">City</span>{/if}</p>
  <dl>
    <div><dt>Troops</dt><dd>{troopsIn(s, r)}{#if board.placed[r]} +{board.placed[r]}{/if}</dd></div>
    {#if pays !== null}<div><dt>Next Fall</dt><dd>+{pays}</dd></div>{/if}
    {#if city && holder !== null}<div><dt>Held for</dt><dd>{plural(s.turn - (s.heldSince[r] ?? 0), "turn")}</dd></div>{/if}
    {#if s.forts.includes(r)}<div><dt>Fort</dt><dd>Holds at 1.5 times</dd></div>{/if}
    {#if reaching.length}<div><dt>Can attack</dt><dd>{#each reaching as x, i}{i ? ", " : ""}<span>{who(x.q)} <span class:beats={x.n > troopsIn(s, r) + (board.placed[r] ?? 0)}>{x.n}</span></span>{/each}</dd></div>{/if}
    <div class="near"><dt>Borders</dt><dd>{#each s.map.near[r]! as n, i}{i ? ", " : ""}<button onclick={() => (board.selected = n)}>{nameOf(s, n)}</button>{/each}</dd></div>
    {#if s.map.sea[r]?.length}<div class="near"><dt>By sea</dt><dd>{#each s.map.sea[r]! as n, i}{i ? ", " : ""}<button onclick={() => (board.selected = n)}>{nameOf(s, n)}</button>{/each}</dd></div>{/if}
  </dl>
  {#if history.length}
    <button class="btn" aria-expanded={open} onclick={() => (open = !open)}>{open ? "Hide history" : "History"}</button>
    {#if open}<ul class="history">{#each history as h}<li><span class="muted">{season(h.turn).replace("Year ", "Y")}</span><span>{h.text}</span></li>{/each}</ul>{/if}
  {/if}
</section>

<style>
  .card { padding: 16px 20px; }
  header { display: flex; align-items: baseline; }
  h3 { flex: 1; min-width: 0; margin: 0; font-size: 18px; }
  .who { display: flex; align-items: center; gap: 7px; margin: 4px 0 12px; }
  dl { display: grid; gap: 4px; margin: 0; }
  dl div { display: flex; justify-content: space-between; gap: 12px; }
  dt { flex: none; opacity: 0.8; }
  dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
  dd span { white-space: nowrap; }
  .beats { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
  .near button { border: 0; background: none; padding: 0; color: inherit; font: inherit; cursor: pointer; }
  .near button:hover { text-decoration: underline; text-underline-offset: 3px; }
  ul { list-style: none; margin: 0; padding: 0; }
  .btn { margin-top: 8px; }
  .history { max-height: 170px; overflow-y: auto; font-size: 15px; }
  .history li { display: grid; grid-template-columns: 72px 1fr; gap: 12px; padding: 2px 0; line-height: 1.4; }
</style>
