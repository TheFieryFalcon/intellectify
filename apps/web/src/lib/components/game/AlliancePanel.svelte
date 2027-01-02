<script lang="ts">
  /** An alliance with one player: offer, answer, end, or break (docs/change-of-state.md §8.4). */
  import { alliance, allianceBlocked, remaining, RULES, season, stakeOf, type Seat, type Terms } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import { plural } from "$lib/game/view";
  import Stepper from "./Stepper.svelte";

  let { board, seat }: { board: Board; seat: Seat } = $props();
  const s = $derived(board.game);
  const name = $derived(board.view.people[seat]!.name);
  const now = $derived(alliance(s, board.you, seat));
  const offer = $derived(s.proposals.find((p) => p.from === seat && p.to === board.you));
  const sent = $derived(s.proposals.find((p) => p.from === board.you && p.to === seat));
  const agreed = $derived(s.agreed.find((a) => a.seats.includes(seat) && a.seats.includes(board.you)));
  const blocked = $derived(allianceBlocked(s, board.you, seat));
  /** What you can stake, with what's already in an offer to them, which comes back when you change it. */
  const reserve = $derived(Math.max(0, remaining(s, board.you, board.orders).reserve));
  const free = $derived(reserve + (sent?.kind === "ally" ? sent.terms.stake : 0));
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
    <div>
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
  <p>Starts when this turn resolves</p>
{:else if blocked}
  <p>{blocked.startsWith(s.players[board.you]!.name) ? blocked.replace(s.players[board.you]!.name, "You").replace("needs", "need").replace("is Infamous", "are Infamous") : blocked}</p>
  {#if blocked.includes("Embassies")}<div class="acts"><button class="btn" onclick={() => (board.panel = { kind: "techs" })}>Techs</button></div>{/if}
{:else if offer?.kind === "ally" && !changing}
  <div data-tip="offer">
    {@render terms([["Lasts", length(offer.terms)], ["Stake each", plural(offer.terms.stake, "troop")], ["Infamy for breaking it", plural(offer.terms.infamy, "turn")]])}
    {#if reserve < offer.terms.stake}<p class="bad">Needs {plural(offer.terms.stake, "troop")}, {reserve} in your reserve</p>{/if}
    <div class="acts">
      <button class="btn primary" disabled={reserve < offer.terms.stake} onclick={() => (why = board.do.reply(seat, "ally", true, board.orders))}>Accept</button>
      <button class="btn" onclick={() => change(offer.terms)}>Change terms</button>
      <button class="btn quiet" onclick={() => (why = board.do.reply(seat, "ally", false, board.orders))}>Decline</button>
    </div>
  </div>
{:else if sent?.kind === "ally" && !changing}
  {@render terms([["Lasts", length(sent.terms)], ["Stake each", plural(sent.terms.stake, "troop")], ["Infamy for breaking it", plural(sent.terms.infamy, "turn")]])}
  <p class="muted">Waiting for {name}</p>
  <div class="acts"><button class="btn" onclick={() => change(sent.terms)}>Change terms</button><button class="btn quiet" onclick={() => (why = board.do.reply(seat, "ally", false, board.orders))}>Take it back</button></div>
{:else}
  <form onsubmit={(e) => { e.preventDefault(); make(); }}>
    <fieldset>
      <legend>Lasts</legend>
      <div class="choice" role="radiogroup" aria-label="Length">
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
  dl { margin: 0 0 20px; display: grid; gap: 6px; }
  dl div { display: flex; justify-content: space-between; gap: 16px; }
  dd { margin: 0; text-align: right; font-weight: 600; }
  p { margin: 0 0 14px; }
  .acts { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 20px; }
  .bad { color: var(--bad); }
  form { display: grid; gap: 22px; }
  fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 8px; }
  legend { padding: 0; margin-bottom: 5px; }
  h3 { margin: 0 0 8px; font-size: 18px; }
  ul { list-style: none; margin: 0 0 14px; padding: 0; }
</style>
