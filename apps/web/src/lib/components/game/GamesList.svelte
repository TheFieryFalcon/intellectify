<script lang="ts">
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
    status: { kind: "you" | "lobby" | "finished" } | { kind: "waiting"; names: string[] };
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

<div class="wrap narrow">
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
  <div class="tabs" role="tablist">
    <button role="tab" aria-selected={!done} onclick={() => (done = false)}>Playing</button>
    <button role="tab" aria-selected={done} onclick={() => (done = true)}>Finished</button>
  </div>
  {#if shown.length}
    <ul>
      {#each shown as g (g.id)}
        <li>
          <button class="row" onclick={() => open(g)}>
            <span class="faces">{#each g.people as p (p.uid)}<Avatar name={p.name} tier={p.level.tier.key} look={p.look} size={36} />{/each}</span>
            <span class="names">{g.people.map((p) => p.name).join(", ")}</span>
            <span class="turn muted">{g.turn === null ? "" : `Turn ${g.turn + 1} of ${g.turns}`}</span>
            <span class="place">{g.place ? ordinal(g.place) : ""}</span>
            <span class="status {g.status.kind}">{say(g)}{#if g.missed}<em>Missed {g.missed} of 3</em>{/if}</span>
          </button>
        </li>
      {/each}
    </ul>
  {:else}<p class="muted none">{done ? "No finished games" : "No games yet"}</p>{/if}
</div>

<style>
  .wrap { max-width: 860px; }
  header { display: flex; align-items: center; gap: 8px; }
  h1 { flex: 1; margin: 0; font-size: 32px; }
  form { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; }
  form input { width: 150px; text-transform: uppercase; letter-spacing: 0.14em; font-weight: 600; }
  form input::placeholder { text-transform: none; letter-spacing: 0; font-weight: 400; }
  .tabs { display: flex; gap: 18px; margin: 20px 0 12px; border-bottom: 1px solid var(--line); }
  .tabs button { border: 0; background: none; padding: 7px 0; color: var(--muted); font-weight: 500; cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; }
  .tabs [aria-selected="true"] { color: var(--ink); border-color: var(--accent); }
  ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  .row { width: 100%; display: grid; grid-template-columns: 198px minmax(0, 1fr) 110px 40px 150px; align-items: center; gap: 14px; padding: 12px 16px; text-align: left; color: inherit; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; cursor: pointer; }
  .row:hover { border-color: var(--edge); }
  .faces { display: flex; }
  .faces > :global(* + *) { margin-left: -9px; }
  .names { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .place { font-family: var(--font-display); font-size: 18px; }
  .turn { font-size: 13.5px; }
  .status { text-align: right; color: var(--muted); display: grid; }
  .status.you { color: var(--accent); font-weight: 600; }
  em { font-style: normal; font-weight: 400; font-size: 12.5px; color: var(--bad); }
  .none { padding: 20px 0; }
  @media (max-width: 700px) { .row { grid-template-columns: 1fr auto; } .names, .place { display: none; } }
</style>
