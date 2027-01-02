<script lang="ts">
  /**
   * The map in play (docs/change-of-state.md §5, §7.2): pan, zoom, select, and drag an order from one region to
   * another. What's on it comes in as props, so the board, the starts, and the replay share it.
   */
  import { nameOf, type GameState, type Order, type Region, type Seat } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import { arrows, lookColor, markerPath, type Point } from "./mapParts";

  let {
    state: s,
    drawn,
    looks,
    orders = {},
    faint = {},
    ghosts = {},
    troops = {},
    placed = {},
    threats = {},
    marks = [],
    lit = null,
    selected = null,
    focus = null,
    highlight = null,
    sea = false,
    homes = [],
    numbers = {},
    draggable = null,
    onselect,
    ondrag,
    onhover,
    insets = {},
  }: {
    state: GameState;
    drawn: DrawnMap;
    /** Each seat's color, as an index into PLAYER_LOOKS. */
    looks: number[];
    orders?: Partial<Record<Seat, Order[]>>;
    /** Last turn's arrows. */
    faint?: Partial<Record<Seat, Order[]>>;
    /** A suggested order, outlined. */
    ghosts?: Partial<Record<Seat, Order[]>>;
    /** Numbers to show in place of the position's, as orders are given. */
    troops?: Record<Region, number>;
    placed?: Record<Region, number>;
    threats?: Record<Region, number>;
    /** Regions that changed hands or held off an attack last turn. */
    marks?: Region[];
    /** Regions an order can reach; the rest fade. */
    lit?: Set<Region> | null;
    selected?: Region | null;
    /** The region a replay is showing. */
    focus?: Region | null;
    highlight?: Seat | null;
    sea?: boolean;
    homes?: Region[];
    /** Big labels in place of troops, for the starts. */
    numbers?: Record<Region, string>;
    draggable?: ((r: Region) => boolean) | null;
    onselect?: (r: Region | null) => void;
    ondrag?: (from: Region, to: Region) => void;
    onhover?: (r: Region | null) => void;
    /** Room taken over the map by panels, in pixels, so fitting leaves it clear. */
    insets?: { top?: number; right?: number; bottom?: number; left?: number };
  } = $props();

  const regions = $derived(drawn.regions);
  const names = $derived(Object.keys(regions));
  const spots = $derived(Object.fromEntries(names.map((r) => [r, regions[r]!.at])) as Record<Region, Point>);
  const centers = $derived(
    Object.fromEntries(names.map((r) => [r, regions[r]!.outline.reduce<Point>((a, p) => [a[0] + p[0] / 6, a[1] + p[1] / 6], [0, 0])])) as Record<Region, Point>,
  );
  const color = (seat: Seat | null | undefined) => lookColor(seat == null ? null : looks[seat]);
  const look = (seat: Seat | null) => (seat === null ? null : (looks[seat] ?? null));
  const points = (p: Point[]) => p.map((v) => v.join(",")).join(" ");
  const drawnOrders = $derived(arrows(orders, spots));
  const drawnFaint = $derived(arrows(faint, spots));
  const drawnGhosts = $derived(arrows(ghosts, spots));
  const building = $derived(new Map(Object.values(orders).flatMap((l) => l ?? []).flatMap((o) => (o.kind === "fort" || o.kind === "colony" ? [[o.at, o.kind] as const] : []))));
  const crossings = $derived(sea ? names.flatMap((a) => (s.map.sea[a] ?? []).filter((b) => a < b).map((b) => [centers[a]!, centers[b]!] as const)) : []);
  const holding = $derived(new Map(s.fallen.map((f) => [f.at, f.falls ?? 0])));

  /** The bold line around each player's land: each side of a tile facing someone else's, drawn just inside it. */
  const borders = $derived.by(() => {
    const at = new Map(names.map((r) => [drawn.file.regions[r]!.tile.join(), r]));
    const sides: Point[] = [[1, -1], [2, 0], [1, 1], [-1, 1], [-2, 0], [-1, -1]];
    const out = new Map<Seat, string>();
    for (const r of names) {
      const seat = s.owner[r] ?? null;
      if (seat === null) continue;
      const [c, row] = drawn.file.regions[r]!.tile;
      const mid = centers[r]!;
      const inner = regions[r]!.outline.map(([x, y]): Point => [x + (mid[0] - x) * 0.045, y + (mid[1] - y) * 0.045]);
      const edge = sides.map(([dc, dr]) => {
        const n = at.get(`${c + dc},${row + dr}`);
        return n === undefined || s.owner[n] !== seat;
      });
      let d = "";
      for (let i = 0; i < 6; i++) {
        if (!edge[i]) continue;
        const j = (i + 1) % 6;
        // Run on to the tile's own corner where the line continues next door.
        const a = edge[(i + 5) % 6] ? inner[i]! : slide(regions[r]!.outline[i]!, regions[r]!.outline[j]!, mid);
        const b = edge[j] ? inner[j]! : slide(regions[r]!.outline[j]!, regions[r]!.outline[i]!, mid);
        d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      }
      out.set(seat, (out.get(seat) ?? "") + d);
    }
    return out;
  });
  /** A corner moved in from its side by the line's inset, without moving along it. */
  function slide(p: Point, q: Point, mid: Point): Point {
    const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
    const len = Math.hypot(dx, dy);
    let n: Point = [-dy / len, dx / len];
    if ((mid[0] - p[0]) * n[0] + (mid[1] - p[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return [p[0] + n[0] * 3.1, p[1] + n[1] * 3.1];
  }

  // ───────────── Pan and zoom ─────────────
  let box = $state<HTMLDivElement | null>(null);
  let width = $state(0);
  let height = $state(0);
  let k = $state(1);
  let tx = $state(0);
  let ty = $state(0);
  let moved = $state(false);
  const room = $derived({ x: insets.left ?? 0, y: insets.top ?? 0, w: Math.max(80, width - (insets.left ?? 0) - (insets.right ?? 0)), h: Math.max(80, height - (insets.top ?? 0) - (insets.bottom ?? 0)) });
  const least = $derived(Math.min((room.w - 20) / drawn.size.width, (room.h - 20) / drawn.size.height));
  export function fit() {
    k = least;
    tx = room.x + (room.w - drawn.size.width * k) / 2;
    ty = room.y + (room.h - drawn.size.height * k) / 2;
    moved = false;
  }
  /** Brings a region to the middle, close enough to read. */
  export function show(r: Region, zoom = Math.max(k, least * 1.7, 0.62)) {
    k = zoom;
    const [x, y] = centers[r]!;
    tx = room.x + room.w / 2 - x * k;
    ty = room.y + room.h / 2 - y * k;
    moved = true;
  }
  /** Where a region is on the screen, from the map's top left corner. */
  export const where = (r: Region): Point => [centers[r]![0] * k + tx, centers[r]![1] * k + ty];
  $effect(() => {
    void least;
    void room;
    if (!moved && width) fit();
  });
  function zoomAt(x: number, y: number, by: number) {
    const next = Math.min(2.4, Math.max(least, k * by));
    tx = x - ((x - tx) * next) / k;
    ty = y - ((y - ty) * next) / k;
    k = next;
    moved = next > least * 1.001;
    clamp();
  }
  function clamp() {
    const [w, h] = [drawn.size.width * k, drawn.size.height * k];
    tx = Math.min(room.x + room.w * 0.6, Math.max(room.x + room.w * 0.4 - w, tx));
    ty = Math.min(room.y + room.h * 0.6, Math.max(room.y + room.h * 0.4 - h, ty));
  }
  function wheel(e: WheelEvent) {
    e.preventDefault();
    const at = box!.getBoundingClientRect();
    zoomAt(e.clientX - at.left, e.clientY - at.top, Math.exp(-e.deltaY * 0.0015));
  }
  // Svelte's wheel handlers are passive, and zooming has to stop the page scrolling.
  function wheeling(node: HTMLElement) {
    node.addEventListener("wheel", wheel, { passive: false });
    return { destroy: () => node.removeEventListener("wheel", wheel) };
  }

  const fingers = new Map<number, Point>();
  let drag = $state<{ from: Region; at: Point } | null>(null);
  let pressed: Region | null = null;
  let start: Point = [0, 0];
  let travelled = false;
  const regionAt = (e: PointerEvent): Region | null => (document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-region]") as HTMLElement | null)?.dataset.region ?? null;
  const local = (e: PointerEvent): Point => {
    const r = box!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  function down(e: PointerEvent) {
    if (e.button !== 0 || (e.target as HTMLElement).closest(".zoom")) return;
    fingers.set(e.pointerId, local(e));
    start = local(e);
    travelled = false;
    pressed = regionAt(e);
  }
  function move(e: PointerEvent) {
    const was = fingers.get(e.pointerId);
    if (!was) return;
    const now = local(e);
    if (!travelled && Math.hypot(now[0] - start[0], now[1] - start[1]) < 6) return;
    if (!travelled) {
      travelled = true;
      box!.setPointerCapture(e.pointerId);
      if (e.pointerType === "mouse" && pressed && draggable?.(pressed)) drag = { from: pressed, at: now };
    }
    if (drag) drag.at = now;
    else if (fingers.size === 2) {
      const other = [...fingers].find(([id]) => id !== e.pointerId)![1];
      const ratio = Math.hypot(now[0] - other[0], now[1] - other[1]) / Math.max(1, Math.hypot(was[0] - other[0], was[1] - other[1]));
      zoomAt((now[0] + other[0]) / 2, (now[1] + other[1]) / 2, ratio);
    } else {
      tx += now[0] - was[0];
      ty += now[1] - was[1];
      moved = true;
      clamp();
    }
    fingers.set(e.pointerId, now);
  }
  function up(e: PointerEvent) {
    if (!fingers.delete(e.pointerId)) return;
    if (drag) {
      const to = regionAt(e);
      if (to && to !== drag.from) ondrag?.(drag.from, to);
      drag = null;
    } else if (!travelled && e.type === "pointerup") onselect?.(pressed);
  }

  // ───────────── Keyboard ─────────────
  let cursor = $state<Region | null>(null);
  const stop = $derived(cursor ?? selected ?? homes[0] ?? names[0]!);
  function key(e: KeyboardEvent, r: Region) {
    const way: Record<string, Point> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = way[e.key];
    if (d) {
      e.preventDefault();
      const [x, y] = centers[r]!;
      const near = [...(s.map.near[r] ?? [])]
        .map((n) => ({ n, v: ((centers[n]![0] - x) * d[0] + (centers[n]![1] - y) * d[1]) / Math.hypot(centers[n]![0] - x, centers[n]![1] - y) }))
        .sort((a, b) => b.v - a.v)[0];
      if (near && near.v > 0.3) {
        cursor = near.n;
        box!.querySelector<SVGGElement>(`[data-region="${near.n}"]`)?.focus({ preventScroll: true });
      }
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onselect?.(r);
    }
  }
  const spoken = (r: Region): string => {
    const seat = s.owner[r] ?? null;
    return [
      nameOf(s, r),
      seat === null ? (s.cities.includes(r) ? "city-state" : "neutral") : s.players[seat]!.name,
      seat !== null && s.cities.includes(r) ? "city" : "",
      `${troops[r] ?? s.troops[r] ?? 0} troops`,
      threats[r] ? `threatened by ${threats[r]}` : "",
      `borders ${(s.map.near[r] ?? []).map((n) => nameOf(s, n)).join(", ")}`,
    ].filter(Boolean).join(", ");
  };
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="map" class:dragging={!!drag} bind:this={box} bind:clientWidth={width} bind:clientHeight={height} use:wheeling onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}>
  <svg {width} {height} role="group" aria-label="Map">
    <defs>
      {#each s.players as _, seat}
        <marker id="tip-{seat}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10Z" style:fill={color(seat)} /></marker>
      {/each}
    </defs>
    <g transform="translate({tx} {ty}) scale({k})" class:far={k < 0.5}>
      {#each names as r (r)}
        {@const seat = s.owner[r] ?? null}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <g
          class="tile"
          class:owned={seat !== null}
          class:dim={(lit && !lit.has(r) && r !== selected) || (highlight !== null && seat !== highlight)}
          class:lit={lit?.has(r)}
          data-region={r}
          role="button"
          tabindex={onselect && r === stop ? 0 : -1}
          aria-label={spoken(r)}
          aria-pressed={r === selected}
          style:--c={color(seat)}
          onkeydown={(e) => key(e, r)}
          onpointerenter={() => onhover?.(r)}
          onpointerleave={() => onhover?.(null)}
        >
          <polygon points={points(regions[r]!.outline)} />
        </g>
      {/each}
      <g class="still">
        {#each drawn.mountains as m}
          <polygon class="mountain" points={points(m)} />
          <path class="peaks" transform="translate({m[0]![0]} {(m[0]![1] + m[3]![1]) / 2})" d="M-40 22L-14 -22L4 8L14 -8L36 22Z" />
        {/each}
        {#each crossings as [a, b]}<line class="crossing" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />{/each}
        {#each borders as [seat, d] (seat)}<path class="border" class:dim={highlight !== null && seat !== highlight} {d} style:--c={color(seat)} />{/each}
        {#if lit}{#each names.filter((r) => lit.has(r)) as r (r)}<polygon class="reach" points={points(regions[r]!.outline)} />{/each}{/if}
        {#if selected}<polygon class="selected" points={points(regions[selected]!.outline)} />{/if}
        {#if focus}<polygon class="selected focus" points={points(regions[focus]!.outline)} />{/if}

        {#each names as r (r)}
          {@const seat = s.owner[r] ?? null}
          {@const n = troops[r] ?? s.troops[r] ?? 0}
          {@const city = s.cities.includes(r)}
          <g class="mark" class:dim={(lit && !lit.has(r) && r !== selected) || (highlight !== null && seat !== highlight)} transform="translate({spots[r]![0]} {spots[r]![1]})" style:--c={color(seat)}>
            {#if marks.includes(r)}<circle class="recent" cx="-36" cy="-26" r="5" />{/if}
            {#if city || building.get(r) === "colony"}
              <g class="city" class:planned={!city} transform="translate(43 25) scale(1.25)">
                {#if s.players.some((p) => p.home === r) || homes.includes(r)}<circle class="ring" r="18" cy="-1" />{/if}
                <path d="M-10 9V-4L-5 -9L0 -4V9ZM0 9V-10H9V9Z" />
                {#if s.forts.includes(r) || building.get(r) === "fort"}<path class="wall" class:planned={!s.forts.includes(r)} d="M-16 15V3H-11V7H-6V3H-1V7H4V3H9V7H13V3H17V15Z" />{/if}
              </g>
            {/if}
            {#if numbers[r]}
              <path class="marker neutral" d={markerPath(null)} /><text class="troops neutral" y="8">{numbers[r]}</text>
            {:else if seat !== null || n > 0}
              <path class="marker" class:neutral={seat === null} class:none={seat !== null && n === 0} d={markerPath(look(seat))} />
              <text class="troops" class:neutral={seat === null} class:none={seat !== null && n === 0} y="8">{n}</text>
            {/if}
            {#if placed[r]}<g transform="translate(0 46)"><rect class="plus" x="-22" y="-13" width="44" height="25" rx="7" /><text class="placed" y="6">+{placed[r]}</text></g>{/if}
            {#if threats[r] && !placed[r]}
              <g class="threat" class:beats={threats[r]! > n} transform="translate(0 46)"><path d="M0 -15L17 14H-17Z" /><text y="10">{threats[r]}</text></g>
            {/if}
            {#if holding.has(r)}<g class="scope" transform="translate(42 -14)"><path d="M-12 2L8 -8L11 -2L-9 8ZM-3 4L-7 15M-1 3L4 15" /><text y="28">{holding.get(r)} of 2</text></g>{/if}
          </g>
        {/each}

        {#each [[drawnFaint, "faint"], [drawnOrders, ""], [drawnGhosts, "ghost"]] as [list, kind]}
          {#each list as typeof drawnOrders as a}
            <g class="arrow {a.kind} {kind}" style:--c={color(a.seat)}>
              <path class="halo" d={a.path} />
              <path class="line" d={a.path} marker-end="url(#tip-{a.seat})" />
            </g>
          {/each}
          {#each list as typeof drawnOrders as a}
            <g class="arrow {kind}" transform="translate({a.label[0]} {a.label[1]})" style:--c={color(a.seat)}>
              <rect class="tag" x={a.troops > 99 ? -20 : a.troops > 9 ? -15 : -11} y="-12" width={a.troops > 99 ? 40 : a.troops > 9 ? 30 : 22} height="24" rx="6" />
              <text class="count" y="7">{a.troops}</text>
            </g>
          {/each}
        {/each}
        {#each names as r (r)}<text class="name" class:dim={(lit && !lit.has(r) && r !== selected) || (highlight !== null && s.owner[r] !== highlight)} x={regions[r]!.nameX} y={spots[r]![1] - 36}>{nameOf(s, r)}</text>{/each}
      </g>
    </g>
    {#if drag}
      {@const a = where(drag.from)}
      <path class="pull" d="M{a[0]} {a[1]}L{drag.at[0]} {drag.at[1]}" style:--c={color(s.owner[drag.from])} marker-end="url(#tip-{s.owner[drag.from]})" />
    {/if}
  </svg>
  <div class="zoom" style:right="{(insets.right ?? 0) + 12}px" style:bottom="{(insets.bottom ?? 0) + 12}px">
    <button aria-label="Zoom in" onclick={() => zoomAt(width / 2, height / 2, 1.35)}>+</button>
    <button aria-label="Zoom out" onclick={() => zoomAt(width / 2, height / 2, 1 / 1.35)}>−</button>
    <button aria-label="Fit the map" onclick={fit}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2H6M10 2H14V6M14 10V14H10M6 14H2V10" /></svg></button>
  </div>
</div>

<style>
  .map { position: absolute; inset: 0; overflow: hidden; touch-action: none; user-select: none; -webkit-user-select: none; background: var(--track); cursor: grab; }
  .map.dragging { cursor: crosshair; }
  .map > svg { display: block; font-family: var(--font-body); }
  text { text-anchor: middle; font-variant-numeric: tabular-nums; pointer-events: none; }
  .still { pointer-events: none; }
  .tile { cursor: pointer; outline: none; }
  .tile polygon { fill: var(--region); stroke: var(--edge); stroke-width: 1.5; stroke-linejoin: round; transition: fill 0.25s; }
  .tile.owned polygon { fill: color-mix(in srgb, var(--c) 20%, var(--surface)); }
  .tile:hover polygon { filter: brightness(1.03); }
  .tile:focus-visible polygon { stroke: var(--accent); stroke-width: 5; }
  .tile.dim polygon { fill: color-mix(in srgb, var(--region) 70%, var(--track)); }
  .tile.owned.dim polygon { fill: color-mix(in srgb, var(--c) 8%, color-mix(in srgb, var(--region) 70%, var(--track))); }
  .dim.mark, .border.dim { opacity: 0.38; }
  .name.dim { opacity: 0.6; }
  .border { fill: none; stroke: var(--c); stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; }
  .reach { fill: none; stroke: var(--accent); stroke-width: 2; stroke-dasharray: 7 6; stroke-linejoin: round; }
  .selected { fill: none; stroke: var(--ink); stroke-width: 4; stroke-linejoin: round; }
  .focus { animation: beat 1s ease-in-out infinite; }
  @keyframes beat { 50% { stroke-opacity: 0.35; } }
  .mountain { fill: var(--edge); stroke: var(--edge); stroke-width: 1.5; stroke-linejoin: round; }
  .peaks { fill: var(--muted); }
  .crossing { stroke: var(--muted); stroke-width: 3; stroke-dasharray: 2 8; stroke-linecap: round; }
  .name { font-size: 19px; fill: var(--ink); stroke: var(--surface); stroke-width: 4; stroke-linejoin: round; paint-order: stroke; }
  .far .name { font-size: 24px; }
  .marker { fill: var(--c); }
  .marker.neutral { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; }
  .marker.none { fill: var(--surface); stroke: var(--c); stroke-width: 2.5; }
  .troops { font-size: 23px; font-weight: 600; fill: var(--surface); }
  .troops.neutral { fill: var(--ink); }
  .troops.none { fill: var(--c); }
  .plus { fill: var(--surface); stroke: var(--c); stroke-width: 1.5; stroke-dasharray: 4 3; }
  .placed { font-size: 18px; font-weight: 600; fill: var(--c); }
  .city path { fill: var(--c); stroke: var(--surface); stroke-width: 1; }
  .city .wall { fill: var(--ink); }
  .city .ring { fill: var(--surface); stroke: var(--c); stroke-width: 2.5; }
  .city.planned path, .city .wall.planned { fill: none; stroke: var(--c); stroke-width: 2; stroke-dasharray: 3 3; }
  .recent { fill: var(--accent); }
  .threat path { fill: var(--surface); stroke: var(--bad); stroke-width: 2; stroke-linejoin: round; }
  .threat text { font-size: 15px; font-weight: 600; fill: var(--bad); }
  .threat.beats path { fill: var(--bad); }
  .threat.beats text { fill: var(--surface); }
  .scope path { fill: none; stroke: var(--ink); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .scope text { font-size: 13px; font-weight: 600; fill: var(--ink); stroke: var(--surface); stroke-width: 3; paint-order: stroke; }
  .arrow path { fill: none; stroke-linecap: round; }
  .halo { stroke: var(--surface); stroke-width: 8; }
  .line { stroke: var(--c); stroke-width: 4; }
  .support .line { stroke-dasharray: 9 7; }
  .bombard .line { stroke-dasharray: 0.1 8; }
  .faint { opacity: 0.45; }
  .ghost .line { stroke-width: 3; stroke-opacity: 0.75; }
  .ghost .tag { stroke-dasharray: 3 3; }
  .tag { fill: var(--surface); stroke: var(--c); stroke-width: 1.5; }
  .count { font-size: 18px; font-weight: 600; fill: var(--ink); }
  .pull { fill: none; stroke: var(--c); stroke-width: 3; stroke-linecap: round; pointer-events: none; }
  .zoom { position: absolute; display: flex; flex-direction: column; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; background: var(--surface); }
  .zoom button { width: 34px; height: 34px; border: 0; background: none; color: var(--ink); font-size: 18px; line-height: 1; cursor: pointer; display: grid; place-items: center; }
  .zoom button + button { border-top: 1px solid var(--line); }
  .zoom button:hover { background: var(--region); }
  .zoom svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.6; }
  @media (pointer: coarse) { .zoom button { width: 44px; height: 44px; } .zoom button:not(:last-child) { display: none; } .zoom button + button { border-top: 0; } }
  @media (prefers-reduced-motion: reduce) { .tile polygon { transition: none; } .focus { animation: none; } }
</style>
