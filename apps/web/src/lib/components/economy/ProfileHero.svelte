<script lang="ts">
  /**
   * The profile hero (SPEC §13.11): the banner across the top, the picture and the name, each in its frame,
   * overlapping the banner's lower edge with the title under the name, and the three showcase cards on the right (below on phones).
   * `action` sits on the banner (Edit profile, on the student's own). `compact` is the profile editor's preview.
   */
  import type { Snippet } from "svelte";
  import type { Card } from "$lib/economy.svelte";
  import Banner from "./Banner.svelte";
  import CardFace from "./CardFace.svelte";
  import NamePlate from "./NamePlate.svelte";
  import ProfilePicture from "./ProfilePicture.svelte";
  import Title from "./Title.svelte";

  let { name, tier = "basic", picture = null, pictureFrame = null, banner, frame, title, ornament, showcase, cards, foils = {}, compact = false, action, extra }: {
    name: string;
    /** Level tier key: the letter picture's color. */
    tier?: string;
    /** The uploaded picture, as an image address. */
    picture?: string | null;
    pictureFrame?: string | null;
    banner: string | null;
    frame: string | null;
    title: string | null;
    ornament: string | null;
    showcase: string[];
    cards: Map<string, Card>;
    foils?: Record<string, boolean>;
    compact?: boolean;
    action?: Snippet;
    extra?: Snippet;
  } = $props();
  const shown = $derived(showcase.slice(0, 3).flatMap((id) => cards.get(id) ?? []));
</script>

<header class="hero" class:compact>
  <div class="banner-wrap">
    <Banner id={banner} {name} />
    {#if action}<div class="action">{@render action()}</div>{/if}
  </div>
  <div class="row">
    <div class="id">
    <div class="pic"><ProfilePicture {name} {tier} src={picture} frame={pictureFrame} size={compact ? 48 : 80} /></div>
    <div class="who">
      <NamePlate {name} {frame} {ornament} heading={!compact} size={compact ? 17 : 28} />
      {#if title}<div class="titleline"><Title {title} /></div>{/if}
      {#if extra}{@render extra()}{/if}
    </div>
    </div>
    {#if shown.length}
      <div class="showcase">
        {#each shown as c (c.id)}<CardFace card={c} width={compact ? 52 : 84} foil={!!foils[c.id]} />{/each}
      </div>
    {/if}
  </div>
</header>

<style>
  .hero { --h: 140px; margin-bottom: 16px; }
  .hero.compact { --h: 84px; margin-bottom: 0; }
  .banner-wrap { position: relative; height: var(--h); border-radius: 12px; overflow: hidden; border: 1px solid var(--line); }
  .banner-wrap :global(.banner) { height: var(--h); min-height: 0; }
  .action { position: absolute; top: 10px; right: 10px; }
  .row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px 16px; margin-top: -34px; padding: 0 16px; position: relative; flex-wrap: wrap; }
  .compact .row { margin-top: -24px; padding: 0 12px; flex-wrap: nowrap; }
  .id { display: flex; align-items: flex-start; min-width: 0; max-width: 100%; }
  /* A frame reaches about 20% past the picture on every side. */
  .pic { flex: none; margin: -14px 28px 0 4px; }
  .compact .pic { margin: -8px 18px 10px 2px; }
  .who { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; }
  .titleline { margin-top: 8px; }
  .showcase { display: flex; gap: 8px; flex: none; }
  .compact .showcase { gap: 4px; }
  @media (max-width: 640px) {
    .hero:not(.compact) { --h: 120px; }
    /* The phone preview: small cards up on the banner, so the name has the whole row. */
    .compact .showcase { position: absolute; right: 8px; bottom: calc(100% + 4px); }
    .compact .showcase :global(.card) { --w: 34px !important; }
    .compact .showcase :global(.nameplate) { display: none; }
  }
</style>
