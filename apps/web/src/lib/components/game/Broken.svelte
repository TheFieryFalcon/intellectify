<script lang="ts">
  /** An alliance broken with you: the two colors tear apart (docs/change-of-state.md §10.1). */
  import { plural, type Person } from "$lib/game/view";
  import { lookColor } from "./mapParts";
  let { breaker, victim, stake, infamy }: { breaker: Person; victim: Person; stake: number; infamy: number } = $props();
</script>

<div class="broken" role="status">
  <div class="half l" style:background={lookColor(breaker.look)}><h2>{breaker.name} broke your alliance</h2></div>
  <div class="half r" style:background={lookColor(victim.look)}>
    <p>{#if stake}<span>You get {breaker.name}'s stake, {plural(stake, "troop")}</span>{/if}{#if infamy}<span>{breaker.name} is Infamous for {plural(infamy, "turn")}</span>{/if}</p>
  </div>
</div>

<style>
  .broken { position: absolute; inset: 58px 0 0; z-index: 7; background: var(--bg); color: var(--bg); overflow: hidden; }
  .half { position: absolute; inset: -40px; padding: 84px 96px; }
  .l { clip-path: polygon(0 0, 61% 0, 57% 14%, 62% 23%, 52% 41%, 56% 50%, 47% 68%, 51% 79%, 43% 100%, 0 100%); animation: left 0.7s cubic-bezier(0.3, 0, 0.1, 1) 0.6s both; }
  .r { clip-path: polygon(61% 0, 57% 14%, 62% 23%, 52% 41%, 56% 50%, 47% 68%, 51% 79%, 43% 100%, 100% 100%, 100% 0); animation: right 0.7s cubic-bezier(0.3, 0, 0.1, 1) 0.6s both; display: grid; align-content: end; justify-items: end; }
  h2 { margin: 0; width: 46%; font-size: clamp(56px, 8.6vw, 124px); line-height: 0.88; letter-spacing: -0.05em; }
  p { margin: 0; width: 38%; display: grid; gap: 10px; font-size: 28px; line-height: 1.1; }
  @keyframes left { to { transform: translate(-22px, 12px) rotate(-1.2deg); } }
  @keyframes right { to { transform: translate(22px, -6px) rotate(1deg); } }
  @media (prefers-reduced-motion: reduce) { .l { animation: none; transform: translate(-22px, 12px); } .r { animation: none; transform: translate(22px, -6px); } }
</style>
