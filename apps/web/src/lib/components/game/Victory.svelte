<script lang="ts">
  import "./game.css";
  /** Who won and how, full screen, with their victory effect (docs/change-of-state.md §10.3). */
  import type { WinKind } from "@intellectify/game";
  import { listed, type Person } from "$lib/game/view";
  import { lookColor } from "./mapParts";
  let { winners, how, onclose }: { winners: Person[]; how: WinKind; onclose: () => void } = $props();
  const HOW: Record<WinKind, string> = { science: "By the Scientific Revolution", fallen: "By holding a fallen science city", outright: "Outright", score: "On points", last: "Last one standing" };
</script>

<div class="victory plain" style:--c={lookColor(winners[0]!.look)}>
    <h1>{listed(winners.map((w) => w.name))} {winners.length > 1 ? "win" : "wins"}</h1>
    <p>{HOW[how]}</p>
    <!-- svelte-ignore a11y_autofocus -->
    <button class="btn" autofocus onclick={onclose}>Result</button>
</div>

<style>
  .victory { position: absolute; inset: 0; z-index: 10; display: grid; align-content: end; padding: 48px 56px; background: var(--c); color: var(--bg); animation: rise 0.7s cubic-bezier(0.2, 0.8, 0.25, 1); }
  @keyframes rise { from { clip-path: inset(100% 0 0); } to { clip-path: inset(0); } }
  h1 { font-size: clamp(56px, 11vw, 150px); line-height: 1; letter-spacing: -0.04em; margin: 0 0 12px -0.05em; }
  p { font-size: 22px; margin: 0 0 32px; }
  .victory .btn { justify-self: start; color: inherit; font-size: 16px; text-decoration-color: currentColor; }
  .btn:focus-visible { outline-color: currentColor; }
  @media (prefers-reduced-motion: reduce) { .victory { animation: none; } }
</style>
