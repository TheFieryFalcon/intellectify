<script lang="ts">
  /**
   * Monthly problem (SPEC §8.6): one per course and year group, open all month. Unlimited submissions, each
   * marked against the milestones on the server (free, capped per day, or with a key the student lends);
   * the best milestone set counts. A scoring submission gets a short follow-up check. After the month a
   * moderator verifies each record; results count, and the board is final, once the window has passed.
   */
  import { page } from "$app/state";
  import type { MonthlyProblemT } from "@intellectify/content";
  import type { MarkResult } from "@intellectify/content/marking";
  import {
    FOLLOW_UP_SECONDS,
    MODERATION_DAYS,
    MONTHLY_DAILY_CAP,
    monthEnd,
    monthlyKey,
    monthlyQuestion,
    monthOpen,
    monthOpens,
    perthMonth,
    resultsFinal,
    totalPoints,
  } from "@intellectify/content/monthly-marking";
  import { monthlyYearGroups } from "@intellectify/engine";
  import Markdown from "$lib/components/Markdown.svelte";
  import WrittenAnswerCard from "$lib/components/WrittenAnswerCard.svelte";
  import type { Ban, MonthlyRecord, MonthlySubmission } from "$lib/backend";
  import { loadByok, loadEffort, PROVIDER_LABEL } from "$lib/byok";
  import type { YearGroup } from "$lib/daily";
  import { ownYearGroup } from "$lib/yearGroup";
  import { followUpDue, freeLeft, loadMonthlyProblem, monthLabel, monthlyApi, monthlyBoard, openedMonthly, withSubmission, type FollowUpResult } from "$lib/monthly";
  import { settleMonthly, type Settled } from "$lib/monthly-settle";
  import { activeBan, banLabel, bannedUids, loadBans } from "$lib/bans";
  import { achievementsFor } from "$lib/achievements.svelte";
  import { takeSignals } from "$lib/paste";
  import { perthDay, profileFor } from "$lib/profile.svelte";
  import { courseProgress, session } from "$lib/session.svelte";

  let { data } = $props();
  const profile = $derived(profileFor(session.backend, session.user));
  const store = $derived(courseProgress(data.course.id));
  const own = $derived(profile?.profile ? ownYearGroup(profile.profile) : 11);
  const year = $derived<YearGroup>(page.url.searchParams.get("y") === "12" ? 12 : page.url.searchParams.get("y") === "11" ? 11 : own);
  const thisMonth = perthMonth();
  const month = $derived(/^\d{4}-(0[1-9]|1[0-2])$/.test(page.url.searchParams.get("m") ?? "") ? page.url.searchParams.get("m")! : thisMonth);
  const key = $derived(monthlyKey(data.course.id, month, year));
  const hasProblem = $derived(monthlyYearGroups(month, data.course.calendars ?? []).includes(year));
  const past = $derived([...new Set(openedMonthly(data.course.monthly).filter((e) => e.yearGroup === year).map((e) => e.month))].filter((m) => m !== month).sort().reverse());

  let problem = $state<MonthlyProblemT | null>(null);
  let loading = $state(true);
  let record = $state<MonthlyRecord | null>(null);
  let records = $state<MonthlyRecord[]>([]);
  let subs = $state<MonthlySubmission[]>([]);
  /** The record couldn't be read: submitting could save over it, so it's blocked until a reload. */
  let loadFailed = $state(false);
  let settled = $state<Settled[]>([]);

  const now = Date.now();
  const open = $derived(monthOpen(month, now));
  const final = $derived(resultsFinal(month, now));
  const closed = $derived(now >= monthEnd(month));
  const total = $derived(problem ? totalPoints(problem) : 0);
  const question = $derived(problem ? monthlyQuestion(problem) : null);
  const day = perthDay();
  const byok = loadByok();
  let lend = $state(true);
  const lent = $derived(byok && lend ? byok : null);
  const left = $derived(freeLeft(record, day));
  let bans = $state<Ban[]>([]);
  $effect(() => void (session.backend && loadBans(session.backend).then((b) => (bans = b))));
  /** Banned students can't submit and aren't on the board (SPEC §12.2a). */
  const ban = $derived(activeBan(bans, session.user?.uid, now));
  const board = $derived(monthlyBoard(records, final, bannedUids(bans, now)));
  const signedIn = $derived(!!session.user);
  const pledged = $derived(!!profile?.profile.monthlyPledge);
  const indexed = $derived((data.course.monthly ?? []).some((e) => e.month === month && e.yearGroup === year));
  /** The answer card is on screen (it shows the problem too). */
  const answering = $derived(open && !!question && signedIn && !loadFailed && pledged && !ban);

  let loadedFor = "";
  $effect(() => {
    const k = key;
    const backend = session.backend;
    const user = session.user;
    const tag = `${k}:${user?.uid ?? ""}`;
    if (loadedFor === tag) return;
    loadedFor = tag;
    loading = true;
    problem = null;
    record = null;
    records = [];
    subs = [];
    loadFailed = false;
    result = null;
    error = "";
    void (async () => {
      // Only problems in the course's index exist, so nothing is fetched for a month without one.
      const p = indexed ? await loadMonthlyProblem(fetch, data.course.id, month, year) : null;
      if (loadedFor !== tag) return;
      problem = p;
      if (p && backend && user) {
        try {
          const [r, all, mine] = await Promise.all([backend.loadMonthly(k, user.uid), backend.listMonthly(k), backend.listMonthlySubmissions(k, user.uid)]);
          if (loadedFor !== tag) return;
          record = r;
          records = all;
          subs = mine;
        } catch {
          loadFailed = true;
        }
      }
      loading = false;
    })();
  });

  // Verified results from earlier months count once their window has passed.
  $effect(() => {
    if (!store?.loaded || !profile?.loaded || !session.backend || !session.user) return;
    settleMonthly({ course: data.course, store, profile, achievements: achievementsFor(session.backend, session.user, data.course), backend: session.backend, user: session.user }).then((s) => s.length && (settled = [...settled, ...s]));
  });

  /* ───────────── Submitting ───────────── */
  let marking = $state(false);
  let error = $state("");
  let result = $state<MarkResult | null>(null);
  let lastAnswers = $state<Record<string, string> | undefined>();
  let attempt = $state(0);
  let pledgeTicked = $state(false);

  async function submit(answers: Record<string, string>) {
    const backend = session.backend;
    const user = session.user;
    if (!backend || !user || !problem || loadFailed) return;
    lastAnswers = answers;
    const signals = takeSignals();
    if (!lent && left <= 0) {
      error = `That's today's ${MONTHLY_DAILY_CAP} free submissions. More tomorrow, or add your own key in Settings.`;
      attempt++;
      return;
    }
    marking = true;
    error = "";
    result = null;
    try {
      const res = await monthlyApi<{ result: MarkResult; marker: string }>(backend, "mark", {
        course: data.course.id,
        month,
        yearGroup: year,
        answer: answers.a,
        effort: loadEffort(lent?.provider ?? "free"),
        ...(lent ? { key: lent } : {}),
      });
      const sub: MonthlySubmission = { id: crypto.randomUUID(), at: Date.now(), answer: answers.a!, result: res.result, marker: res.marker, signals };
      const ctx = { uid: user.uid, name: user.displayName, course: data.course.id, month, yearGroup: year, problemId: problem.id, total };
      record = await backend.addMonthlySubmission(key, user.uid, sub, (saved) => withSubmission(saved, ctx, sub, day));
      subs = [sub, ...subs];
      records = [...records.filter((r) => r.uid !== user.uid), record];
      result = res.result;
    } catch (e) {
      error = (e as Error).message || "Couldn't mark it. Try again.";
    } finally {
      marking = false;
      attempt++;
    }
  }

  /* ───────────── Follow-up check ───────────── */
  let fuQuestions = $state<string[] | null>(null);
  let fuReplies = $state<string[]>([]);
  let fuStarted = $state(0);
  let fuBusy = $state(false);
  let fuError = $state("");
  let tick = $state(Date.now());
  const fuLeft = $derived(fuQuestions ? Math.max(0, FOLLOW_UP_SECONDS - Math.floor((tick - fuStarted) / 1000)) : FOLLOW_UP_SECONDS);
  const bestAnswer = $derived(subs.find((s) => s.id === record?.bestSubmission)?.answer ?? null);

  $effect(() => {
    if (!fuQuestions) return;
    const t = setInterval(() => (tick = Date.now()), 1000);
    return () => clearInterval(t);
  });
  $effect(() => {
    if (fuQuestions && fuLeft === 0 && !fuBusy) void finishFollowUp();
  });

  async function startFollowUp() {
    if (!session.backend || !bestAnswer) return;
    fuBusy = true;
    fuError = "";
    try {
      const r = await monthlyApi<{ questions: string[] }>(session.backend, "follow-up", { course: data.course.id, month, yearGroup: year, action: "ask", answer: bestAnswer });
      fuQuestions = r.questions;
      fuReplies = r.questions.map(() => "");
      fuStarted = tick = Date.now();
    } catch (e) {
      fuError = (e as Error).message;
    } finally {
      fuBusy = false;
    }
  }

  async function finishFollowUp() {
    const backend = session.backend;
    const user = session.user;
    if (!backend || !user || !fuQuestions || !bestAnswer || !record?.bestSubmission) return;
    fuBusy = true;
    fuError = "";
    const seconds = Math.round((Date.now() - fuStarted) / 1000);
    let res: FollowUpResult | null = null;
    try {
      res = (await monthlyApi<{ result: FollowUpResult }>(backend, "follow-up", { course: data.course.id, month, yearGroup: year, action: "mark", answer: bestAnswer, questions: fuQuestions, replies: fuReplies.map((r) => r.trim() || "(no answer)") })).result;
    } catch {
      // Unmarked is fine: the moderator reads the replies either way.
    }
    const followUp = { submission: record.bestSubmission, questions: fuQuestions, replies: fuReplies, seconds, result: res, at: Date.now() };
    try {
      await backend.saveMonthlyFollowUp(key, user.uid, followUp);
      record = { ...record, followUp };
      fuQuestions = null;
    } catch {
      fuError = "Couldn't save your answers. Check your connection and press Submit again.";
    } finally {
      fuBusy = false;
    }
  }

  /* ───────────── After the month ───────────── */
  let solution = $state<{ solution: string; milestones: { id: string; name: string; points: number; criterion: string }[] } | null>(null);
  let solutionError = $state("");
  async function showSolution() {
    if (!session.backend) return;
    solutionError = "";
    try {
      solution = await monthlyApi(session.backend, "solution", { course: data.course.id, month, yearGroup: year });
    } catch (e) {
      solutionError = (e as Error).message;
    }
  }

  const fmtDay = (t: number) => new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", timeZone: "Australia/Perth" }).format(t);
  const fmtTime = (t: number) => new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Australia/Perth" }).format(t);
  const lastDay = $derived(monthEnd(month) - 1);
  const finalOn = $derived(monthEnd(month) + MODERATION_DAYS * 86_400_000);
  const href = (m: string, y: YearGroup) => `/${data.course.id}/monthly?${m === thisMonth ? "" : `m=${m}&`}y=${y}`;
  const status = $derived(!closed ? `Open to ${fmtDay(lastDay)}` : final ? "Final" : `In moderation to ${fmtDay(finalOn - 1)}`);
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const reviewLabel = { verified: "Verified", rejected: "Not accepted", "needs-follow-up": "Needs a follow-up chat" } as const;
</script>

