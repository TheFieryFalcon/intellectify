import type { RankLevel } from "@intellectify/engine";
import { withRetry } from "./retry";
import { newerState } from "./claim";
import { onRemoteChange, within } from "./sync";
import { getBackend, emptyProgress, type AttemptRecord, type Backend, type CourseProgress, type StoredSkillState, type User } from "./backend";

/** App-wide session: the signed-in user and the backend in use. */
export const session = $state<{ ready: boolean; user: User | null; backend: Backend | null }>({ ready: false, user: null, backend: null });

/** The same signed-in user, with nothing about them changed. */
export function sameUser(a: User | null, b: User | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  const keys = new Set([...Object.keys(a), ...Object.keys(b)] as (keyof User)[]);
  return [...keys].every((k) => a[k] === b[k]);
}

let started = false;
export function startSession() {
  if (started) return;
  started = true;
  getBackend().then((b) => {
    session.backend = b;
    b.onUser((u) => {
      // Firebase reports the same user more than once; a new but equal object would re-run everything that reads it.
      if (session.user?.uid !== u?.uid) forgetProgress();
      if (!sameUser(session.user, u)) session.user = u;
      session.ready = true;
    });
  });
}

type Changes = Parameters<Backend["saveResult"]>[2];
/** States written from a device that was offline carry an older time: read this far back to catch them. */
const LATE_MS = 60 * 60_000;
/** How long an answer waits for the latest saved states before using this device's. */
const FRESHEN_MS = 3000;

/** Reactive progress for one course, loaded from and saved to the backend. */
export class CourseProgressStore {
  progress = $state<CourseProgress>(emptyProgress());
  loaded = $state(false);
  error = $state<string | null>(null);
  /** Saved progress couldn't be loaded: nothing is saved this session, so a fresh-looking state never overwrites it. */
  failed = $state(false);

  constructor(
    readonly course: string,
    private readonly backend: Backend,
    private readonly uid: string,
  ) {}

  /** Resolves once progress has loaded (or failed to). */
  ready: Promise<void> = Promise.resolve();

  private readAt = 0;
  /** What couldn't be saved yet: the skills it touched, and the answers. Sent with the next save. */
  private unsaved = { skills: new Set<string>(), responseSkills: new Set<string>(), attempts: [] as AttemptRecord[] };

  async load() {
    this.readAt = Date.now();
    try {
      this.progress = await withRetry(() => this.backend.loadProgress(this.uid, this.course));
    } catch (err) {
      this.failed = true;
      this.error = `Couldn't load your progress (${(err as Error).message}), so answers aren't being saved. Reload the page.`;
    } finally {
      this.loaded = true;
    }
  }

  /** Take in saved states: for each skill, whichever copy has more answers (SPEC §17.2a). */
  private take(saved: Partial<CourseProgress>) {
    const merge = (mine: Record<string, StoredSkillState>, theirs: Record<string, StoredSkillState> = {}) => ({
      ...mine,
      ...Object.fromEntries(Object.entries(theirs).map(([id, s]) => [id, newerState(s, mine[id])])),
    });
    this.progress = {
      skills: merge(this.progress.skills, saved.skills),
      responseSkills: merge(this.progress.responseSkills, saved.responseSkills),
      rollupRanks: { ...this.progress.rollupRanks, ...saved.rollupRanks },
    };
  }

  /** Read what other devices changed since the last read, and send again what couldn't be saved. */
  async refresh() {
    if (!this.loaded || this.failed) return;
    const at = Date.now();
    this.take(await this.backend.loadProgress(this.uid, this.course, this.readAt - LATE_MS));
    this.readAt = at;
    if (this.unsaved.attempts.length || this.unsaved.skills.size || this.unsaved.responseSkills.size) await this.send({ skills: {}, responseSkills: {}, rollupRanks: {} }, null);
  }

