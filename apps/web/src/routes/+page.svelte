<script lang="ts">
  /**
   * The home page (SPEC §16.5b). Signed in: straight to the course map. Signed out (and for search engines):
   * what it stands for first (rote learning and test-passing crossed out, "Think deeply, think critically"), then
   * real problems, the tiers, the principles it's built on (SPEC §1), the real skill tree, thinkers from the card
   * collection and the course, with live counts from the content files.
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
  import { loadShowcase, loadThinkers, type ShowcaseItem, type Thinker } from "$lib/showcase";
  import type { QuestionCounts } from "@intellectify/content/question-index";
  import { RANKS as RANK_NAMES, type RankLevel } from "@intellectify/engine";

  // One course for now: go straight to its map.
  $effect(() => {
    if (session.user) goto("/specialist", { replaceState: true });
  });

  type CourseEntry = { id: string; name: string; questions?: QuestionCounts };
  let index = $state<CourseEntry[]>([]);
  let courses = $state<CourseBundle[]>([]);
  let gallery = $state<ShowcaseItem[]>([]);
  let people = $state<Thinker[]>([]);
  let cardCount = $state(0);
  $effect(() => {
    void fetch("/content/index.json")
      .then((r) => (r.ok ? (r.json() as Promise<CourseEntry[]>) : []))
      .then((list) => {
        index = list;
        return Promise.all(list.map((c) => loadCourse(fetch, c.id).catch(() => null)));
      })
      .then((list) => {
        courses = list.filter((c): c is CourseBundle => !!c);
        if (courses[0]) void loadShowcase(fetch, courses[0]).then((g) => (gallery = g)).catch(() => {});
      })
      .catch(() => {});
    void loadThinkers(fetch)
      .then((m) => ((people = m.people), (cardCount = m.cards)))
      .catch(() => {});
  });

  /** The question count as a sum over the pools: total = practice + section quiz + unit quiz + Challenge. */
  const terms = $derived.by(() => {
    const total = { practice: 0, sectionQuiz: 0, unitQuiz: 0, challenge: 0 };
    for (const c of index) for (const k of Object.keys(total) as (keyof QuestionCounts)[]) total[k] += c.questions?.[k] ?? 0;
    return [
      { n: total.practice, label: "practice" },
      { n: total.sectionQuiz, label: "section quiz" },
      { n: total.unitQuiz, label: "unit quiz" },
      { n: total.challenge, label: "Challenge" },
    ];
  });
  const total = $derived(terms.reduce((a, t) => a + t.n, 0));
  const skills = $derived(courses.flatMap((c) => c.units.flatMap((u) => u.sections.flatMap((s) => s.skills))));
  const tutorials = $derived(skills.filter((s) => s.hasTutorial).length);
  const fmt = (n: number) => n.toLocaleString("en-AU");

  // The skill tree with example progress: the first skills ranked, from Diamond down, the rest untouched.
  const RANKS: RankLevel[] = [5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1];
  const example = $derived.by(() => {
    const course = courses[0];
    if (!course) return null;
    const list = course.units.flatMap((u) => u.sections.flatMap((s) => s.skills));
    const ranked = Object.fromEntries(list.slice(0, RANKS.length).map((s, i) => [s.id, { r: RANKS[i]!, t: 1000 + RANKS[i]! * 130 }]));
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

  // SPEC §1, §3.1 and §10: what the site holds to, set like theorem statements.
  const PRINCIPLES = [
    { name: "Understanding first", text: "Tutorials teach why each method works, proofs included" },
    { name: "No hints", text: "You think it through, then read the full worked solution" },
    { name: "Reasoning counts", text: "Proofs and explanations are marked, not just final answers" },
    { name: "Hard means creative", text: "The top tiers need ideas, not longer working" },
    { name: "Honest ratings", text: "A rank means you've done the thinking at that level" },
    { name: "Your choice", text: "No recommendations, you decide what to work on" },
  ];

  // What the site was built against: the drift to recall and rote learning, worksheet tutoring, and studying to pass.
  const STRUCK = ["Memorize the definition", "Recall the formula", "Rote learning", "Kumon-style worksheets", "Just study to pass the test"];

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
    <section class="wrap hero">
      <!-- What the site was built against, crossed out like wrong working (SPEC §16.5b) -->
      <ul class="struck" aria-label="Not this">
        {#each STRUCK as w, i (w)}<li style="--i: {i}"><s>{w}</s></li>{/each}
      </ul>
      <h1><span class="name">Intellectify</span> <span class="claim">Think deeply, think critically</span></h1>
      <p class="why">
        Built out of a love for mathematics, philosophy and problem solving, for students who want to understand the ideas, not just pass the test
      </p>
      <p class="muted course">WACE ATAR Mathematics Specialist, Western Australia, Years 11 and 12</p>
      {#if total}
        <p class="sum" aria-label="{fmt(total)} questions: {terms.map((t) => `${fmt(t.n)} ${t.label}`).join(', ')}">
          <span class="term"><strong>{fmt(total)}</strong><small>questions</small></span>
          {#each terms as t, i (t.label)}
            <span class="op" aria-hidden="true">{i === 0 ? "=" : "+"}</span>
            <span class="term"><strong>{fmt(t.n)}</strong><small>{t.label}</small></span>
          {/each}
        </p>
      {/if}
      <div class="actions">
        <a class="btn primary" href="/login">Start practicing</a>
        <a class="btn" href="/specialist/learn">Tutorials</a>
      </div>
      <p class="muted note">Free, no ads</p>
    </section>

    <section class="gallery-section">
      <div class="wrap">
        <h2><span class="sec">§1</span> Something for everybody</h2>
        <p class="muted label">Tier 1 to Tier 6</p>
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
        <h2><span class="sec">§2</span> Tiers</h2>
        <p class="muted label">From recall to creativity, matched to your rating after every answer</p>
      </div>
      <dl class="panel rows">
        {#each TIERS as t (t.tier)}
          <div><dt><span class="muted">Tier {t.tier}</span> {t.name}</dt><dd class="muted">{t.text}</dd></div>
        {/each}
      </dl>
    </section>

    <section class="wrap">
      <h2><span class="sec">§3</span> Principles</h2>
      <ol class="principles">
        {#each PRINCIPLES as p, i (p.name)}
          <li><span class="head"><strong>Principle {i + 1}</strong> ({p.name})</span><em>{p.text}</em></li>
        {/each}
      </ol>
    </section>

    <section class="wrap split">
      <div>
        <h2><span class="sec">§4</span> Skill tree</h2>
        <p class="muted label">{skills.length || ""} skills, every SCSA dot point</p>
        <p class="key">{#each RANK_NAMES as _, i (i)}<RankDot rank={i as RankLevel} label />{/each}</p>
      </div>
      {#if example}
        <figure class="panel">
          <div class="tree"><TechTree course={example.course} progress={example.progress} rollups={example.rollups} readonly /></div>
          <figcaption class="muted">Example progress</figcaption>
        </figure>
      {/if}
    </section>

    {#if people.length}
      <section class="wrap">
        <h2><span class="sec">§5</span> Thinkers</h2>
        <p class="muted label">Mathematicians and philosophers, {cardCount} cards to collect, Antiquity to the Space Age</p>
        <ol class="people">
          {#each people as m (m.id)}
            <li>
              <img src={m.portrait} alt="Portrait of {m.name}" width="120" height="150" loading="lazy" />
              <span class="era muted">{m.era}</span>
              <span class="who">{m.name}</span>
            </li>
          {/each}
        </ol>
        <details class="credits">
          <summary class="muted">Portrait credits</summary>
          <ul>
            {#each people as m (m.id)}
              <li class="muted">
                {m.name}: {m.credit.author ?? "Unknown"}, {m.credit.license ?? "license unknown"}{#if m.credit.source}, <a href={m.credit.source} rel="noopener" target="_blank">source</a>{/if}
              </li>
            {/each}
          </ul>
        </details>
      </section>
    {/if}

    {#each courses as c (c.id)}
      <section class="wrap">
        <h2><span class="sec">§6</span> {c.name}</h2>
        <p class="muted label">Years 11 and 12, SCSA syllabus, {tutorials} tutorials</p>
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
      <p class="therefore" aria-hidden="true">∴</p>
      <a class="btn primary" href="/login">Start practicing</a>
      <nav><a href="/specialist/learn">Tutorials</a><a href="/privacy">Privacy Policy</a></nav>
    </footer>
  </div>
{/if}

<style>
  .home { overflow-x: clip; }
  .home .wrap { max-width: 1040px; padding-top: 0; padding-bottom: 0; }
  section { margin-top: 64px; }
  h2 { font-size: 22px; margin: 0 0 4px; }
  .sec { color: var(--muted); font-weight: 400; margin-right: 6px; font-variant-numeric: oldstyle-nums; }
  .label { margin: 0 0 16px; }
  .panel { margin: 0; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }

  /* Hero: the stance */
  .hero { margin-top: 64px; text-align: center; }
  .struck { list-style: none; margin: 0 auto 26px; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 22px; max-width: 760px; font-family: var(--font-display); font-size: clamp(17px, 2.2vw, 21px); color: var(--muted); }
  .struck s { position: relative; text-decoration: none; white-space: nowrap; }
  /* The line is drawn across each phrase in turn, like a correction in red pen. */
  .struck s::after {
    content: ""; position: absolute; left: -3px; right: -3px; top: 52%; height: 2px; border-radius: 2px; background: var(--bad);
    transform: scaleX(1) rotate(-1.5deg); transform-origin: left center; animation: strike 0.45s ease-out calc(0.35s + var(--i) * 0.28s) both;
  }
  @keyframes strike { from { transform: scaleX(0) rotate(-1.5deg); } to { transform: scaleX(1) rotate(-1.5deg); } }
  @media (prefers-reduced-motion: reduce) { .struck s::after { animation: none; } }
  h1 { margin: 0 0 18px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
  .name { font-size: 17px; font-weight: 600; letter-spacing: 0.02em; color: var(--muted); }
  .claim { font-size: clamp(38px, 6.5vw, 60px); line-height: 1.05; letter-spacing: -0.01em; }
  .why { font-size: 17px; line-height: 1.55; max-width: 620px; margin: 0 auto 10px; }
  .course { margin: 0 0 30px; font-size: 13px; }
  .sum { display: flex; justify-content: center; align-items: flex-start; flex-wrap: wrap; gap: 4px 14px; margin: 0 0 32px; font-family: var(--font-display); }
  .term { display: flex; flex-direction: column; align-items: center; min-width: 48px; }
  .term strong { font-size: 30px; font-weight: 500; line-height: 1.1; font-variant-numeric: lining-nums tabular-nums; }
  .term small { font-family: var(--font-body); font-size: 12px; color: var(--muted); }
  .op { font-size: 26px; line-height: 1.2; color: var(--muted); }
  .actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
  .note { margin: 12px 0 0; font-size: 13px; }

  /* §1 Problems */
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

  /* §2 Tiers, §4 Skill tree */
  .split { display: grid; grid-template-columns: 2fr 3fr; gap: 40px; align-items: start; }
  .split > * { min-width: 0; }
  .split .label { margin-bottom: 0; }
  .key { display: flex; flex-wrap: wrap; gap: 6px 12px; margin: 14px 0 0; font-size: 12px; color: var(--muted); }
  .tree { height: 340px; overflow: hidden; padding: 12px; mask-image: linear-gradient(#000 80%, transparent); }
  .tree > :global(*) { zoom: 0.7; }
  figcaption { padding: 8px 14px; font-size: 12px; border-top: 1px solid var(--line); }
  .rows div { display: grid; grid-template-columns: 180px 1fr; gap: 12px; padding: 11px 16px; border-top: 1px solid var(--line); }
  .rows div:first-child { border-top: 0; }
  .rows dt { font-weight: 600; }
  .rows dt .muted { font-weight: 400; margin-right: 6px; }
  .rows dd { margin: 0; }

  /* §3 Principles, set like theorem statements */
  .principles { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px 48px; }
  .principles li { display: flex; flex-direction: column; gap: 2px; }
  .principles .head { font-size: 14px; }
  .principles .head strong { font-weight: 600; }
  .principles em { font-family: var(--font-display); font-size: 17px; line-height: 1.45; }

  /* §5 Thinkers */
  .people { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(7, 1fr); gap: 16px; }
  .people li { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px; }
  .people img { width: 100%; max-width: 120px; height: auto; aspect-ratio: 4 / 5; object-fit: cover; margin-bottom: 6px; }
  .era { font-size: 12px; }
  .who { font-family: var(--font-display); font-size: 15px; line-height: 1.25; }
  .credits { margin-top: 16px; font-size: 12px; }
  .credits summary { cursor: pointer; }
  .credits ul { margin: 8px 0 0; padding-left: 18px; display: grid; gap: 2px; }

  /* §6 */
  .units { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .unit { padding: 14px 16px; }
  .unit span { font-size: 12px; }
  .unit ul { margin: 6px 0 0; padding: 0; list-style: none; display: grid; gap: 3px; }

  footer { margin-top: 64px; padding-bottom: 56px !important; display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .therefore { margin: 0; font-family: var(--font-display); font-size: 28px; color: var(--muted); }
  footer nav { display: flex; gap: 20px; font-size: 13px; }
  footer nav a { color: var(--muted); text-decoration: none; }
  footer nav a:hover { color: var(--ink); }

  @media (max-width: 820px) {
    .split { grid-template-columns: 1fr; gap: 16px; }
    .units { grid-template-columns: repeat(2, 1fr); }
    .principles { grid-template-columns: 1fr; }
    /* The seven eras stay in one row, scrolled sideways, so none sits alone. */
    .people { display: flex; overflow-x: auto; gap: 14px; margin: 0 -16px; padding: 0 16px 6px; scroll-snap-type: x proximity; }
    .people li { flex: 0 0 104px; scroll-snap-align: start; }
  }
  @media (max-width: 520px) {
    section { margin-top: 48px; }
    .hero { margin-top: 40px; }
    .why { font-size: 16px; }
    .units { grid-template-columns: 1fr; }
    .rows div { grid-template-columns: 1fr; gap: 2px; }
    .problem { width: 270px; }
    .sum { flex-wrap: nowrap; gap: 0 5px; }
    .term { min-width: 0; }
    .term strong { font-size: 22px; }
    .term small { font-size: 11px; line-height: 1.25; text-align: center; max-width: 52px; }
    .op { font-size: 19px; }
  }
</style>
