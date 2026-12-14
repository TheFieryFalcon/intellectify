<script lang="ts">
  /** Tiles above the map: modes outside the skill tree (daily and monthly problems, revision, questions, boards; past papers for Year 12s). */
  import { currentStreak, dailyTier } from "$lib/daily";
  import { perthDay, profileFor } from "$lib/profile.svelte";
  import { session } from "$lib/session.svelte";
  import { listHistory } from "$lib/history";
  import { ownYearGroup } from "$lib/yearGroup";
  import { loadCourse } from "$lib/content";
  import { monthLabel } from "$lib/monthly";
  import { perthMonth } from "@intellectify/content/monthly-marking";
  import type { MonthlyIndexEntry } from "@intellectify/content";
  import { loadPastPapersIndex } from "$lib/pastPapers";
  import { pastPaperMarks } from "$lib/pastPaperMarks.svelte";

  let { course }: { course: string } = $props();
  const profile = $derived(profileFor(session.backend, session.user));
  const day = perthDay();
  const streak = $derived(currentStreak(profile?.profile.daily, day));
  const solvedToday = $derived(Object.entries(profile?.profile.daily?.done ?? {}).some(([k, v]) => k.startsWith(`${day}:${course}:`) && v === "solved"));

  /** This month's problem for the student's year group (SPEC §8.6), shown by its rating. */
  let monthly = $state<MonthlyIndexEntry[]>([]);
  $effect(() => void loadCourse(fetch, course).then((c) => (monthly = c.monthly ?? []), () => {}));
  const month = perthMonth();
  const yearGroup = $derived(profile?.profile ? ownYearGroup(profile.profile) : 11);
  const thisMonth = $derived(monthly.find((e) => e.month === month && e.yearGroup === yearGroup));
  const shortMonth = monthLabel(month).replace(/^(\w{3})\w*/, "$1");
  /** Past papers (SPEC §8.7): Year 12s only, once the course has any. */
  let paperYears = $state<number[]>([]);
  $effect(() => void loadPastPapersIndex(fetch, course).then((i) => (paperYears = i.papers.map((p) => p.year)), () => {}));
  const marks = $derived(yearGroup === 12 ? pastPaperMarks(course) : null);
  const marked = $derived(marks?.loaded && !marks.failed ? paperYears.filter((y) => marks.marks.papers[y]).length : 0);
  let answers = $state(0);
  $effect(() => void (answers = listHistory(course).length));

  const tiles = $derived([
    { href: `/${course}/daily`, title: "Daily", meta: [`Tier ${dailyTier(day)}`, `Streak ${streak}`, ...(solvedToday ? ["Solved"] : [])] },
    { href: `/${course}/monthly`, title: "Monthly", meta: thisMonth ? [`Rating ${thisMonth.rating}`, shortMonth] : [`None in ${shortMonth}`] },
    { href: `/${course}/revision`, title: "Revision", meta: ["Exam", "Custom"] },
    { href: `/${course}/questions`, title: "Questions", meta: ["Every question", "Solutions"] },
    { href: `/${course}/discussions`, title: "Discussions", meta: ["Daily and monthly"] },
    { href: `/${course}/history`, title: "History", meta: [`${answers} answer${answers === 1 ? "" : "s"}`] },
    ...(yearGroup === 12 && paperYears.length
      ? [{ href: `/${course}/past-papers`, title: "Past papers", meta: [marked ? `${marked} of ${paperYears.length} marked` : `${paperYears.length} paper${paperYears.length === 1 ? "" : "s"}`] }]
      : []),
  ]);
</script>

<nav class="links" class:seven={tiles.length === 7} aria-label="Modes" style="--n: {tiles.length}">
  {#each tiles as t (t.href)}
    <a href={t.href} class="tile">
      <span class="title">{t.title}</span>
      <span class="meta">{t.meta.join(", ")}</span>
    </a>
  {/each}
</nav>

<style>
  /* Six tiles (seven with past papers): one row, else rows of 3 (4 for seven), else of 2, with a lone last tile
     spanning the row, so no row is left with a single small tile. */
  .links { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 10px; margin: 0 0 16px; }
  @media (max-width: 900px) { .links { grid-template-columns: repeat(3, minmax(0, 1fr)); } .links.seven { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @media (max-width: 640px) { .links, .links.seven { grid-template-columns: 1fr 1fr; } .tile:last-child:nth-child(odd) { grid-column: span 2; } }
  .tile { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: var(--ink); text-decoration: none; transition: border-color 0.15s; }
  .tile:hover, .tile:focus-visible { border-color: var(--accent); }
  .title { font-weight: 600; font-size: 14px; }
  .meta { font-size: 12px; color: var(--muted); }
</style>
