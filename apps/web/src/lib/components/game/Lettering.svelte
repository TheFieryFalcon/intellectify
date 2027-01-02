<script lang="ts">
  /**
   * A name or level made of its player's level material, on a line-up card (docs/change-of-state.md §4.2): metal up to
   * Platinum, then cut gems, a rippling metal, the sun, and white letters with an iridescent rim. A dark edge keeps it readable on
   * any player's color. It's real text; only its fill changes.
   */
  let { text, tier }: { text: string; tier: string } = $props();
</script>

{#if tier === "basic"}{text}{:else}<span class="lettering {tier}"><span class="fill" data-text={text}>{text}</span></span>{/if}

<style>
  .lettering { --e: 1px; --u: max(1em, 34px); filter: drop-shadow(var(--e) 0 #111) drop-shadow(calc(-1 * var(--e)) 0 #111) drop-shadow(0 var(--e) #111) drop-shadow(0 calc(-1 * var(--e)) #111); }
  .fill { display: inline-block; position: relative; line-height: 1.25; -webkit-background-clip: text; background-clip: text; color: transparent; }

  /* Metal: light above, shade below. */
  .bronze { --hi: #ffd9b8; --lo: #f0ab74; }
  .silver { --hi: #ffffff; --lo: #d3dae2; }
  .gold { --hi: #fff0b0; --lo: #ffd257; }
  .platinum { --hi: #ffffff; --lo: #c5eaee; }
  .bronze .fill, .silver .fill, .gold .fill, .platinum .fill { background-image: linear-gradient(var(--hi) 56%, var(--lo) 56%); background-size: 100% 1.25em; }

  /* Gems: two sets of cuts crossing, and a band of light that passes every few seconds. */
  .diamond { --s1: #7fd8fa; --s2: #b3eaff; --s3: #ffffff; }
  .ruby { --s1: #ff5f8b; --s2: #ff87a8; --s3: #ffc4d4; }
  .tanzanite { --s1: #a096ff; --s2: #bab3ff; --s3: #e4e0ff; }
  .diamond .fill, .ruby .fill, .tanzanite .fill {
    background-image:
      linear-gradient(105deg, #0000 46%, #fff 46% 54%, #0000 54%),
      repeating-linear-gradient(62deg, #0000 0 calc(0.5 * var(--u)), color-mix(in srgb, var(--s3) 75%, #0000) calc(0.5 * var(--u)) calc(0.72 * var(--u)), #0000 calc(0.72 * var(--u)) calc(1.1 * var(--u))),
      repeating-linear-gradient(118deg, var(--s2) 0 calc(0.55 * var(--u)), var(--s1) calc(0.55 * var(--u)) calc(0.95 * var(--u)));
    background-size: 300% 100%, 100% 100%, 100% 100%;
    background-position: 100% 0, 0 0, 0 0;
    background-repeat: no-repeat;
    animation: glint 4.5s ease-in-out var(--land, 0ms) infinite;
  }
  @keyframes glint { from { background-position: 100% 0, 0 0, 0 0; } 35%, to { background-position: 0% 0, 0 0, 0 0; } }

  /* Rippling metal: bands of light running through it. */
  .vibranium .fill { background-image: repeating-linear-gradient(100deg, #cdc8ec 0 0.5em, #e4e1f7 0.5em 0.8em, #ffffff 0.8em 1em, #e4e1f7 1em 1.3em, #cdc8ec 1.3em 2em); background-size: calc(2em / 0.9848) 100%; animation: ripple 1.6s linear infinite; }
  @keyframes ripple { to { background-position: calc(2em / 0.9848) 0; } }

  /* The sun: bands of heat rising. */
  .solarium .fill { background-image: linear-gradient(#ff9420, #ffc23d 25%, #fff3c0 50%, #ffc23d 75%, #ff9420); background-size: 100% 2.5em; animation: rise 3s linear infinite; }
  @keyframes rise { to { background-position: 0 -2.5em; } }

  /* White letters, with the spectrum running round the edge. */
  .antimatter .fill { isolation: isolate; color: #fff; }
  .antimatter .fill::before { content: attr(data-text); position: absolute; z-index: -1; inset: 0; color: transparent; -webkit-text-stroke: max(2px, 0.09em) transparent; background: linear-gradient(100deg, #e81cb4, #6a35ff, #0a9be8, #0fb873, #f29a00, #e81cb4) 0 0 / 200% 100%; -webkit-background-clip: text; background-clip: text; animation: rim 4s linear infinite; }
  @keyframes rim { to { background-position: 200% 0; } }
  @media (prefers-reduced-motion: reduce) { .lettering, .fill, .fill::before { animation: none !important; } }
</style>
