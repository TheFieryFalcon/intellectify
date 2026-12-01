<script lang="ts">
  /**
   * The home page (SPEC §16.5b). Signed in: straight to the course map. Signed out (and for search engines):
   * what Intellectify is, the courses, and a way in. Public, so Google can index it.
   */
  import { goto } from "$app/navigation";
  import { loadCourse, type CourseBundle } from "$lib/content";
  import { session } from "$lib/session.svelte";
  import { SITE, SITE_DESCRIPTION, siteJsonLd } from "$lib/seo";

  // One course for now: go straight to its map.
  $effect(() => {
    if (session.user) goto("/specialist", { replaceState: true });
  });

  let courses = $state<CourseBundle[]>([]);
  $effect(() => {
    void fetch("/content/index.json")
      .then((r) => (r.ok ? (r.json() as Promise<{ id: string }[]>) : []))
      .then((ids) => Promise.all(ids.map((c) => loadCourse(fetch, c.id).catch(() => null))))
      .then((list) => (courses = list.filter((c): c is CourseBundle => !!c)))
      .catch(() => {});
  });
  const counts = (c: CourseBundle) => {
    const skills = c.units.flatMap((u) => u.sections.flatMap((s) => s.skills));
    return { skills: skills.length, questions: skills.reduce((a, s) => a + (s.questionCount ?? 0), 0) };
  };

  const FEATURES: [string, string][] = [
    ["Skill tree", "Every syllabus dot point is a skill on the map. See what you've mastered and what comes next."],
    ["Adaptive practice", "Questions match your level and get harder as you improve, across six tiers."],
    ["Instant checking", "Answers are checked on the spot, with a worked solution for every question."],
    ["Written answers marked", "Proofs and explanations get a mark and feedback, typed or photographed from paper."],
    ["Quizzes and revision", "Section and unit quizzes, a Section Challenge for each section, and exam revision at the difficulty you choose."],
    ["Daily and monthly problems", "One daily problem for everyone, and a hard monthly problem for each year group."],
  ];
</script>

<svelte:head>
  <title>Intellectify: WACE ATAR Study App for Western Australia</title>
  <link rel="canonical" href="{SITE}/" />
  {@html siteJsonLd()}
</svelte:head>

{#if session.ready && !session.user}
  <article class="wrap narrow home">
    <section class="hero">
      <h1>The WACE ATAR study app for Western Australian students</h1>
      <p class="lede">{SITE_DESCRIPTION}</p>
      <p class="tags muted">Free, no ads</p>
      <a class="btn primary start" href="/login">Start practicing</a>
    </section>

    <section>
      <h2>What's in it</h2>
      <dl class="features">
        {#each FEATURES as [name, text] (name)}
          <div><dt>{name}</dt><dd>{text}</dd></div>
        {/each}
      </dl>
    </section>

    <section>
      <h2>Courses</h2>
      {#each courses as c (c.id)}
        {@const n = counts(c)}
        <div class="course">
          <h3>{c.name}</h3>
          <p class="muted">Year 11 and Year 12, following the SCSA syllabus<br />{n.skills} skills · {n.questions} questions</p>
          <ul>
            {#each c.units as u (u.number)}
              <li><strong>Unit {u.number}</strong> <span class="muted">Year {u.year}</span><br />{u.sections.map((s) => s.name).join(", ")}</li>
            {/each}
          </ul>
        </div>
      {:else}
        <p class="muted">Mathematics Specialist</p>
      {/each}
    </section>

    <p class="foot"><a class="btn primary" href="/login">Start practicing</a> <a class="muted" href="/privacy">Privacy Policy</a></p>
  </article>
{/if}

<style>
  .home h1 { font-size: 34px; line-height: 1.15; margin: 24px 0 12px; }
  .lede { font-size: 18px; margin: 0 0 6px; }
  .tags { margin: 0 0 20px; font-size: 14px; }
  .start { font-size: 16px; padding: 10px 20px; }
  .hero { padding-bottom: 16px; }
  section { margin-top: 32px; }
  h2 { font-size: 22px; margin: 0 0 12px; }
  .features { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; margin: 0; }
  .features div { background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 14px 16px; }
  dt { font-weight: 600; margin-bottom: 4px; }
  dd { margin: 0; font-size: 14px; color: var(--muted); }
  .course { background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 16px 18px; }
  .course h3 { margin: 0 0 4px; font-size: 18px; }
  .course p { margin: 0 0 10px; font-size: 14px; }
  .course ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
  .course li { font-size: 14px; }
  .foot { margin-top: 32px; display: flex; align-items: center; gap: 16px; font-size: 13px; }
  @media (max-width: 640px) {
    .home h1 { font-size: 27px; }
    .lede { font-size: 16px; }
  }
</style>