  /**
   * The latest saved states of the skills an answer is about to change. A skill is saved whole, so working from
   * an old copy would undo what another device did.
   */
  async freshen(skills: string[], responseSkills: string[] = []) {
    if (!this.loaded || this.failed) return;
    try {
      this.take(await within(this.backend.loadStates(this.uid, this.course, skills, responseSkills), FRESHEN_MS));
    } catch {
      /* offline or slow: this device's copy */
    }
  }

  /** Save changes, along with any that failed before. */
  private async send(changes: Changes, attempt: AttemptRecord | null) {
    const late = this.unsaved;
    const now = $state.snapshot(this.progress) as CourseProgress;
    const pick = (ids: Set<string>, all: Record<string, StoredSkillState>) => Object.fromEntries([...ids].filter((id) => all[id]).map((id) => [id, all[id]!]));
    const all: Changes = {
      skills: { ...pick(late.skills, now.skills), ...changes.skills },
      responseSkills: { ...pick(late.responseSkills, now.responseSkills), ...changes.responseSkills },
      rollupRanks: late.attempts.length ? { ...now.rollupRanks, ...changes.rollupRanks } : changes.rollupRanks,
    };
    this.unsaved = { skills: new Set(), responseSkills: new Set(), attempts: [] };
    const attempts = [...late.attempts, ...(attempt ? [attempt] : [])];
    try {
      await this.backend.saveResult(this.uid, this.course, all, attempts.at(-1) ?? null);
      attempts.pop();
      while (attempts.length) {
        await this.backend.saveResult(this.uid, this.course, { skills: {}, responseSkills: {}, rollupRanks: {} }, attempts.at(-1)!);
        attempts.pop();
      }
      this.error = null;
    } catch (err) {
      for (const id of Object.keys(all.skills)) this.unsaved.skills.add(id);
      for (const id of Object.keys(all.responseSkills)) this.unsaved.responseSkills.add(id);
      this.unsaved.attempts.unshift(...attempts);
      throw err;
    }
  }

  /** Update local state immediately, then persist. */
  async save(
    changes: { skills: Record<string, StoredSkillState>; responseSkills: Record<string, StoredSkillState>; rollupRanks: Record<string, RankLevel> },
    attempt: AttemptRecord | null,
  ) {
    this.progress = {
      skills: { ...this.progress.skills, ...changes.skills },
      responseSkills: { ...this.progress.responseSkills, ...changes.responseSkills },
      rollupRanks: { ...this.progress.rollupRanks, ...changes.rollupRanks },
    };
    if (this.failed) return;
    try {
      await this.send(changes, attempt);
    } catch (err) {
      this.error = `Couldn't save your last answer: ${(err as Error).message}`;
    }
  }

  /** Change and persist a single skill's state (placement, drop-a-tier), from its latest saved one. */
  async saveSkill(skillId: string, change: (now: StoredSkillState | undefined) => StoredSkillState) {
    await this.freshen([skillId]);
    const state = { ...change(this.progress.skills[skillId]), updatedAt: Date.now() };
    this.progress = { ...this.progress, skills: { ...this.progress.skills, [skillId]: state } };
    if (this.failed) return;
    try {
      await this.send({ skills: { [skillId]: state }, responseSkills: {}, rollupRanks: {} }, null);
    } catch (err) {
      this.error = `Couldn't save that change: ${(err as Error).message}`;
    }
  }
}

const stores = new Map<string, CourseProgressStore>();
onRemoteChange(() => Promise.allSettled([...stores.values()].map((s) => s.refresh())));
/** Someone else signed in, or out: progress loads afresh next time. */
function forgetProgress() {
  stores.clear();
}
/** One progress store per (user, course), loaded on first use. */
export function courseProgress(course: string): CourseProgressStore | null {
  if (!session.backend || !session.user) return null;
  const key = `${session.user.uid}:${course}`;
  if (!stores.has(key)) {
    const store = new CourseProgressStore(course, session.backend, session.user.uid);
    stores.set(key, store);
    store.ready = store.load();
  }
  return stores.get(key)!;
}
