<script lang="ts">
  /** An alliance broken with you: the line between you tears, and the stake comes over (docs/change-of-state.md §10.1). */
  import { plural, type Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import { lookColor } from "./mapParts";
  let { breaker, victim, stake, infamy }: { breaker: Person; victim: Person; stake: number; infamy: number } = $props();
</script>

<div class="broken" role="status">
  <div class="pair">
    <Avatar name={breaker.name} tier={breaker.level.tier.key} look={breaker.look} size={104} />
    <svg viewBox="0 0 240 80" aria-hidden="true">
      <path class="half l" d="M0 37H106L112 34L108 40L115 43H0Z" style:fill={lookColor(breaker.look)} />
      <path class="half r" d="M240 37H118L124 34L120 40L127 43H240Z" style:fill={lookColor(victim.look)} />
    </svg>
    <Avatar name={victim.name} tier={victim.level.tier.key} look={victim.look} size={104} />
  </div>
  <h2>{breaker.name} broke your alliance</h2>
  <p>{#if stake}<span>You get {breaker.name}'s stake, {plural(stake, "troop")}</span>{/if}{#if infamy}<span>{breaker.name} is Infamous for {plural(infamy, "turn")}</span>{/if}</p>
</div>

<style>
  .broken { position: absolute; inset: 50px 0 0; z-index: 7; display: grid; align-content: center; justify-items: center; gap: 18px; background: var(--bg); text-align: center; animation: in 0.2s ease-out; }
  .pair { display: flex; align-items: center; gap: 8px; }
  svg { width: 240px; height: 80px; overflow: visible; }
  .half { transform-box: fill-box; }
  .l { transform-origin: left center; animation: left 0.9s cubic-bezier(0.5, 0, 0.3, 1.5) 0.7s both; }
  .r { transform-origin: right center; animation: right 0.9s cubic-bezier(0.5, 0, 0.3, 1.5) 0.7s both; }
  h2 { margin: 0; font-size: 28px; }
  p { margin: 0; display: grid; gap: 4px; font-size: 16px; }
  @keyframes in { from { opacity: 0; } }
  @keyframes left { to { transform: scaleX(0.84) rotate(9deg); } }
  @keyframes right { to { transform: scaleX(0.84) rotate(9deg); } }
  @media (prefers-reduced-motion: reduce) { .l, .r { transform: scaleX(0.84) rotate(9deg); } }
</style>