<div class="wrap narrow">
  <p class="crumbs"><a href="/{data.course.id}">{data.course.name}</a></p>
  <header>
    <h1>Monthly problem</h1>
    <nav class="years" aria-label="Year group">
      {#each [11, 12] as const as y (y)}
        <a href={href(month, y)} class:on={year === y} aria-current={year === y ? "page" : undefined}>Year {y}</a>
      {/each}
    </nav>
  </header>

  {#if settled.length}
    {#each settled as s (s.title)}<p class="status ok">{s.title}: verified {s.points}/{s.total}, +{s.xp} XP</p>{/each}
  {/if}

  <dl class="facts">
    <div><dt>Month</dt><dd>{monthLabel(month)}</dd></div>
    {#if problem}
      <div><dt>Tier</dt><dd>6</dd></div>
      <div><dt>Points</dt><dd>{total}</dd></div>
      <div><dt>Status</dt><dd>{monthOpens(month) > now ? "Not open yet" : status}</dd></div>
    {/if}
    {#if record}<div><dt>Your best</dt><dd>{record.points}/{total}</dd></div>{/if}
  </dl>

  {#if loading}
    <p class="muted">Loading…</p>
  {:else if !problem}
    <p class="muted">{hasProblem ? `No Year ${year} problem for ${monthLabel(month)} yet` : `No Year ${year} problem in ${monthLabel(month)}: ${year === 11 ? "Year 11 problems start in March" : "Year 12 has finished its exams"}`}</p>
  {:else}
    <!-- The answer card shows the problem itself, so this copy is only for when it isn't there. -->
    {#if !answering}
      <section class="card">
        <h2 class="first">{problem.title}</h2>
        <Markdown text={problem.stem} />
      </section>
    {/if}

    <section class="card">
      <h2 class="first">Milestones</h2>
      <ol class="milestones">
        {#each problem.milestones as m (m.id)}
          {@const got = record?.best[m.id] ?? 0}
          <li>
            <span>{m.name}</span>
            <span class="pts" class:full={got >= m.points}>{#if record}{got}/{m.points}{:else}{m.points}{/if}</span>
          </li>
        {/each}
      </ol>
      <p class="muted small">Your score is your best on each milestone, across all your submissions.</p>
    </section>

    {#if record?.review}
      <p class="status">{reviewLabel[record.review.status]}{#if record.review.status === "verified"}: {record.review.points}/{total}{/if}{#if record.review.note}. {record.review.note}{/if}</p>
    {/if}

    {#if open && question}
      {#if !signedIn}
        <p class="muted">Sign in to submit</p>
      {:else if ban}
        <p class="status warn">{banLabel(ban, "monthly problems")}</p>
      {:else if loadFailed}
        <p class="status warn">Couldn't load your record. Reload the page before submitting, so nothing is lost.</p>
      {:else if !pledged}
        <section class="card pledge">
          <h2 class="first">Before your first submission</h2>
          <ul>
            <li>Your answer must be your own work. No AI tools, and no one else's help.</li>
            <li>Write it here, typed or handwritten. Pasting from outside the site is blocked.</li>
            <li>A submission that scores gets one or two short questions about your own solution.</li>
            <li>A moderator checks every scoring record after the month.{data.course.id === "specialist" ? " A full solve, and the top score, also need a short live chat about your solution." : ""}</li>
            <li>Using AI disqualifies you for the month. A second time bars you for the rest of the year.</li>
          </ul>
          <label class="tick"><input type="checkbox" bind:checked={pledgeTicked} /> I'll follow these rules</label>
          <div class="actions"><button class="btn primary" disabled={!pledgeTicked} onclick={() => profile?.pledgeMonthly()}>Agree</button></div>
        </section>
      {:else}
        {#if byok}
          <label class="tick lend"><input type="checkbox" bind:checked={lend} /> Mark with my {PROVIDER_LABEL[byok.provider]} key <span class="muted">(sent with this answer only, never stored)</span></label>
        {/if}
        {#key attempt}
          <WrittenAnswerCard {question} onsubmit={submit} submitted={marking} previous={lastAnswers} submissions={lent ? "Unlimited submissions" : `${Math.max(0, left)} free left today`} />
        {/key}
        {#if marking}<p class="status">Marking against the milestones…</p>{/if}
        {#if error}<p class="status warn">{error}</p>{/if}
      {/if}
    {:else if !open && !closed}
      <p class="muted">Opens {fmtDay(monthOpens(month) + 1)}</p>
    {/if}

    {#if result}
      <section class="card">
        <h2 class="first">This submission</h2>
        <ul class="marks">
          {#each result.criteria as c (c.id)}
            {@const m = problem.milestones.find((x) => `a.${x.id}` === c.id)}
            <li><span class="name">{m?.name ?? c.id}</span><span class="pts">{c.awarded}/{c.points}</span>{#if c.feedback}<span class="fb">{c.feedback}</span>{/if}</li>
          {/each}
        </ul>
        {#if result.feedback}<p class="fb">{result.feedback}</p>{/if}
      </section>
    {/if}

    {#if signedIn && followUpDue(record) && !closed && bestAnswer}
      <section class="card">
        <h2 class="first">Follow-up check</h2>
        {#if !fuQuestions}
          <p>One or two short questions about your own solution. You'll have {FOLLOW_UP_SECONDS / 60} minutes, without notes.</p>
          <div class="actions"><button class="btn primary" disabled={fuBusy} onclick={startFollowUp}>{fuBusy ? "Writing questions…" : "Start"}</button></div>
        {:else}
          <p class="timer" class:low={fuLeft < 60}>{clock(fuLeft)} left</p>
          {#each fuQuestions as q, i (i)}
            <label class="fu">
              <span><Markdown text={q} /></span>
              <textarea rows="4" bind:value={fuReplies[i]} onpaste={(e) => e.preventDefault()}></textarea>
            </label>
          {/each}
          <div class="actions"><button class="btn primary" disabled={fuBusy} onclick={finishFollowUp}>{fuBusy ? "Saving…" : "Submit"}</button></div>
        {/if}
        {#if fuError}<p class="status warn">{fuError}</p>{/if}
      </section>
    {/if}

    {#if subs.length}
      <section class="card">
        <h2 class="first">Your submissions</h2>
        <ul class="subs">
          {#each subs as s (s.id)}
            <li><span>{fmtTime(s.at)}</span><span class="muted">{s.marker === "free" ? "Free marker" : PROVIDER_LABEL[s.marker as keyof typeof PROVIDER_LABEL] ?? s.marker}</span><span class="pts">{Math.round(s.result.score * total * 2) / 2}/{total}</span></li>
          {/each}
        </ul>
      </section>
    {/if}

    {#if closed}
      <section class="card">
        {#if solution}
          <h2 class="first">Solution</h2>
          <Markdown text={solution.solution} />
          <h2>Milestones</h2>
          <ol class="milestones guide">
            {#each solution.milestones as m (m.id)}<li><span><strong>{m.name}</strong> ({m.points}): {m.criterion}</span></li>{/each}
          </ol>
        {:else}
          <div class="actions first"><button class="btn" onclick={showSolution}>Show solution</button></div>
          {#if solutionError}<p class="status warn">{solutionError}</p>{/if}
        {/if}
      </section>
    {/if}

    <section class="card">
      <h2 class="first">Leaderboard {final ? "" : "(unverified)"}</h2>
      {#if !board.length}
        <p class="muted">No scores yet</p>
      {:else}
        <ol class="board">
          {#each board as r, i (r.uid)}
            <li class:me={r.uid === session.user?.uid}><span class="rank">{i + 1}</span><a href="/profile/{r.uid}">{r.name}</a><span class="pts">{r.points}/{total}</span></li>
          {/each}
        </ol>
      {/if}
      {#if !final}<p class="muted small">Final once moderation ends after {fmtDay(finalOn - 1)}. Only verified scores count.</p>{/if}
    </section>
  {/if}

  {#if past.length}
    <nav class="past" aria-label="Other months">
      <span class="muted">Other months</span>
      {#if month !== thisMonth}<a href={href(thisMonth, year)}>{monthLabel(thisMonth)}</a>{/if}
      {#each past as m (m)}<a href={href(m, year)}>{monthLabel(m)}</a>{/each}
    </nav>
  {/if}
</div>

<style>
  .crumbs { margin: 0 0 14px; font-size: 13px; color: var(--muted); }
  .crumbs a { color: var(--muted); text-decoration: none; }
  header { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
  h1 { margin: 0; font-size: 26px; }
  .years { display: flex; gap: 4px; background: var(--region); border-radius: 999px; padding: 3px; }
  .years a { padding: 5px 12px; border-radius: 999px; font-size: 13px; color: var(--muted); text-decoration: none; }
  .years a.on { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.08); }
  .facts { display: flex; flex-wrap: wrap; gap: 6px 22px; margin: 14px 0 16px; font-size: 14px; }
  .facts div { display: flex; flex-direction: column; gap: 2px; }
  .facts dt { font-size: 11px; color: var(--muted); }
  .facts dd { margin: 0; }
  .card { margin-top: 16px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; overflow-wrap: anywhere; }
  @media (max-width: 640px) { .card { padding: 16px; } }
  h2 { font-family: var(--font-body); font-size: 12px; font-weight: 500; color: var(--muted); margin: 18px 0 8px; }
  h2.first { margin-top: 0; }
  .status { margin: 12px 0 0; font-weight: 600; }
  .status.warn { color: var(--danger, #b3261e); }
  .status.ok { color: var(--accent); }
  .actions { display: flex; gap: 8px 12px; flex-wrap: wrap; align-items: center; margin-top: 14px; }
  .actions.first { margin-top: 0; }
  .small { font-size: 12px; margin: 10px 0 0; }
  .milestones, .marks, .subs, .board { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  .milestones li, .subs li, .board li { display: flex; gap: 10px; justify-content: space-between; align-items: baseline; font-size: 14px; }
  .milestones.guide li { display: block; }
  .pts { font-variant-numeric: tabular-nums; color: var(--muted); white-space: nowrap; }
  .pts.full { color: var(--accent); font-weight: 600; }
  .marks li { display: grid; grid-template-columns: 1fr auto; gap: 2px 10px; font-size: 14px; }
  .marks .fb { grid-column: 1 / -1; color: var(--muted); font-size: 13px; }
  p.fb { margin: 12px 0 0; font-size: 14px; }
  .board li .rank { width: 24px; color: var(--muted); }
  .board li a { flex: 1; color: var(--ink); text-decoration: none; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .board li.me a { font-weight: 600; }
  .pledge ul { margin: 0 0 12px; padding-left: 18px; font-size: 14px; display: flex; flex-direction: column; gap: 4px; }
  .tick { display: flex; gap: 8px; align-items: baseline; font-size: 14px; }
  .tick.lend { margin: 14px 0 0; flex-wrap: wrap; }
  .timer { font-variant-numeric: tabular-nums; font-weight: 600; margin: 0 0 10px; }
  .timer.low { color: var(--danger, #b3261e); }
  .fu { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; font-size: 14px; }
  .fu textarea { width: 100%; box-sizing: border-box; font: inherit; padding: 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg, var(--surface)); color: var(--ink); }
  .past { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 22px; font-size: 13px; }
  .past a { color: var(--muted); }
</style>
