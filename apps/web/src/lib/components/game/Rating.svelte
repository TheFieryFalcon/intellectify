<script lang="ts">
  /** A rating with its tier, on a line of the tier's material (docs/SPEC.md §15.7, docs/change-of-state.md §4.2). */
  import { eloTier } from "@intellectify/engine";
  let { rating, provisional = false }: { rating: number; provisional?: boolean } = $props();
  const tier = $derived(eloTier(rating));
</script>

<span class="rating {tier.material}">{tier.name} {rating}{provisional ? "?" : ""}</span>

<style>
  .rating { display: inline-block; position: relative; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .rating::after { content: ""; position: absolute; left: 0; right: 0; top: calc(100% + 1px); height: 4px; border: 1px solid #111; background: var(--line) 0 0 / var(--run) 100%; animation: run var(--pace, 3s) linear infinite; }
  .diamond { --line: linear-gradient(118deg, #a9e6fb 22%, #58c4f0 22% 38%, #a9e6fb 38% 61%, #fff 61% 68%, #58c4f0 68% 90%, #a9e6fb 90%); }
  .ruby { --line: linear-gradient(118deg, #fb5a8a 22%, #d42050 22% 38%, #fb5a8a 38% 61%, #ffb3c8 61% 68%, #d42050 68% 90%, #fb5a8a 90%); }
  .tanzanite { --line: linear-gradient(118deg, #9a90ff 22%, #6456e8 22% 38%, #9a90ff 38% 61%, #dedaff 61% 68%, #6456e8 68% 90%, #9a90ff 90%); }
  .vibranium { --run: 40px; --pace: 2s; --line: linear-gradient(90deg, #8d86bd, #fff 50%, #8d86bd); }
  .solarium { --run: 60px; --pace: 2s; --line: linear-gradient(90deg, #ff5a00, #ffae00 25%, #fffbe0 50%, #ffae00 75%, #ff5a00); }
  .antimatter { --run: 120px; --pace: 2.5s; --line: linear-gradient(90deg, #ff4fd8, #7c4dff, #3ad8ff, #59ffa0, #ffe14f, #ff4fd8); }
  /* Gems are cut, in facets of different widths that turn slowly. */
  .diamond, .ruby, .tanzanite { --run: 110px; --pace: 14s; }
  @keyframes run { to { background-position: var(--run) 0; } }
  @media (prefers-reduced-motion: reduce) { .rating::after { animation: none; } }
</style>
