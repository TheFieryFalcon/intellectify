<script lang="ts">
  import "./game.css";
  /** Your games, those waiting on you first (docs/change-of-state.md §3). */
  import { goto } from "$app/navigation";
  import { ordinal, type Person } from "$lib/game/view";
  import { lookColor } from "./mapParts";

  interface Game {
    id: string;
    people: Person[];
    /** From 0, or null in the lobby. */
    turn: number | null;
    turns: number;
    place: number | null;
    status: { kind: "you" } | { kind: "lobby" } | { kind: "finished" } | { kind: "waiting"; names: string[] };
    missed?: number;
  }
  let { games, onnew, onopen }: { games: Game[]; onnew: () => void; onopen?: (g: Game) => void } = $props();
  let done = $state(false);
  let joining = $state(false);
  let code = $state("");
  const rank = { you: 0, waiting: 1, lobby: 2, finished: 3 };
  const shown = $derived(games.filter((g) => (g.status.kind === "finished") === done).sort((a, b) => rank[a.status.kind] - rank[b.status.kind]));
  const say = (g: Game) => (g.status.kind === "you" ? "Your turn" : g.status.kind === "lobby" ? "Lobby" : g.status.kind === "finished" ? "Finished" : `Waiting for ${g.status.names.length > 1 ? `${g.status.names.length} players` : g.status.names[0]}`);
  const open = (g: Game) => (onopen ? onopen(g) : void goto(`/games/${g.id}`));
</script>

<div class="wrap narrow plain">
  <header>
    <h1>Games</h1>
    <button class="btn" aria-expanded={joining} onclick={() => (joining = !joining)}>Join with a code</button>
    <button class="btn primary" onclick={onnew}>New game</button>
  </header>
  {#if joining}
    <form onsubmit={(e) => { e.preventDefault(); void goto(`/games/join/${code.trim().toUpperCase()}`); }}>
      <!-- svelte-ignore a11y_autofocus -->
      <input type="text" maxlength="6" placeholder="Code" aria-label="Code" autocomplete="off" spellcheck="false" autofocus bind:value={code} />
      <button class="btn primary" disabled={code.trim().length !== 6}>Join</button>
    </form>
  {/if}
  <div class="tabs choice" role="tablist">
    <button role="tab" aria-selected={!done} onclick={() => (done = false)}>Playing</button>
    <button role="tab" aria-selected={done} onclick={() => (done = true)}>Finished</button>
  </div>
  {#if shown.length}
    <ul>
      {#each shown as g (g.id)}
        <li class:yours={g.status.kind === "you"}>
          <button class="row" onclick={() => open(g)}>
            <span class="flag" aria-hidden="true">{#each g.people as p (p.uid)}<i style:--c={lookColor(p.look)}></i>{/each}</span>
            <span class="names">{g.people.map((p) => p.name).join(", ")}</span>
            <span class="turn">{g.turn === null ? "" : `Turn ${g.turn + 1} of ${g.turns}`}</span>
            <span class="place">{g.place ? ordinal(g.place) : ""}</span>
            <span class="status {g.status.kind}">{say(g)}{#if g.missed}<em>Missed {g.missed} of 3</em>{/if}</span>
          </button>
        </li>
      {/each}
    </ul>
  {:else}<p class="muted none">{done ? "No finished games" : "No games yet"}</p>{/if}
</div>

<style>
  .wrap { max-width: 1100px; }
  header { display: flex; align-items: baseline; gap: 24px; }
  h1 { flex: 1; margin: 0; font-size: 72px; letter-spacing: -0.05em; }
  form { display: flex; align-items: baseline; gap: 16px; justify-content: flex-end; margin-top: 12px; }
  form input { width: 150px; font-size: 24px; text-transform: uppercase; }
  form input::placeholder { text-transform: none; }
  .tabs { margin: 20px 0 16px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { margin-top: 10px; }
  .row { width: 100%; display: grid; grid-template-columns: 64px minmax(0, 1fr) 120px 40px 170px; align-items: center; gap: 20px; padding: 0; text-align: left; color: inherit; background: none; border: 0; font: inherit; cursor: pointer; }
  .flag { display: flex; height: 36px; }
  .flag i { flex: 1; background: var(--c); }
  .row:hover .names { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px; }
  /* A game waiting on you is the one to see. */
  .yours .row { grid-template-columns: 128px minmax(0, 1fr) 120px 40px 170px; }
  .yours .flag { height: 88px; }
  .yours .names { font-size: 38px; line-height: 1; letter-spacing: -0.035em; font-weight: 600; }
  .yours .status { font-weight: 600; font-size: 22px; }
  em { display: block; font-style: normal; font-weight: 400; font-size: 16px; color: var(--bad); }
  @media (max-width: 700px) { .row, .yours .row { grid-template-columns: 64px 1fr auto; } .turn, .place { display: none; } }
</style>
