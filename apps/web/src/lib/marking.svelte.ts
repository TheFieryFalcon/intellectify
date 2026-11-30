/**
 * Free-response marking queue (SPEC §10.2). Answers are saved as jobs first, then marked one at a
 * time: by /api/mark (the free, shared Groq key) or directly by the student's own key (SPEC §10.4).
 * Busy or offline: the job waits and retries with backoff, and resumes on the next visit. A result is
 * applied to θ, ranks, XP and achievements when it lands, using θ as it is then.
 */
import { takeSignals } from "./paste";
import { CONFIG, tierOf, writtenCredit, writtenOutcome, writtenSubmissions, type AnswerMode } from "@intellectify/engine";
import {
  GEMINI_ENDPOINT,
  MARK_SCHEMA,
  allCriteria,
  consensus,
  effortLevel,
  markingMessages,
  markWithModels,
  MarkingError,
  scoreMarking,
  type Appeal,
  type MarkResult,
} from "@intellectify/content/marking";
import { addHistory, type HistoryMode } from "./history";
import { fillServed, type WordPicks } from "@intellectify/content/template";
import type { Backend, MarkingJob, User } from "./backend";
import { loadByok, loadEffort, type Byok } from "./byok";
import { loadCourse, loadQuestions, loadSectionReviews, loadUnitReviews, loadWords, type QuestionT } from "./content";
import { achievementsFor } from "./achievements.svelte";
import { onDaily } from "./achievements";
import { dailySolved } from "./daily";
import { answerLemmas } from "./economy.svelte";
import { perthDay, profileFor } from "./profile.svelte";
import { recordAppeal, recordMarked } from "./record";
import { courseProgress } from "./session.svelte";

/** "Marked" toasts for the layout to show. */
export const markingToasts = $state<{ jobId: string; course: string; score: number; appeal: boolean }[]>([]);

const MIN_DELAY = 15_000;
const MAX_DELAY = 30 * 60_000;
/** Backoff: 15 s, 30 s, 1 min, … capped at 30 min, ±20% jitter; Retry-After wins if longer. */
export function nextDelay(attempts: number, retryAfterMs = 0): number {
  const base = Math.min(MAX_DELAY, MIN_DELAY * 2 ** Math.max(0, attempts - 1));
  return Math.max(retryAfterMs, Math.round(base * (0.8 + Math.random() * 0.4)));
}

/** The filled question a job was answered on (null if it no longer exists). */
export async function jobQuestion(job: Pick<MarkingJob, "course" | "skill" | "questionId" | "variant" | "words">): Promise<QuestionT | null> {
  const [pool, lists] = await Promise.all([loadQuestions(fetch, job.course, job.skill), loadWords(fetch)]);
  const q = pool.find((x) => x.id === job.questionId) ?? (await reviewQuestion(job.course, job.skill, job.questionId));
  if (!q || (job.variant !== null && !q.variants?.[job.variant])) return null;
  return fillServed(q, job.variant, job.words ?? null, lists);
}

/**
 * Quiz and Challenge questions (SPEC §8) live in review files, not practice pools: look in the review pools
 * of the skill's section and unit, as the server does (netlify/lib/mark.ts).
 */
async function reviewQuestion(course: string, skill: string, id: string): Promise<QuestionT | undefined> {
  const bundle = await loadCourse(fetch, course);
  for (const unit of bundle.units) {
    const section = unit.sections.find((s) => s.skills.some((k) => k.id === skill));
    if (!section) continue;
    const [sec, uni] = await Promise.all([loadSectionReviews(fetch, course, section.id), loadUnitReviews(fetch, course, unit.number)]);
    return [...(sec.sectionQuiz ?? []), ...(sec.challenge ?? []), ...(uni.unitQuiz ?? [])].find((x) => x.id === id);
  }
  return undefined;
}

class RetryLater extends Error {
  constructor(
    message: string,
    readonly retryAfterMs = 0,
  ) {
    super(message);
  }
}
class GiveUp extends Error {}

