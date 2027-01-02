/**
 * Free-response marking queue (SPEC §10.2). Answers are saved as jobs first, then marked one at a
 * time: by /api/mark (the free, shared Groq key) or directly by the student's own key (SPEC §10.4).
 * Busy or offline: the job waits and retries with backoff, and resumes on the next visit. A result is
 * applied to θ, ranks, XP and achievements when it lands, using θ as it is then.
 */
import { takeSignals } from "./paste";
import { CONFIG, tierOf, writtenCredit, writtenOutcome, writtenSubmissions, type AnswerMode } from "@intellectify/engine";
import { effortLevel, withAutoParts, type Appeal, type MarkResult } from "@intellectify/content/marking";
import { addHistory, type HistoryMode } from "./history";
import { fillServed, type WordPicks } from "@intellectify/content/template";
import type { Backend, MarkingJob, User } from "./backend";
import { checkAutoParts } from "./autoParts";
import { loadByok, loadEffort } from "./byok";
import { GiveUp, markWithOwnKey as markWithKey, RetryLater, type OwnKey } from "@intellectify/content/own-key";
import { loadCourse, loadQuestions, loadSectionReviews, loadUnitReviews, loadWords, type QuestionT } from "./content";
import { achievementsFor } from "./achievements.svelte";
import { onDaily } from "./achievements";
import { courseStreak, dailySolved } from "./daily";
import { answerLemmas } from "./economy.svelte";
import { perthDay, profileFor } from "./profile.svelte";
import { recordAppeal, recordMarked } from "./record";
import { courseProgress } from "./session.svelte";
import { DEVICE, onRemoteChange, onReturn } from "./sync";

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
 * of the skill's section and unit, as the server does (worker/lib/mark.ts).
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

/** Mark with the student's own key, straight from the browser, at their chosen effort (SPEC §10.4). */
const markWithOwnKey = (byok: OwnKey, question: QuestionT, answers: Record<string, string>, appeal?: Appeal) =>
  markWithKey(byok, effortLevel(byok.provider, loadEffort(byok.provider)), question, answers, appeal);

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
/**
 * A mark that's kept the moment it arrives. Normal mode: full marks (nothing left to revise) or the last
 * submission allowed. Iterate Mode: a passing proof (docs/proposal-iterate-mode.md §6).
 */
export const keptOnMark = (job: MarkingJob, score: number, ownKey = !!loadByok()) =>
  job.decision === "pending" &&
  (job.answerMode === "iterate" ? passes(score) : score >= 1 - 1e-9 || (job.submission ?? 1) >= submissionLimit(job, ownKey));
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

/** How long one tab has to mark an answer, or to apply its mark, before another may (SPEC §10.2). */
/** Before trying again a job that couldn't be read or claimed. */
const RECHECK_MS = 30_000;
const newId = (at = Date.now()) => `${at}-${Math.random().toString(36).slice(2, 8)}`;
const MARK_LEASE_MS = 5 * 60_000;
const APPLY_LEASE_MS = 2 * 60_000;
/** Jobs saved late by a device that was offline: read this far back to catch them. */
const LATE_MS = 60 * 60_000;
/** Another tab or device is working on this job. */
const takenElsewhere = (job: MarkingJob, now = Date.now()) => !!job.lease && job.lease.by !== DEVICE && job.lease.until > now;
const dueNow = (job: MarkingJob, now = Date.now()) =>
  !takenElsewhere(job, now) && ((job.status === "pending" && job.nextTryAt <= now) || (job.status === "marked" && job.appeal?.status === "pending" && job.appeal.nextTryAt <= now));
/** What of this job's marks still has to be applied to progress. */
const unapplied = (job: MarkingJob): "first" | "appeal" | null =>
  job.status === "marked" && job.result && !job.applied && isKept(job)
    ? "first"
    : job.applied && job.appeal?.status === "marked" && job.appeal.result && !job.appeal.applied
      ? "appeal"
      : null;

/** A change to a job as it is now; null when it no longer applies (another device got there first). */
type Change = (job: MarkingJob) => MarkingJob | null;

