<script lang="ts">
  /** One player's card in the line-up (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import Title from "../economy/Title.svelte";
  import LevelBadge from "../LevelBadge.svelte";
  import Avatar from "./Avatar.svelte";
  import LineUpBanner from "./LineUpBanner.svelte";
  import { lookColor } from "./mapParts";
  let { person, delay = null }: { person: Person; delay?: number | null } = $props();
</script>

<article class:enter={delay !== null} class={person.entrance} style="--c: {lookColor(person.look)}; --delay: {delay ?? 0}ms">
  <LineUpBanner id={person.banner} look={person.look} />
  <div class="face"><Avatar name={person.name} tier={person.level.tier.key} look={person.look} size={104} /></div>
  <div class="plate">
    <h3>{person.name}</h3>
    <p class="title">{#if person.title}{person.title}{/if}</p>
    <p class="facts"><LevelBadge progress={person.level} /><span class="rating"><span class="muted">Rating</span> {person.rating}{person.provisional ? "?" : ""}</span></p>
  </div>
</article>

<style>
  article { position: relative; width: 236px; height: 318px; border: 3px solid var(--c); border-radius: 14px; overflow: hidden; background: var(--surface); display: flex; flex-direction: column; }
  .face { position: relative; flex: 1; display: grid; place-items: center; }
  .plate { position: relative; background: var(--surface); border-top: 3px solid var(--c); padding: 11px 14px 13px; text-align: center; }
  h3 { margin: 0; font-size: 25px; }
  .title { margin: 1px 0 9px; min-height: 21px; color: var(--muted); font-style: italic; font-family: var(--font-display); font-size: 15px; }
  .facts { margin: 0; display: flex; justify-content: space-between; align-items: center; }
  .rating { font-weight: 600; font-size: 13px; font-variant-numeric: tabular-nums; }
  .rating .muted { font-weight: 400; }
  .enter { animation: slide 0.75s cubic-bezier(0.2, 0.8, 0.25, 1) var(--delay) both; }
  .enter.fold { animation-name: fold; }
  .enter.draw { animation-name: draw; animation-duration: 1s; }
  .enter.scatter { animation-name: scatter; }
  @keyframes slide { from { transform: translateY(110vh); } }
  @keyframes fold { from { transform: perspective(900px) rotateY(100deg); opacity: 0; } }
  @keyframes draw { from { clip-path: inset(0 0 100% 0 round 14px); } to { clip-path: inset(0 round 14px); } }
  @keyframes scatter { from { transform: translate(60vw, -50vh) rotate(38deg) scale(0.6); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .enter { animation: none; } }
</style>
