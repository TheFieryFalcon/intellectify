<script lang="ts">
  /** A private notebook: a line for each rival, and a page (docs/change-of-state.md §9.6). */
  import { seats } from "@intellectify/game";
  import type { Board } from "$lib/game/board.svelte";
  import Marker from "./Marker.svelte";
  let { board }: { board: Board } = $props();
  const notes = $derived(board.view.notes);
</script>

<div class="notes">
  {#each seats(board.game).filter((q) => q !== board.you) as q}
    <label><span><Marker look={board.look(q)} />{board.view.people[q]!.name}</span><input type="text" maxlength="200" value={notes.rivals[q] ?? ""} onchange={(e) => board.do.note({ ...notes, rivals: { ...notes.rivals, [q]: e.currentTarget.value } })} /></label>
  {/each}
  <label class="page"><span>Page</span><textarea rows="9" value={notes.page} onchange={(e) => board.do.note({ ...notes, page: e.currentTarget.value })}></textarea></label>
  <p class="muted">Only you can read these</p>
</div>

<style>
  .notes { display: grid; gap: 14px; }
  label { display: grid; grid-template-columns: 110px 1fr; align-items: baseline; }
  label span { display: flex; align-items: center; gap: 7px; font-size: 24px; letter-spacing: -0.02em; }
  textarea { font: inherit; color: var(--ink); resize: vertical; }
  p { margin: 0; }
</style>
