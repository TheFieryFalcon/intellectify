<script lang="ts">
  /** A turn missed, told on any page of the site but the game itself (docs/change-of-state.md §9.3). Stays until closed. */
  import { RULES } from "@intellectify/game";
  import { listed } from "$lib/game/view";
  import type { MissedTurn } from "$lib/game/missed.svelte";
  let { miss, onclose }: { miss: MissedTurn; onclose: () => void } = $props();
</script>

<div class="toast" role="status">
  <div>
    <b>Missed {miss.missed} of {RULES.missedForBot} turns</b>
    <span class="muted">Change of State with {listed(miss.rivals)}</span>
    <span>A bot takes your seat at {RULES.missedForBot}</span>
  </div>
  <button class="x" aria-label="Close" onclick={onclose}>×</button>
  <a href={miss.href} onclick={onclose}>Play my turn</a>
</div>

<style>
  .toast { position: fixed; z-index: 40; right: 24px; bottom: calc(env(safe-area-inset-bottom, 0px) + 24px); box-sizing: border-box; width: 320px; max-width: calc(100vw - 32px); display: grid; grid-template-columns: 1fr auto; gap: 10px 12px; padding: 14px 16px; background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 8px 24px rgba(15, 22, 35, 0.18); font-size: 15px; line-height: 1.4; animation: in 0.3s ease-out; }
  div div { display: grid; gap: 2px; }
  .muted { color: var(--muted); font-size: 13px; }
  .x { align-self: start; border: 0; background: none; color: inherit; font-size: 18px; line-height: 1; padding: 2px 4px; margin-right: -4px; cursor: pointer; }
  a { justify-self: start; font-weight: 600; }
  @keyframes in { from { opacity: 0; transform: translateY(16px); } }
  @media (prefers-reduced-motion: reduce) { .toast { animation: none; } }
</style>
