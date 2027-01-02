<script lang="ts">
  /** One player's card in the line-up (docs/change-of-state.md §4.2). */
  import type { Person } from "$lib/game/view";
  import { loadTitles, titles } from "$lib/titles.svelte";
  import Title from "$lib/components/economy/Title.svelte";
  import Avatar from "./Avatar.svelte";
  import Lettering from "./Lettering.svelte";
  import LineUpBanner from "./LineUpBanner.svelte";
  import { lookColor } from "./mapParts";
  let { person, delay = null }: { person: Person; delay?: number | null } = $props();
  loadTitles();
  /** The title's rarity: its achievement's tier, or "axiom". */
  const rarity = $derived(person.title ? titles.map[person.title]?.kind : undefined);
  const tier = $derived(person.level.tier.key);
  /** Gems and up are set large, where the card is wide enough for the longest word. */
  const big = $derived(!["basic", "bronze", "silver", "gold", "platinum"].includes(tier) && person.name.split(" ").every((w) => w.length <= 11));
</script>

<article class:enter={delay !== null} class={person.entrance} style="--c: {lookColor(person.look)}; --delay: {delay ?? 0}ms; --land: {delay === null ? 0 : delay + 700}ms">
  <LineUpBanner id={person.banner} />
  <Avatar name={person.name} {tier} look={person.look} size={104} on />
  <h3 class:big><Lettering text={person.name} {tier} /></h3>
  <p>Level {person.level.level}<br />Rating {person.rating}{person.provisional ? "?" : ""}</p>
  <p class="title">{#if rarity === "axiom"}<Title title={person.title!} />{:else if person.title}<Lettering text={person.title} tier={rarity ?? "basic"} />{/if}</p>
</article>

<style>
  article { container-type: inline-size; position: relative; z-index: 0; min-width: 0; min-height: 440px; overflow: hidden; background: var(--c); color: var(--bg); padding: 28px; display: flex; flex-direction: column; justify-content: flex-end; }
  p { margin: 2px 0 0; font-size: 15px; line-height: 1.4; }
  h3 { margin: 18px 0 0; font-size: 24px; overflow-wrap: anywhere; }
  @container (min-width: 190px) { .big { font-size: 40px; } }
  .title { min-height: 1.6em; font-size: 18px; font-weight: 600; --ink: currentColor; }
  .title :global(.in) { color: inherit; }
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
