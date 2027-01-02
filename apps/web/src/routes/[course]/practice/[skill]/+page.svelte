<script lang="ts">
  import ShareButton from "$lib/components/ShareButton.svelte";
  import TutorialButton from "$lib/components/TutorialButton.svelte";
  import ReportButton from "$lib/components/ReportButton.svelte";
  import { page } from "$app/state";
  import Markdown from "$lib/components/Markdown.svelte";
  import QuestionCard from "$lib/components/QuestionCard.svelte";
  import LaterUnits from "$lib/components/LaterUnits.svelte";
  import WrittenAnswerCard from "$lib/components/WrittenAnswerCard.svelte";
  import MarkView from "$lib/components/MarkView.svelte";
  import ResultRow from "$lib/components/ResultRow.svelte";
  import { isRubricMarked } from "@intellectify/content/marking";
  import { markingFor, settled } from "$lib/marking.svelte";
  import { indexSkills, loadQuestions, loadWords, wordLists, type QuestionT } from "$lib/content";
  import { getStartTier, reserve, serveQuestion, stateOrNew, toStored, usesUnstarted, type PartResult, type ResultSummary, type Served } from "$lib/practice";
  import { recordResult } from "$lib/record";
  import { serve } from "$lib/review";
  import { profileFor } from "$lib/profile.svelte";
  import { achievementsFor } from "$lib/achievements.svelte";
  import { courseProgress, session } from "$lib/session.svelte";
  import PastAnswer from "$lib/components/PastAnswer.svelte";
  import type { HistoryEntry } from "$lib/history";
  import { historyOf, pullHistory } from "$lib/accountHistory.svelte";
  import { expired, loadCurrent, saveCurrent } from "$lib/current";
  import { answerModeFor, stuck } from "$lib/iterate.svelte";
  import { newSkillState, type AnswerMode } from "@intellectify/engine";
  import { validPicks } from "@intellectify/content/template";

  let { data } = $props();
  const skillId = $derived(page.params.skill);
  const entry = $derived(indexSkills(data.course).get(skillId));
  const store = $derived(courseProgress(data.course.id));
  const profile = $derived(profileFor(session.backend, session.user));
  const achievements = $derived(achievementsFor(session.backend, session.user, data.course));
  const marking = $derived(markingFor(session.backend, session.user));
  /** The marking job for the current written answer, once submitted. */
  let jobId = $state<string | null>(null);
  /** The answer's latest submission (a resubmission replaces it, docs/proposal-iterate-mode.md §6). */
  const job = $derived(jobId && marking ? marking.head(jobId) : null);

  let pool = $state<QuestionT[] | null>(null);
  let served = $state<Served | null>(null);
  let summary = $state<ResultSummary | null>(null);
  let xpGained = $state(0);
  /** Bumped for every new question, so the card resets. */
  let round = $state(0);
  const question = $derived(served?.question ?? null);
  /** The rules the current question was served under, fixed until it's answered (docs/proposal-iterate-mode.md §3). */
  let answerMode = $state<AnswerMode>("normal");

  /** Back (SPEC §16.4b): earlier answers in this skill, newest first. 0 = the current question. */
  let past = $state<HistoryEntry[]>([]);
  let back = $state(0);
  const snapshot = () => {
    past = historyOf(data.course.id).filter((e) => e.skill === skillId).slice(0, 50);
    back = 0;
  };
  const ago = (t: number) => new Date(t).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

  // Answers given on other devices join the earlier ones, unless one is being looked at.
  $effect(() => {
    if (!session.user) return;
    void pullHistory(data.course.id).then(() => {
      if (back === 0 && !summary) snapshot();
    });
  });

  // Load the pool when the skill changes, once progress is available.
  let loadedFor = "";
  $effect(() => {
    // The Iterate setting is on the profile, so wait for it before serving.
    // The marking queue too: an Iterate proof that hasn't passed stays the current question (§6).
    if (!store?.loaded || (profile && !profile.loaded) || (marking && !marking.loaded) || loadedFor === skillId) return;
    loadedFor = skillId;
    pool = null;
    Promise.all([loadQuestions(fetch, data.course.id, skillId), loadWords(fetch)]).then(([qs]) => {
      pool = qs;
      // A link to one question (?q=<id>) serves it first; practice then carries on as usual.
      const wanted = page.url.searchParams.get("q");
      const q = wanted ? qs.find((x) => x.id === wanted) : undefined;
      // Otherwise the question left unanswered here last time comes back, numbers and words included.
      let kept = loadCurrent(data.course.id, skillId);
      // An Iterate proof waiting to pass: its latest submission counts as the last attempt.
      if (!q && kept?.jobId) {
        const head = marking?.head(kept.jobId);
        kept = head ? { ...kept, at: Math.max(kept.at ?? 0, head.createdAt) } : { ...kept, jobId: undefined };
      }
      // An Iterate question untouched for 7 days is dropped: nothing recorded, but it counts as seen (§7).
      if (!q && kept && expired(kept)) {
        if (kept.jobId) void marking?.drop(kept.jobId);
        dropExpired(kept.id);
        kept = null;
      }
      const keptQ = !q && kept ? qs.find((x) => x.id === kept!.id) : undefined;
      const keptOk =
        keptQ && kept && (keptQ.variants?.length ? kept.variant !== null && kept.variant < keptQ.variants.length : kept.variant === null) && validPicks(keptQ.words, kept.words, wordLists());
      if (q || keptOk) {
        served = q ? serve(q) : reserve(keptQ!, kept!.variant, kept!.words);
        answerMode = q ? answerModeFor(profile, data.course.id) : (kept!.mode ?? "normal");
        summary = null;
        jobId = q ? null : (kept!.jobId ?? null);
        remember(q ? Date.now() : kept!.at);
        snapshot();
        round++;
      } else next();
    });
  });

  function next() {
    if (!store || !pool) return;
    summary = null;
    xpGained = 0;
    jobId = null;
    stuck.current = null;
    // Written answers still waiting to be marked count as seen (SPEC §5.4): don't serve them again meanwhile.
    const waiting = new Set((marking?.jobs ?? []).filter((j) => j.status === "pending").map((j) => j.questionId));
    // So do questions that use a later unit the student hasn't started (SPEC §8.4).
    for (const id of usesUnstarted(pool, data.course, store.progress)) waiting.add(id);
    served = serveQuestion(pool, stateOrNew(store.progress, skillId, getStartTier(data.course.id)), waiting);
    answerMode = answerModeFor(profile, data.course.id);
    remember();
    snapshot();
    round++;
  }

  /** Keep the served question until it's answered (SPEC §16.4d); forget it once it is. */
  const remember = (at = Date.now()) =>
    saveCurrent(
      data.course.id,
      skillId,
      served ? { id: served.question.id, variant: served.variant, words: served.words, mode: answerMode, at: at ?? Date.now(), ...(jobId ? { jobId } : {}) } : null,
    );
  // Iterate Mode (docs/proposal-iterate-mode.md §6): a proof stays the current question until it passes. Each
  // resubmission restarts the 7-day clock; once it passes (or can't be marked) it's forgotten and Next appears.
  $effect(() => {
    if (answerMode !== "iterate" || !job) return;
    if (settled(job)) forget();
    else remember(job.createdAt);
  });
  /** Add an expired question to the skill's seen list, so it isn't served again straight away. */
  function dropExpired(id: string) {
    if (!store) return;
    const tier = getStartTier(data.course.id);
    if (stateOrNew(store.progress, skillId, tier).seen.includes(id)) return;
    void store.saveSkill(skillId, (now) => {
      const st = now ?? toStored(newSkillState(tier));
      return { ...st, seen: [...st.seen.filter((x) => x !== id), id].slice(-200) };
    });
  }
  const forget = () => saveCurrent(data.course.id, skillId, null);

  async function submitWritten(answers: Record<string, string>) {
    if (!marking || !served) return;
    const j = await marking.submit({ course: data.course.id, skill: skillId, question: served.question, variant: served.variant, words: served.words, answers, answerMode });
    jobId = j.id;
    if (answerMode === "iterate") remember();
    else forget();
  }

  async function resolve(parts: PartResult[], answers: string[]) {
    if (!store || !served) return;
    forget();
    const r = await recordResult({ course: data.course, store, profile, served, parts, answers, achievements, answerMode });
    summary = r.summary;
    xpGained = r.xp;
  }

