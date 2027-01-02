<svelte:options namespace="svg" />

<script lang="ts">
  /** What's written in a region (docs/change-of-state.md §5.2): its name, troops, city, fort, and threat. Centered on 0, 0. */
  import { GAP, markerPath, nameY, WALL } from "./mapParts";
  let { name = null, size = 15, n, look, city = false, home = false, fort = false, planned = null, placed = 0, threat = 0, falls = null, dim = false }: {
    /** Left out when the map is too small to read it. */
    name?: string | null;
    /** The name's. */
    size?: number;
    n: number;
    /** The owner's look, or null for nobody's. */
    look: number | null;
    city?: boolean;
    home?: boolean;
    fort?: boolean;
    /** A building ordered but not built. */
    planned?: "fort" | "colony" | null;
    placed?: number;
    /** The most troops a rival could bring, when it beats these. */
    threat?: number;
    /** Falls this fallen science city has been held. */
    falls?: number | null;
    dim?: boolean;
  } = $props();
  const wide = $derived((n > 0 ? 8.5 * String(n).length : 0) + (placed ? 6 * String(placed).length + 8 : 0));
</script>

<g class:dim class:free={look === null}>
  {#if name}<text class="name" class:city y={nameY(size)} font-size={size}>{name}</text>{/if}
  <!-- An empty region shows no number. -->
  {#if n > 0 || placed}<text class="troops" y="10">{#if n > 0}{n}{/if}{#if placed}<tspan class="placed" dx={n > 0 ? 5 : 0}>+{placed}</tspan>{/if}</text>{/if}
  {#if threat}<g class="threat" style:--gap={GAP * 2} transform="translate({n > 0 || placed ? -wide - 23 : 0} 0)"><rect x="-15" y="-11" width="30" height="22" /><text y="5.5">{threat}</text></g>{/if}
  {#if city || planned === "colony"}
    <g class="city" class:planned={!city} transform="translate(0 42)">
      {#if home}<circle class="home" r="13" />{/if}
      <path transform="scale(0.32)" d={markerPath(look)} />
    </g>
    {#if fort || planned === "fort"}<path class="wall" class:planned={!fort} transform="translate(0 42)" d={WALL} />{/if}
  {/if}
  {#if falls !== null}<g class="scope" transform="translate(42 32)"><path d="M-12 2L8 -8L11 -2L-9 8ZM-3 4L-7 15M-1 3L4 15" /><text y="27">{falls} of 2</text></g>{/if}
</g>

<style>
  g { --on: var(--bg); pointer-events: none; }
  g g { --on: inherit; }
  .free, .dim { --on: var(--ink); }
  .dim { opacity: 0.5; }
  text { text-anchor: middle; font-variant-numeric: tabular-nums; fill: var(--on); }
  .name.city { font-weight: 600; letter-spacing: -0.01em; }
  .troops { font-size: 28px; font-weight: 600; }
  .placed { font-size: 19px; }
  .threat rect { fill: var(--bad); stroke: var(--bg); stroke-width: calc(var(--gap) * 1px); paint-order: stroke; }
  .threat text { font-size: 16px; font-weight: 600; fill: var(--bg); }
  .city path, .wall { fill: var(--on); }
  .home { fill: none; stroke: var(--on); stroke-width: 2; }
  .city.planned path { fill: none; stroke: var(--on); stroke-width: 5; }
  .wall.planned { fill: none; stroke: var(--on); stroke-width: 1.5; }
  .scope path { fill: none; stroke: var(--on); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .scope text { font-size: 15px; font-weight: 600; }
</style>
