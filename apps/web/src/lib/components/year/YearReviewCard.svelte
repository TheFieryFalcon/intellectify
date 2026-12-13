<script lang="ts">
  /**
   * WACE Rewind (SPEC §5.3a): full screen on the first visit as a Year 12, and inline on the Profile.
   * Share saves or shares the card as a picture.
   */
  import type { YearReview } from "$lib/backend";
  import type { RankLevel } from "@intellectify/engine";
  import RankDot from "../RankDot.svelte";
  import { reviewRows, shareReview } from "./reviewImage";

  let { review, rewards = true, onclose, inline = false }: { review: YearReview; rewards?: boolean; onclose?: () => void; inline?: boolean } = $props();
  const rows = $derived(reviewRows(review, rewards));
  const ranks = $derived([5, 4, 3, 2, 1].filter((r) => (review.ranks[r] ?? 0) > 0));
  const when = $derived(review.sinceJoining ? `Year 11, since you joined, to ${review.schoolYear}` : `Year 11, ${review.schoolYear}`);
  let sharing = $state(false);
  async function share() {
    if (sharing) return;
    sharing = true;
    await shareReview(review, rewards).catch(() => {});
    sharing = false;
  }
</script>

<svelte:window onkeydown={(e) => !inline && e.key === "Escape" && onclose?.()} />

{#snippet card()}
  <div class="card" class:inline>
    {#if !inline}<p class="eyebrow">Year 12</p>{/if}
    <h2>WACE Rewind{#if inline}<span class="muted when">{when}</span>{/if}</h2>
    {#if !inline}<p class="muted when">{when}</p>{/if}
    <dl>
      {#each rows as [label, value] (label)}<dt>{label}</dt><dd>{value}</dd>{/each}
    </dl>
    {#if ranks.length}
      <h3>Ranks</h3>
      <p class="ranks">{#each ranks as r (r)}<span><RankDot rank={r as RankLevel} label /> {review.ranks[r]}</span>{/each}</p>
    {/if}
    {#if review.best.length}
      <h3>Best skills</h3>
      <ol class="best">
        {#each review.best as b (b.course + b.skill)}<li><span>{b.name}</span><RankDot rank={b.rank as RankLevel} label /></li>{/each}
      </ol>
    {/if}
    <div class="actions">
      <button class="btn" onclick={share} disabled={sharing}>Share</button>
      {#if !inline}<button class="btn primary" onclick={onclose}>Continue</button>{/if}
    </div>
  </div>
{/snippet}

{#if inline}
  {@render card()}
{:else}
  <div class="overlay" role="dialog" aria-modal="true" aria-label="WACE Rewind">
    <button class="backdrop" aria-label="Close" onclick={onclose}></button>
    {@render card()}
  </div>
{/if}

<style>
  .overlay { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: 16px; background: rgba(10, 14, 22, 0.55); backdrop-filter: blur(3px); animation: fade 0.3s ease-out; overflow-y: auto; }
  .backdrop { position: absolute; inset: 0; border: 0; background: none; cursor: default; }
  .card { position: relative; width: min(440px, 100%); padding: 30px 32px 24px; border-radius: 20px; background: var(--surface); border: 2px solid var(--accent); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35); animation: pop 0.45s cubic-bezier(0.2, 1.4, 0.4, 1); }
  /* On the Profile: a plain section, lined up with the page's other sections. */
  .card.inline { width: auto; max-width: 440px; padding: 0; border: 0; border-radius: 0; background: none; box-shadow: none; animation: none; }
  .eyebrow { margin: 0; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); font-weight: 600; }
  h2 { margin: 4px 0 2px; font-size: 32px; }
  .inline h2 { font-family: var(--font-body); font-size: 14px; font-weight: 600; margin: 0 0 10px; display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; }
  .inline h2 .when { font-weight: 400; margin: 0; }
  .inline .actions { justify-content: flex-start; margin-top: 16px; }
  .when { margin: 0 0 16px; font-size: 13px; }
  dl { display: grid; grid-template-columns: 1fr auto; gap: 8px 16px; margin: 0; align-items: baseline; }
  dt { color: var(--muted); font-size: 14px; }
  dd { margin: 0; text-align: right; font-weight: 600; font-size: 18px; font-variant-numeric: tabular-nums; }
  .ranks { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 0; font-size: 14px; font-weight: 600; }
  h3 { font-family: var(--font-body); font-size: 12px; font-weight: 600; color: var(--muted); margin: 18px 0 6px; }
  .best { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
  .best li { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; font-weight: 500; }
  .best li :global(.rank) { color: var(--muted); font-weight: 400; flex: none; }
  .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 22px; }
  @keyframes fade { from { opacity: 0; } }
  @keyframes pop { from { transform: scale(0.85); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .overlay, .card { animation: none !important; } }
</style>
