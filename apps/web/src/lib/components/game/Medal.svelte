<script lang="ts">
  /** The struck rim around a picture on a line-up card, from Gold up (docs/change-of-state.md §4.2). */
  import type { Snippet } from "svelte";
  let { tier, children }: { tier: string; children: Snippet } = $props();
  const TEETH = 36;
  const teeth = `M${Array.from({ length: TEETH * 2 }, (_, i) => {
    const a = (i / TEETH) * Math.PI;
    const r = i % 2 ? 62 : 68;
    return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }).join("L")}Z`;
</script>

<span class="medal {tier}">
  <svg viewBox="-70 -70 140 140" aria-hidden="true"><path d={teeth} /><circle r="57" /></svg>
  {@render children()}
</span>

<style>
  .medal { position: relative; display: inline-grid; place-items: center; width: 140px; height: 140px; margin-left: -18px; --m: var(--lvl-gold); --line: #1119; }
  svg { position: absolute; inset: 0; animation: turn 40s linear infinite; }
  path { fill: var(--m); stroke: var(--bg); stroke-width: 2; }
  circle { fill: none; stroke: var(--line); stroke-width: 1.5; stroke-dasharray: 2 4; }
  .gold { --m: #e9b93a; }
  .platinum { --m: #cfe3e6; }
  .diamond { --m: #96dcf2; }
  .ruby { --m: #dd3466; }
  .tanzanite { --m: #7a6ff0; }
  .vibranium { --m: #b4aee0; }
  .solarium { --m: #f9b938; }
  .antimatter { --m: #fff; }
  .antimatter path { fill: #000; stroke: #fff; }
  .antimatter circle { stroke: #fff; }
  .medal :global(.avatar) { position: relative; }
  @keyframes turn { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { svg { animation: none; } }
</style>
