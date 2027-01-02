<script lang="ts">
  import "./game.css";
  /** Who won and how, full screen, with their victory effect (docs/change-of-state.md §10.3). */
  import type { WinKind } from "@intellectify/game";
  import { listed, type Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import { lookColor } from "./mapParts";
  let { winners, how, onclose }: { winners: Person[]; how: WinKind; onclose: () => void } = $props();
  const HOW: Record<WinKind, string> = { science: "By the Scientific Revolution", fallen: "By holding a fallen science city", outright: "Outright", score: "On points", last: "Last one standing" };
  const title = $derived(`${listed(winners.map((w) => w.name))} ${winners.length > 1 ? "win" : "wins"}`);
</script>

<div class="victory plain" style:--c={lookColor(winners[0]!.look)}>
  <div class="faces">{#each winners as w (w.uid)}<Avatar name={w.name} tier={w.level.tier.key} look={w.look} size={120} on />{/each}</div>
  <h1>{title}</h1>
  <div>
    <span>{HOW[how]}</span>
    <!-- svelte-ignore a11y_autofocus -->
    <button class="btn" autofocus onclick={onclose}>Result</button>
  </div>
</div>

<style>
  .victory { position: absolute; inset: 0; z-index: 10; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; padding: 40px; background: var(--c); color: var(--bg); animation: rise 0.7s cubic-bezier(0.2, 0.8, 0.25, 1); }
  @keyframes rise { from { clip-path: inset(100% 0 0); } to { clip-path: inset(0); } }
  h1 { font-size: 40px; margin: 16px 0 0; }
  div div { display: flex; align-items: baseline; gap: 24px; font-size: 18px; }
  .victory .btn:focus-visible { outline: none; text-decoration-thickness: 4px; }
  @media (prefers-reduced-motion: reduce) { .victory { animation: none; } }
</style>
