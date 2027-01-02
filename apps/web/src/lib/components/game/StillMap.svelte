<script lang="ts">
  /**
   * A still picture of a position (docs/change-of-state.md §5.2, §7.2), for the manual's diagrams: regions in their
   * owner's color, troops, cities, homes, forts, and, with `orders`, arrows.
   */
  import type { GameState, Order, Region, Seat } from "@intellectify/game";
  import ArrowTip from "./ArrowTip.svelte";
  import MapArrow from "./MapArrow.svelte";
  import MapMark from "./MapMark.svelte";
  import { arrowAt, arrows, crossing, nameSize, PEAKS, PLAYER_LOOKS, tile, type Point, written } from "./mapParts";

  let {
    state: s,
    regions,
    size,
    orders = {},
    sea = false,
    threats = {},
    homes = [],
    mountains = [],
    names = true,
    label,
  }: {
    state: GameState;
    regions: Record<Region, { name: string; outline: Point[]; at: Point }>;
    size: { width: number; height: number };
    orders?: Partial<Record<Seat, Order[]>>;
    sea?: boolean;
    threats?: Record<Region, number>;
    homes?: Region[];
    /** Outlines of the tiles nobody can enter. */
    mountains?: Point[][];
    /** Off where the map is too small to read them. */
    names?: boolean;
    label: string;
  } = $props();

  const spots = $derived(Object.fromEntries(Object.entries(regions).map(([r, x]) => [r, x.at])));
  /** Names are sized for a column of text, the widest place this is drawn. */
  const sized = (name: string) => nameSize(name, 740 / size.width);
  const mine = $derived(Object.values(orders).flatMap((l) => l ?? []));
  const placed = (r: Region) => mine.reduce((n, o) => n + (o.kind === "place" && o.at === r ? o.troops : 0), 0);
  const threatened = (r: Region) => (threats[r] ?? 0) > (s.troops[r] ?? 0);
  const founding = (r: Region) => mine.some((o) => o.kind === "colony" && o.at === r);
  const drawn = $derived(
    arrows([orders], spots, Object.fromEntries(Object.entries(regions).map(([r, x]) => [r, written({ name: x.name, size: sized(x.name), n: s.troops[r] ?? 0, city: s.cities.includes(r) || founding(r), home: homes.includes(r), threat: threatened(r), placed: placed(r) > 0 })]))),
  );
  const solid = $derived([...Object.values(regions).map((r) => r.outline), ...mountains]);
  const crossings = $derived(sea ? Object.keys(regions).flatMap((a) => (s.map.sea[a] ?? []).filter((b) => a < b).map((b) => crossing(regions[a]!.outline, regions[b]!.outline, solid))) : []);
  const color = (seat: Seat | null | undefined) => (seat == null ? "var(--muted)" : `var(${PLAYER_LOOKS[seat]!.color})`);
  let pointer = $state.raw<Point | null>(null);
  const pointed = $derived(arrowAt(drawn, pointer));
  /** How wide it's drawn, in pixels. */
  let shown = $state(1);
  function point(e: PointerEvent) {
    const r = (e.currentTarget as Element).getBoundingClientRect();
    shown = r.width || 1;
    pointer = [((e.clientX - r.left) / shown) * size.width, ((e.clientY - r.top) / shown) * size.width];
  }
</script>

<svg class="still" onpointermove={point} onpointerdown={point} onpointerleave={() => (pointer = null)} viewBox="0 0 {size.width} {size.height}" role="img" aria-label={label}>
  {#each Object.entries(regions) as [r, x] (r)}
    <polygon class="region" class:owned={s.owner[r] != null} points={tile(x.outline)} style:--c={color(s.owner[r])} />
  {/each}
  {#each mountains as m}
    <path class="peaks" transform="translate({m[0]![0]} {(m[0]![1] + m[3]![1]) / 2})" d={PEAKS} />
  {/each}
  {#each crossings as [a, b]}<line class="crossing" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />{/each}

  {#each Object.entries(regions) as [r, x] (r)}
    {@const n = s.troops[r] ?? 0}
    <g transform="translate({x.at[0]} {x.at[1]})">
      <MapMark name={names ? x.name : null} size={sized(x.name)} {n} look={s.owner[r] ?? null} city={s.cities.includes(r)} home={homes.includes(r)} fort={s.forts.includes(r)} planned={founding(r) ? "colony" : null} placed={placed(r)} threat={threatened(r) ? threats[r] : 0} />
    </g>
  {/each}
  {#each drawn as arrow}<MapArrow {arrow} color={color(arrow.seat)} />{/each}
  {#if pointed}<ArrowTip arrow={pointed} scale={size.width / shown} />{/if}
</svg>

<style>
  .still { --region-lit: color-mix(in srgb, var(--ink) 22%, var(--bg)); display: block; width: 100%; height: auto; font-family: var(--font-body); }
  .region { fill: color-mix(in srgb, var(--ink) 13%, var(--bg)); }
  .region.owned { fill: var(--c); }
  .peaks { fill: var(--region-lit); }
  .crossing { stroke: var(--muted); stroke-width: 3; stroke-dasharray: 0.1 9; stroke-linecap: round; }
</style>
