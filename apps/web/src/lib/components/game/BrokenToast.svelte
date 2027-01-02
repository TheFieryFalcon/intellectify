<script lang="ts">
  /** An alliance broken, in the corner of the replay: the two colors tear apart (docs/change-of-state.md §10.1). */
  import { plural, type Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import { lookColor } from "./mapParts";
  let { breaker, victim, yours, stake, infamy, onclose }: { breaker: Person; victim: Person; /** It was broken with you. */ yours: boolean; stake: number; infamy: number; onclose: () => void } = $props();
</script>

<div class="toast" role="status" style:--a={lookColor(breaker.look)} style:--b={lookColor(victim.look)}>
  <div class="half a">
    <Avatar name={breaker.name} tier={breaker.level.tier.key} look={breaker.look} size={40} on />
    <p><b>{breaker.name} broke {yours ? "your alliance" : `the alliance with ${victim.name}`}</b>{#if yours && stake}<span>You get {plural(stake, "troop")}</span>{/if}{#if infamy}<span>{breaker.name} is Infamous for {plural(infamy, "turn")}</span>{/if}</p>
  </div>
  <div class="half b"><Avatar name={victim.name} tier={victim.level.tier.key} look={victim.look} size={40} on /><button class="x" aria-label="Close" onclick={onclose}>×</button></div>
</div>

<style>
  .toast { position: absolute; top: 12px; right: 20px; z-index: 6; display: flex; color: var(--bg); animation: in 0.45s cubic-bezier(0.2, 0.9, 0.25, 1) both; }
  .half { display: flex; align-items: center; gap: 12px; }
  .a { padding: 12px 34px 12px 14px; background: var(--a); clip-path: polygon(0 0, 100% 0, calc(100% - 13px) 18%, calc(100% - 3px) 34%, calc(100% - 18px) 52%, calc(100% - 7px) 69%, calc(100% - 21px) 84%, calc(100% - 14px) 100%, 0 100%); animation: left 0.4s cubic-bezier(0.3, 0, 0.1, 1) 0.6s both; }
  .b { margin-left: -21px; padding: 12px 10px 12px 32px; background: var(--b); clip-path: polygon(21px 0, 100% 0, 100% 100%, 7px 100%, 0 84%, 14px 69%, 3px 52%, 18px 34%, 8px 18%); animation: right 0.4s cubic-bezier(0.3, 0, 0.1, 1) 0.6s both; }
  p { margin: 0; display: grid; line-height: 1.35; }
  b { font-size: 15px; }
  span { font-size: 13px; }
  @keyframes in { from { transform: translateX(calc(100% + 20px)); } }
  @keyframes left { to { transform: translate(-5px, 2px); } }
  @keyframes right { to { transform: translate(5px, -2px) rotate(1.5deg); } }
  @media (prefers-reduced-motion: reduce) { .toast { animation: none; } .a { animation: none; transform: translate(-5px, 2px); } .b { animation: none; transform: translate(5px, -2px); } }
</style>
