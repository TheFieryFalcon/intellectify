<script lang="ts">
  /** One player's card in the line-up (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import LineUpBanner from "./LineUpBanner.svelte";
  import { lookColor } from "./mapParts";
  let { person, delay = null }: { person: Person; delay?: number | null } = $props();
</script>

<article class:enter={delay !== null} class={person.entrance} style="--c: {lookColor(person.look)}; --delay: {delay ?? 0}ms">
  <div class="face"><LineUpBanner id={person.banner} look={person.look} /><Avatar name={person.name} tier={person.level.tier.key} look={person.look} size={96} /></div>
  <div class="plate">
    <h3>{person.name}</h3>
    <p class="title">{#if person.title}{person.title}{/if}</p>
    <p class="facts"><span>Level {person.level.level}</span><span>Rating {person.rating}{person.provisional ? "?" : ""}</span></p>
  </div>
</article>

<style>
  article { position: relative; width: 236px; height: 318px; overflow: hidden; display: flex; flex-direction: column; background: var(--bg); }
  .face { position: relative; z-index: 0; flex: 1; display: grid; place-items: center; overflow: hidden; }
  .plate { padding: 12px 0 0; }
  h3 { margin: 0; font-size: 22px; }
  .title { margin: 0; min-height: 21px; color: var(--muted); }
  .facts { margin: 6px 0 0; display: flex; justify-content: space-between; align-items: center; font-variant-numeric: tabular-nums; }
  .enter { animation: slide 0.75s cubic-bezier(0.2, 0.8, 0.25, 1) var(--delay) both; }
  .enter.fold { animation-name: fold; }
  .enter.draw { animation-name: draw; animation-duration: 1s; }
  .enter.scatter { animation-name: scatter; }
  @keyframes slide { from { transform: translateY(110vh); } }
  @keyframes fold { from { transform: perspective(900px) rotateY(100deg); opacity: 0; } }
  @keyframes draw { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
  @keyframes scatter { from { transform: translate(60vw, -50vh) rotate(38deg) scale(0.6); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .enter { animation: none; } }
</style>