/** Mark with the student's own key, straight from the browser, at their chosen effort (SPEC §10.4). */
async function markWithOwnKey(byok: Byok, question: QuestionT, answers: Record<string, string>, appeal?: Appeal): Promise<MarkResult> {
  const level = effortLevel(byok.provider, loadEffort(byok.provider));
  if (byok.provider === "anthropic") {
    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey: byok.key, dangerouslyAllowBrowser: true, maxRetries: 1 });
    const [system, user] = markingMessages(question, answers, appeal);
    const model = level.models[0]!;
    // One run: a refusal is final, a cut-off reply is retried later.
    const run = async () => {
      const res = await client.beta.messages
        .stream({
          model,
          max_tokens: 64000,
          // Haiku has no server-side fallback for refusals.
          ...(model.includes("haiku") ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }),
          output_config: { effort: level.effort, format: { type: "json_schema", schema: MARK_SCHEMA as unknown as Record<string, unknown> } },
          system: system!.content,
          messages: [{ role: "user", content: user!.content }],
        })
        .finalMessage();
      if (res.stop_reason === "refusal") throw new GiveUp("Claude declined to mark this answer.");
      if (res.stop_reason === "max_tokens") throw new RetryLater("Claude's reply was cut off.");
      return { reply: JSON.parse(res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("")) as unknown, model: res.model };
    };
    try {
      const settled = await Promise.allSettled(Array.from({ length: level.runs }, run));
      const ok = settled.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
      if (!ok.length) throw (settled[0] as PromiseRejectedResult).reason;
      return scoreMarking(question, consensus(ok.map((o) => o.reply), Object.fromEntries(allCriteria(question).map((c) => [c.id, c.points]))), ok[0]!.model);
    } catch (e) {
      if (e instanceof GiveUp || e instanceof RetryLater) throw e;
      if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) throw new GiveUp("Your Claude key was refused. Check it in Settings.");
      if (e instanceof Anthropic.RateLimitError) throw new RetryLater("Your Claude key is rate-limited.", 60_000);
      if (e instanceof Anthropic.APIError) throw new RetryLater(`Claude: ${e.message}`);
      throw new RetryLater((e as Error).message);
    }
  }
  const openai = byok.provider === "openai";
  try {
    return await markWithModels({
      question,
      answers,
      appeal,
      endpoint: openai ? "https://api.openai.com/v1/chat/completions" : GEMINI_ENDPOINT,
      key: byok.key,
      models: level.models,
      reasoningEffort: level.effort as "low" | "medium" | "high",
      samples: level.runs,
      // No 60 s function limit in the browser: room for slower models and more runs.
      timeout: 90_000,
      budget: 180_000,
    });
  } catch (e) {
    const err = e instanceof MarkingError ? e : new MarkingError((e as Error).message, 503);
    if (err.status === 401 || err.status === 403) throw new GiveUp(`Your ${openai ? "OpenAI" : "Gemini"} key was refused. Check it in Settings.`);
    throw new RetryLater(err.message, err.status === 429 ? 60_000 : 0);
  }
}

/** Mark with the free shared key on the server. */
async function markOnServer(backend: Backend, job: MarkingJob, appeal?: Appeal): Promise<MarkResult> {
  const token = await backend.idToken();
  let res: Response;
  try {
    res = await fetch("/api/mark", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ course: job.course, skill: job.skill, questionId: job.questionId, variant: job.variant, words: job.words ?? null, answers: job.answers, appeal, effort: loadEffort("free") }),
    });
  } catch {
    throw new RetryLater("Offline");
  }
  const body = (await res.json().catch(() => ({}))) as { result?: MarkResult; error?: string };
  if (res.ok && body.result) return body.result;
  const retryAfter = Number(res.headers.get("Retry-After")) * 1000 || 0;
  // Unknown question, bad request: retrying won't help.
  if (res.status === 400 || res.status === 404 || res.status === 405) throw new GiveUp(body.error ?? `HTTP ${res.status}`);
  throw new RetryLater(body.error ?? `HTTP ${res.status}`, retryAfter);
}

/** Kept, so its mark counts (older jobs and the daily have no decision: kept). */
export const isKept = (job: MarkingJob) => (job.decision ?? "kept") === "kept";
/** Done with: the mark is kept (or it can't be marked). The solution shows from here on (docs/proposal-iterate-mode.md §6). */
export const settled = (job: MarkingJob) => job.status === "failed" || (job.status === "marked" && isKept(job));
/**
 * Submissions allowed: 2 per answer in normal mode; in Iterate Mode, 3 per question per day on the free marker
 * (`usedToday` counts them), unlimited with an own key.
 */
