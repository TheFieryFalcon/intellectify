<script lang="ts">
  /**
   * What a player's level puts on their line-up card (docs/change-of-state.md §4.2), from Diamond up: a cut gem,
   * then metal, a sun, and a black hole. All flat shapes, moving once the card has landed.
   */
  let { tier }: { tier: string } = $props();
  const uid = Math.random().toString(36).slice(2, 8);
  const n = (count: number) => Array.from({ length: count }, (_, i) => i);
  const f = (x: number) => x.toFixed(1);
  const at = (r: number, turn: number, [sx, sy]: readonly number[]) => `${f(Math.sin(turn * 2 * Math.PI) * r * sx!)} ${f(-Math.cos(turn * 2 * Math.PI) * r * sy!)}`;

  /** Cuts, seen from above: how many sides, how long, and the rows of facets from the middle out. */
  const CUTS: Record<string, { sides: number; stretch: [number, number]; rows: [number, number, number] }> = {
    diamond: { sides: 8, stretch: [1, 1], rows: [52, 92, 132] },
    ruby: { sides: 6, stretch: [0.9, 1.1], rows: [58, 100, 138] },
    tanzanite: { sides: 12, stretch: [1, 1], rows: [44, 96, 142] },
  };
  const cut = $derived(CUTS[tier]);
  /** Each facet with its shade, 0 dark to 3 light, and where around the gem it is. */
  const facets = $derived.by(() => {
    if (!cut) return [];
    const { sides, stretch: s, rows: [a, b, c] } = cut;
    return n(sides).flatMap((i) => {
      const [now, mid, next, was] = [i / sides, (i + 0.5) / sides, (i + 1) / sides, (i - 0.5) / sides];
      return [
        { d: `M${at(a, now, s)}L${at(b, mid, s)}L${at(a, next, s)}Z`, shade: 2 + (i % 2), turn: mid },
        { d: `M${at(a, now, s)}L${at(b, was, s)}L${at(c, now, s)}L${at(b, mid, s)}Z`, shade: (i * 5) % 3, turn: now },
        { d: `M${at(b, mid, s)}L${at(c, now, s)}L${at(c, mid, s)}Z`, shade: 1 + ((i + 1) % 2), turn: (now + mid) / 2 },
        { d: `M${at(b, mid, s)}L${at(c, mid, s)}L${at(c, next, s)}Z`, shade: (i * 7 + 2) % 4, turn: (mid + next) / 2 },
      ];
    });
  });
  const table = $derived(cut ? `M${n(cut.sides).map((i) => at(cut.rows[0], i / cut.sides, cut.stretch)).join("L")}Z` : "");

  /** The top facet's lit half. */
  const half = $derived(cut ? `M${n(cut.sides / 2 + 1).map((i) => at(cut.rows[0], i / cut.sides, cut.stretch)).join("L")}Z` : "");

  /** Plates over the whole card, and how far each is from the middle. */
  const SIDE = 27;
  const plates = n(13).flatMap((row) => n(9).map((col) => {
    const [x, y] = [(col - 4 + (row % 2) / 2) * SIDE * Math.sqrt(3), (row - 6) * SIDE * 1.5];
    return { x, y, far: Math.hypot(x, y), shade: (row * 5 + col * 3) % 4 };
  }));
  const plate = `M${n(6).map((i) => at(SIDE - 1.6, i / 6, [1, 1])).join("L")}Z`;
  const stars = n(70).map((i) => ({ turn: (i * 0.618) % 1, r: 70 + ((i * 89) % 240), s: 0.8 + ((i * 31) % 10) / 7, d: ((i * 47) % 100) / 100 }));
  /** From white hot outward. */
  const SPECTRUM = ["#ffffff", "#fff3c4", "#ffe14f", "#ffb04f", "#ff7a6a", "#ff4fa8", "#f04fe0", "#b14dff", "#7c5aff", "#5a7dff", "#3ab4ff", "#3ad8ff", "#3affd0", "#59ffa0"];
</script>

