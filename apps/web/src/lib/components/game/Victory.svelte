<script lang="ts">
  import "./game.css";
  /** Who won and how, full screen, with their victory effect (docs/change-of-state.md §10.3). */
  import type { WinKind } from "@intellectify/game";
  import { listed, type Person } from "$lib/game/view";
  import { lookColor } from "./mapParts";
  let { winners, how, onclose }: { winners: Person[]; how: WinKind; onclose: () => void } = $props();
  const HOW: Record<WinKind, string> = { science: "By the Scientific Revolution", fallen: "By holding a fallen science city", outright: "Outright", score: "On points", last: "Last one standing" };
  const title = $derived(`${listed(winners.map((w) => w.name))} ${winners.length > 1 ? "win" : "wins"}`);
</script>

<div class="victory plain" style:--c={lookColor(winners[0]!.look)} style:--n={Math.max(7, title.length)}>
  <div>
    <span>{HOW[how]}</span>
    <!-- svelte-ignore a11y_autofocus -->
    <button class="btn" autofocus onclick={onclose}>Result</button>
  </div>
  <h1>{title}</h1>
</div>

<style>
  .victory { position: absolute; inset: 0; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; padding: 20px 32px 30px; background: var(--c); color: var(--bg); animation: rise 0.7s cubic-bezier(0.2, 0.8, 0.25, 1); }
  @keyframes rise { from { clip-path: inset(100% 0 0); } to { clip-path: inset(0); } }
  /* As wide as the screen, whoever won. */
  h1 { font-size: min(calc(205vw / var(--n)), 62vh); line-height: 0.8; letter-spacing: -0.05em; margin: 0 0 0 -0.05em; white-space: nowrap; }
  div div { display: flex; align-items: baseline; gap: 32px; font-size: 32px; }
  .victory .btn:focus-visible { outline: none; text-decoration-thickness: 4px; }
  @media (prefers-reduced-motion: reduce) { .victory { animation: none; } }
</style>
