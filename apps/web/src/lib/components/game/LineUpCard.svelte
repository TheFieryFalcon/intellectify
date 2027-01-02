<script lang="ts">
  /** One player's card in the line-up (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import Avatar from "./Avatar.svelte";
  import { hasArt, hasMedal } from "$lib/game/standing";
  import LevelArt from "./LevelArt.svelte";
  import Medal from "./Medal.svelte";
  import LineUpBanner from "./LineUpBanner.svelte";
  import { lookColor } from "./mapParts";
  let { person, delay = null }: { person: Person; delay?: number | null } = $props();
  const tier = $derived(person.level.tier.key);
</script>

{#snippet picture()}<Avatar name={person.name} {tier} look={person.look} size={104} on />{/snippet}
<article class="{person.entrance} {tier}" class:enter={delay !== null} class:art={hasArt(tier)} style="--c: {lookColor(person.look)}; --delay: {delay ?? 0}ms; --land: {delay === null ? 0 : delay + 600}ms; z-index: {delay === null ? 0 : Math.round(delay / 100)}">
  <LineUpBanner id={person.banner} />
  {#if hasArt(tier)}<div class="sky"><LineUpBanner id={person.banner} /></div><LevelArt {tier} />{/if}
  {#if hasMedal(tier)}<Medal {tier}>{@render picture()}</Medal>{:else}{@render picture()}{/if}
  <h3>{person.name}</h3>
  <p>Level {person.level.level}<br />Rating {person.rating}{person.provisional ? "?" : ""}</p>
  <p class="title">{person.title ?? ""}</p>
</article>

<style>
  article { position: relative; z-index: 0; min-width: 0; min-height: 440px; overflow: hidden; background: var(--c); color: var(--bg); padding: 28px; display: flex; flex-direction: column; justify-content: flex-end; }
  /* From Diamond up: a dark sky over the player's color, with their picture on the edge. */
  .art { --foot: 200px; container-type: inline-size; }
  .sky { position: absolute; z-index: -1; inset: 0; clip-path: inset(0 0 var(--foot)); --bg: var(--c); background: color-mix(in srgb, var(--c) 26%, #07080b); }
  .solarium .sky { background: #431d00; }
  .vibranium .sky { background: #16131f; }
  .antimatter .sky { background: #000; }
  .art h3 { margin-top: 10px; }
  @container (min-width: 190px) { .art h3 { font-size: 40px; } }
  h3 { margin: 18px 0 0; font-size: 24px; overflow-wrap: anywhere; }
  .title { min-height: 1.4em; }
  p { margin: 2px 0 0; font-size: 15px; line-height: 1.4; }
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
