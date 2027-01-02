<script lang="ts">
  /** Everyone at the table, by score, and one player opened (docs/change-of-state.md §6.2). */
  import { alliance, citiesOf, nameOf, RULES, score, season, seats, type Seat } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { listed, plural, tagsOf } from "$lib/game/view";
  import Marker from "./Marker.svelte";

  let { board }: { board: Board } = $props();
  const s = $derived(board.game);
  const view = $derived(board.view);
  const order = $derived(seats(s).sort((a, b) => score(s, b) - score(s, a) || a - b));
  const offers = $derived(s.proposals.filter((p) => p.to === board.you));
  const voters = $derived(seats(s).filter((q) => s.players[q]!.out === null && s.players[q]!.bot === null));
  const late = (q: Seat) => q !== board.you && view.hours >= RULES.skipAfterHours && voters.includes(q) && !view.submitted.includes(q);
  const skips = (q: Seat) => view.skipVotes[q] ?? [];
  const kicks = (q: Seat) => view.kickVotes[q] ?? [];
  const person = $derived(board.opened === null ? null : view.people[board.opened]!);

  interface Entry { turn: number; text: string }
  const history = $derived.by((): Entry[] => {
    const q = board.opened;
    if (q === null) return [];
    const who = (x: Seat) => (x === board.you ? "you" : view.people[x]!.name);
    return view.log.flatMap((t) =>
      t.events.flatMap((e): Entry[] => {
        const at = (text: string) => [{ turn: t.turn, text }];
        if (e.kind === "allied" && e.seats.includes(q)) return at(`Allied with ${who(e.seats.find((x) => x !== q)!)}`);
        if (e.kind === "ended" && e.seats.includes(q)) return at(`Alliance with ${who(e.seats.find((x) => x !== q)!)} ended`);
        if (e.kind === "broke" && e.seat === q) return at(`Broke the alliance with ${who(e.with)}`);
        if (e.kind === "broke" && e.with === q) return at(`${who(e.seat) === "you" ? "You" : who(e.seat)} broke the alliance`);
        if (e.kind === "tech" && e.seat === q) return at(`Researched ${e.tech}`);
        if (e.kind === "battle" && e.outcome === "taken" && e.winner === q && s.players.some((p, i) => i !== q && p.home === e.at)) return at(`Took ${nameOf(t.after, e.at)}, a home city`);
        if (e.kind === "battle" && e.holder === board.you && q !== board.you && e.attackers.some((a) => a.seat === q)) return at(`Attacked you in ${nameOf(t.before, e.at)}`);
        return [];
      }),
    ).reverse();
  });
</script>

