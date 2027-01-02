<script lang="ts">
  /** A manual diagram: the orders given, then the turn they make, worked out by the game's rules (docs/change-of-state.md §12.1). */
  import { nameOf, type GameState } from "@intellectify/game";
  import { caption, frame, NAMES, play, SCENES, type SceneId } from "$lib/manual/scenes";
  import StillMap from "./StillMap.svelte";

  let { id }: { id: SceneId } = $props();
  const x = $derived(play(id));
  const at = $derived(SCENES[id].at as Record<string, { home?: boolean }>);
  const homes = $derived(Object.keys(at).filter((r) => at[r]!.home));
  const describe = (s: GameState) =>
    Object.keys(frame(id, s).regions)
      .filter((r) => s.owner[r] !== null || s.troops[r])
      .map((r) => {
        const seat = s.owner[r];
        return `${nameOf(s, r)}, ${seat == null ? "neutral" : NAMES[seat]}, ${s.troops[r]} troops${s.cities.includes(r) ? ", city" : ""}${s.forts.includes(r) ? ", fort" : ""}`;
      })
      .join("; ");
  const common = $derived({ sea: x.sea, homes });
</script>

<figure class:single={x.still}>
  <div class="maps">
    <div>
      {#if !x.still}<p class="when">Orders</p>{/if}
      <StillMap {...common} {...frame(id, x.before)} state={x.before} orders={x.orders} threats={x.threats} label="{x.still ? 'Map' : 'Before'}: {describe(x.before)}" />
    </div>
    {#if !x.still}
      <div>
        <p class="when">Result</p>
        <StillMap {...common} {...frame(id, x.after)} state={x.after} label="After: {describe(x.after)}" />
      </div>
    {/if}
  </div>
  <figcaption>{caption(id, x)}</figcaption>
</figure>

<style>
  figure { margin: 22px 0 24px; }
  .maps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 10px 28px; }
  .single { max-width: 440px; }
  .when { margin: 0 0 4px; font-size: 13px; color: var(--muted); }
  figcaption { margin-top: 10px; font-size: 14px; line-height: 1.5; color: var(--muted); }
</style>