<div class="art {tier}" aria-hidden="true">
  {#if cut}
    <svg class="middle" viewBox="-150 -150 300 300">
      <g class="beams">{#each n(cut.sides) as i}<path d="M{at(90, (i - 0.1) / cut.sides, [1, 1])}L{at(520, (i - 0.22) / cut.sides, [1, 1])}L{at(520, (i + 0.22) / cut.sides, [1, 1])}L{at(90, (i + 0.1) / cut.sides, [1, 1])}Z" />{/each}</g>
      {#each facets as x}<g class="facet" style="--turn: {x.turn}; --out: {at(70, x.turn, [1, 1]).split(' ').map((v) => `${v}px`).join(' ')}"><path class="s{x.shade}" d={x.d} /><path class="glint" d={x.d} /></g>{/each}
      <g class="facet table"><path class="s2" d={table} /><path class="lit" d={half} /></g>
      {#if tier === "tanzanite"}{#each [[-112, -118, 1], [124, -84, 0.7], [102, 122, 0.9], [-128, 84, 0.6]] as [x, y, s], i}<path class="star" style="--d: {i * 0.7}s; translate: {x}px {y}px; --s: {s}" d="M0 -26L4 -4L26 0L4 4L0 26L-4 4L-26 0L-4 -4Z" />{/each}{/if}
    </svg>
  {:else if tier === "vibranium"}
    <svg class="all" viewBox="-150 -230 300 460" preserveAspectRatio="xMidYMid slice">
      {#each plates as p}<g transform="translate({f(p.x)} {f(p.y)})"><path class="plate p{p.shade}" style="--far: {f(p.far / 300)}" d={plate} /><path class="bevel" d="M{at(SIDE - 1.6, 4 / 6, [1, 1])}L{at(SIDE - 1.6, 5 / 6, [1, 1])}L{at(SIDE - 1.6, 0, [1, 1])}L{at(SIDE - 1.6, 1 / 6, [1, 1])}Z" /></g>{/each}
    </svg>
  {:else if tier === "solarium"}
    <svg class="horizon" viewBox="-150 -300 300 300">
      <g class="rise">
        <g class="rays">{#each n(18) as i}<path d="M0 0L{at(900, (i - 0.25) / 18, [1, 1])}L{at(900, (i + 0.25) / 18, [1, 1])}Z" />{/each}</g>
        {#each [172, 146, 122, 98] as r, i}<circle class="band b{i}" {r} style="--i: {i}" />{/each}
      </g>
    </svg>
  {:else if tier === "antimatter"}
    <svg class="middle" viewBox="-150 -150 300 300">
      <defs><clipPath id="near{uid}"><rect x="-500" y="0" width="1000" height="500" /></clipPath></defs>
      {#each stars as x}<g transform="rotate({f(x.turn * 360)})"><circle class="speck" cx="0" cy={-x.r} r={x.s} style="--d: {-x.d * 9}s" /></g>{/each}
      <g class="hole">
        {#each [0, 1] as near}
          {#if near}<circle class="halo" r="71" /><circle class="void" r="66" />{/if}
          <g transform="rotate(-16)"><g clip-path={near ? `url(#near${uid})` : undefined}>{#each n(14) as i}<ellipse class="disc" rx={86 + i * 9} ry={17 + i * 2.5} style="stroke: {SPECTRUM[i]}; --dash: {60 + ((i * 37) % 90)}; --speed: {5 + i * 0.9}s" />{/each}</g></g>
        {/each}
      </g>
    </svg>
  {/if}
</div>

<style>
  .art { position: absolute; z-index: -1; inset: 0 0 var(--foot); overflow: hidden; }
  svg { position: absolute; overflow: visible; }
  .middle { inset: 6% 0 calc(6% + 40px); width: 100%; height: calc(88% - 40px); }
  .all { inset: 0; width: 100%; height: 100%; }
  .horizon { left: 0; bottom: 0; width: 100%; }

  /* Gems: four flat shades, pieces flying in to make the cut, then light going around it. */
  .diamond { --s0: #1d6f97; --s1: #4fb0d6; --s2: #96dcf2; --s3: #e6faff; }
  .ruby { --s0: #5f0822; --s1: #a3123f; --s2: #dd3466; --s3: #ff86a6; }
  .tanzanite { --s0: #211763; --s1: #453bb0; --s2: #7a6ff0; --s3: #bcb6ff; }
  .s0 { fill: var(--s0); } .s1 { fill: var(--s1); } .s2 { fill: var(--s2); } .s3 { fill: var(--s3); }
  .glint { fill: #fff; opacity: 0; animation: glint 4.5s linear calc(var(--land) + 900ms + var(--turn) * 4.5s) infinite; }
  @keyframes glint { 0%, 14%, 100% { opacity: 0; } 5% { opacity: 0.9; } }
  .beams { transform-origin: 0 0; animation: turn 60s linear infinite; }
  .beams path { fill: var(--c); opacity: 0.16; }
  .lit { fill: var(--s3); opacity: 0.55; }
  .star { fill: #fff; scale: 0; animation: star 2.8s ease-in-out calc(var(--land) + 1s + var(--d)) infinite; }
  @keyframes star { 0%, 60%, 100% { scale: 0; } 30% { scale: var(--s); } }

  /* Metal: a ripple runs out through the plates. */
  .p0 { --p: #37324f; } .p1 { --p: #413b5e; } .p2 { --p: #2e2a43; } .p3 { --p: #4a4469; }
  .bevel { fill: #fff; opacity: 0.07; }
  .plate { fill: var(--p); animation: ripple 3.6s ease-in-out calc(var(--land) + var(--far) * 2.4s) infinite; }
  @keyframes ripple { 0%, 62%, 100% { fill: var(--p); scale: 1; } 12% { fill: #efecff; scale: 0.86; } 26% { fill: #958ec6; } 42% { fill: #5f588a; } }

  .rays { transform-origin: 0 0; animation: turn 90s linear infinite; }
  .rays path { fill: #7a3a00; }
  .b0 { fill: #b85a00; } .b1 { fill: #e58a0c; } .b2 { fill: #f9b938; } .b3 { fill: #fff0b8; }
  .band { animation: swell 5s ease-in-out calc(var(--i) * -0.5s) infinite; }
  @keyframes swell { 50% { scale: 1.045; } }

  /* Light going round a hole that nothing leaves, and stars falling in. */
  .void { fill: #000; }
  .halo { fill: none; stroke: #fff; stroke-width: 2.5; }
  .disc { fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-dasharray: var(--dash) 7; animation: flow var(--speed) linear infinite; }
  @keyframes flow { to { stroke-dashoffset: calc(-10 * (var(--dash) + 7)); } }
  .speck { fill: #fff; animation: fall 9s linear var(--d) infinite; transform-origin: 0 0; }
  @keyframes fall { 0% { scale: 1.5; rotate: 0deg; opacity: 0; } 20% { opacity: 0.9; } 90% { opacity: 0.9; } 100% { scale: 0.2; rotate: 140deg; opacity: 0; } }
  @keyframes turn { to { rotate: 360deg; } }

  /* Coming in, once the card is there. */
  :global(.enter) .facet { animation: join 0.9s cubic-bezier(0.2, 0.9, 0.25, 1) calc(var(--land) - 150ms + var(--turn, 0) * 350ms) both; }
  @keyframes join { from { translate: var(--out, 0 0); rotate: 50deg; opacity: 0; } }
  :global(.enter) .rise { animation: rise 1.5s cubic-bezier(0.15, 0.8, 0.3, 1) var(--land) both; }
  @keyframes rise { from { translate: 0 190px; } }
  :global(.enter) .hole { animation: open 1.3s cubic-bezier(0.2, 1.3, 0.35, 1) var(--land) both; transform-origin: 0 0; }
  @keyframes open { from { scale: 0; rotate: -120deg; } }
  @media (prefers-reduced-motion: reduce) {
    .art :global(*) { animation: none !important; }
    .star { scale: var(--s); }
    .speck { opacity: 0.8; }
  }
</style>
