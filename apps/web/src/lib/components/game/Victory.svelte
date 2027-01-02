<script lang="ts">
  /** Who won and how, full screen, with their victory effect (docs/change-of-state.md §10.3). */
  import type { WinKind } from "@intellectify/game";
  import { listed, type Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import { lookColor } from "./mapParts";
  let { winners, how, onclose }: { winners: Person[]; how: WinKind; onclose: () => void } = $props();
  const HOW: Record<WinKind, string> = { science: "By the Scientific Revolution", fallen: "By holding a fallen science city", outright: "Outright", score: "On points", last: "Last one standing" };
</script>

<div class="victory" style:--c={lookColor(winners[0]!.look)}>
  <div class="rings" aria-hidden="true">{#each [0, 1, 2, 3, 4] as i}<i style:--i={i}></i>{/each}</div>
  <div class="who">
    <div class="faces">{#each winners as w (w.uid)}<Avatar name={w.name} tier={w.level.tier.key} look={w.look} size={150} />{/each}</div>
    <h1>{listed(winners.map((w) => w.name))} {winners.length > 1 ? "win" : "wins"}</h1>
    <p>{HOW[how]}</p>
    <!-- svelte-ignore a11y_autofocus -->
    <button class="btn primary" autofocus onclick={onclose}>See the result</button>
  </div>
</div>

<style>
  .victory { position: absolute; inset: 0; z-index: 10; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 12%, var(--bg)); overflow: hidden; }
  .rings { position: absolute; inset: 0; display: grid; place-items: center; }
  i { grid-area: 1 / 1; width: 200px; height: 200px; border-radius: 50%; border: 3px solid var(--c); transform: scale(calc(1.5 + var(--i) * 1.15)); opacity: calc(0.6 - var(--i) * 0.11); animation: out 2.6s cubic-bezier(0.1, 0.7, 0.3, 1) calc(var(--i) * 110ms) backwards; }
  @keyframes out { from { transform: scale(0.3); opacity: 0; } }
  .who { position: relative; text-align: center; }
  .faces { display: flex; justify-content: center; gap: 14px; }
  h1 { font-size: 54px; margin: 18px 0 2px; }
  p { font-size: 20px; margin: 0 0 26px; }
  @media (prefers-reduced-motion: reduce) { i { animation: none; } }
</style>
