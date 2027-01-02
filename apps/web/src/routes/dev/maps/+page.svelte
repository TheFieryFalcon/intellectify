<script lang="ts">
  /** Every Change of State map as it stands before players pick their starts. */
  import { newGame } from "@intellectify/game";
  import StillMap from "$lib/components/game/StillMap.svelte";
  import { MAPS, type DrawnMap } from "$lib/game/maps";

  let sea = $state(true);
  /** Nobody has picked yet, so the starts are city-states too. */
  function untouched({ map }: DrawnMap) {
    const s = newGame(map, map.starts.slice(0, 3), map.starts.slice(0, 3));
    for (const r of map.starts) {
      s.owner[r] = null;
      s.troops[r] = s.troops[map.cities.at(-1)!]!;
    }
    return s;
  }
</script>

<svelte:head><title>Game Maps</title><meta name="robots" content="noindex" /></svelte:head>

<main>
  <h1>Game maps</h1>
  <label><input type="checkbox" bind:checked={sea} /> Sea crossings</label>
  {#each MAPS as m (m.file.id)}
    <section>
      <h2>{m.file.name}</h2>
      <dl>
        <div><dt>Players</dt><dd>{m.file.players[0]}–{m.file.players[1]}</dd></div>
        <div><dt>Regions</dt><dd>{Object.keys(m.regions).length}</dd></div>
        <div><dt>Cities</dt><dd>{m.map.cities.length}</dd></div>
        <div><dt>Starts (ringed)</dt><dd>{m.map.starts.length}</dd></div>
        <div><dt>Sea crossings</dt><dd>{m.file.crossings.length}</dd></div>
      </dl>
      <div class="map"><StillMap state={untouched(m)} regions={m.regions} mountains={m.mountains} size={m.size} homes={m.map.starts} {sea} label="The {m.file.name} map" /></div>
    </section>
  {/each}
</main>

<style>
  main { max-width: 860px; margin: 0 auto; padding: 24px 16px 48px; }
  dl { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 0 0 16px; }
  dt { font-size: 13px; color: var(--muted); }
  dd { margin: 0; font-weight: 600; }
  .map { background: var(--track); border: 1px solid var(--line); border-radius: 12px; padding: 12px; }
</style>