export const submissionLimit = (job: MarkingJob, ownKey = !!loadByok()) => writtenSubmissions(job.answerMode ?? "normal", ownKey);
/** An Iterate proof must pass before the student moves on (docs/proposal-iterate-mode.md §6). */
export const passes = (score: number) => score >= CONFIG.freeResponseThreshold;
/** The student can still revise and resubmit this answer. */
export const canResubmit = (job: MarkingJob, ownKey = !!loadByok(), usedToday = 0) => {
  if (job.status !== "marked" || job.decision !== "pending") return false;
  if (job.answerMode === "iterate") return usedToday < submissionLimit(job, ownKey);
  return (job.submission ?? 1) < submissionLimit(job, ownKey);
};
/** The Iterate free cap is used up for today: more tomorrow, or with an own key. */
export const cappedToday = (job: MarkingJob, ownKey = !!loadByok(), usedToday = 0) =>
  job.answerMode === "iterate" && job.status === "marked" && job.decision === "pending" && usedToday >= submissionLimit(job, ownKey);
/**
 * A written answer's outcome for quiz summaries and Challenge averages: null until the score is kept,
 * then the pass line on the final score times the kept submission's credit; 0 if it can't be marked.
 */
export function jobOutcome(job: MarkingJob | null | undefined): number | null {
  if (!job) return null;
  if (job.status === "failed") return 0;
  const res = job.appeal?.result ?? job.result;
  if (job.status !== "marked" || !res || !isKept(job)) return null;
  return writtenOutcome(res.score, job.credit ?? 1);
}
/** First-try for achievements: kept, on the first submission, at the pass line. */
export const jobFirstTry = (job: MarkingJob | null | undefined): boolean => {
  const res = job?.appeal?.result ?? job?.result;
  return !!job && !!res && isKept(job) && (job.submission ?? 1) === 1 && res.score >= 0.6;
};
/** An undecided first mark (normal mode) is kept automatically this long after it arrives. */
export const KEEP_AFTER_MS = 24 * 3_600_000;

export class MarkingQueue {
  jobs = $state<MarkingJob[]>([]);
  loaded = $state(false);
  /** Job id being marked right now. */
  busy = $state<string | null>(null);
  private timer: ReturnType<typeof setTimeout> | null = null;
  private loading: Promise<void> | null = null;
  private applying = new Set<string>();

  constructor(
    private readonly backend: Backend,
    private readonly user: User,
  ) {}

  load(): Promise<void> {
    return (this.loading ??= (async () => {
      try {
        this.jobs = await this.backend.loadMarkingJobs(this.user.uid);
      } catch {
        this.jobs = [];
      }
      this.loaded = true;
      this.schedule(0);
    })());
  }

  job(id: string) {
    return this.jobs.find((j) => j.id === id) ?? null;
  }

  /** Iterate submissions of this job's question made today (Perth), for the free daily cap. */
  usedToday(job: MarkingJob) {
    const today = perthDay();
    return this.jobs.filter((j) => j.course === job.course && j.questionId === job.questionId && j.answerMode === "iterate" && perthDay(new Date(j.createdAt)) === today).length;
  }

  /** The student can resubmit now (normal limit, or Iterate's free daily cap). */
  canResubmit(job: MarkingJob) {
    return canResubmit(job, !!loadByok(), this.usedToday(job));
  }

  /** Drop an Iterate proof left 7 days without a passing mark: never applied (docs/proposal-iterate-mode.md §7). */
  async drop(jobId: string) {
    const job = this.head(jobId);
    if (!job || isKept(job) || job.decision === "dropped") return;
    await this.put({ ...job, decision: "dropped", status: job.status === "pending" ? "failed" : job.status, lastError: job.status === "pending" ? "Dropped after 7 days" : job.lastError });
  }

  /** The latest submission of the answer `id` started: follows resubmissions to the newest job. */
  head(id: string) {
    let job = this.job(id);
    for (let i = 0; job?.nextJobId && i < 100; i++) job = this.job(job.nextJobId) ?? job;
    return job;
  }

