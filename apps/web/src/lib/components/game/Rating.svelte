<script lang="ts">
  /** A rating with its tier, in white that deepens into the tier's color (docs/SPEC.md §15.7, docs/change-of-state.md §4.2). */
  import { eloTier } from "@intellectify/engine";
  let { rating, provisional = false }: { rating: number; provisional?: boolean } = $props();
  const tier = $derived(eloTier(rating));
</script>

<span class="rating {tier.material}"><span>{tier.name} {rating}{provisional ? "?" : ""}</span></span>

<style>
  .rating { display: inline-block; font-weight: 700; font-size: 18px; line-height: 1.4; font-variant-numeric: tabular-nums; white-space: nowrap; filter: drop-shadow(1px 0 #111) drop-shadow(-1px 0 #111) drop-shadow(0 1px #111) drop-shadow(0 -1px #111); }
  span span { display: block; color: transparent; background: linear-gradient(#fff 35%, var(--deep) 78%); -webkit-background-clip: text; background-clip: text; }
  .diamond { --deep: #7fdcff; }
  .ruby { --deep: #ff9db4; }
  .tanzanite { --deep: #b9b0ff; }
  .vibranium { --deep: #cfc4ff; }
  .solarium { --deep: #ffc23d; }
  /* The whole spectrum along the foot of the letters. */
  .antimatter > span { background: linear-gradient(#fff 35%, transparent 78%), linear-gradient(90deg, #ff9be6, #c3a6ff, #8fe6ff, #a0ffc9, #ffef95, #ff9be6) 0 0 / 160px 100%; -webkit-background-clip: text; background-clip: text; animation: run 4s linear infinite; }
  @keyframes run { to { background-position: 0 0, 160px 0; } }
  @media (prefers-reduced-motion: reduce) { .antimatter > span { animation: none; } }
</style>
