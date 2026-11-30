<script lang="ts">
  /** Tiles above the map: modes outside the skill tree (daily and monthly problems, revision, questions, boards). */
  import { currentStreak, dailyTier } from "$lib/daily";
  import { perthDay, profileFor } from "$lib/profile.svelte";
  import { session } from "$lib/session.svelte";
  import { listHistory } from "$lib/history";
  import { yearGroupOf } from "$lib/daily";
  import { loadCourse } from "$lib/content";
  import { monthLabel } from "$lib/monthly";
  import { perthMonth } from "@intellectify/content/monthly-marking";
  import type { MonthlyIndexEntry } from "@intellectify/content";

  let { course }: { course: string } = $props();
  const profile = $derived(profileFor(session.backend, session.user));
  const day = perthDay();
  const streak = $derived(currentStreak(profile?.profile.daily, day));
  const solvedToday = $derived(Object.entries(profile?.profile.daily?.done ?? {}).some(([k, v]) => k.startsWith(`${day}:${course}:`) && v === "solved"));

  /** This month's problem for the student's year group (SPEC §8.6), shown by its rating. */
  let monthly = $state<MonthlyIndexEntry[]>([]);
  $effect(() => void loadCourse(fetch, course).then((c) => (monthly = c.monthly ?? []), () => {}));
  const month = perthMonth();
  const yearGroup = $derived(yearGroupOf(profile?.profile.placement?.source));
  const thisMonth = $derived(monthly.find((e) => e.month === month && e.yearGroup === yearGroup));
  const shortMonth = monthLabel(month).replace(/^(\w{3})\w*/, "$1");
  let answers = $state(0);
  $effect(() => void (answers = listHistory(course).length));

  const tiles = $derived([
    { href: `/${course}/daily`, title: "Daily", meta: [`Tier ${dailyTier(day)}`, `Streak ${streak}`, ...(solvedToday ? ["Solved"] : [])] },
    { href: `/${course}/monthly`, title: "Monthly", meta: thisMonth ? [`Rating ${thisMonth.rating}`, shortMonth] : [`None in ${shortMonth}`] },
    { href: `/${course}/revision`, title: "Revision", meta: ["Exam", "Custom"] },
    { href: `/${course}/questions`, title: "Questions", meta: ["Every question", "Solutions"] },
    { href: `/${course}/discussions`, title: "Discussions", meta: ["Daily and monthly"] },
    { href: `/${course}/history`, title: "History", meta: [`${answers} answer${answers === 1 ? "" : "s"}`] },
  ]);
</script>

<nav class="links" aria-label="Modes">
  {#each tiles as t (t.href)}
    <a href={t.href} class="tile">
      <span class="title">{t.title}</span>
      <span class="meta">{t.meta.join(", ")}</span>
    </a>
  {/each}
</nav>

<style>
  /* Six tiles: one row of 6, else rows of 3, else of 2, so no row is left with a single tile. */
  .links { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; margin: 0 0 16px; max-width: 900px; }
  @media (max-width: 900px) { .links { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 640px) { .links { grid-template-columns: 1fr 1fr; } }
  .tile { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: var(--ink); text-decoration: none; transition: border-color 0.15s; }
  .tile:hover, .tile:focus-visible { border-color: var(--accent); }
  .title { font-weight: 600; font-size: 14px; }
  .meta { font-size: 12px; color: var(--muted); }
</style>
