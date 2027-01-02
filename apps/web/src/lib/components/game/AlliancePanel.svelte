<script lang="ts">
  /** An alliance with one player: offer, answer, end, or break (docs/change-of-state.md §8.4). */
  import { alliance, allianceBlocked, remaining, RULES, season, stakeOf, type Seat, type Terms } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { seenTips } from "$lib/game/tips.svelte";
  import { plural } from "$lib/game/view";
  import Stepper from "./Stepper.svelte";
  import Tip from "./Tip.svelte";

  let { board, seat }: { board: Board; seat: Seat } = $props();
  const s = $derived(board.game);
  const name = $derived(board.view.people[seat]!.name);
  const now = $derived(alliance(s, board.you, seat));
  const offer = $derived(s.proposals.find((p) => p.from === seat && p.to === board.you));
  const sent = $derived(s.proposals.find((p) => p.from === board.you && p.to === seat));
  const agreed = $derived(s.agreed.find((a) => a.seats.includes(seat) && a.seats.includes(board.you)));
  const blocked = $derived(allianceBlocked(s, board.you, seat));
  const free = $derived(Math.max(0, remaining(s, board.you, board.orders).reserve));
  const { minTurns, maxTurns, maxInfamy } = RULES.alliance;
  let ends = $state(true);
  let turns = $state(6);
  let stake = $state(4);
  let infamy = $state(3);
  let changing = $state(false);
  let sure = $state(false);
  let why = $state<string | null>(null);
  const breaking = $derived(board.orders.findIndex((o) => o.kind === "break" && o.who === seat));
  const length = (t: Terms) => (t.turns === null ? "Until ended" : plural(t.turns, "turn"));
  function change(t: Terms) {
    ends = t.turns !== null;
    turns = t.turns ?? 6;
    stake = t.stake;
    infamy = t.infamy;
    changing = true;
  }
  function make() {
    why = board.do.offer(seat, { turns: ends ? turns : null, stake: Math.min(stake, free), infamy }, board.orders);
    if (!why) changing = false;
  }
</script>