{#if person && board.opened !== null}
  {@const q = board.opened}
  {@const p = s.players[q]!}
  {@const away = p.out !== null || p.bot !== null}
  <div class="one">
    <button class="btn link back" onclick={() => (board.opened = null)}>← Players</button>
    <h3><Marker look={person.look} />{person.name}{q === board.you ? " (you)" : ""}</h3>
    <p class="muted">{person.title ?? `Level ${person.level.level}`}</p>
    <p class="tags">{#each tagsOf(s, q, board.you) as t}<span class={t.tone}>{t.text}</span>{/each}</p>
    <dl>
      <div><dt>Score</dt><dd>{score(s, q)}</dd></div>
      <div><dt>Cities</dt><dd>{citiesOf(s, q).length}</dd></div>
      <div><dt>Reserve</dt><dd>{q === board.you ? p.reserve : p.shownReserve}</dd></div>
      <div><dt>Home</dt><dd><button class="place" onclick={() => (board.selected = p.home)}>{nameOf(s, p.home)}</button></dd></div>
      <div><dt>Techs</dt><dd>{p.techs.length ? listed(p.techs) : "None yet"}</dd></div>
    </dl>
    {#if q !== board.you}
      <div class="acts">
        <button class="btn" onclick={() => board.openThread([q])}>Message</button>
        <button class="btn" disabled={away} onclick={() => (board.panel = { kind: "ally", seat: q })}>Alliance</button>
        <button class="btn" disabled={away || !board.ordering} title={board.ordering ? undefined : "Opens with your orders"} onclick={() => board.gift(q)}>Gift troops</button>
        <button class="btn" onclick={() => board.do.block(q, !view.blocked.includes(q))}>{view.blocked.includes(q) ? "Unblock" : "Block"}</button>
        <button class="btn" onclick={() => (board.panel = { kind: "card", seat: q })}>Line-up card</button>
        <a class="btn" href="/profile/{person.uid}">Profile</a>
      </div>
    {/if}
    {#if q !== board.you && p.missed > 0 && !away}
      <button class="btn" aria-pressed={kicks(q).includes(board.you)} onclick={() => board.do.vote("kick", q)}>Vote {person.name} out <span class="muted">{kicks(q).length} of {voters.length - 1}</span></button>
    {/if}
    <h4>History</h4>
    {#if history.length}
      <ul class="history">{#each history as h}<li><span class="muted">{season(h.turn).replace("Year ", "Y")}</span> {h.text}</li>{/each}</ul>
    {:else}<p class="muted none">Nothing yet</p>{/if}
  </div>
{:else}
  {#each offers as o}
    <div class="offer">
      <span>{view.people[o.from]!.name} offers {o.kind === "ally" ? "an alliance" : "to end your alliance"}</span>
      <button class="btn" onclick={() => (board.panel = { kind: "ally", seat: o.from })}>View</button>
    </div>
  {/each}
  <ul class="list">
    {#each order as q (q)}
      {@const p = s.players[q]!}
      {@const who = view.people[q]!}
      {@const tags = tagsOf(s, q, board.you)}
      <li class:out={p.out !== null} class:you={q === board.you}>
        <button class="row" onclick={() => (board.opened = q)} onpointerenter={() => (board.highlight = q)} onpointerleave={() => (board.highlight = null)} onfocus={() => (board.highlight = q)} onblur={() => (board.highlight = null)}>
          <Marker look={who.look} size={13} />
          <span class="name">{who.name}<span class="muted">{[q === board.you && "you", view.submitted.includes(q) && "submitted"].filter(Boolean).join(", ")}</span></span>
          <span class="score" title="Score">{score(s, q)}</span>
          <span class="facts muted">{citiesOf(s, q).length === 1 ? "1 city" : `${citiesOf(s, q).length} cities`}, {q === board.you ? p.reserve : p.shownReserve} in reserve, {plural(p.techs.length, "tech")}</span>
        </button>
        {#if tags.length || late(q)}
          <p class="tags">
            {#each tags as t}<span class={t.tone}>{t.text}</span>{/each}
            {#if late(q)}<button class="btn" aria-pressed={skips(q).includes(board.you)} onclick={() => board.do.vote("skip", q)}>Skip {who.name}, {skips(q).length} of {voters.length - 1}</button>{/if}
          </p>
        {/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  .list { list-style: none; margin: 0; padding: 10px 0; }
  .list li { padding: 7px 20px; }
  .row { width: 100%; display: grid; grid-template-columns: 20px 1fr auto; align-items: baseline; padding: 0; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; }
  .row :global(svg:first-child) { align-self: center; }
  .row:hover .name { text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--edge); }
  .out { opacity: 0.5; }
  .name { font-weight: 600; }
  .name .muted { font-weight: 400; display: inline-block; margin-left: 6px; }
  .score { font-weight: 600; font-variant-numeric: tabular-nums; }
  .facts { grid-column: 2 / 4; font-size: 13px; font-variant-numeric: tabular-nums; }
  .tags { margin: 0; font-size: 13px; }
  .list .tags { padding-left: 20px; }
  .tags > span:not(:last-of-type)::after { content: ", "; color: var(--ink); }
  .good { color: var(--good); }
  .warn { color: var(--step-4); }
  .bad { color: var(--bad); }
  .list .btn { padding: 0; font-size: 13px; display: block; }
  .btn[aria-pressed="true"] { font-weight: 600; }
  .offer { margin: 16px 20px 4px; }
  .offer .btn { padding: 0; }
  .one { padding: 14px 20px; }
  h3 { display: flex; align-items: center; gap: 8px; margin: 8px 0 0; font-size: 18px; }
  h3 + p { margin: 0 0 4px; font-size: 13px; }
  dl { display: grid; gap: 4px; margin: 14px 0; }
  dl div { display: flex; justify-content: space-between; gap: 12px; }
  dt { color: var(--muted); }
  dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
  .place { border: 0; background: none; padding: 0; color: inherit; cursor: pointer; text-decoration: underline; text-decoration-color: var(--edge); text-underline-offset: 4px; }
  .acts { display: flex; flex-wrap: wrap; gap: 2px 18px; }
  h4 { font: 400 13px var(--font-body); color: var(--muted); margin: 18px 0 2px; }
  .history { list-style: none; margin: 0; padding: 0; font-size: 13px; }
  .history li { display: grid; grid-template-columns: 66px 1fr; padding: 2px 0; }
  .none { margin: 0; font-size: 13px; }
</style>