</script>

<div class="wrap narrow">
  <p class="crumbs">
    <a href="/{data.course.id}">{data.course.name}</a>
    {#if entry}› <a href="/{data.course.id}/skill/{skillId}">{entry.skill.name}</a>{/if}
  </p>

  {#if !store?.loaded || pool === null}
    <p class="muted">Loading…</p>
  {:else if !question}
    <p class="muted">No questions yet</p>
  {:else}
    <div class="history-nav">
      <a class="btn link" href="/{data.course.id}">← Back</a>
      <span class="nav-end">
        {#if back === 0 && served}<span class="tools"><TutorialButton course={data.course} skill={served.question.skills.primary} /><ShareButton course={data.course.id} question={served.question} variant={served.variant} words={served.words} /><ReportButton course={data.course.id} question={served.question} variant={served.variant} words={served.words} /></span>{/if}
        <a class="btn link" href="/{data.course.id}/history?skill={skillId}">History</a>
      </span>
    </div>
    {#if back > 0}
      {#key past[back - 1]!.id}<section class="result past"><PastAnswer entry={past[back - 1]!} /></section>{/key}
    {/if}
    <div hidden={back > 0}>
    {#key round}
      <LaterUnits course={data.course} question={question} />
      {#if isRubricMarked(question)}
        <WrittenAnswerCard {question} onsubmit={submitWritten} submitted={jobId !== null} previous={job?.answers} submissions="2 submissions" iterate={answerMode === "iterate"} />
      {:else}
        <QuestionCard {question} onresolve={resolve} mode={answerMode} onattempt={() => remember()} />
      {/if}
    {/key}

    {#if job && marking}
      <section class="result">
        <MarkView {job} queue={marking} />
        <!-- The solution waits until a score is kept: the answer may still be revised. -->
        {#if settled(job)}
          <h2>Solution</h2>
          <Markdown text={question.solution} />
        {/if}
        <div class="actions">
          <!-- Iterate Mode: no moving on until the proof passes. -->
          {#if answerMode !== "iterate" || settled(job)}<button class="btn primary" onclick={next}>Next question</button>{/if}
          <a class="btn quiet" href="/{data.course.id}/marked/{job.id}">Open</a>
        </div>
      </section>
    {/if}

    {#if summary}
      {@const p = summary.primary}
      <section class="result">
        <ResultRow outcome={summary.outcome} theta={p.after.theta} deltaTheta={p.deltaTheta} rankBefore={p.rankBefore} rankAfter={p.rankAfter} xp={xpGained} iterate={answerMode === "iterate"} />
        {#if store.error}<p class="feedback bad">{store.error}</p>{/if}
        <h2>Solution</h2>
        <Markdown text={question.solution} />
        <div class="actions"><button class="btn primary" onclick={next}>Next question</button></div>
      </section>
    {/if}
    </div>
    <!-- Earlier answers in this skill (SPEC §16.4b), under the question. -->
    {#if past.length}
      <nav class="history-nav steps" aria-label="Earlier answers">
        <button class="btn link" disabled={back >= past.length} onclick={() => back++}>← Previous</button>
        {#if back > 0}
          <span class="muted small">{ago(past[back - 1]!.at)}</span>
          <button class="btn link" onclick={() => back--}>Next →</button>
          <button class="btn link" onclick={() => (back = 0)}>Current question</button>
        {/if}
      </nav>
    {/if}
  {/if}
</div>

<style>
  .history-nav { display: flex; align-items: center; gap: 6px 16px; margin: -4px 0 10px; flex-wrap: wrap; }
  .history-nav.steps { margin: 16px 0 0; }
  .nav-end { margin-left: auto; display: inline-flex; align-items: center; gap: 16px; }
  .small { font-size: 12px; }
  .result.past { margin-top: 0; }
  .crumbs { margin: 0 0 14px; font-size: 13px; color: var(--muted); }
  .crumbs a { color: var(--muted); text-decoration: none; }
  .crumbs a:hover { color: var(--accent); }
  .result { margin-top: 16px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; }
  .feedback { margin: 0; font-size: 13px; }
  .bad { color: var(--bad); }
  .actions { display: flex; gap: 8px; margin-top: 20px; }
  h2 { font-family: var(--font-body); font-size: 12px; font-weight: 500; color: var(--muted); margin: 18px 0 8px; }
</style>
