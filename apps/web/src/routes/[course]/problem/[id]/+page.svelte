<script lang="ts">
  /**
   * A shared problem (SPEC §16.4c): exactly the question, numbers and words in the link. Answering it counts
   * like practice (θ, XP, achievements); written answers are marked as usual. Signed out, it shows the question
   * read-only with a prompt to sign in to answer, so a link (or a search result) shows what it's about first.
   */
  import { page } from "$app/state";
  import Markdown from "$lib/components/Markdown.svelte";
  import QuestionCard from "$lib/components/QuestionCard.svelte";
  import LaterUnits from "$lib/components/LaterUnits.svelte";
  import WrittenAnswerCard from "$lib/components/WrittenAnswerCard.svelte";
  import MarkView from "$lib/components/MarkView.svelte";
  import ShareButton from "$lib/components/ShareButton.svelte";
  import TutorialButton from "$lib/components/TutorialButton.svelte";
  import ResultRow from "$lib/components/ResultRow.svelte";
  import ReportButton from "$lib/components/ReportButton.svelte";
  import StaticQuestion from "$lib/components/StaticQuestion.svelte";
  import { tierOf } from "@intellectify/engine";
  import { SITE } from "$lib/seo";
  import { isRubricMarked } from "@intellectify/content/marking";
  import { markingFor, settled } from "$lib/marking.svelte";
  import { indexSkills, loadIndexedQuestion, loadQuestionIndex, loadWords, wordLists, type QuestionIndexEntry } from "$lib/content";
  import { reserve, serveOne, type PartResult, type ResultSummary, type Served } from "$lib/practice";
  import { recordResult } from "$lib/record";
  import { profileFor } from "$lib/profile.svelte";
  import { achievementsFor } from "$lib/achievements.svelte";
  import { courseProgress, session } from "$lib/session.svelte";
  import { readShare } from "$lib/share";
  import { answerModeFor } from "$lib/iterate.svelte";
  import type { AnswerMode } from "@intellectify/engine";

  let { data } = $props();
  const id = $derived(decodeURIComponent(page.params.id!));
  const store = $derived(courseProgress(data.course.id));
  const profile = $derived(profileFor(session.backend, session.user));
  const achievements = $derived(achievementsFor(session.backend, session.user, data.course));
  const marking = $derived(markingFor(session.backend, session.user));
  const skills = $derived(indexSkills(data.course));
  /** Signed out: the question read-only, and a prompt to sign in to answer it. */
  const guest = $derived(session.ready && !session.user);

  let entry = $state<QuestionIndexEntry | null>(null);
  const skillEntry = $derived(entry ? skills.get(entry.skill) : undefined);
  /** The skill's worksheet, public like the tutorials (SPEC §16.5c), if it has one. */
  const worksheet = $derived(skillEntry?.skill.questionCount ? `/${data.course.id}/worksheets/${skillEntry.skill.id}` : null);
  let served = $state<Served | null | undefined>(undefined);
  /** The question changed since the link was made, so the numbers or names differ. */
  let changed = $state(false);
  let summary = $state<ResultSummary | null>(null);
  let gained = $state(0);
  let jobId = $state<string | null>(null);
  const job = $derived(jobId && marking ? marking.head(jobId) : null);
  /** The opener's Iterate setting for this course, read once the problem is shown and fixed until answered (docs/proposal-iterate-mode.md §2–3). */
  let answerMode = $state<AnswerMode | null>(null);
  $effect(() => {
    if (served && answerMode === null && (!profile || profile.loaded)) answerMode = answerModeFor(profile, data.course.id);
  });

  let loadedFor = "";
  $effect(() => {
    const key = page.url.pathname + page.url.search;
    if (loadedFor === key) return;
    loadedFor = key;
    served = undefined;
    summary = null;
    jobId = null;
    answerMode = null;
    Promise.all([loadQuestionIndex(fetch, data.course.id), loadWords(fetch)]).then(async ([ix]) => {
      entry = ix.find((q) => q.id === id) ?? null;
      const q = entry ? await loadIndexedQuestion(fetch, data.course.id, entry) : null;
      if (!q) return void (served = null);
      const params = page.url.searchParams;
      const asked = readShare(params, q, wordLists());
      // A link without numbers or words (one shortened by hand, or the canonical link) hasn't changed: it's served fresh.
      changed = !asked && (params.has("v") || params.has("w"));
      // Signed out, a fixed version (the first variant and words, as on the worksheet), so every visitor sees the same question.
      served = asked ? reserve(q, asked.variant, asked.words) : serveOne(q, guest ? () => 0 : Math.random);
    });
  });

  async function resolve(parts: PartResult[], answers: string[]) {
    if (!store || !served) return;
    const r = await recordResult({ course: data.course, store, profile, served, parts, answers, achievements, mode: "shared", answerMode: answerMode ?? "normal" });
    summary = r.summary;
    gained = r.xp;
  }
  async function submitWritten(answers: Record<string, string>) {
    if (!marking || !served) return;
    const q = served.question;
    const j = await marking.submit({ course: data.course.id, skill: q.skills.primary, question: q, variant: served.variant, words: served.words, mode: "shared", answers, answerMode: answerMode ?? "normal" });
    jobId = j.id;
  }
