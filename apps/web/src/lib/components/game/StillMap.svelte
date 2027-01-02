<script lang="ts">
  /**
   * A still picture of a position (docs/change-of-state.md §5.2, §7.2), for the manual's diagrams: regions tinted by
   * owner, troops on markers, cities, homes, forts, and, with `orders`, arrows.
   */
  import type { GameState, Order, Region, Seat } from "@intellectify/game";
  import { arrows, markerPath, PLAYER_LOOKS, type Point } from "./mapParts";

  let {
    state,
    regions,
    size,
    orders = {},
    sea = false,
    threats = {},
    homes = [],
    mountains = [],
    label,
  }: {
    state: GameState;
    /** `nameX`: where the name is centered, when not over the troops. */
    regions: Record<Region, { name: string; outline: Point[]; at: Point; nameX?: number }>;
    size: { width: number; height: number };
    orders?: Partial<Record<Seat, Order[]>>;
    sea?: boolean;
    threats?: Record<Region, number>;
    homes?: Region[];
    /** Outlines of the tiles nobody can enter. */
    mountains?: Point[][];
    label: string;
  } = $props();

  const spots = $derived(Object.fromEntries(Object.entries(regions).map(([r, x]) => [r, x.at])));
  const drawn = $derived(arrows(orders, spots));
  const mine = $derived(Object.values(orders).flatMap((l) => l ?? []));
  const placed = (r: Region) => mine.reduce((n, o) => n + (o.kind === "place" && o.at === r ? o.troops : 0), 0);
  const founding = (r: Region) => mine.some((o) => o.kind === "colony" && o.at === r);
  const crossings = $derived(sea ? Object.keys(regions).flatMap((a) => (state.map.sea[a] ?? []).filter((b) => a < b).map((b) => [spots[a]!, spots[b]!] as const)) : []);
  const color = (seat: Seat | null | undefined) => (seat == null ? "var(--muted)" : `var(${PLAYER_LOOKS[seat]!.color})`);
  const points = (p: Point[]) => p.map((v) => v.join(",")).join(" ");
</script>

<svg class="still" viewBox="0 0 {size.width} {size.height}" role="img" aria-label={label}>
  {#each Object.entries(regions) as [r, x] (r)}
    <polygon class="region" class:owned={state.owner[r] != null} points={points(x.outline)} style:--c={color(state.owner[r])} />
  {/each}
  {#each mountains as m}
    <path class="peaks" transform="translate({m[0]![0]} {(m[0]![1] + m[3]![1]) / 2})" d="M-26 14L-9 -14L3 6L9 -4L24 14" />
  {/each}
  {#each crossings as [a, b]}<line class="crossing" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />{/each}

  {#each Object.entries(regions) as [r, x] (r)}
    {@const seat = state.owner[r] ?? null}
    {@const troops = state.troops[r] ?? 0}
    <g transform="translate({x.at[0]} {x.at[1]})" style:--c={color(seat)}>
      {#if state.cities.includes(r) || founding(r)}
        <g class="city" class:planned={!state.cities.includes(r)} transform="translate(0 41)">
          {#if homes.includes(r)}<path d="M-16 12H15V16H-16Z" />{/if}
          <path d="M-10 9V-4L-5 -9L0 -4V9ZM0 9V-10H9V9Z" />
          {#if state.forts.includes(r)}<path class="wall" d="M-16 15V3H-11V7H-6V3H-1V7H4V3H9V7H13V3H17V15Z" />{/if}
        </g>
      {/if}
      {#if troops > 0}
        {#if seat !== null}<path class="marker" d={markerPath(seat)} />{/if}
        <text class="troops" class:neutral={seat === null} y="8">{troops}</text>
      {/if}
      {#if placed(r)}<text class="placed" x={troops > 0 ? 46 : 0} y="7">+{placed(r)}</text>{/if}
      {#if threats[r]! > troops}<text class="threat" x={troops > 0 ? -46 : 0} y="7">{threats[r]}</text>{/if}
    </g>
  {/each}

  {#each drawn as a}
    <g class="arrow {a.kind}" style:--c={color(a.seat)}>
      <path class="halo" d={a.path} />
      <path class="line" d={a.path} marker-end="url(#head-{a.seat})" />
    </g>
  {/each}
  {#each drawn as a}
    <g transform="translate({a.label[0]} {a.label[1]})" style:--c={color(a.seat)}>
      <text class="count" y="7">{a.troops}</text>
    </g>
  {/each}
  {#each Object.entries(regions) as [r, x] (r)}<text class="name" x={x.nameX ?? x.at[0]} y={x.at[1] - 36}>{x.name}</text>{/each}
  <defs>
    {#each PLAYER_LOOKS as look, i}
      <marker id="head-{i}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L10 5L0 10Z" style:fill="var({look.color})" />
      </marker>
    {/each}
  </defs>
</svg>

<style>
  .still { display: block; width: 100%; height: auto; font-family: var(--font-body); }
  .region { fill: color-mix(in srgb, var(--ink) 5%, var(--surface)); stroke: var(--surface); stroke-width: 2.5; stroke-linejoin: round; }
  .region.owned { fill: color-mix(in srgb, var(--c) 18%, var(--surface)); }
  .peaks { fill: none; stroke: var(--edge); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
  .crossing { stroke: var(--edge); stroke-width: 2.5; stroke-dasharray: 0.1 8; stroke-linecap: round; }
  text { text-anchor: middle; font-variant-numeric: tabular-nums; }
  .name { font-size: 17px; fill: var(--ink); }
  .marker { fill: var(--c); }
  .troops { font-size: 23px; font-weight: 600; fill: var(--surface); }
  .troops.neutral { fill: var(--muted); font-weight: 500; }
  .placed { font-size: 20px; font-weight: 600; fill: var(--c); }
  .threat { font-size: 19px; font-weight: 600; fill: var(--bad); }
  .city path { fill: var(--c); }
  .city .wall { fill: var(--ink); stroke: var(--surface); }
  .city.planned path { fill: none; stroke: var(--c); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .arrow path { fill: none; stroke-linecap: round; }
  .halo { stroke: var(--surface); stroke-width: 7; }
  .line { stroke: var(--c); stroke-width: 3; }
  .support .line { stroke-dasharray: 9 7; }
  .bombard .line { stroke-dasharray: 0.1 8; }
  .count { font-size: 19px; font-weight: 700; fill: var(--c); stroke: var(--surface); stroke-width: 7; stroke-linejoin: round; paint-order: stroke; }
</style>
