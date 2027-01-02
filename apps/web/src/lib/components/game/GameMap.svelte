<script lang="ts">
  /**
   * The map in play (docs/change-of-state.md §5, §7.2): pan, zoom, select, and drag an order from one region to
   * another. What's on it comes in as props, so the board, the starts, and the replay share it.
   */
  import { nameOf, type GameState, type Order, type Region, type Seat } from "@intellectify/game";
  import type { DrawnMap } from "$lib/game/maps";
  import ArrowTip from "./ArrowTip.svelte";
  import MapArrow from "./MapArrow.svelte";
  import MapMark from "./MapMark.svelte";
  import { arrowAt, arrows, crossing, GAP, lookColor, nameSize, PEAKS, tile, type Point, written } from "./mapParts";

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
    lit = null,
    selected = null,
    focus = null,
    highlight = null,
    sea = false,
    homes = [],
    draggable = null,
    ongrab,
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
    /** Regions an order can reach; the rest fade. */
    lit?: Set<Region> | null;
    selected?: Region | null;
    /** The region a replay is showing. */
    focus?: Region | null;
    highlight?: Seat | null;
    sea?: boolean;
    homes?: Region[];
    draggable?: ((r: Region) => boolean) | null;
    /** A drag has started from a region of yours, so what it can reach should light up. */
    ongrab?: (from: Region) => void;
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
  const count = (r: Region): number => troops[r] ?? s.troops[r] ?? 0;
  const isHome = (r: Region): boolean => s.players.some((p) => p.home === r) || homes.includes(r);
  const threatened = (r: Region): boolean => (threats[r] ?? 0) > count(r) + (placed[r] ?? 0);
  /** Out of this order's reach, or not the player being pointed at. */
  const faded = (r: Region): boolean => (!!lit && !lit.has(r) && r !== selected) || (highlight !== null && (s.owner[r] ?? null) !== highlight);
  const building = $derived(new Map(Object.values(orders).flatMap((l) => l ?? []).flatMap((o) => (o.kind === "fort" || o.kind === "colony" ? [[o.at, o.kind] as const] : []))));
  const solid = $derived([...Object.values(drawn.regions).map((r) => r.outline), ...drawn.mountains]);
  const crossings = $derived(sea ? names.flatMap((a) => (s.map.sea[a] ?? []).filter((b) => a < b).map((b) => crossing(drawn.regions[a]!.outline, drawn.regions[b]!.outline, solid))) : []);
  const holding = $derived(new Map(s.fallen.map((f) => [f.at, f.falls ?? 0])));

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
  let drag = $state<{ from: Region; to: Region | null } | null>(null);
  /** The arrow being dragged, whole, from one region to the next. */
  const pulled = $derived.by((): Partial<Record<Seat, Order[]>> => (drag?.to ? { [s.owner[drag.from]!]: [{ kind: "move", from: drag.from, to: drag.to, troops: count(drag.from) || 1 }] } : {}));
  const boxes = $derived(Object.fromEntries(names.map((r) => [r, written({ name: nameOf(s, r), size: nameSize(nameOf(s, r), least), n: count(r), city: s.cities.includes(r) || building.get(r) === "colony", home: isHome(r), threat: threatened(r), placed: !!placed[r] })])));
  const FAINT = 2;
  const drawnArrows = $derived(arrows([orders, ghosts, faint, pulled], spots, boxes));
  /** Where the pointer is on the map, while it isn't pressed. */
  let pointer = $state.raw<Point | null>(null);
  const pointed = $derived(arrowAt(drawnArrows, pointer));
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
    const now = local(e);
    pointer = was || e.pointerType !== "mouse" || (e.target as HTMLElement).closest(".zoom") ? null : [(now[0] - tx) / k, (now[1] - ty) / k];
    if (!was) return;
    if (!travelled && Math.hypot(now[0] - start[0], now[1] - start[1]) < 6) return;
    if (!travelled) {
      travelled = true;
      box!.setPointerCapture(e.pointerId);
      if (e.pointerType === "mouse" && pressed && draggable?.(pressed)) {
        drag = { from: pressed, to: null };
        ongrab?.(pressed);
      }
    }
    if (drag) {
      // The arrow snaps to the region under the pointer, if it can go there.
      const over = regionAt(e);
      drag.to = over && lit?.has(over) ? over : null;
    }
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
      if (drag.to && e.type === "pointerup") ondrag?.(drag.from, drag.to);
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
      const near = [...(s.map.near[r] ?? []), ...(s.map.sea[r] ?? [])]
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
      s.map.sea[r]?.length ? `by sea ${s.map.sea[r]!.map((n) => nameOf(s, n)).join(", ")}` : "",
    ].filter(Boolean).join(", ");
  };
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="map" class:dragging={!!drag} bind:this={box} bind:clientWidth={width} bind:clientHeight={height} use:wheeling onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} onpointerleave={() => (pointer = null)}>
  <svg {width} {height} role="group" aria-label="Map">
    <g transform="translate({tx} {ty}) scale({k})">
      {#each names as r (r)}
        {@const seat = s.owner[r] ?? null}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <g
          class="tile"
          class:owned={seat !== null}
          class:dim={faded(r)}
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
          <polygon class="hit" points={tile(regions[r]!.outline, 0)} />
          <polygon class="face" points={tile(regions[r]!.outline)} />
          <polygon class="ring" class:on={r === selected || r === drag?.to} class:focus={r === focus} points={tile(regions[r]!.outline, GAP + 2.5)} />
        </g>
      {/each}
      <g class="still">
        {#each drawn.mountains as m}
          <path class="peaks" transform="translate({m[0]![0]} {(m[0]![1] + m[3]![1]) / 2})" d={PEAKS} />
        {/each}
        {#each crossings as [a, b]}<line class="crossing" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />{/each}
        {#each names as r (r)}
          {@const n = count(r)}
          <g transform="translate({spots[r]![0]} {spots[r]![1]})">
            <MapMark
              name={k < 0.35 ? null : nameOf(s, r)}
              size={nameSize(nameOf(s, r), least)}
              {n}
              look={look(s.owner[r] ?? null)}
              city={s.cities.includes(r)}
              home={isHome(r)}
              fort={s.forts.includes(r)}
              planned={building.get(r) ?? null}
              placed={placed[r] ?? 0}
              threat={threatened(r) ? threats[r] : 0}
              falls={holding.get(r) ?? null}
              dim={faded(r)}
            />
          </g>
        {/each}
        {#each drawnArrows.filter((a) => a.set === FAINT) as arrow}<MapArrow {arrow} color={color(arrow.seat)} faint />{/each}
        {#each drawnArrows.filter((a) => a.set !== FAINT) as arrow}<MapArrow {arrow} color={color(arrow.seat)} />{/each}
        {#if pointed}<ArrowTip arrow={pointed} scale={1 / k} />{/if}
      </g>
    </g>
  </svg>
  <div class="zoom" style:right="{(insets.right ?? 0) + 12}px" style:bottom="{insets.bottom ?? 0}px">
    <button aria-label="Zoom in" onclick={() => zoomAt(width / 2, height / 2, 1.35)}>+</button>
    <button aria-label="Zoom out" onclick={() => zoomAt(width / 2, height / 2, 1 / 1.35)}>−</button>
    <button aria-label="Fit the map" onclick={fit}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2H6M10 2H14V6M14 10V14H10M6 14H2V10" /></svg></button>
  </div>
</div>

<style>
  .map { position: absolute; inset: 0; overflow: hidden; touch-action: none; user-select: none; -webkit-user-select: none; background: var(--bg); cursor: grab; }
  .map.dragging { cursor: crosshair; }
  .map > svg { display: block; font-family: var(--font-body); }
  .still { pointer-events: none; }
  .tile { cursor: pointer; outline: none; }
  .hit { fill: transparent; }
  .face { fill: var(--region); transition: fill 0.2s; }
  .owned .face { fill: var(--c); }
  .lit:not(.owned) .face { fill: var(--region-lit); }
  .dim .face { fill: color-mix(in srgb, var(--region) 50%, var(--bg)); }
  .owned.dim .face { fill: color-mix(in srgb, var(--c) 26%, var(--bg)); }
  /* Inside the tile's own edge, so it never covers a neighbor. */
  .ring { fill: none; stroke: none; stroke-width: 5; }
  .tile:hover .ring, .ring.on, .ring.focus, .tile:focus-visible .ring { stroke: var(--ink); }
  .tile:not(:focus-visible):hover .ring:not(.on, .focus) { stroke-opacity: 0.45; }
  .dragging .tile:hover .ring:not(.on) { stroke: none; }
  .focus { animation: beat 1s ease-in-out infinite; }
  @keyframes beat { 50% { stroke-opacity: 0.3; } }
  .peaks { fill: var(--region-lit); }
  .crossing { stroke: var(--muted); stroke-width: 3; stroke-dasharray: 0.1 9; stroke-linecap: round; }
  .zoom { position: absolute; display: flex; }
  .zoom button { width: 32px; height: 32px; border: 0; background: none; color: var(--muted); font-size: 24px; line-height: 1; cursor: pointer; display: grid; place-items: center; }
  .zoom button:hover { color: var(--ink); }
  .zoom svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.5; }
  @media (pointer: coarse) { .zoom button { width: 44px; height: 44px; } .zoom button:not(:last-child) { display: none; } }
  @media (prefers-reduced-motion: reduce) { .face { transition: none; } .focus { animation: none; } }
</style>