/** Every change is made to the job as saved at that moment, never to this device's copy of it (SPEC §10.2). */
export class MarkingQueue {
  jobs = $state<MarkingJob[]>([]);
  loaded = $state(false);
  /** Job id being marked right now. */
  busy = $state<string | null>(null);
  private timer: ReturnType<typeof setTimeout> | null = null;
  private loading: Promise<void> | null = null;
  private applying = new Set<string>();
  /** When the saved jobs were last read; null until a read has worked. */
  private readAt: number | null = null;
  /** Changes that couldn't be saved, by job, oldest first. */
  private unsaved = new Map<string, Change[]>();
  private stops: (() => void)[] = [];

  constructor(
    private readonly backend: Backend,
    private readonly user: User,
  ) {}

  load(): Promise<void> {
    return (this.loading ??= (async () => {
      const at = Date.now();
      try {
        this.jobs = await this.backend.loadMarkingJobs(this.user.uid);
        this.readAt = at;
      } catch {
        this.jobs = [];
      }
      this.stops = [onRemoteChange(() => this.refresh()), onReturn(() => void this.refresh().catch(() => {}))];
      this.loaded = true;
      this.schedule(0);
    })());
  }

  /** Take in jobs other devices added or changed, and save again what couldn't be. */
  async refresh() {
    if (!this.loaded) return;
    for (const [id, changes] of [...this.unsaved]) {
      this.unsaved.delete(id);
      for (const c of changes) await this.change(id, c);
    }
    const at = Date.now();
    const fresh = await this.backend.loadMarkingJobs(this.user.uid, this.readAt === null ? undefined : this.readAt - LATE_MS);
    this.readAt = at;
    for (const job of fresh) if (!this.unsaved.has(job.id)) this.set(job);
    this.schedule(0);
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
    const head = this.head(jobId);
    if (!head) return;
    await this.change(head.id, (job) =>
      job.decision !== "pending" ? null : { ...job, decision: "dropped", status: job.status === "pending" ? "failed" : job.status, lastError: job.status === "pending" ? "Dropped after 7 days" : job.lastError },
    );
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
    /** Internal: the id a resubmission was announced under. */
    id?: string;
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
      id: input.id ?? newId(now),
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
    await this.add(job);
    addHistory({
      id: job.id,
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
    const kept = await this.change(jobId, (job) => (job.decision === "pending" && job.status === "marked" ? { ...job, decision: "kept" } : null));
    if (kept) await this.apply(kept);
  }

  /** Revise and resubmit: a new job for the same question, numbers and words; this one is never applied. */
  async resubmit(jobId: string, answers: Record<string, string>): Promise<MarkingJob | null> {
    const job = this.job(jobId);
    if (!job || !this.canResubmit(job)) return null;
    const question = await jobQuestion(job);
    if (!question) return null;
    // Decided first, so an answer resubmitted or kept on another device isn't resubmitted again here.
    const id = newId();
    if (!(await this.change(job.id, (j) => (j.decision === "pending" && j.status === "marked" ? { ...j, decision: "resubmitted", nextJobId: id } : null)))) return null;
    return this.submit({
      id,
      course: job.course,
      skill: job.skill,
      question,
      variant: job.variant,
      words: job.words ?? null,
      answers,
      previous: job,
    });
  }

  /** One appeal per kept mark (SPEC §10.3); none in Iterate Mode, where resubmitting replaces appealing. */
  async appeal(jobId: string, argument: string) {
    await this.change(jobId, (job) =>
      job.status !== "marked" || job.appeal || !isKept(job) || job.answerMode === "iterate"
        ? null
        : { ...job, appeal: { argument, status: "pending", attempts: 0, nextTryAt: Date.now(), lastError: null, result: null, applied: false } },
    );
    this.schedule(0);
  }

  /** Try now (the "Retry now" and "Try again" buttons). */
  retryNow(jobId: string) {
    void this.change(jobId, (job) => {
      if (job.decision === "dropped") return null;
      const nextTryAt = Date.now();
      if (job.status === "pending") return { ...job, nextTryAt };
      // A failed answer (e.g. the server couldn't find the question) gets a fresh start.
      if (job.status === "failed") return { ...job, status: "pending", attempts: 0, nextTryAt, lastError: null };
      return job.appeal?.status === "pending" ? { ...job, appeal: { ...job.appeal, nextTryAt } } : null;
    }).then(() => this.schedule(0));
  }

  stop() {
    for (const f of this.stops.splice(0)) f();
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  private set(job: MarkingJob) {
    this.jobs = this.jobs.some((j) => j.id === job.id) ? this.jobs.map((j) => (j.id === job.id ? job : j)) : [job, ...this.jobs].sort((a, b) => b.createdAt - a.createdAt);
  }

  /** Save a new answer. Never over a saved copy: the queue may have claimed it for marking already, and losing that claim would mark it twice. */
  private async add(job: MarkingJob) {
    this.set({ ...job, updatedAt: Date.now() });
    await this.change(job.id, (j) => j);
  }

  private later(id: string, change: Change) {
    this.unsaved.set(id, [...(this.unsaved.get(id) ?? []), change]);
  }

  /**
   * Change a job as it is saved now. Resolves to the changed job, or null if the change no longer applies. One
   * that can't be saved still counts here and is saved later, unless `online`: then nothing changes.
   */
  private async change(id: string, change: Change, online = false): Promise<MarkingJob | null> {
    const mine = this.job(id);
    const local = mine && ($state.snapshot(mine) as MarkingJob);
    let changed = false;
    try {
      if (this.unsaved.has(id)) throw new Error("earlier changes first");
      const now = await this.backend.updateMarkingJob(this.user.uid, id, (saved) => {
        const job = saved ?? local;
        const next = job && change(job);
        changed = !!next;
        return next ? { ...next, updatedAt: Date.now() } : null;
      });
      if (now) this.set(now);
      return changed ? now : null;
    } catch {
      const next = !online && local ? change(local) : null;
      if (!next) return null;
      this.later(id, change);
      this.set(next);
      return next;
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
    // hasn't passed is never kept (practice drops it after 7 days instead). A full mark left undecided (marked
    // before full marks were kept at once) is kept now.
    for (const job of this.jobs) {
      if (job.status !== "marked" || job.decision !== "pending" || !job.result) continue;
      const stale = job.answerMode !== "iterate" && Date.now() - (job.markedAt ?? job.createdAt) > KEEP_AFTER_MS;
      if (stale || keptOnMark(job, job.result.score)) await this.change(job.id, (j) => (j.decision === "pending" && j.status === "marked" ? { ...j, decision: "kept" } : null));
    }
    // Apply any results not yet applied (e.g. marked on another device, or before a reload).
    for (const job of this.jobs) void this.apply(job);

    const now = Date.now();
    const due = this.jobs
      .filter((j) => dueNow(j, now))
      .sort((a, b) => a.createdAt - b.createdAt)[0];
    if (due) await this.attempt(due);

    const next = Math.min(
      ...this.jobs.map((j) => {
        const at = Math.min(j.status === "pending" ? j.nextTryAt : Infinity, j.appeal?.status === "pending" ? j.appeal.nextTryAt : Infinity, unapplied(j) && takenElsewhere(j) ? now : Infinity);
        return Number.isFinite(at) && takenElsewhere(j) ? Math.max(at, j.lease!.until) : at;
      }),
    );
    // A job that couldn't be claimed (offline) is still due: wait a little before trying it again.
    if (Number.isFinite(next)) this.schedule(Math.max(next - Date.now(), due && dueNow(this.job(due.id) ?? due) ? RECHECK_MS : 0));
  }

  private async attempt(due: MarkingJob) {
    this.busy = due.id;
    try {
      // Claimed on the server first, so two open devices never mark the same answer.
      const job = await this.change(due.id, (j) => (dueNow(j) ? { ...j, lease: { by: DEVICE, until: Date.now() + MARK_LEASE_MS } } : null), true);
      if (!job) return;
      const isAppeal = job.status === "marked" && job.appeal?.status === "pending";
      /** Saved only while the job still waits for this mark: not if it was dropped, or marked elsewhere, meanwhile. */
      const finish = (next: Change) =>
        this.change(job.id, (j) => {
          const done = (isAppeal ? j.appeal?.status === "pending" : j.status === "pending") ? next(j) : null;
          return done && { ...done, lease: null };
        });
      try {
        const question = await jobQuestion(job);
        if (!question) throw new GiveUp("This question no longer exists.");
        const appeal: Appeal | undefined = isAppeal ? { argument: job.appeal!.argument, previous: job.result! } : undefined;
        const byok = loadByok();
        const marked = byok ? await markWithOwnKey(byok, question, job.answers, appeal) : await markOnServer(this.backend, job, appeal);
        const result = withAutoParts(question, marked, await checkAutoParts(question, job.answers));
        const updated = await finish((j) =>
          isAppeal
            ? { ...j, appeal: { ...j.appeal!, status: "marked", result, lastError: null, attempts: j.appeal!.attempts + 1 } }
            : {
                ...j,
                status: "marked",
                result,
                lastError: null,
                attempts: j.attempts + 1,
                markedAt: Date.now(),
                ...(keptOnMark({ ...j, status: "marked" }, result.score) ? { decision: "kept" as const } : {}),
              },
        );
        if (!updated) return;
        await this.apply(updated);
        markingToasts.push({ jobId: job.id, course: job.course, score: result.score, appeal: isAppeal });
      } catch (e) {
        const msg = (e as Error).message;
        if (e instanceof GiveUp) {
          await finish((j) => (isAppeal ? { ...j, appeal: { ...j.appeal!, status: "failed", lastError: msg } } : { ...j, status: "failed", lastError: msg }));
        } else {
          const retryAfter = e instanceof RetryLater ? e.retryAfterMs : 0;
          const again = (attempts: number) => ({ attempts, nextTryAt: Date.now() + nextDelay(attempts, retryAfter), lastError: msg });
          await finish((j) => (isAppeal ? { ...j, appeal: { ...j.appeal!, ...again(j.appeal!.attempts + 1) } } : { ...j, ...again(j.attempts + 1) }));
        }
      }
    } finally {
      this.busy = null;
    }
  }

  /** Apply a mark (or an appeal's correction) to progress, once. */
  private async apply(waiting: MarkingJob) {
    const kind = unapplied(waiting);
    if (!kind || this.applying.has(waiting.id)) return;
    this.applying.add(waiting.id);
    try {
      const [course, question] = await Promise.all([loadCourse(fetch, waiting.course), jobQuestion(waiting)]);
      const store = courseProgress(waiting.course);
      if (!question || !store) return;
      await store.ready;
      const profile = profileFor(this.backend, this.user);
      // Progress that didn't load can't take the mark: it waits for a visit that can save it.
      if (store.failed || profile?.failed) return;
      // Claimed on the server first: its XP, rating, and achievements count once, however many devices are open.
      const job = await this.change(waiting.id, (j) => (unapplied(j) === kind && !takenElsewhere(j) ? { ...j, lease: { by: DEVICE, until: Date.now() + APPLY_LEASE_MS } } : null), true);
      if (!job) return;
      const first = kind === "first";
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
        await this.change(job.id, (j) => ({ ...j, applied: true, effect, lease: null }));
        if (job.daily && profile) {
          const day = job.daily.split(":")[0]!;
          const solved = daily?.solved ?? false;
          // A written answer is one submission, so a solve is first-try unless an earlier attempt at today's problem came first.
          await achievementsFor(this.backend, this.user, course)?.event(
            (s) => onDaily(s, { day, solved, firstTry: solved && job.dailyFirst !== false, streak: courseStreak(profile.profile.daily, job.course).streak }),
            store,
            profile,
          );
        }
      } else if (job.effect?.peeked) {
        // A peeked answer left θ alone (docs/proposal-solution-peek.md), so its re-mark has nothing to correct.
        await this.change(job.id, (j) => ({ ...j, appeal: { ...j.appeal!, applied: true }, lease: null }));
      } else {
        await recordAppeal({ course, store, profile, question, first: job.result!, second: job.appeal!.result!, achievements: achievementsFor(this.backend, this.user, course), credit: job.credit ?? 1 });
        await this.change(job.id, (j) => ({ ...j, appeal: { ...j.appeal!, applied: true }, lease: null }));
      }
    } finally {
      this.applying.delete(waiting.id);
    }
  }
}

let current: { key: string; queue: MarkingQueue } | null = null;
/** The signed-in student's marking queue, loaded on first use. */
export function markingFor(backend: Backend | null, user: User | null): MarkingQueue | null {
  if (!backend || !user) {
    // Signed out: the next sign-in loads afresh.
    if (backend && current) {
      current.queue.stop();
      current = null;
    }
    return null;
  }
  if (current?.key !== user.uid) {
    current?.queue.stop();
    current = { key: user.uid, queue: new MarkingQueue(backend, user) };
    void current.queue.load();
  }
  return current.queue;
}
