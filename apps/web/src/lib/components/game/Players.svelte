<script lang="ts">
  /** Everyone at the table, by score, and one player opened (docs/change-of-state.md §6.2). */
  import { alliance, citiesOf, nameOf, RULES, score, season, seats, type Seat } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { listed, tagsOf } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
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
    <div class="head">
      <Avatar name={person.name} tier={person.level.tier.key} look={person.look} size={44} />
      <div><h3>{person.name}{q === board.you ? " (you)" : ""}</h3><p class="muted">{person.title ?? `Level ${person.level.level}`}</p></div>
    </div>
    <p class="tags">{#each tagsOf(s, q, board.you) as t}<span class="tag {t.tone ?? ''}">{t.text}</span>{/each}</p>
    <dl>
      <div><dt>Score</dt><dd>{score(s, q)}</dd></div>
      <div><dt>Cities</dt><dd>{citiesOf(s, q).length}</dd></div>
      <div><dt>Reserve</dt><dd>{q === board.you ? p.reserve : p.shownReserve}</dd></div>
      <div><dt>Home</dt><dd><button class="place" onclick={() => (board.selected = p.home)}>{nameOf(s, p.home)}</button></dd></div>
    </dl>
    <p class="techs"><span class="muted">Techs</span> {p.techs.length ? listed(p.techs) : "None yet"}</p>
    {#if q !== board.you}
      <div class="acts">
        <button class="btn" onclick={() => board.openThread([q])}>Message</button>
        <button class="btn" disabled={away} onclick={() => (board.panel = { kind: "ally", seat: q })}>Alliance</button>
        <button class="btn" disabled={away || !board.ordering} title={board.ordering ? undefined : "Opens with your orders"} onclick={() => board.gift(q)}>Gift troops</button>
        <button class="btn" onclick={() => board.do.block(q, !view.blocked.includes(q))}>{view.blocked.includes(q) ? "Unblock" : "Block"}</button>
      </div>
    {/if}
    <p class="links"><button class="btn link" onclick={() => (board.panel = { kind: "card", seat: q })}>Line-up card</button><a class="btn link" href="/profile/{person.uid}">Profile</a></p>
    {#if q !== board.you && p.missed > 0 && !away}
      <button class="btn oust" aria-pressed={kicks(q).includes(board.you)} onclick={() => board.do.vote("kick", q)}>Vote {person.name} out <span class="muted">{kicks(q).length} of {voters.length - 1}</span></button>
    {/if}
    <h4>History</h4>
    {#if history.length}
      <ul class="history">{#each history as h}<li><span class="muted">{season(h.turn).replace("Year ", "Y")}</span> {h.text}</li>{/each}</ul>
    {:else}<p class="muted none">Nothing yet</p>{/if}
  </div>
{:else}
  {#each offers as o}
    <div class="offer">
      <Avatar name={view.people[o.from]!.name} tier={view.people[o.from]!.level.tier.key} look={board.look(o.from)} size={26} />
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
          <Avatar name={who.name} tier={who.level.tier.key} look={who.look} size={34} />
          <span class="mid">
            <span class="name"><Marker look={who.look} />{who.name}{#if q === board.you}<span class="muted">you</span>{/if}
              {#if view.submitted.includes(q)}<svg class="tick" viewBox="0 0 16 16" role="img" aria-label="Submitted"><path d="M3 8.5L6.5 12L13 4.5" /></svg>{/if}</span>
            <span class="facts muted"><span title="Cities">{citiesOf(s, q).length} cities</span><span title="Troops in reserve">{q === board.you ? p.reserve : p.shownReserve} reserve</span><span>{p.techs.length} techs</span></span>
          </span>
          <span class="score" title="Score">{score(s, q)}</span>
        </button>
        {#if tags.length || late(q)}
          <p class="tags">
            {#each tags as t}<span class="tag {t.tone ?? ''}">{t.text}</span>{/each}
            {#if late(q)}<button class="tag vote" aria-pressed={skips(q).includes(board.you)} onclick={() => board.do.vote("skip", q)}>Skip {who.name}, {skips(q).length} of {voters.length - 1}</button>{/if}
          </p>
        {/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  .list { list-style: none; margin: 0; padding: 0; }
  .list li { border-bottom: 1px solid var(--line); }
  .list li:last-child { border-bottom: 0; }
  .row { width: 100%; display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; }
  .row:hover { background: var(--region); }
  .out .row { opacity: 0.55; }
  .mid { flex: 1; min-width: 0; display: grid; }
  .name { display: flex; align-items: center; gap: 6px; font-weight: 600; }
  .name .muted { font-weight: 400; font-size: 12px; }
  .tick { width: 14px; height: 14px; fill: none; stroke: var(--good); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
  .facts { display: flex; flex-wrap: wrap; gap: 0 9px; font-size: 12px; font-variant-numeric: tabular-nums; }
  .score { font-family: var(--font-display); font-size: 21px; font-weight: 600; font-variant-numeric: lining-nums tabular-nums; }
  .tags { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 4px; margin: 0; }
  .list .tags { padding: 0 12px 9px 56px; }
  .tag { font-size: 11.5px; line-height: 1.35; padding: 2px 7px; border-radius: 6px; background: var(--region); color: var(--ink); border: 1px solid var(--line); }
  .tag.good { color: var(--good); }
  .tag.warn { color: var(--step-4); }
  .tag.bad { color: var(--bad); border-color: color-mix(in srgb, var(--bad) 40%, var(--line)); }
  .tag.vote { cursor: pointer; font-weight: 600; color: var(--accent); background: var(--surface); }
  .tag.vote[aria-pressed="true"], .oust[aria-pressed="true"] { background: var(--accent-soft); border-color: var(--accent); }
  .offer { display: flex; align-items: center; gap: 8px; margin: 10px; padding: 8px 8px 8px 10px; border: 1px solid var(--accent); border-radius: 10px; background: var(--accent-soft); font-size: 13px; line-height: 1.35; }
  .offer span { flex: 1; }
  .offer .btn { padding: 4px 10px; font-size: 13px; }
  .one { padding: 8px 12px 14px; }
  .head { display: flex; gap: 12px; align-items: center; margin: 4px 0 10px; }
  h3 { margin: 0; font-size: 19px; }
  .head p { margin: 0; font-size: 13px; }
  dl { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 12px; margin: 12px 0; }
  dl div { display: flex; justify-content: space-between; gap: 6px; }
  dt { color: var(--muted); }
  dd { margin: 0; font-weight: 600; font-variant-numeric: tabular-nums; }
  .place { border: 0; background: none; padding: 0; color: var(--accent); font-weight: 600; cursor: pointer; }
  .techs { margin: 0 0 12px; font-size: 13px; }
  .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .acts .btn { justify-content: center; padding: 6px 8px; font-size: 13px; }
  .links { display: flex; gap: 16px; margin: 6px 0 0; }
  .oust { margin-top: 8px; font-size: 13px; padding: 6px 10px; }
  h4 { font-family: var(--font-body); font-size: 12px; color: var(--muted); margin: 14px 0 4px; font-weight: 600; }
  .history { list-style: none; margin: 0; padding: 0; font-size: 13px; }
  .history li { display: grid; grid-template-columns: 66px 1fr; padding: 3px 0; }
  .none { margin: 0; font-size: 13px; }
</style>
