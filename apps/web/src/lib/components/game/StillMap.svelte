<script lang="ts">
  /**
   * A still picture of a position (docs/change-of-state.md §5.2, §7.2), for the manual's diagrams: regions in their
   * owner's color, troops, cities, homes, forts, and, with `orders`, arrows.
   */
  import type { GameState, Order, Region, Seat } from "@intellectify/game";
  import { arrows, markerPath, PLAYER_LOOKS, troopSize, WALL, type Point } from "./mapParts";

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
    <path class="peaks" transform="translate({m[0]![0]} {(m[0]![1] + m[3]![1]) / 2})" d="M-38 20L-12 -24L4 6L12 -7L34 20Z" />
  {/each}
  {#each crossings as [a, b]}<line class="crossing" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />{/each}

  {#each Object.entries(regions) as [r, x] (r)}
    {@const seat = state.owner[r] ?? null}
    {@const troops = state.troops[r] ?? 0}
    <g transform="translate({x.at[0]} {x.at[1]})" style:--c={color(seat)}>
      {#if state.cities.includes(r) || founding(r)}
        <g class="city" class:free={seat === null} class:planned={!state.cities.includes(r)} transform="translate(0 43)">
          {#if homes.includes(r)}<circle class="home" r="14" />{/if}
          <path transform="scale(0.34)" d={markerPath(seat)} />
          {#if state.forts.includes(r)}<path class="wall" d={WALL} />{/if}
        </g>
      {/if}
      {#if troops > 0}
        <text class="troops" class:neutral={seat === null} y={troopSize(troops) * 0.33} style:font-size="{troopSize(troops)}px">{troops}</text>
      {/if}
      {#if placed(r)}<text class="placed" x={troops > 0 ? 44 : 0} y="8">+{placed(r)}</text>{/if}
      {#if threats[r]! > troops}<g class="threat" transform="translate({troops > 0 ? -44 : 0} 0)"><path d="M-16 -13H16L22 0L16 13H-16Z" /><text y="6">{threats[r]}</text></g>{/if}
    </g>
  {/each}

  {#each drawn as a}
    <g class="arrow {a.kind}" style:--c={color(a.seat)}>
      <path class="halo" d={a.path} marker-end="url(#head-halo)" />
      <path class="line" d={a.path} marker-end="url(#head-{a.seat})" />
    </g>
  {/each}
  {#each drawn as a}
    <g transform="translate({a.label[0]} {a.label[1]})" style:--c={color(a.seat)}>
      <text class="count" y="7">{a.troops}</text>
    </g>
  {/each}
  {#each Object.entries(regions) as [r, x] (r)}<text class="name" class:city-name={state.cities.includes(r)} class:free={state.owner[r] == null} x={x.nameX ?? x.at[0]} y={x.at[1] - 36}>{x.name}</text>{/each}
  <defs>
    <marker id="head-halo" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="27" markerHeight="27" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10Z" style:fill="var(--bg)" /></marker>
    {#each PLAYER_LOOKS as look, i}
      <marker id="head-{i}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="20" markerHeight="20" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L10 5L0 10Z" style:fill="var({look.color})" />
      </marker>
    {/each}
  </defs>
</svg>

<style>
  .still { display: block; width: 100%; height: auto; font-family: "STIX Two Text", Georgia, serif; }
  .region { fill: color-mix(in srgb, var(--ink) 13%, var(--bg)); stroke: var(--bg); stroke-width: 3; stroke-linejoin: round; }
  .region.owned { fill: var(--c); }
  .peaks { fill: var(--ink); }
  .crossing { stroke: var(--ink); stroke-width: 2.5; stroke-dasharray: 0.1 8; stroke-linecap: round; }
  text { text-anchor: middle; font-variant-numeric: tabular-nums; }
  .name { font-size: 18px; font-style: italic; fill: var(--bg); }
  .city-name { font-style: normal; font-weight: 600; font-size: 16.5px; letter-spacing: -0.03em; }
  .name.free { fill: var(--ink); }
  .troops { font-weight: 600; letter-spacing: -0.03em; fill: var(--bg); }
  .troops.neutral { fill: var(--ink); font-weight: 400; }
  .placed { font-size: 24px; font-weight: 600; fill: var(--bg); }
  .threat path { fill: var(--ink); }
  .threat text { font-size: 19px; font-weight: 600; fill: var(--bg); }
  .city path { fill: var(--bg); }
  .city .home { fill: none; stroke: var(--bg); stroke-width: 2; }
  .city.free path { fill: var(--ink); }
  .city.free .home { stroke: var(--ink); }
  .city.planned path { fill: none; stroke: var(--bg); stroke-width: 4; stroke-dasharray: 8 6; }
  .arrow path { fill: none; }
  .halo { stroke: var(--bg); stroke-width: 13; }
  .line { stroke: var(--c); stroke-width: 6; }
  .support .line { stroke-dasharray: 10 5; }
  .bombard .line { stroke-dasharray: 3 5; }
  .count { font-size: 25px; font-weight: 600; fill: var(--c); stroke: var(--bg); stroke-width: 9; stroke-linejoin: round; paint-order: stroke; }
</style>
