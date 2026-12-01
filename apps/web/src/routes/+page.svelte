<script lang="ts">
  /**
   * The home page (SPEC §16.5b). Signed in: straight to the course map. Signed out (and for search engines):
   * what Intellectify does, shown with real problems, the real skill tree and live counts from the content files.
   */
  import { goto } from "$app/navigation";
  import Markdown from "$lib/components/Markdown.svelte";
  import RankDot from "$lib/components/RankDot.svelte";
  import TechTree from "$lib/components/TechTree.svelte";
  import { loadCourse, type CourseBundle } from "$lib/content";
  import { computeRollups } from "$lib/practice";
  import { progressFromPublic } from "$lib/public";
  import { session } from "$lib/session.svelte";
  import { SITE, siteJsonLd } from "$lib/seo";
  import { loadShowcase, type ShowcaseItem } from "$lib/showcase";
  import { RANKS as RANK_NAMES, type RankLevel } from "@intellectify/engine";

  // One course for now: go straight to its map.
  $effect(() => {
    if (session.user) goto("/specialist", { replaceState: true });
  });

  let courses = $state<CourseBundle[]>([]);
  let gallery = $state<ShowcaseItem[]>([]);
  $effect(() => {
    void fetch("/content/index.json")
      .then((r) => (r.ok ? (r.json() as Promise<{ id: string }[]>) : []))
      .then((ids) => Promise.all(ids.map((c) => loadCourse(fetch, c.id).catch(() => null))))
      .then((list) => {
        courses = list.filter((c): c is CourseBundle => !!c);
        if (courses[0]) void loadShowcase(fetch, courses[0]).then((g) => (gallery = g)).catch(() => {});
      })
      .catch(() => {});
  });

  const counts = $derived.by(() => {
    const skills = courses.flatMap((c) => c.units.flatMap((u) => u.sections.flatMap((s) => s.skills)));
    return [
      { n: skills.reduce((a, s) => a + (s.questionCount ?? 0), 0).toLocaleString("en-AU"), label: "questions" },
      { n: String(skills.length), label: "skills" },
      { n: String(skills.filter((s) => s.hasTutorial).length), label: "tutorials" },
      { n: "1–6", label: "tiers" },
    ];
  });

  // The skill tree with example progress: the first skills ranked, from Diamond down, the rest untouched.
  const RANKS: RankLevel[] = [5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1];
  const example = $derived.by(() => {
    const course = courses[0];
    if (!course) return null;
    const skills = course.units.flatMap((u) => u.sections.flatMap((s) => s.skills));
    const ranked = Object.fromEntries(skills.slice(0, RANKS.length).map((s, i) => [s.id, { r: RANKS[i]!, t: 1000 + RANKS[i]! * 130 }]));
    const progress = progressFromPublic({ rank: 0, theta: null, skills: ranked, responseSkills: {}, rollupRanks: {} });
    return { course, progress, rollups: computeRollups(course, progress) };
  });

  const TIERS = [
    { tier: 1, name: "Recall", text: "Definitions, notation, one-step procedures" },
    { tier: 2, name: "Apply", text: "Routine multi-step problems" },
    { tier: 3, name: "Exam", text: "Typical WACE exam questions" },
    { tier: 4, name: "Hardest exam", text: "The hardest WACE exam questions" },
    { tier: 5, name: "Beyond the exam", text: "Creative, unfamiliar, cross-topic" },
    { tier: 6, name: "Monthly", text: "Up to second-year university" },
  ];

  const FEATURES = [
    { name: "Tutorials", text: "From scratch to exam level", href: "/specialist/learn" },
    { name: "Instant checking", text: "Worked solution for every question" },
    { name: "Written answers", text: "Marked with feedback, typed or photographed" },
    { name: "Verified answer keys", text: "Checked by computer algebra" },
    { name: "Quizzes and Challenges", text: "Every section and unit" },
    { name: "Exam revision", text: "Any unit, section or skill" },
    { name: "Daily and monthly problems", text: "Daily for everyone, monthly at Tier 6" },
    { name: "Progress", text: "Levels, achievements, leaderboards, cards" },
  ];

  // The gallery scrolls on its own; a second copy of the cards follows the first so the loop is seamless.
  const loop = $derived(gallery.length ? [...gallery, ...gallery] : []);
  const seconds = $derived(gallery.length * 9);