{#snippet terms(rows: [string, string][])}<dl>{#each rows as [k, v]}<div><dt>{k}</dt><dd>{v}</dd></div>{/each}</dl>{/snippet}

{#if why}<p class="bad" role="alert">{why}</p>{/if}
{#if now}
  {@render terms([
    ["Lasts", now.ending ? "Ends this turn" : now.ends === null ? "Until ended" : `${plural(now.ends - s.turn + 1, "turn")}, to ${season(now.ends)}`],
    ["Your stake", plural(stakeOf(now, board.you), "troop")],
    [`${name}'s stake`, plural(stakeOf(now, seat), "troop")],
    ["Infamy for breaking it", plural(now.infamy, "turn")],
  ])}
  {#if offer?.kind === "end"}
    <p>{name} offers to end it, and both stakes go back</p>
    <div class="acts"><button class="btn primary" onclick={() => (why = board.do.reply(seat, "end", true, board.orders))}>Accept</button><button class="btn" onclick={() => (why = board.do.reply(seat, "end", false, board.orders))}>Decline</button></div>
  {:else if breaking >= 0}
    <p class="bad">You break it when this turn resolves</p>
    <div class="acts"><button class="btn" onclick={() => board.remove(breaking)}>Take it back</button></div>
  {:else if sure}
    <div class="price">
      <h3>Break with {name}</h3>
      <ul>
        <li>{name} gets your stake, {plural(stakeOf(now, board.you), "troop")}</li>
        {#if now.infamy}<li>Infamous for {plural(now.infamy, "turn")}</li>{/if}
        <li>{name} fights you at {RULES.betrayal.breakTurnPercent / 100} times this turn</li>
      </ul>
      <div class="acts"><button class="btn danger" onclick={() => { board.put({ kind: "break", who: seat }); sure = false; }}>Break alliance</button><button class="btn quiet" onclick={() => (sure = false)}>Cancel</button></div>
    </div>
  {:else}
    <div class="acts">
      <button class="btn" disabled={now.ending || !!sent} onclick={() => (why = board.do.end(seat))}>{sent ? "Offered to end" : "Offer to end"}</button>
      <button class="btn danger" disabled={!board.ordering} title={board.ordering ? undefined : "Opens with your orders"} onclick={() => (sure = true)}>Break</button>
    </div>
  {/if}
{:else if agreed}
  {@render terms([["Lasts", length(agreed.terms)], ["Stake each", plural(agreed.terms.stake, "troop")], ["Infamy for breaking it", plural(agreed.terms.infamy, "turn")]])}
  <p class="good">Starts when this turn resolves</p>
{:else if blocked}
  <p>{blocked.startsWith(s.players[board.you]!.name) ? blocked.replace(s.players[board.you]!.name, "You").replace("needs", "need").replace("is Infamous", "are Infamous") : blocked}</p>
  {#if blocked.includes("Embassies")}<div class="acts"><button class="btn" onclick={() => (board.panel = { kind: "techs" })}>Techs</button></div>{/if}
{:else if offer?.kind === "ally" && !changing}
  {#if !seenTips.ids.includes("offer")}<Tip id="offer" />{/if}
  {@render terms([["Lasts", length(offer.terms)], ["Stake each", plural(offer.terms.stake, "troop")], ["Infamy for breaking it", plural(offer.terms.infamy, "turn")]])}
  {#if free < offer.terms.stake}<p class="muted">You'd put up the {free} you have</p>{/if}
  <div class="acts">
    <button class="btn primary" onclick={() => (why = board.do.reply(seat, "ally", true, board.orders))}>Accept</button>
    <button class="btn" onclick={() => change(offer.terms)}>Change terms</button>
    <button class="btn quiet" onclick={() => (why = board.do.reply(seat, "ally", false, board.orders))}>Decline</button>
  </div>
{:else if sent?.kind === "ally" && !changing}
  {@render terms([["Lasts", length(sent.terms)], ["Stake each", plural(sent.terms.stake, "troop")], ["Infamy for breaking it", plural(sent.terms.infamy, "turn")]])}
  <p class="muted">Waiting for {name}</p>
  <div class="acts"><button class="btn" onclick={() => change(sent.terms)}>Change terms</button><button class="btn quiet" onclick={() => (why = board.do.reply(seat, "ally", false, board.orders))}>Take it back</button></div>
{:else}
  <form onsubmit={(e) => { e.preventDefault(); make(); }}>
    <fieldset>
      <legend>Lasts</legend>
      <div class="two" role="radiogroup" aria-label="Length">
        <button type="button" role="radio" aria-checked={ends} onclick={() => (ends = true)}>Set turns</button>
        <button type="button" role="radio" aria-checked={!ends} onclick={() => (ends = false)}>Until ended</button>
      </div>
      {#if ends}<Stepper label="Turns" value={turns} min={minTurns} max={maxTurns} all={false} onchange={(n) => (turns = n)} />{/if}
    </fieldset>
    <fieldset><legend>Stake, troops from your reserve</legend><Stepper label="Stake" value={Math.min(stake, free)} min={0} max={free} all={false} onchange={(n) => (stake = n)} /></fieldset>
    <fieldset><legend>Infamy for breaking it, turns</legend><Stepper label="Infamy" value={infamy} min={0} max={maxInfamy} all={false} onchange={(n) => (infamy = n)} /></fieldset>
    <div class="acts"><button class="btn primary">Offer alliance</button>{#if changing}<button type="button" class="btn quiet" onclick={() => (changing = false)}>Cancel</button>{/if}</div>
  </form>
{/if}

<style>
  dl { margin: 0 0 14px; display: grid; gap: 7px; }
  dl div { display: flex; justify-content: space-between; gap: 16px; }
  dt { color: var(--muted); }
  dd { margin: 0; font-weight: 600; text-align: right; }
  p { margin: 0 0 12px; }
  :global(.tip) { margin-bottom: 12px !important; }
  .acts { display: flex; flex-wrap: wrap; gap: 8px; }
  .danger { color: var(--bad); border-color: color-mix(in srgb, var(--bad) 45%, var(--line)); }
  .bad { color: var(--bad); }
  .good { color: var(--good); }
  form { display: grid; gap: 16px; }
  fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 8px; }
  legend { padding: 0; font-size: 13px; color: var(--muted); margin-bottom: 5px; }
  .two { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
  .two button { border: 0; background: none; color: var(--muted); padding: 6px 10px; cursor: pointer; font-weight: 500; }
  .two button + button { border-left: 1px solid var(--line); }
  .two button[aria-checked="true"] { background: var(--accent-soft); color: var(--accent); }
  .price { border: 1px solid color-mix(in srgb, var(--bad) 40%, var(--line)); border-radius: 10px; padding: 12px 14px; }
  .price h3 { margin: 0 0 6px; font-size: 16px; }
  .price ul { margin: 0 0 12px; padding-left: 18px; }
</style>
