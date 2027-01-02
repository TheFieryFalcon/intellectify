<script lang="ts">
  /** A profile picture in its equipped frame (SPEC §13.8, §13.11): the letter picture for now. */
  import { styleOf } from "$lib/economy.svelte";
  import { PICTURE_FRAMES, PICTURE_R } from "$lib/pictureFrames";
  import Avatar from "../game/Avatar.svelte";

  let { name, tier, frame = null, size = 88 }: { name: string; tier: string; frame?: string | null; size?: number } = $props();
  const art = $derived(PICTURE_FRAMES[styleOf(frame)?.pattern ?? ""]);
</script>

<span class="picture" class:framed={!!art} style="--size: {size}px; --out: {(50 / PICTURE_R - 1) * 50}%">
  {#if art}
    <svg viewBox="-50 -50 100 100" aria-hidden="true">
      <path class="base" d={art.base} />
      <g class:spin={art.spin}>
        {#each art.lines as l, i (i)}<path class="line" d={l.d} stroke-width={l.width} />{/each}
        {#if art.fill}<path class="fill" d={art.fill} />{/if}
      </g>
    </svg>
  {/if}
  <Avatar {name} {tier} {size} />
</span>

<style>
  .picture { position: relative; flex: none; display: inline-block; width: var(--size); height: var(--size); border-radius: 50%; }
  .picture:not(.framed) { box-shadow: 0 0 0 4px var(--surface); }
  .picture :global(.avatar) { position: absolute; inset: 0; }
  svg { position: absolute; inset: calc(-1 * var(--out)); width: calc(100% + 2 * var(--out)); height: calc(100% + 2 * var(--out)); }
  .base { fill: var(--surface); }
  .line { fill: none; stroke: var(--accent); stroke-linejoin: round; stroke-linecap: round; }
  .fill { fill: var(--accent); fill-rule: evenodd; }
  .spin { animation: spin 24s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .spin { animation: none; } }
</style>
