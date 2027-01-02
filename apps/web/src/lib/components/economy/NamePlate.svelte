<script lang="ts">
  /**
   * The student's name in its era frame (SPEC §13.7) with its ornament (§13.6): on the profile hero, its live
   * preview, and the samples in the profile editor. `heading` makes it the page's h1.
   */
  import { styleOf } from "$lib/economy.svelte";

  let { name, frame = null, ornament = null, heading = false, size = 28 }: { name: string; frame?: string | null; ornament?: string | null; heading?: boolean; size?: number } = $props();
  // Rank-into-Rank's Edge, or a colored style.
  const orn = $derived(styleOf(ornament));
  const ornClass = $derived(!ornament ? "" : ornament === "edge" ? "orn-edge" : orn ? `orn-${orn.kind} m-${orn.motion ?? "none"}` : "");
  const ornVars = $derived(orn?.colors ? `--o0:${orn.colors[0]};--o1:${orn.colors[1] ?? orn.colors[0]};--og:${orn.colors.join(", ")}` : "");
</script>

<span class="plate-box {frame ?? ''}" style="--size:{size}px">
  <svelte:element this={heading ? "h1" : "span"} class="name {ornClass}" style={ornVars}>{name}</svelte:element>
</span>

<style>
  .plate-box { display: inline-flex; max-width: 100%; background: var(--surface); padding: calc(var(--size) * 0.28) calc(var(--size) * 0.57); border-radius: 10px; border: 1px solid var(--line); box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08); }
  .name { margin: 0; font-family: var(--font-display); font-weight: 600; line-height: 1.2; font-size: var(--size); position: relative; min-width: 0; overflow-wrap: break-word; }
  /* Era frames (SPEC §13.7): from completed sets only. */
  .frame-antiquity { border: 3px double #7a5c3a; background: #f3ead2; color: #3a2817; }
  .frame-golden-age { border: 2px solid #c9a227; box-shadow: inset 0 0 0 3px #26457a, 0 4px 14px rgba(0, 0, 0, 0.1); background: #f6eed9; color: #28203c; }
  .frame-renaissance { border: 1px solid #5a4a3a; outline: 1px solid #5a4a3a; outline-offset: 3px; background: #f4efe3; color: #2b2622; }
  .frame-enlightenment { border-top: 4px double #444; border-bottom: 4px double #444; border-radius: 0; background: #f8f4eb; color: #1c1c1c; }
  .frame-steam-age { border: 3px solid #b5893c; background: linear-gradient(#fbf3e1, #efe3c6); color: #2b2925; box-shadow: inset 0 0 0 1px #7f5e25; }
  .frame-machine-age { border: 2px solid #cfe0f7; background: #1f3f6e; color: #eef4ff; }
  .frame-space-age { border: 1px solid #6b7aa6; background: radial-gradient(circle at 30% 20%, #20264a, #0b0e1c); color: #f3f5ff; }
  /* Edge (Rank-into-Rank): a hairline of light runs and flickers along the name's edge. */
  .orn-edge { background: linear-gradient(100deg, currentColor 40%, color-mix(in srgb, var(--accent) 70%, white) 47%, #fff 50%, color-mix(in srgb, var(--accent) 70%, white) 53%, currentColor 60%) 0 0 / 260% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 0.7px var(--accent)); animation: edge 3.6s linear infinite; }
  @keyframes edge { from { background-position: 130% 0; } 70% { filter: drop-shadow(0 0 0.7px var(--accent)); } 73% { filter: drop-shadow(0 0 2.5px var(--accent)); } 76% { filter: drop-shadow(0 0 0.7px var(--accent)); } to { background-position: -130% 0; } }
  /* Colored ornaments (Axiom unlocks). */
  .orn-gradient { background: linear-gradient(90deg, var(--og)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .orn-shimmer { background: linear-gradient(90deg, var(--og), var(--o0)) 0 0 / 200% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: orn-shimmer 5s linear infinite; }
  .orn-glow { text-shadow: 0 0 6px var(--o0), 0 0 14px color-mix(in srgb, var(--o0) 60%, transparent); }
  .orn-glow.m-twinkle { animation: twinkle 3s ease-in-out infinite; }
  @keyframes orn-shimmer { to { background-position: -200% 0; } }
  @keyframes twinkle { 50% { text-shadow: 0 0 2px var(--o0), 0 0 6px color-mix(in srgb, var(--o0) 40%, transparent); } }
  @media (prefers-reduced-motion: reduce) { .name { animation: none !important; } }
</style>
