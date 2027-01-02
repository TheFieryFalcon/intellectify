<script lang="ts">
  /** One player's card in the line-up (docs/change-of-state.md §4.2). */
  import "@fontsource/stix-two-text/700.css";
  import type { Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import Lettering from "./Lettering.svelte";
  import LineUpBanner from "./LineUpBanner.svelte";
  import Rating from "./Rating.svelte";
  import TitleLine from "./TitleLine.svelte";
  import { lookColor } from "./mapParts";
  let { person, delay = null }: { person: Person; delay?: number | null } = $props();
  const tier = $derived(person.level.tier.key);
</script>

<article class:enter={delay !== null} class={person.entrance} style="--c: {lookColor(person.look)}; --delay: {delay ?? 0}ms; --land: {delay === null ? 0 : delay + 700}ms">
  <LineUpBanner id={person.banner} />
  <Avatar name={person.name} {tier} look={person.look} size={104} on />
  <h3><Lettering text={person.name} {tier} /></h3>
  <p class="level"><Lettering text="Level {person.level.level}" {tier} /></p>
  <p class="rated"><Rating rating={person.rating} provisional={person.provisional} /></p>
  <p class="title">{#if person.title}<TitleLine title={person.title} />{/if}</p>
</article>

<style>
  article { container-type: inline-size; position: relative; z-index: 0; min-width: 0; min-height: 440px; overflow: hidden; background: var(--c); color: var(--bg); padding: 28px; display: flex; flex-direction: column; justify-content: flex-end; }
  p { margin: 2px 0 0; font-size: 15px; line-height: 1.4; }
  h3 { margin: 18px 0 0; font-size: 24px; font-weight: 700; letter-spacing: 0.02em; overflow-wrap: anywhere; }
  .level { font-size: 18px; font-weight: 700; }
  .rated { margin-top: 4px; }
  @container (max-width: 170px) { .rated :global(.rating) { font-size: 13px; letter-spacing: 0.01em; } }
  .title { margin-top: 8px; min-height: 1.6em; font-size: 18px; }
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
