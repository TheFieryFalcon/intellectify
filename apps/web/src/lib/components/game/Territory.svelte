<script lang="ts">
  /** Cities by player over the game, with the turns a home city fell or an alliance broke (docs/change-of-state.md §10.3). */
  import { season } from "@intellectify/game";
  import { landmarks, territory } from "$lib/game/record";
  import type { Person, TurnLog } from "$lib/game/view";
  import Marker from "./Marker.svelte";
  import { lookColor, markerPath } from "./mapParts";

  let { log, people, shown, onpick }: {
    log: TurnLog[];
    people: Person[];
    /** Turns played by the board on show, and choosing another. */
    shown: number;
    onpick: (turns: number) => void;
  } = $props();
  let at = $state<number | null>(null);
  const counts = $derived(territory(log));
  const marks = $derived(landmarks(log));
  let width = $state(600);
  const H = 230;
  const pad = { l: 26, r: 62, t: 20, b: 26 };
  const top = $derived(Math.max(2, ...counts.flat()));
  const x = $derived((i: number) => pad.l + ((width - pad.l - pad.r) * i) / Math.max(1, counts.length - 1));
  // Level players run side by side instead of on top of each other.
  const y = $derived((n: number, q: number) => H - pad.b - ((H - pad.t - pad.b) * n) / top + (q - (people.length - 1) / 2) * 2.6);
  const line = (q: number) => counts.map((c, i) => (i ? `H${x(i).toFixed(1)}V${y(c[q]!, q).toFixed(1)}` : `M${x(0)} ${y(c[q]!, q).toFixed(1)}`)).join("");
  /** Names at the line ends, pushed apart where they'd overlap. */
  const ends = $derived.by(() => {
    const l = people.map((p, q) => ({ p, q, y: y(counts.at(-1)![q]!, q) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < l.length; i++) l[i]!.y = Math.max(l[i]!.y, l[i - 1]!.y + 16);
    const over = l.at(-1)!.y - (H - pad.b);
    if (over > 0) for (let i = l.length - 1; i >= 0; i--) l[i]!.y = Math.min(l[i]!.y, H - pad.b - (l.length - 1 - i) * 16);
    return l;
  });
  const ticks = $derived(Array.from({ length: top + 1 }, (_, i) => i).filter((i) => i % (top > 6 ? 2 : 1) === 0));
  function point(e: PointerEvent) {
    const r = (e.currentTarget as Element).getBoundingClientRect();
    at = Math.max(0, Math.min(counts.length - 1, Math.round(((e.clientX - r.left - pad.l) / (width - pad.l - pad.r)) * (counts.length - 1))));
  }
  const when = (i: number) => (i === 0 ? "Start" : season(i - 1));
</script>

<!-- The slider under the map does the same from the keyboard. -->
<div class="chart" bind:clientWidth={width}>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
  <svg {width} height={H} role="img" aria-label="Cities by player over the turns" onpointermove={point} onpointerleave={() => (at = null)} onclick={() => at !== null && onpick(at)}>
    {#each ticks as t}<line class="grid" x1={pad.l} x2={width - pad.r} y1={y(t, (people.length - 1) / 2)} y2={y(t, (people.length - 1) / 2)} /><text class="tick" x={pad.l - 8} y={y(t, (people.length - 1) / 2) + 4} text-anchor="end">{t}</text>{/each}
    {#each counts as _, i}{#if i % 8 === 1}<text class="tick" x={x(i)} y={H - 7} text-anchor="middle">{season(i - 1).replace(/ (Spring|Fall)/, "")}</text>{/if}{/each}
    {#each marks as m}<path class="mark" d="M{x(m.turn + 1)} {pad.t - 12}l5 5l-5 5l-5 -5Z"><title>{season(m.turn)}: {m.text}</title></path><line class="drop" x1={x(m.turn + 1)} x2={x(m.turn + 1)} y1={pad.t - 2} y2={H - pad.b} />{/each}
    {#each people as p, q}<path class="line" d={line(q)} style:stroke={lookColor(p.look)} />{/each}
    {#each ends as e}<g transform="translate({width - pad.r + 12} {e.y})"><path transform="scale(0.2)" d={markerPath(e.p.look)} style:fill={lookColor(e.p.look)} /><text class="end" x="10" y="4">{e.p.name}</text></g>{/each}
    <line class="now" x1={x(shown)} x2={x(shown)} y1={pad.t} y2={H - pad.b} />
    {#if at !== null}<line class="cross" x1={x(at)} x2={x(at)} y1={pad.t} y2={H - pad.b} />{/if}
  </svg>
  {#if at !== null}
    <div class="tip popup" style={x(at) < width / 2 ? `left: ${x(at) + 12}px` : `right: ${width - x(at) + 12}px`}>
      <b>{when(at)}</b>
      {#each people.map((p, q) => ({ p, n: counts[at!]![q]! })).sort((a, b) => b.n - a.n) as r}<span><Marker look={r.p.look} size={11} />{r.p.name}<i>{r.n}</i></span>{/each}
      {#each marks.filter((m) => m.turn + 1 === at) as m}<em>{m.text}</em>{/each}
    </div>
  {/if}
</div>

<style>
  .chart { position: relative; }
  svg { display: block; touch-action: pan-y; cursor: pointer; }
  .grid { stroke: var(--line); }
  .tick { font-size: 13px; fill: var(--muted); }
  .line { fill: none; stroke-width: 5; stroke-linejoin: round; }
  .end { font-size: 13px; font-weight: 600; fill: var(--ink); }
  .mark { fill: var(--ink); }
  .drop { stroke: var(--edge); stroke-dasharray: 2 4; }
  .now { stroke: var(--ink); stroke-width: 2; }
  .cross { stroke: var(--ink); stroke-opacity: 0.5; }
  .tip { outline-width: 1px !important; position: absolute; top: 18px; display: grid; gap: 2px; padding: 8px 11px; min-width: 110px; max-width: 220px; font-size: 13px; pointer-events: none; }
  .tip span { display: flex; align-items: center; gap: 5px; }
  .tip i { margin-left: auto; font-style: normal; font-weight: 600; font-variant-numeric: tabular-nums; }
  .tip em { font-style: normal; color: var(--muted); }
</style>