</script>

<svelte:head>
  <title>Intellectify: WACE ATAR Study App for Western Australia</title>
  <link rel="canonical" href="{SITE}/" />
  {@html siteJsonLd()}
</svelte:head>

{#if session.ready && !session.user}
  <div class="home">
    <section class="wrap intro">
      <h1>WACE ATAR practice for Western Australia</h1>
      <p class="muted lede">Mathematics Specialist, Years 11 and 12</p>
      <div class="actions">
        <a class="btn primary" href="/login">Start practicing</a>
        <a class="btn" href="/specialist/learn">Tutorials</a>
        <span class="muted note">Free, no ads</span>
      </div>
      {#if courses.length}
        <p class="counts">
          {#each counts as c (c.label)}<span><strong>{c.n}</strong> <span class="muted">{c.label}</span></span>{/each}
        </p>
      {/if}
    </section>

    <section class="gallery-section">
      <div class="wrap heading">
        <h2>Something for everybody</h2>
        <p class="muted">Tier 1 to Tier 6</p>
      </div>
      {#if gallery.length}
        <div class="gallery" style="--duration: {seconds}s">
          <ul class="track">
            {#each loop as g, i (`${g.id}:${i}`)}
              <li aria-hidden={i >= gallery.length ? "true" : undefined}>
                <a class="problem" href={g.href} tabindex={i >= gallery.length ? -1 : undefined}>
                  <span class="meta muted">Tier {g.tier}{g.tier === 6 ? ", monthly" : ""}{g.written ? ", written answer" : ""}</span>
                  <strong class="title">{g.title}</strong>
                  <div class="stem"><Markdown text={g.stem} /></div>
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/if}
    </section>

    <section class="wrap split">
      <div>
        <h2>Skill tree</h2>
        <p class="muted">Every SCSA dot point, with its prerequisites</p>
        <p class="key">{#each RANK_NAMES as _, i (i)}<RankDot rank={i as RankLevel} label />{/each}</p>
      </div>
      {#if example}
        <figure class="panel">
          <div class="tree"><TechTree course={example.course} progress={example.progress} rollups={example.rollups} readonly /></div>
          <figcaption class="muted">Example progress</figcaption>
        </figure>
      {/if}
    </section>

    <section class="wrap split">
      <div>
        <h2>Tiers</h2>
        <p class="muted">Matched to your rating after every answer</p>
      </div>
      <dl class="panel rows">
        {#each TIERS as t (t.tier)}
          <div><dt><span class="muted">Tier {t.tier}</span> {t.name}</dt><dd class="muted">{t.text}</dd></div>
        {/each}
      </dl>
    </section>

    <section class="wrap">
      <h2>Features</h2>
      <dl class="included">
        {#each FEATURES as f (f.name)}
          <div>
            <dt>{#if f.href}<a href={f.href}>{f.name}</a>{:else}{f.name}{/if}</dt>
            <dd class="muted">{f.text}</dd>
          </div>
        {/each}
      </dl>
    </section>

    {#each courses as c (c.id)}
      <section class="wrap">
        <h2>{c.name}</h2>
        <p class="muted sub">Years 11 and 12, SCSA syllabus</p>
        <div class="units">
          {#each c.units as u (u.number)}
            <div class="panel unit">
              <span class="muted">Unit {u.number}, Year {u.year}</span>
              <ul>{#each u.sections as s (s.id)}<li>{s.name}</li>{/each}</ul>
            </div>
          {/each}
        </div>
      </section>
    {/each}

    <footer class="wrap">
      <div class="foot">
        <a class="btn primary" href="/login">Start practicing</a>
        <nav><a href="/specialist/learn">Tutorials</a><a href="/privacy">Privacy Policy</a></nav>
      </div>
    </footer>
  </div>
{/if}

<style>
  .home { overflow-x: clip; }
  .home .wrap { max-width: 1040px; padding-top: 0; padding-bottom: 0; }
  section { margin-top: 56px; }
  h2 { font-size: 22px; margin: 0 0 6px; }
  .panel { margin: 0; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }

  .intro { margin-top: 64px; }
  h1 { font-size: 36px; margin: 0 0 12px; max-width: 720px; }
  .lede { font-size: 16px; margin: 0 0 20px; }
  .actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .note { font-size: 13px; margin-left: 6px; }
  .counts { display: flex; flex-wrap: wrap; gap: 8px 28px; margin: 36px 0 0; padding-top: 16px; border-top: 1px solid var(--line); }
  .counts strong { font-family: var(--font-display); font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; }

  .heading { margin-bottom: 16px; }
  .heading p { margin: 0; }
  .gallery { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
  .track { display: flex; gap: 12px; width: max-content; margin: 0; padding: 2px 0; list-style: none; animation: scroll var(--duration) linear infinite; }
  .gallery:hover .track, .gallery:focus-within .track { animation-play-state: paused; }
  @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(calc(-50% - 6px)); } }
  @media (prefers-reduced-motion: reduce) {
    .gallery { overflow-x: auto; mask-image: none; }
    .track { animation: none; padding: 2px 16px; }
    .track li[aria-hidden="true"] { display: none; }
  }
  .problem {
    display: flex; flex-direction: column; gap: 6px; width: 300px; height: 230px; padding: 16px 18px; box-sizing: border-box;
    border: 1px solid var(--line); border-radius: 12px; background: var(--surface); color: var(--ink); text-decoration: none; transition: border-color 0.15s;
  }
  .problem:hover { border-color: var(--edge); }
  .meta { font-size: 12px; }
  .title { font-size: 15px; line-height: 1.35; font-weight: 600; }
  .stem { flex: 1; overflow: hidden; font-size: 13px; line-height: 1.55; color: var(--muted); mask-image: linear-gradient(#000 65%, transparent); }

  .split { display: grid; grid-template-columns: 2fr 3fr; gap: 40px; align-items: start; }
  .split > * { min-width: 0; }
  .split p { margin: 0; }
  .key { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 14px !important; font-size: 12px; color: var(--muted); }
  .tree { height: 340px; overflow: hidden; padding: 12px; mask-image: linear-gradient(#000 80%, transparent); }
  .tree > :global(*) { zoom: 0.7; }
  figcaption { padding: 8px 14px; font-size: 12px; border-top: 1px solid var(--line); }
  .rows div { display: grid; grid-template-columns: 180px 1fr; gap: 12px; padding: 11px 16px; border-top: 1px solid var(--line); }
  .rows div:first-child { border-top: 0; }
  .rows dt { font-weight: 600; }
  .rows dt .muted { font-weight: 400; margin-right: 6px; }
  .rows dd { margin: 0; }

  .included { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 40px; margin: 12px 0 0; }
  .included div { padding: 12px 0; border-top: 1px solid var(--line); }
  .included dt { font-weight: 600; }
  .included dt a { color: var(--accent); text-decoration: none; }
  .included dd { margin: 2px 0 0; font-size: 14px; }

  .sub { margin: 0 0 14px; }
  .units { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .unit { padding: 14px 16px; }
  .unit span { font-size: 12px; }
  .unit ul { margin: 6px 0 0; padding: 0; list-style: none; display: grid; gap: 3px; }

  footer { margin-top: 56px; padding-bottom: 48px !important; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 20px; border-top: 1px solid var(--line); }
  footer nav { display: flex; gap: 20px; font-size: 13px; }
  footer nav a { color: var(--muted); text-decoration: none; }
  footer nav a:hover { color: var(--ink); }

  @media (max-width: 820px) {
    .split { grid-template-columns: 1fr; gap: 16px; }
    .units { grid-template-columns: repeat(2, 1fr); }
    .included { grid-template-columns: 1fr; }
  }
  @media (max-width: 520px) {
    section { margin-top: 44px; }
    .intro { margin-top: 36px; }
    h1 { font-size: 28px; }
    .units { grid-template-columns: 1fr; }
    .rows div { grid-template-columns: 1fr; gap: 2px; }
    .problem { width: 270px; }
    .note { flex-basis: 100%; margin: 4px 0 0; }
    .counts { gap: 6px 18px; }
  }
</style>
