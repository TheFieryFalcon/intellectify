<script lang="ts">
  import "./game.css";
  /** Your games, those waiting on you first (docs/change-of-state.md §3). */
  import { goto } from "$app/navigation";
  import { ordinal, type Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";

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
            <span class="faces">{#each g.people as p (p.uid)}<Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={32} />{/each}</span>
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
  h1 { flex: 1; margin: 0; font-size: 24px; }
  form { display: flex; align-items: baseline; gap: 16px; justify-content: flex-end; margin-top: 12px; }
  form input { width: 150px; font-size: 24px; text-transform: uppercase; }
  form input::placeholder { text-transform: none; }
  .tabs { margin: 20px 0 16px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { margin-top: 12px; }
  .row { width: 100%; display: grid; grid-template-columns: 250px minmax(0, 1fr) 120px 40px 170px; align-items: center; gap: 20px; padding: 0; text-align: left; color: inherit; background: none; border: 0; font: inherit; cursor: pointer; }
  .faces { display: flex; gap: 4px; }
  .row:hover .names { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px; }
  .yours :is(.names, .status) { font-weight: 600; }
  em { display: block; font-style: normal; font-weight: 400; font-size: 15px; color: var(--bad); }
  @media (max-width: 700px) { .row { grid-template-columns: auto 1fr auto; } .turn, .place { display: none; } }
</style>
