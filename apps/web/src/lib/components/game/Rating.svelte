<script lang="ts">
  /** A rating with its tier, in capitals, white above and the tier's material below (docs/SPEC.md §15.7, docs/change-of-state.md §4.2). */
  import { eloTier } from "@intellectify/engine";
  let { rating, provisional = false }: { rating: number; provisional?: boolean } = $props();
  const tier = $derived(eloTier(rating));
  const text = $derived(`${tier.name} ${rating}${provisional ? "?" : ""}`);
</script>

<span class="rating {tier.material}"><span>{text}</span></span>

<style>
  .rating { display: inline-block; font-weight: 800; font-size: 15px; line-height: 1.3; text-transform: uppercase; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; white-space: nowrap; filter: drop-shadow(1px 0 #111) drop-shadow(-1px 0 #111) drop-shadow(0 1px #111) drop-shadow(0 -1px #111); }
  span span { display: block; color: transparent; background: linear-gradient(#fff, #fff) 0 0 / 100% 48% no-repeat, var(--low) 0 0 / var(--run) 100%; -webkit-background-clip: text; background-clip: text; animation: run var(--pace, 3s) linear infinite; }
  .diamond { --low: linear-gradient(118deg, #58c4f0 22%, #1e93c9 22% 38%, #58c4f0 38% 61%, #d9f6ff 61% 68%, #1e93c9 68% 90%, #58c4f0 90%); }
  .ruby { --low: linear-gradient(118deg, #f4386e 22%, #c3123f 22% 38%, #f4386e 38% 61%, #ffb3c8 61% 68%, #c3123f 68% 90%, #f4386e 90%); }
  .tanzanite { --low: linear-gradient(118deg, #8478ff 22%, #5546e0 22% 38%, #8478ff 38% 61%, #dedaff 61% 68%, #5546e0 68% 90%, #8478ff 90%); }
  .diamond, .ruby, .tanzanite { --run: 110px; --pace: 14s; }
  .vibranium { --run: 48px; --pace: 2s; --low: linear-gradient(90deg, #6d6896, #d9d5f5 50%, #6d6896); }
  .solarium { --run: 70px; --pace: 2s; --low: linear-gradient(90deg, #ff5a00, #ffae00 30%, #ffe27a 50%, #ffae00 70%, #ff5a00); }
  .antimatter { --run: 120px; --pace: 2.5s; --low: linear-gradient(90deg, #ff4fd8, #9a6bff, #3ad8ff, #59ffa0, #ffe14f, #ff4fd8); }
  @keyframes run { to { background-position: 0 0, var(--run) 0; } }
  @media (prefers-reduced-motion: reduce) { span span { animation: none; } }
</style>
