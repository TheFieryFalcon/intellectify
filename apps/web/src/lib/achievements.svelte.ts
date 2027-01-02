/**
 * Reactive achievements for one course: loads definitions and the student's record, checks rules after
 * each event, grants XP and queues toasts (SPEC §12.1, §12.4).
 */
import { withRetry } from "./retry";
import type { AchievementT } from "@intellectify/content";
import { XP } from "@intellectify/engine";
import { emptyStats, evaluate, onChallenge, onQuestion, onQuiz, onReports, type AchievementStats, type EvalContext, type QuestionEvent } from "./achievements";
import type { AchievementRecord, Backend, User } from "./backend/types";
import { mergeEarned, UNDATED } from "./claim";
import type { CourseBundle } from "./content";
import { computeRollups } from "./practice";
import type { ProfileStore } from "./profile.svelte";
import type { CourseProgressStore } from "./session.svelte";
import { toast } from "./celebrations.svelte";
import { onRemoteChange } from "./sync";
import { currentEconomy, currentProfile, perthDay } from "./profile.svelte";
import { onEconomyChange } from "./economy.svelte";
import { courseProgress } from "./session.svelte";

let defsPromise: Promise<AchievementT[]> | null = null;
export const loadAchievementDefs = (f: typeof fetch = fetch) => (defsPromise ??= f("/content/achievements.json").then((r) => (r.ok ? r.json() : [])));

/** Newly earned achievements waiting to be shown, oldest first (shared by every course store). */
export const achievementToasts = $state<AchievementT[]>([]);

type Change = (s: AchievementStats) => AchievementStats;

/** Read the saved record again when the page comes back into view, at most this often. */
const REFRESH_MS = 60_000;
/** Try unsaved events again after this long. */
const RETRY_MS = 30_000;

/**
 * Several devices share one saved record, so this never saves its own copy over it. Each event is a change,
 * applied to whatever is saved at that moment (one transaction). A change that can't be saved waits, still
 * counting on this device, and goes out with the next one.
 */
export class AchievementsStore {
  stats = $state<AchievementStats>(emptyStats());
  earned = $state<Record<string, number>>({});
  defs = $state<AchievementT[]>([]);
  loaded = $state(false);
  /** The saved record couldn't be loaded. Nothing is awarded until a save or a refresh reaches it. */
  failed = $state(false);