</script>

<svelte:head>
  {#if entry}<title>{entry.title} – Intellectify</title>{/if}
  <link rel="canonical" href="{SITE}/{data.course.id}/problem/{encodeURIComponent(id)}" />
</svelte:head>

<div class="wrap narrow">
  <p class="crumbs">
    {#if guest}
      <a href="/{data.course.id}/worksheets">{data.course.name}</a>
      {#if entry && worksheet}› <a href={worksheet}>{skillEntry?.skill.name ?? entry.skill}</a>{/if}
    {:else}
      <a href="/{data.course.id}">{data.course.name}</a>
      {#if entry}› <a href="/{data.course.id}/skill/{entry.skill}">{skillEntry?.skill.name ?? entry.skill}</a>{/if}
    {/if}
  </p>
  <div class="head">
    <h1>{entry?.title ?? "Shared problem"}</h1>
    {#if served}<span class="tools"><TutorialButton course={data.course} skill={served.question.skills.primary} /><ShareButton course={data.course.id} question={served.question} variant={served.variant} words={served.words} />{#if !guest}<ReportButton course={data.course.id} question={served.question} variant={served.variant} words={served.words} />{/if}</span>{/if}
  </div>
  {#if changed && served}<p class="muted small">This question has changed since the link was made, so its numbers or names may differ</p>{/if}

  {#if served === null}
    <p class="muted">This problem isn't in the course any more</p>
    {#if guest}<div class="actions"><a class="btn" href="/{data.course.id}/worksheets">{data.course.name} practice questions</a></div>{/if}
  {:else if guest && served}
    {@const q = served.question}
    <section class="card">
      <p class="tags">Tier {tierOf(q.rating)}, {q.requiresCalculator ? "Calculator-assumed" : "Calculator-free"}{isRubricMarked(q) ? ", Written" : ""}</p>
      <StaticQuestion id={q.id} stem={q.stem} parts={q.parts} />
    </section>
    <div class="actions">
      <a class="btn primary" href="/login?next={encodeURIComponent(page.url.pathname + page.url.search)}">Sign in to answer</a>
      {#if worksheet}<a class="btn" href={worksheet}>More practice questions</a>{/if}
    </div>
    <p class="muted note">Free. Answers checked instantly, written answers marked.</p>
  {:else if served === undefined || !store?.loaded || answerMode === null}
    <p class="muted">Loading…</p>
  {:else}
    {@const q = served.question}
    <LaterUnits course={data.course} question={q} />
    {#if isRubricMarked(q)}
      <WrittenAnswerCard question={q} onsubmit={submitWritten} submitted={jobId !== null} submissions="2 submissions" iterate={answerMode === "iterate"} />
    {:else}
      <QuestionCard question={q} onresolve={resolve} mode={answerMode ?? "normal"} />
    {/if}
    {#if job && marking}
      <section class="card">
        <MarkView {job} queue={marking} />
        {#if settled(job)}
          <h2>Solution</h2>
          <Markdown text={q.solution} />
        {/if}
      </section>
    {/if}
    {#if summary}
      <section class="card">
        <ResultRow outcome={summary.outcome} theta={summary.primary.after.theta} deltaTheta={summary.primary.deltaTheta} rankBefore={summary.primary.rankBefore} rankAfter={summary.primary.rankAfter} xp={gained} iterate={answerMode === "iterate"} />
        <h2>Solution</h2>
        <Markdown text={q.solution} />
      </section>
    {/if}
    {#if summary || job}
      <div class="actions"><a class="btn" href="/{data.course.id}/practice/{q.skills.primary}">Practice this skill</a></div>
    {/if}
  {/if}
</div>

<style>
  .crumbs { margin: 0 0 14px; font-size: 13px; color: var(--muted); }
  .crumbs a { color: var(--muted); text-decoration: none; }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
  h1 { margin: 0; font-size: 24px; }
  .small { font-size: 12px; margin: -6px 0 12px; }
  .card { margin-top: 16px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; }
  h2 { font-family: var(--font-body); font-size: 12px; font-weight: 500; color: var(--muted); margin: 18px 0 8px; }
  .actions { margin-top: 20px; display: flex; flex-wrap: wrap; gap: 8px; }
  .tags { margin: 0 0 10px; font-size: 13px; color: var(--muted); }
  .card :global(p) { line-height: 1.6; }
  .note { font-size: 13px; margin: 10px 0 0; }
</style>
