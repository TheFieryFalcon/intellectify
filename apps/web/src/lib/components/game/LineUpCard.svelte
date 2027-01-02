<script lang="ts">
  /** One player's card in the line-up (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import LineUpBanner from "./LineUpBanner.svelte";
  import { lookColor } from "./mapParts";
  let { person, delay = null }: { person: Person; delay?: number | null } = $props();
</script>

<article class:enter={delay !== null} class={person.entrance} style="--c: {lookColor(person.look)}; --delay: {delay ?? 0}ms">
  <LineUpBanner id={person.banner} />
  <h3>{person.name}</h3>
  {#if person.title}<p>{person.title}</p>{/if}
  <p>Level {person.level.level}<br />Rating {person.rating}{person.provisional ? "?" : ""}</p>
  <span class="letter" aria-hidden="true">{person.name.slice(0, 1).toUpperCase()}</span>
</article>

<style>
  /* The letter is as wide as the block and runs off its corner. */
  article { position: relative; z-index: 0; container-type: inline-size; min-width: 0; min-height: 440px; overflow: hidden; background: var(--c); color: var(--bg); padding: 16px 20px; }
  h3 { margin: 0; font-size: clamp(30px, 17cqw, 60px); letter-spacing: -0.04em; overflow-wrap: anywhere; }
  p { margin: 4px 0 0; font-size: 18px; line-height: 1.25; }
  .letter { position: absolute; z-index: -1; right: -0.06em; bottom: -0.25em; font-size: 135cqw; line-height: 1; font-weight: 600; letter-spacing: -0.05em; }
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