  /** Answers waiting for a mark (first marks and appeals). */
  get waiting() {
    return this.jobs.filter((j) => j.status === "pending" || j.appeal?.status === "pending").length;
  }

  /** Queue an answer for marking. Saved before anything else, so it survives closing the app. */
  async submit(input: {
    course: string;
    skill: string;
    question: QuestionT;
    variant: number | null;
    words?: WordPicks | null;
    daily?: string | null;
    dailyFirst?: boolean;
    mode?: HistoryMode;
    answers: Record<string, string>;
    /** The rules it was answered under (docs/proposal-iterate-mode.md). */
    answerMode?: AnswerMode;
    /** Internal: a resubmission of an earlier job. */
    previous?: MarkingJob;
  }): Promise<MarkingJob> {
    await this.load();
    const now = Date.now();
    const signals = takeSignals();
    const answerMode = input.answerMode ?? input.previous?.answerMode ?? "normal";
    const from: HistoryMode = input.mode ?? input.previous?.from ?? (input.daily ? "daily" : "practice");
    const submission = (input.previous?.submission ?? 0) + 1;
    // The daily keeps its own Try again, so its answers are kept as soon as they're marked.
    const terms = input.daily
      ? {}
      : {
          answerMode,
          submission,
          credit: writtenCredit(tierOf(input.question.rating), submission, answerMode),
          decision: "pending" as const,
          previousJobId: input.previous?.id ?? null,
          from,
        };
    const job: MarkingJob = {
      id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
      course: input.course,
      skill: input.skill,
      questionId: input.question.id,
      questionVersion: input.question.version,
      variant: input.variant,
      words: input.words ?? null,
      ...(input.daily ? { daily: input.daily, dailyFirst: input.dailyFirst ?? true } : {}),
      answers: input.answers,
      createdAt: now,
      status: "pending",
      attempts: 0,
      nextTryAt: now,
      lastError: null,
      result: null,
      applied: false,
      appeal: null,
      ...(signals ? { signals } : {}),
      ...terms,
    };
    await this.put(job);
    addHistory({
      course: input.course,
      skill: input.skill,
      questionId: input.question.id,
      variant: input.variant,
      words: input.words ?? null,
      mode: from,
      answers: input.question.parts.map((p) => input.answers[p.id] ?? ""),
      solvedOn: null,
      outcome: null,
      jobId: job.id,
      at: now,
      ...(answerMode === "iterate" ? { iterate: true } : {}),
    });
    this.schedule(0);
    return job;
  }

  /** Keep this mark: it's applied to θ, ranks, XP and achievements now (docs/proposal-iterate-mode.md §6). */
  async keep(jobId: string) {
    const job = this.job(jobId);
    if (!job || job.decision !== "pending" || job.status !== "marked") return;
    const kept: MarkingJob = { ...job, decision: "kept" };
    await this.put(kept);
    await this.apply(kept);
  }

  /** Revise and resubmit: a new job for the same question, numbers and words; this one is never applied. */
  async resubmit(jobId: string, answers: Record<string, string>): Promise<MarkingJob | null> {
    const job = this.job(jobId);
    if (!job || !this.canResubmit(job)) return null;
    const question = await jobQuestion(job);
    if (!question) return null;
    const next = await this.submit({
      course: job.course,
      skill: job.skill,
      question,
      variant: job.variant,
      words: job.words ?? null,
      answers,
      previous: job,
    });
    await this.put({ ...(this.job(job.id) ?? job), decision: "resubmitted", nextJobId: next.id });
    return next;
  }

  /** One appeal per kept mark (SPEC §10.3); none in Iterate Mode, where resubmitting replaces appealing. */
  async appeal(jobId: string, argument: string) {
    const job = this.job(jobId);
    if (!job || job.status !== "marked" || job.appeal || !isKept(job) || job.answerMode === "iterate") return;
    await this.put({ ...job, appeal: { argument, status: "pending", attempts: 0, nextTryAt: Date.now(), lastError: null, result: null, applied: false } });
    this.schedule(0);
  }