  /** The saved record as last seen, and the changes it doesn't have yet. */
  private base: { stats: AchievementStats; earned: Record<string, number> } = { stats: emptyStats(), earned: {} };
  private pending: Change[] = [];
  private queue: Promise<unknown> = Promise.resolve();
  private seenAt = 0;
  private retry: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private backend: Backend,
    private user: User,
    private course: CourseBundle,
  ) {}

  get courseId() {
    return this.course.id;
  }

  private loading: Promise<void> | null = null;

  /** Load once; every event waits for this, so it never evaluates against empty stats. */
  load(): Promise<void> {
    return (this.loading ??= this.fetchRecord());
  }

  private async fetchRecord() {
    this.defs = await loadAchievementDefs();
    await this.read();
    this.loaded = true;
    this.share();
    currentEconomy()?.creditedAchievements(this.courseId, (ids) => this.restore(ids));
  }

  private async read() {
    try {
      const rec = await withRetry(() => this.backend.loadAchievements(this.user.uid, this.course.id));
      this.take(rec);
      if (!this.pending.length) this.stats = this.base.stats;
      this.earned = mergeEarned(this.earned, this.base.earned);
      this.failed = false;
    } catch {
      if (!this.seenAt) this.failed = true;
    }
  }

  private take(rec: AchievementRecord | null) {
    this.base = { stats: { ...emptyStats(), ...(rec?.stats as Partial<AchievementStats> | undefined) }, earned: rec?.earned ?? {} };
    this.seenAt = Date.now();
  }

  /** Take in what other devices have earned since. */
  refresh(maxAge = REFRESH_MS): Promise<void> {
    if (!this.loaded || Date.now() - this.seenAt < maxAge) return Promise.resolve();
    return this.enqueue(async () => {
      await this.read();
      this.share();
    });
  }

  /** One at a time, in order. */
  private enqueue<T>(job: () => Promise<T>): Promise<T> {
    const run = this.queue.then(job);
    this.queue = run.catch(() => {});
    return run;
  }

  /** Count an event, award what it earns and save. */
  private commit(change: Change, store: CourseProgressStore, profile: ProfileStore | null): Promise<AchievementT[]> {
    this.pending.push(change);
    return this.enqueue(() => this.sync(store, profile));
  }

  private context(store: CourseProgressStore): EvalContext {
    return { course: this.course, progress: store.progress, rollups: computeRollups(this.course, store.progress), now: Date.now(), economy: currentEconomy()?.achievementStats() ?? null };
  }

  private async sync(store: CourseProgressStore, profile: ProfileStore | null): Promise<AchievementT[]> {
    // An earlier save already took this event with it.
    if (!this.pending.length) return [];
    const batch = [...this.pending];
    const ctx = this.context(store);
    const mine = $state.snapshot(this.earned) as Record<string, number>;
    let newly: AchievementT[] = [];
    const apply = (saved: { stats: unknown; earned: Record<string, number> } | null) => {
      const start: AchievementStats = { ...emptyStats(), ...(saved?.stats as Partial<AchievementStats> | undefined) };
      const had = mergeEarned(saved?.earned ?? {}, mine);
      const r = evaluate(this.defs, batch.reduce((s, change) => change(s), start), ctx, had);
      newly = r.newly;
      return { stats: r.stats, earned: { ...had, ...Object.fromEntries(newly.map((a) => [a.id, ctx.now])) } };
    };
    let next: ReturnType<typeof apply>;
    try {
      if (typeof navigator !== "undefined" && navigator.onLine === false) throw new Error("offline");
      next = (await this.backend.updateAchievements(this.user.uid, this.course.id, apply)) as ReturnType<typeof apply>;
      this.pending.splice(0, batch.length);
      this.take(next);
      this.failed = false;
    } catch {
      this.later(store, profile);
      // Nothing to compare with: awarding now could award things already earned.
      if (this.failed) return [];
      next = apply(this.base);
    }
    this.stats = next.stats;
    this.earned = next.earned;
    this.share();
    if (newly.length) {
      achievementToasts.push(...newly);
      for (const a of newly) toast({ kind: "achievement", achievement: a });
      if (profile) await profile.grant(newly.reduce((t, a) => t + XP.achievement(a.points), 0), {}, "achievement");
    }
    return newly;
  }

  /** Try the unsaved events again soon. */
  private later(store: CourseProgressStore, profile: ProfileStore | null) {
    if (this.retry) clearTimeout(this.retry);
    this.retry = setTimeout(() => {
      this.retry = null;
      void this.enqueue(() => this.sync(store, profile));
    }, RETRY_MS);
  }

  /**
   * Achievements the economy was credited for but the record lacks: an older version of the app could lose
   * them by saving one device's copy over another's. Put back without a date, and without XP a second time.
   */
  private restore(ids: string[]) {
    if (this.failed) return;
    const known = new Set(this.defs.map((d) => d.id));
    const lost = Object.fromEntries(ids.filter((id) => known.has(id) && !this.earned[id]).map((id) => [id, UNDATED]));
    if (!Object.keys(lost).length) return;
    this.earned = mergeEarned(this.earned, lost);
    this.share();
    void this.enqueue(async () => {
      const next = await this.backend.updateAchievements(this.user.uid, this.course.id, (saved) => ({ stats: saved?.stats ?? emptyStats(), earned: mergeEarned(saved?.earned ?? {}, lost) }));
      this.take(next);
    }).catch(() => {});
  }

  /** Pass what's earned on to the economy (SPEC §13.5, §13.7, §13.9) and the public profile. */
  private share() {
    if (this.failed) return;
    const got = this.defs.filter((d) => this.earned[d.id]);
    currentEconomy()?.onAchievements(this.course.id, got);
    const profile = currentProfile();
    if (!profile || !got.length) return;
    // Once a day even with nothing new, so a public profile that missed a save catches up.
    const key = `intellectify:achievements-shared:${this.user.uid}:${this.courseId}`;
    const mark = `${perthDay()}:${got.map((a) => a.id).join(",")}`;
    try {
      if (localStorage.getItem(key) === mark) return;
      localStorage.setItem(key, mark);
    } catch {
      /* storage blocked: shared again, which changes nothing */
    }
    profile.publishAchievements(this.courseId, got.map((a) => a.id), got.reduce((t, a) => t + a.points, 0));
  }

  /** `then` applies a further event in the same save (e.g. a written answer's mark). */
  async question(e: QuestionEvent, store: CourseProgressStore, profile: ProfileStore | null, then: Change = (x) => x) {
    await this.load();
    return this.commit((s) => then(onQuestion(s, e)), store, profile);
  }
  async quiz(e: Parameters<typeof onQuiz>[1], store: CourseProgressStore, profile: ProfileStore | null) {
    await this.load();
    return this.commit((s) => onQuiz(s, e), store, profile);
  }
  /** Any other event (daily, marked, appeal, post, flag): `update` turns the old stats into new ones. */
  async event(update: Change, store: CourseProgressStore, profile: ProfileStore | null) {
    await this.load();
    return this.commit(update, store, profile);
  }
  /** Something outside the stats changed (the economy): save only if that earns something. */
  async recheck(store: CourseProgressStore, profile: ProfileStore | null) {
    await this.load();
    if (this.failed) return;
    const { newly } = evaluate(this.defs, $state.snapshot(this.stats) as AchievementStats, this.context(store), $state.snapshot(this.earned));
    if (newly.length) await this.commit((s) => s, store, profile);
  }
  /** Newly confirmed error reports earn XP (once each) and their achievements. Checked once per session. */
  async syncReports(store: CourseProgressStore, profile: ProfileStore | null) {
    await this.load();
    if (this.failed) return;
    // Another device may have been paid for them already.
    await this.refresh(0);
    const confirmed = await this.backend.confirmedReports(this.user.uid, this.course.id).catch(() => null);
    const fresh = confirmed ? confirmed.length - (this.stats.counts.reports ?? 0) : 0;
    if (!confirmed || fresh <= 0) return;
    if (profile) await profile.grant(fresh * XP.confirmedReport);
    await this.commit((s) => onReports(s, confirmed), store, profile);
  }
  async challenge(e: Parameters<typeof onChallenge>[1], store: CourseProgressStore, profile: ProfileStore | null) {
    await this.load();
    return this.commit((s) => onChallenge(s, e), store, profile);
  }
}

const stores = new Map<string, AchievementsStore>();

// Economy achievements (SPEC §13): re-check them shortly after the economy changes (a purchase, a pack, a warp).
let economyTimer: ReturnType<typeof setTimeout> | null = null;
onEconomyChange(() => {
  if (economyTimer) clearTimeout(economyTimer);
  economyTimer = setTimeout(() => {
    for (const s of stores.values()) {
      const store = courseProgress(s.courseId);
      const profile = currentProfile();
      if (store?.loaded && profile) void s.recheck(store, profile);
    }
  }, 1500);
});
// Coming back to a tab or phone: take in what other devices earned meanwhile.
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") for (const s of stores.values()) void s.refresh();
  });
}
onRemoteChange(() => {
  for (const s of stores.values()) void s.refresh(0);
});

export function achievementsFor(backend: Backend | null, user: User | null, course: CourseBundle): AchievementsStore | null {
  if (!backend || !user) return null;
  const key = `${user.uid}:${course.id}`;
  let s = stores.get(key);
  if (!s) {
    s = new AchievementsStore(backend, user, course);
    stores.set(key, s);
    void s.load();
  }
  return s;
}
