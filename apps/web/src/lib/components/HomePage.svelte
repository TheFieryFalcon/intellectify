<script lang="ts">
  /**
   * The home page's content (SPEC §16.5b): what the site stands for and why it exists, then real problems, the
   * tiers, the rules it's built on (SPEC §1), the real skill tree, thinkers from the card collection and the
   * course, with live counts from the content files. Shown at / to visitors, and at /dev/home to anyone.
   */
  import { onMount } from "svelte";
  import type { HomeData } from "$lib/home";
  import Markdown from "./Markdown.svelte";
  import RankDot from "./RankDot.svelte";
  import TechTree from "./TechTree.svelte";
  import { computeRollups } from "$lib/practice";
  import { progressFromPublic } from "$lib/public";
  import { seededRandom } from "$lib/daily";
  import { drawGallery, type ShowcaseItem } from "$lib/showcase";
  import { hasTopic, topicPath } from "$lib/topics";
  import type { QuestionCounts } from "@intellectify/content/question-index";
  import { RANKS as RANK_NAMES, type RankLevel } from "@intellectify/engine";

  let { data }: { data: HomeData } = $props();
  const index = $derived(data.index);
  const courses = $derived(data.courses);
  const people = $derived(data.people);
  /** "Mathematics Specialist, Mathematics Methods, Chemistry, or Physics": every public course, so the intro follows the content. en-US for the Oxford comma (SPEC §16.1). */
  const courseNames = $derived(courses.length ? new Intl.ListFormat("en-US", { type: "disjunction" }).format(courses.map((c) => c.name)) : "courses");
  const cardCount = $derived(data.cardCount);

  /** The question count as a sum over the pools: total = practice + section quiz + unit quiz + Challenge. */
  const terms = $derived.by(() => {
    const total = { practice: 0, sectionQuiz: 0, unitQuiz: 0, challenge: 0 };
    for (const c of index) for (const k of Object.keys(total) as (keyof QuestionCounts)[]) total[k] += c.questions?.[k] ?? 0;
    return [
      { n: total.practice, label: "in practice" },
      { n: total.sectionQuiz, label: "in section quizzes" },
      { n: total.unitQuiz, label: "in unit quizzes" },
      { n: total.challenge, label: "in Section Challenges" },
    ];
  });
  const total = $derived(terms.reduce((a, t) => a + t.n, 0));
  const skillsOf = (c: HomeData["courses"][number]) => c.units.flatMap((u) => u.sections.flatMap((s) => s.skills));
  const fmt = (n: number) => n.toLocaleString("en-AU");

  // The skill tree with example progress: the first skills ranked, from Diamond down, the rest untouched.
  const RANKS: RankLevel[] = [5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1];
  const example = $derived.by(() => {
    const course = courses[0];
    if (!course) return null;
    const list = skillsOf(course);
    const ranked = Object.fromEntries(list.slice(0, RANKS.length).map((s, i) => [s.id, { r: RANKS[i]!, t: 1000 + RANKS[i]! * 130 }]));
    const progress = progressFromPublic({ rank: 0, theta: null, skills: ranked, responseSkills: {}, rollupRanks: {} });
    return { course, progress, rollups: computeRollups(course, progress) };
  });

  const TIERS = [
    { tier: 1, name: "Recall", text: "Definitions, notation, and one-step procedures" },
    { tier: 2, name: "Application", text: "Routine problems with several steps" },
    { tier: 3, name: "Exam standard", text: "Typical WACE exam questions" },
    { tier: 4, name: "Top of the exam", text: "The hardest questions on a WACE paper" },
    { tier: 5, name: "Beyond the exam", text: "Unfamiliar problems that combine topics" },
    { tier: 6, name: "Monthly", text: "Problems up to second-year university level" },
  ];

  // The rules the site is built on (SPEC §1, §3.1, §10, §13), in plain words.
  const RULES = [
    "There are no hints. You work each problem out, then read the full solution.",
    "Tutorials explain why each method works, with proofs where the syllabus asks for them.",
    "Proofs and written explanations are marked, with feedback on the reasoning.",
    "A rank can only be earned by solving problems at that level.",
    "You decide what to practice. Nothing is recommended for you.",
    "Rewards are just for fun and never affect your rating.",
  ];

  // What the site was built against: the drift to recall and rote learning, worksheet tutoring, and studying to pass.
  const STRUCK = ["Memorizing definitions", "Rote learning", "Worksheet drills", "Studying just to pass"];

  // The gallery: one problem per tier, drawn anew on each visit. The page is prerendered, so the built HTML carries a
  // fixed draw for search engines, and the visit's own draw replaces it before the gallery fades in.
  let drawn = $state<ShowcaseItem[] | null>(null);
  const gallery = $derived(drawn ?? drawGallery(data.gallery, seededRandom("home")));
  // Enough copies in a row that a very wide screen never sees the end; the loop shifts by exactly one of them.
  const COPIES = 4;
  const loop = $derived(Array.from({ length: COPIES }, () => gallery).flat());
  // It starts moving when first scrolled into view, so the Tier 3 card it opens on hasn't already gone.
  let galleryEl = $state<HTMLElement>();
  let running = $state(false);
  onMount(() => {
    drawn = drawGallery(data.gallery);
    if (!galleryEl) return;
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      running = true;
      seen.disconnect();
    });
    seen.observe(galleryEl);
    return () => seen.disconnect();
  });