  /** Try now (the "Retry now" and "Try again" buttons). */
  retryNow(jobId: string) {
    const job = this.job(jobId);
    if (!job || job.decision === "dropped") return;
    if (job.status === "pending") void this.put({ ...job, nextTryAt: Date.now() });
    // A failed answer (e.g. the server couldn't find the question) gets a fresh start.
    else if (job.status === "failed") void this.put({ ...job, status: "pending", attempts: 0, nextTryAt: Date.now(), lastError: null });
    else if (job.appeal?.status === "pending") void this.put({ ...job, appeal: { ...job.appeal, nextTryAt: Date.now() } });
    this.schedule(0);
  }

  stop() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  private async put(job: MarkingJob) {
    const i = this.jobs.findIndex((j) => j.id === job.id);
    this.jobs = i < 0 ? [job, ...this.jobs] : this.jobs.map((j) => (j.id === job.id ? job : j));
    try {
      await this.backend.saveMarkingJob(this.user.uid, job);
    } catch {
      /* kept in memory; saved again on the next change */
    }
  }

  /** Run again when the next job is due. */
  private schedule(ms: number) {
    if (typeof window === "undefined") return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.tick(), Math.max(0, ms));
  }

  private async tick() {
    this.timer = null;
    if (this.busy) return;
    // An undecided mark is kept after 24 hours, so its answer still counts. Not in Iterate Mode: a proof that
    // hasn't passed is never kept (practice drops it after 7 days instead).
    for (const job of this.jobs) {
      if (job.status === "marked" && job.decision === "pending" && job.answerMode !== "iterate" && Date.now() - (job.markedAt ?? job.createdAt) > KEEP_AFTER_MS)
        await this.put({ ...job, decision: "kept" });
    }
    // Apply any results not yet applied (e.g. marked on another device, or before a reload).
    for (const job of this.jobs) void this.apply(job);

    const now = Date.now();
    const due = this.jobs
      .filter((j) => (j.status === "pending" && j.nextTryAt <= now) || (j.appeal?.status === "pending" && j.appeal.nextTryAt <= now))
      .sort((a, b) => a.createdAt - b.createdAt)[0];
    if (due) await this.attempt(due);

    const next = Math.min(
      ...this.jobs.flatMap((j) => [j.status === "pending" ? j.nextTryAt : Infinity, j.appeal?.status === "pending" ? j.appeal.nextTryAt : Infinity]),
    );
    if (Number.isFinite(next)) this.schedule(next - Date.now());
  }

  private async attempt(job: MarkingJob) {
    const isAppeal = job.status === "marked" && job.appeal?.status === "pending";
    this.busy = job.id;
    try {
      const question = await jobQuestion(job);
      if (!question) throw new GiveUp("This question no longer exists.");
      const appeal: Appeal | undefined = isAppeal ? { argument: job.appeal!.argument, previous: job.result! } : undefined;
      const byok = loadByok();
      const result = byok ? await markWithOwnKey(byok, question, job.answers, appeal) : await markOnServer(this.backend, job, appeal);
      const updated: MarkingJob = isAppeal
        ? { ...job, appeal: { ...job.appeal!, status: "marked", result, lastError: null, attempts: job.appeal!.attempts + 1 } }
        : {
            ...job,
            status: "marked",
            result,
            lastError: null,
            attempts: job.attempts + 1,
            markedAt: Date.now(),
            // Normal mode: the last submission allowed is kept as soon as it's marked. Iterate Mode: a passing
            // proof is kept at once; below the pass line the student must revise (docs/proposal-iterate-mode.md §6).
            ...(job.decision === "pending" && (job.answerMode === "iterate" ? passes(result.score) : (job.submission ?? 1) >= submissionLimit(job)) ? { decision: "kept" as const } : {}),
          };
      await this.put(updated);
      await this.apply(updated);
      markingToasts.push({ jobId: job.id, course: job.course, score: result.score, appeal: isAppeal });
    } catch (e) {
      const msg = (e as Error).message;
      if (e instanceof GiveUp) {
        await this.put(isAppeal ? { ...job, appeal: { ...job.appeal!, status: "failed", lastError: msg } } : { ...job, status: "failed", lastError: msg });
      } else {
        const retryAfter = e instanceof RetryLater ? e.retryAfterMs : 0;
        if (isAppeal) {
          const a = job.appeal!;
          await this.put({ ...job, appeal: { ...a, attempts: a.attempts + 1, nextTryAt: Date.now() + nextDelay(a.attempts + 1, retryAfter), lastError: msg } });
        } else {
          await this.put({ ...job, attempts: job.attempts + 1, nextTryAt: Date.now() + nextDelay(job.attempts + 1, retryAfter), lastError: msg });
        }
      }
    } finally {
      this.busy = null;
    }
  }

  /** Apply a mark (or an appeal's correction) to progress, once. */
  private async apply(job: MarkingJob) {
    const first = job.status === "marked" && job.result && !job.applied && isKept(job);
    const appeal = job.applied && job.appeal?.status === "marked" && job.appeal.result && !job.appeal.applied;
    if ((!first && !appeal) || this.applying.has(job.id)) return;
    this.applying.add(job.id);
    try {
      const [course, question] = await Promise.all([loadCourse(fetch, job.course), jobQuestion(job)]);
      const store = courseProgress(job.course);
      if (!question || !store) return;
      await store.ready;
      const profile = profileFor(this.backend, this.user);
      if (first) {
        const r = await recordMarked({
          course,
          store,
          profile,
          achievements: achievementsFor(this.backend, this.user, course),
          question,
          variant: job.variant,
          answers: job.answers,
          mark: job.result!,
          jobId: job.id,
          answeredAt: job.createdAt,
          terms: { mode: job.answerMode ?? "normal", credit: job.credit ?? 1 },
        });
        // A written daily problem counts as solved only at full marks, and not once its solution was shown (SPEC §8.5).
        const daily = job.daily && profile ? await profile.recordDaily(job.daily, job.daily.split(":")[0]!, dailySolved(job.result!.score) && !r.peeked, tierOf(question.rating)) : null;
        const dailyXp = daily?.bonus ?? 0;
        const p = r.summary.primary;
        const lemmas = answerLemmas.current ? answerLemmas.current.parts.reduce((t, p) => t + p.lemmas, 0) + (answerLemmas.current.warp?.lemmas ?? 0) : 0;
        const effect = { ...(r.peeked ? { peeked: true } : {}), xp: r.xp + dailyXp, lemmas, outcome: r.summary.outcome, theta: p.after.theta, deltaTheta: p.deltaTheta, rankBefore: p.rankBefore, rankAfter: p.rankAfter };
        await this.put({ ...(this.job(job.id) ?? job), applied: true, effect });
        if (job.daily && profile) {
          const day = job.daily.split(":")[0]!;
          const solved = daily?.solved ?? false;
          // A written answer is one submission, so a solve is first-try unless an earlier attempt at today's problem came first.
          await achievementsFor(this.backend, this.user, course)?.event(
            (s) => onDaily(s, { day, solved, firstTry: solved && job.dailyFirst !== false, streak: profile.profile.daily?.streak ?? 0 }),
            store,
            profile,
          );
        }
      } else if (job.effect?.peeked) {
        // A peeked answer left θ alone (docs/proposal-solution-peek.md), so its re-mark has nothing to correct.
        const cur = this.job(job.id) ?? job;
        await this.put({ ...cur, appeal: { ...cur.appeal!, applied: true } });
      } else {
        await recordAppeal({ course, store, profile, question, first: job.result!, second: job.appeal!.result!, achievements: achievementsFor(this.backend, this.user, course), credit: job.credit ?? 1 });
        const cur = this.job(job.id) ?? job;
        await this.put({ ...cur, appeal: { ...cur.appeal!, applied: true } });
      }
    } finally {
      this.applying.delete(job.id);
    }
  }
}

let current: { key: string; queue: MarkingQueue } | null = null;
/** The signed-in student's marking queue, loaded on first use. */
export function markingFor(backend: Backend | null, user: User | null): MarkingQueue | null {
  if (!backend || !user) return null;
  if (current?.key !== user.uid) {
    current?.queue.stop();
    current = { key: user.uid, queue: new MarkingQueue(backend, user) };
    void current.queue.load();
  }
  return current.queue;
}