</script>

<div class="home">
  <section class="wrap hero">
    <div class="pitch">
      <!-- What the site was built against, crossed out like wrong working (SPEC §16.5b) -->
      <ul class="struck" aria-label="Not this">
        {#each STRUCK as w, i (w)}<li style="--i: {i}"><s>{w}</s></li>{/each}
      </ul>
      <h1>Made for thinking</h1>
      <p class="why">Intellectify is a practice site for Year 11 and 12 students taking WACE ATAR {courseNames} in Western Australia.</p>
      <blockquote class="motivation">
        <p>
          “I built Intellectify out of a love of mathematics, philosophy, and problem solving, and out of frustration with teaching that asks students to
          memorize and drill rather than understand.”
        </p>
        <cite>Founder</cite>
      </blockquote>
      <div class="actions">
        <a class="btn primary" href="/login">Start practicing</a>
        <a class="text-link" href="/specialist/learn">Read a tutorial first</a>
      </div>
    </div>
    {#if total}
      <!-- The question count, added up the way you would on paper -->
      <table class="sum" aria-label="{fmt(total)} questions: {terms.map((t) => `${fmt(t.n)} ${t.label}`).join(', ')}">
        <tbody>
          {#each terms as t, i (t.label)}
            <tr><td class="op">{i === terms.length - 1 ? "+" : ""}</td><td class="n">{fmt(t.n)}</td><td class="muted">{t.label}</td></tr>
          {/each}
          <tr class="total"><td></td><td class="n">{fmt(total)}</td><td>questions in all</td></tr>
        </tbody>
      </table>
    {/if}
  </section>

  <section class="gallery-section">
    <h2 class="wrap">Something for everybody</h2>
    {#if gallery.length}
      <div class="gallery" class:ready={!!drawn} class:running bind:this={galleryEl} style="--duration: {gallery.length * 9}s; --copies: {COPIES}">
        <ul class="track">
          {#each loop as g, i (`${g.id}:${i}`)}
            <li aria-hidden={i >= gallery.length ? "true" : undefined}>
              <a class="problem" href={g.href} tabindex={i >= gallery.length ? -1 : undefined}>
                <span class="meta muted">{g.course}, Tier {g.tier}{g.tier === 6 ? ", monthly" : g.written ? ", written answer" : ""}</span>
                <strong class="title">{g.title}</strong>
                <div class="stem"><Markdown text={g.stem} /></div>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </section>

  <section class="wrap tiers">
    <dl class="panel rows">
      {#each TIERS as t (t.tier)}
        <div><dt><span class="muted">Tier {t.tier}</span> {t.name}</dt><dd class="muted">{t.text}</dd></div>
      {/each}
    </dl>
    <div class="note">
      <h2>Six tiers</h2>
      <p>Your rating moves after every answer, and the next question is picked to match it.</p>
      <p>Tiers 1 to 4 cover what the exam asks. Tiers 5 and 6 go further, into problems that take real ideas to solve.</p>
    </div>
  </section>

  <section class="wrap">
    <h2>How it works</h2>
    <ul class="rules">
      {#each RULES as r (r)}<li>{r}</li>{/each}
    </ul>
  </section>

  {#if example}
    <section class="wrap">
      <div class="tree-head">
        <h2>Skill tree</h2>
        <p class="key">{#each RANK_NAMES as _, i (i)}<RankDot rank={i as RankLevel} label />{/each}</p>
      </div>
      <figure class="panel">
        <div class="tree"><TechTree course={example.course} progress={example.progress} rollups={example.rollups} readonly /></div>
        <figcaption class="muted">Example progress in {example.course.name}. Every course is split into skills covering every SCSA dot point, each linked to the skills it builds on.</figcaption>
      </figure>
    </section>
  {/if}

  {#if people.length}
    <section class="wrap">
      <h2>Great thinkers to collect</h2>
      <p class="lead">{cardCount} cards of mathematicians, scientists, and philosophers, from Antiquity to today, collected as you practice.</p>
      <ol class="people">
        {#each people as m (m.id)}
          <li>
            <img src={m.portrait} alt="Portrait of {m.name}" width="120" height="150" loading="lazy" />
            <span class="who">{m.name}</span>
            <span class="era muted">{m.era}</span>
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

  {#if courses.length}
    <section class="wrap covered">
      <h2>What's covered</h2>
      {#each courses as c (c.id)}
      {#if courses.length > 1}<h3>{c.name}</h3>{/if}
      <p class="lead">
        All four units of the SCSA syllabus, with <a href="/{c.id}/learn">tutorials</a> for {skillsOf(c).filter((s) => s.hasTutorial).length} skills{#if data.withPapers.includes(c.id)},
          <a href="/{c.id}/worksheets">practice questions</a> to print or answer online, and
          <a href="/{c.id}/past-papers">past WACE exams</a> with SCSA's marking keys to mark yourself.{:else}{" "}and
          <a href="/{c.id}/worksheets">practice questions</a> to print or answer online.{/if}
      </p>
      <div class="units">
        {#each c.units as u (u.number)}
          <div class="unit">
            <span class="muted">Unit {u.number}, Year {u.year}</span>
            <ul>{#each u.sections as s (s.id)}<li>{#if hasTopic(s)}<a href={topicPath(c.id, s.id)}>{s.name}</a>{:else}{s.name}{/if}</li>{/each}</ul>
          </div>
        {/each}
      </div>
      {/each}
    </section>
  {/if}

  <section class="wrap closing">
    <p>Free to use, with no ads. Sign in with Google or email, or try it without an account.</p>
    <a class="btn primary" href="/login">Start practicing</a>
  </section>

  <footer class="wrap">
    <nav><a href="/specialist/learn">Tutorials</a><a href="/specialist/worksheets">Practice Questions</a><a href="/specialist/past-papers">Past Papers</a><a href="/privacy">Privacy Policy</a></nav>
  </footer>
</div>

<style>
  .home { overflow-x: clip; }
  .home .wrap { max-width: 1040px; padding-top: 0; padding-bottom: 0; }
  section { margin-top: 72px; }
  h2 { font-size: 22px; margin: 0 0 14px; }
  .lead { margin: -6px 0 18px; color: var(--muted); }
  .panel { margin: 0; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }

  /* Hero: the stance on the left, the question count on the right */
  .hero { margin-top: 64px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 56px; align-items: end; }
  .struck { list-style: none; margin: 0 0 18px; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 18px; font-family: var(--font-display); font-size: 18px; color: var(--muted); }
  .struck s { position: relative; text-decoration: none; white-space: nowrap; }
  /* The line is drawn across each phrase in turn, like a correction in red pen. */
  .struck s::after {
    content: ""; position: absolute; left: -3px; right: -3px; top: 52%; height: 2px; border-radius: 2px; background: var(--bad);
    transform: scaleX(1) rotate(-1.5deg); transform-origin: left center; animation: strike 0.45s ease-out calc(0.35s + var(--i) * 0.28s) both;
  }
  @keyframes strike { from { transform: scaleX(0) rotate(-1.5deg); } to { transform: scaleX(1) rotate(-1.5deg); } }
  @media (prefers-reduced-motion: reduce) { .struck s::after { animation: none; } }
  h1 { font-size: clamp(40px, 6vw, 58px); line-height: 1.05; margin: 0 0 18px; }
  .why { font-size: 16px; line-height: 1.65; max-width: 580px; margin: 0 0 18px; }
  .motivation { margin: 0 0 26px; padding: 2px 0 2px 18px; border-left: 2px solid var(--accent); max-width: 580px; }
  .motivation p { margin: 0 0 6px; font-family: var(--font-display); font-style: italic; font-size: 18px; line-height: 1.55; }
  .motivation cite { font-style: normal; font-size: 13px; color: var(--muted); }
  .actions { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
  .text-link { color: var(--muted); }
  .text-link:hover { color: var(--accent); }
  .sum { border-collapse: collapse; font-family: var(--font-display); margin-bottom: 4px; width: auto; justify-self: start; }
  .sum td { padding: 2px 0; vertical-align: baseline; }
  .sum .op { width: 20px; font-size: 22px; color: var(--muted); }
  .sum .n { text-align: right; font-size: 24px; font-variant-numeric: lining-nums tabular-nums; padding-right: 12px; }
  .sum td:last-child { font-family: var(--font-body); font-size: 13px; }
  .sum .total td { border-top: 1.5px solid var(--ink); padding-top: 6px; }
  .sum .total .n { font-size: 30px; font-weight: 600; }
  .sum .total td:first-child { border-top: 0; }

  /* Problems */
  .gallery-section h2 { display: block; margin: 0 auto 14px; }
  /* Edge to edge. The negative delay opens it with the first card already partly past the left edge, its tier still in view. */
  .gallery { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 24px, #000 calc(100% - 24px), transparent); transition: opacity 0.3s; }
  .track { display: flex; width: max-content; margin: 0; padding: 2px 0; list-style: none; animation: scroll var(--duration) linear -1s infinite; }
  .track li { margin-right: 12px; }
  .gallery:hover .track, .gallery:focus-within .track { animation-play-state: paused; }
  @media (scripting: enabled) {
    .gallery:not(.ready) { opacity: 0; }
    .gallery:not(.running) .track { animation-play-state: paused; }
  }
  @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(calc(-100% / var(--copies))); } }
  @media (prefers-reduced-motion: reduce) {
    .gallery { overflow-x: auto; mask-image: none; }
    .track { animation: none; padding: 2px 4px 2px max(16px, calc((100vw - 1040px) / 2 + 16px)); }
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

  /* Tiers: the table, with a note beside it */
  .tiers { display: grid; grid-template-columns: 3fr 2fr; gap: 48px; align-items: center; }
  .tiers > * { min-width: 0; }
  .note p { margin: 0 0 10px; line-height: 1.6; }
  .rows div { display: grid; grid-template-columns: 180px 1fr; gap: 12px; padding: 11px 16px; border-top: 1px solid var(--line); }
  .rows div:first-child { border-top: 0; }
  .rows dt { font-weight: 600; }
  .rows dt .muted { font-weight: 400; margin-right: 6px; }
  .rows dd { margin: 0; }

  /* Rules */
  .rules { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 40px; }
  .rules li { padding: 12px 0 12px 18px; border-top: 1px solid var(--line); position: relative; font-family: var(--font-display); font-size: 17px; line-height: 1.45; }
  .rules li::before { content: ""; position: absolute; left: 0; top: 21px; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }

  /* Skill tree */
  .tree-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px 24px; flex-wrap: wrap; }
  .key { display: flex; flex-wrap: wrap; gap: 6px 12px; margin: 0 0 14px; font-size: 12px; color: var(--muted); }
  .tree { height: 360px; overflow: hidden; padding: 12px; mask-image: linear-gradient(#000 80%, transparent); }
  .tree > :global(*) { zoom: 0.7; }
  figcaption { padding: 8px 14px; font-size: 12px; border-top: 1px solid var(--line); }

  /* Thinkers */
  .people { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(7, 1fr); gap: 16px; }
  .people li { display: flex; flex-direction: column; gap: 1px; }
  .people img { width: 100%; max-width: 120px; height: auto; aspect-ratio: 4 / 5; object-fit: cover; margin-bottom: 6px; }
  .era { font-size: 12px; }
  .who { font-family: var(--font-display); font-size: 15px; line-height: 1.25; }
  .credits { margin-top: 16px; font-size: 12px; }
  .credits summary { cursor: pointer; }
  .credits ul { margin: 8px 0 0; padding-left: 18px; display: grid; gap: 2px; }

  /* Courses */
  h3 { font-size: 17px; margin: 32px 0 12px; }
  .covered h2 + h3 { margin-top: 0; }
  .units { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0 24px; }
  .unit { padding: 12px 0; border-top: 2px solid var(--ink); }
  .unit span { font-size: 12px; }
  .unit ul { margin: 6px 0 0; padding: 0; list-style: none; display: grid; gap: 3px; }
  .unit li a { color: inherit; text-decoration: none; }
  .unit li a:hover { color: var(--accent); text-decoration: underline; }

  /* Closing */
  .closing { display: flex; align-items: center; justify-content: space-between; gap: 16px 24px; flex-wrap: wrap; padding: 22px 24px !important; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); max-width: 1008px !important; }
  .closing p { margin: 0; font-size: 15px; }
  footer { margin-top: 28px; padding-bottom: 48px !important; }
  footer nav { display: flex; gap: 20px; font-size: 13px; }
  footer nav a { color: var(--muted); text-decoration: none; }
  footer nav a:hover { color: var(--ink); }

  @media (max-width: 820px) {
    .hero { grid-template-columns: 1fr; gap: 32px; }
    .tiers { grid-template-columns: 1fr; gap: 20px; }
    .tiers .note { order: -1; }
    .rules { grid-template-columns: 1fr; }
    .units { grid-template-columns: repeat(2, 1fr); gap: 16px 24px; }
    /* The seven eras stay in one row, scrolled sideways, so none sits alone. */
    .people { display: flex; overflow-x: auto; gap: 14px; margin: 0 -16px; padding: 0 16px 6px; scroll-snap-type: x proximity; }
    .people li { flex: 0 0 104px; scroll-snap-align: start; }
  }
  @media (max-width: 520px) {
    section { margin-top: 56px; }
    .hero { margin-top: 36px; }
    .struck { font-size: 16px; gap: 2px 14px; }
    .rows div { grid-template-columns: 1fr; gap: 2px; }
    .problem { width: 270px; }
    .units { grid-template-columns: 1fr; }
    .closing { margin-left: 16px !important; margin-right: 16px !important; }
  }
</style>
