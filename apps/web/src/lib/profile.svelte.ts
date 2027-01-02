import { levelProgress, repeatXpRate, XP, type LemmaSource, type LevelTier } from "@intellectify/engine";
import { EconomyStore } from "./economy.svelte";
import { detached } from "./detached.svelte";
import { celebrate, toast } from "./celebrations.svelte";
import { withRetry } from "./retry";
import { shiftOverrides, storeShiftOverrides, type ShiftMap } from "./keypad";
import { EconomyMoved, emptyProfile, type Backend, type CourseProgress, type DailyRecord, type Placement, type Profile, type PublicCourse, type StoredYear, type User, type YearReview, type YearReviewDue } from "./backend";
import { addProblem, addXp, mergeStats, roll, sumStats, type ActivityStats } from "./activity";
import { withSettings, type Settings } from "./settings";
import { DEVICE, onRemoteChange, onReturn, remoteChanged } from "./sync";
import { storeEffort } from "./byok";
import { setStylus } from "./ink";
import { dismissPaperTip, PAPER_TIP, paperTip } from "./paper.svelte";
import type { MarkProvider } from "@intellectify/content/marking";
import type { CourseBundle } from "./content";
import { publicCourse, publicStreak } from "./public";
import { loadBannedWords, safeName } from "./moderation";
import { newerDaily, recordDay, withCourses } from "./daily";
import { ownYearGroup } from "./yearGroup";
import { setStartTiers } from "./practice";
import { activePeek, addPeek, clearPeek, setPeekSource } from "./peeks.svelte";
import { defaultCourseId, enrolledIds, withCourse, withDefault } from "./courses";

/** Today's date in Perth (YYYY-MM-DD): days roll over at local midnight for WA students. */
export const perthDay = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Perth" }).format(d);

const ANON_PLACEMENT = "intellectify:anon-placement";
const anonCountKey = (uid: string) => `intellectify:anon-count:${uid}`;
/** Questions this anonymous account has answered, as counted in this browser. */
export const anonCount = (uid: string): number => {
  try {
    return Number(localStorage.getItem(anonCountKey(uid))) || 0;
  } catch {
    return 0;
  }
};
const readAnonPlacement = (): Placement | null => {
  try {
    const p = JSON.parse(localStorage.getItem(ANON_PLACEMENT) ?? "null") as Placement | null;
    return p?.tiers ? p : null;
  } catch {
    return null;
  }
};
const writeAnonPlacement = (p: Placement) => {
  try {
    localStorage.setItem(ANON_PLACEMENT, JSON.stringify(p));
  } catch {
    /* storage blocked: asked again next time */
  }
};

/**
 * The browser copy of the numbers the profile keeps (local-first): XP, activity counters, the daily record
 * and when each question last earned XP. Written on every change; on load it's combined with the saved
 * profile so a reload never lowers them, and XP the server missed is sent again.
 */
type LocalProfile = Pick<Profile, "xp" | "stats" | "daily" | "questionXpAt" | "lastVisitDay">;
const localProfileKey = (uid: string) => `intellectify:profile:${uid}`;
export function readLocalProfile(uid: string): LocalProfile | null {
  try {
    const l = JSON.parse(localStorage.getItem(localProfileKey(uid)) ?? "null") as LocalProfile | null;
    return l && typeof l.xp === "number" ? l : null;
  } catch {
    return null;
  }
}
/** The saved profile with the browser copy taken in; `xpMissing` is XP the browser has and the server doesn't. */
export function combineProfile(saved: Profile, local: LocalProfile | null): { profile: Profile; xpMissing: number; visitMissing: boolean } {
  if (!local) return { profile: saved, xpMissing: 0, visitMissing: false };
  const times = { ...saved.questionXpAt };
  for (const [k, t] of Object.entries(local.questionXpAt ?? {})) times[k] = Math.max(times[k] ?? 0, t);
  const visit = (local.lastVisitDay ?? "") > (saved.lastVisitDay ?? "") ? local.lastVisitDay : saved.lastVisitDay;
  return {
    profile: { ...saved, xp: Math.max(saved.xp, local.xp), stats: mergeStats(saved.stats, local.stats), daily: newerDaily(saved.daily, local.daily ?? null), questionXpAt: times, lastVisitDay: visit },
    xpMissing: Math.max(0, local.xp - saved.xp),
    visitMissing: visit !== saved.lastVisitDay,
  };
}

/** A change made here that the server hasn't confirmed: shown over what's saved, and sent again if it failed. */
interface Held {
  apply: (p: Profile) => Profile;
  write: () => Promise<void>;
  failed: boolean;
}
const NOT_LOADED = "Your profile didn't load, so this can't be saved. Reload the page.";

export interface LevelUp {
  level: number;
  tier: LevelTier;
  /** True when this level-up also reached a new tier. */
  newTier: boolean;
}

/** Account-wide XP and level for the signed-in user (SPEC §12.4). */
export class ProfileStore {
  profile = $state<Profile>(emptyProfile());
  loaded = $state(false);
  /** The saved profile couldn't be loaded: nothing is saved this session (see load()). */
  failed = $state(false);
  /** Why it didn't load (Firestore's error code, or the message), shown in the banner for diagnosis. */
  loadError = $state<string | null>(null);
  /** Set when a grant crosses a level boundary; the layout shows it as a toast. */
  levelUp = $state<LevelUp | null>(null);
  progress = $derived(levelProgress(this.profile.xp));
  /** The Lemma economy (SPEC §13): it earns alongside every XP grant and saves with the batched write. */
  readonly economy: EconomyStore;

  constructor(
    private readonly backend: Backend,
    private user: User,
  ) {
    this.economy = new EconomyStore(backend, user, this);
    // Save the public mirror before the page goes away (a debounced save may be waiting).
    if (typeof document !== "undefined") {
      const now = () => void this.flush();
      document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && now());
      addEventListener("pagehide", now);
    }
  }

  /* ───────────── Other devices (SPEC §17.2a) ───────────── */

  private held: Held[] = [];
  /** XP granted here that the server hasn't confirmed. */
  private unsentXp = 0;
  /** The last change mark seen on the saved profile. */
  private seenChange: number | null = null;
  private stops: (() => void)[] = [];

  /** Follow the saved profile while this store is in use. */
  private follow() {
    this.stop();
    this.stops = [
      this.backend.watchProfile?.(this.user.uid, (saved) => this.take(saved)),
      onReturn(() => void this.refresh()),
      onRemoteChange(() => this.economy.refresh()),
    ].filter((f) => !!f);
  }
  stop() {
    for (const f of this.stops.splice(0)) f();
  }
  /** Firebase reports the account again (a login added to an anonymous account, say): keep up with it. */
  adopt(user: User) {
    this.user = { ...user, displayName: this.user.displayName };
  }

  /** Read the saved profile now, and send again anything that failed to save. Quietly does nothing offline. */
  async refresh() {
    if (!this.loaded || this.failed) return;
    try {
      this.take(await this.backend.loadProfile(this.user.uid));
    } catch {
      return;
    }
    for (const h of this.held.filter((x) => x.failed)) await this.send(h).catch(() => {});
    if (this.economy.failed) await this.economy.refresh();
    if (this.dirty) await this.flush();
  }

  /** Take in the saved profile: its settings, with changes still on their way kept, and never a lower count. */
  private take(saved: Profile) {
    if (!this.loaded || this.failed) return;
    const cur = this.profile;
    const c = combineProfile(saved, cur).profile;
    let next: Profile = { ...c, xp: Math.max(cur.xp, saved.xp + this.unsentXp), stats: roll(c.stats, perthDay()) };
    for (const h of this.held) next = h.apply(next);
    this.profile = next;
    this.applySettings();
    this.saveLocal();
    const at = saved.changedAt ?? 0;
    if (this.seenChange !== null && at > this.seenChange && saved.changedBy !== DEVICE) remoteChanged();
    this.seenChange = Math.max(this.seenChange ?? 0, at);
  }

  /** Settings that code without a profile at hand reads from this browser, and the saved name. */
  private applySettings() {
    const p = this.profile;
    if (p.placement?.tiers) setStartTiers(p.placement.tiers);
    if (p.shiftKeys) storeShiftOverrides(p.shiftKeys);
    if (p.effort) storeEffort(p.effort);
    if (p.handwriting !== undefined) setStylus(p.handwriting);
    if (p.hubNotes?.includes(PAPER_TIP) && !paperTip.dismissed) dismissPaperTip();
    if (p.nameSet && p.displayName && p.displayName !== this.user.displayName) {
      this.user = { ...this.user, displayName: p.displayName };
      this.backend.useName(this.user.uid, p.displayName);
    }
  }

  private async send(h: Held) {
    h.failed = false;
    try {
      await h.write();
      this.held = this.held.filter((x) => x !== h);
    } catch (err) {
      h.failed = true;
      throw err;
    }
  }
  /** Change the profile here at once, then save it. Rejects if it can't be saved now; it's tried again later. */
  private async hold(apply: Held["apply"], write: Held["write"]) {
    if (this.failed) throw new Error(NOT_LOADED);
    this.profile = apply(this.profile);
    const h: Held = { apply, write, failed: false };
    this.held = [...this.held, h];
    await this.send(h);
  }
  private saveSettings(change: Settings) {
    return this.hold((p) => withSettings(p, change), () => this.backend.saveSettings(this.user.uid, change));
  }

  /**
   * Public mirror (SPEC §12.2–12.3): changes collect here and are saved together a few seconds after the
   * last one, so a run of answers costs one write, not one per answer.
   */
  private dirty = false;
  private pendingCourses: Record<string, PublicCourse> = {};
  private pendingAchievements: Record<string, { ids: string[]; points: number }> = {};
  private timer: ReturnType<typeof setTimeout> | null = null;
  private soon = false;
  /** Problems and XP counted here since the last confirmed save. */
  private activity: ActivityStats | null = null;
  static readonly PUBLISH_DELAY_MS = 15_000;
  /** After a purchase or a pick on the Lemmas pages, so another device shows it at once. */
  static readonly SOON_MS = 2000;
  /** Try a batched save that failed again after this long. */
  static readonly RETRY_MS = 60_000;
  static readonly MOVED_MS = 500;
  /** How long to wait before re-reading a profile that looks new. */
  static readonly CONFIRM_NEW_MS = 1500;

  private schedule(soon = false) {
    this.saveLocal();
    this.dirty = true;
    // A save due soon isn't put off by an ordinary change after it.
    if (this.timer && this.soon && !soon) return;
    this.saveIn(soon ? ProfileStore.SOON_MS : ProfileStore.PUBLISH_DELAY_MS);
    this.soon = soon;
  }
  private saveIn(ms: number) {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.flush(), ms);
  }

  /** The economy changed: save it with the next batched write. */
  touch(soon = false) {
    this.schedule(soon);
  }

  /** Save counters and the public mirror now, if anything changed. */
  async flush() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.soon = false;
    if (!this.dirty || !this.loaded || this.failed) return;
    this.dirty = false;
    const courses = this.pendingCourses;
    const achievements = this.pendingAchievements;
    this.pendingCourses = {};
    this.pendingAchievements = {};
    const activity = this.activity;
    this.activity = null;
    /** Keep the changes for the next try. */
    const keep = () => {
      this.pendingCourses = { ...courses, ...this.pendingCourses };
      this.pendingAchievements = { ...achievements, ...this.pendingAchievements };
      if (activity) this.activity = sumStats(activity, this.activity, perthDay());
      this.dirty = true;
      if (!this.timer) this.saveIn(ProfileStore.RETRY_MS);
    };
    // XP, the daily record and the counters are saved as whole values, so first take in anything newer
    // already saved (another tab or device, or an earlier session): an out-of-date tab never lowers them.
    try {
      const latest = await this.backend.loadProfile(this.user.uid);
      this.take(latest);
      // Problems done here and on another device since each last looked both count.
      if (activity) this.profile = { ...this.profile, stats: mergeStats(this.profile.stats, sumStats(latest.stats, activity, perthDay())) };
    } catch {
      // Can't check what's saved: try again later rather than risk overwriting it.
      keep();
      return;
    }
    const d = this.profile.daily;
    let economy: Awaited<ReturnType<EconomyStore["takeSave"]>> = null;
    try {
      economy = await this.economy.takeSave();
    } catch {
      // The saved economy couldn't be read: it waits for the next save.
    }
    try {
      const banned = await loadBannedWords();
      const eco = this.economy.publicMirror();
      await this.backend.savePublic(this.user, $state.snapshot(this.profile.stats), {
        uid: this.user.uid,
        displayName: safeName(this.user.displayName, banned),
        xp: this.profile.xp,
        stats: $state.snapshot(this.profile.stats),
        daily: d ? { ...publicStreak(d), courses: Object.fromEntries(Object.entries(withCourses(d).courses!).map(([id, c]) => [id, publicStreak(c)])) } : null,
        achievements,
        courses,
        updatedAt: Date.now(),
        ...(this.user.joined ? { joined: this.user.joined } : {}),
        ...(eco ? { economy: eco } : {}),
      }, economy);
      if (economy) this.economy.confirmSave(economy);
      this.saveLocal();
    } catch (e) {
      if (economy) this.economy.restoreSave(economy);
      keep();
      // Another device saved in between: nothing is wrong, so try again at once.
      if (e instanceof EconomyMoved) this.saveIn(ProfileStore.MOVED_MS);
    }
  }

  /** Write the browser copy (see LocalProfile). */
  saveLocal() {
    if (!this.loaded || this.failed) return;
    try {
      const { xp, stats, daily, questionXpAt, lastVisitDay } = $state.snapshot(this.profile) as Profile;
      localStorage.setItem(localProfileKey(this.user.uid), JSON.stringify({ xp, stats, daily, questionXpAt, lastVisitDay } satisfies LocalProfile));
    } catch {
      /* storage blocked: the server copy still saves */
    }
  }

  /** One more problem done (any mode). */
  countProblem() {
    this.profile = { ...this.profile, stats: addProblem(this.profile.stats, perthDay()) };
    this.activity = addProblem(this.activity, perthDay());
    // The anonymous limit (SPEC §2.1a) can't wait for the batched save: count it here at once.
    if (this.user.anonymous) {
      try {
        localStorage.setItem(anonCountKey(this.user.uid), String(anonCount(this.user.uid) + 1));
      } catch {
        /* storage blocked: the saved stats still count */
      }
    }
    this.schedule();
  }

  /** A course's ranks changed. */
  publishCourse(course: CourseBundle, progress: CourseProgress) {
    this.pendingCourses[course.id] = publicCourse(course, progress);
    this.schedule();
  }

  /** A course's earned achievements changed. */
  publishAchievements(course: string, ids: string[], points: number) {
    this.pendingAchievements[course] = { ids, points };
    this.schedule();
  }

  async load() {
    try {
      let loaded = await withRetry(() => this.backend.loadProfile(this.user.uid));
      // Looks new (no maths mark, never visited)? Read once more before believing it: treating a real
      // student as new reruns onboarding and grants a second visit bonus.
      if (!loaded.placement?.tiers || !loaded.lastVisitDay) {
        await new Promise((r) => setTimeout(r, ProfileStore.CONFIRM_NEW_MS));
        const again = await this.backend.loadProfile(this.user.uid).catch(() => null);
        if (again && (again.placement?.tiers || again.lastVisitDay || again.xp > loaded.xp)) loaded = again;
      }
      const c = combineProfile(loaded, readLocalProfile(this.user.uid));
      this.profile = c.profile;
      // XP this browser earned that never reached the server (the page closed mid-save) goes out again.
      if (c.xpMissing || c.visitMissing) {
        void this.backend
          .grantXp(this.user, { amount: c.xpMissing, ...(c.visitMissing && c.profile.lastVisitDay ? { visitDay: c.profile.lastVisitDay } : {}) })
          .catch(() => {});
        this.dirty = true;
      }
    } catch (err) {
      this.loadError = (err as { code?: string }).code ?? (err as Error).message ?? null;
      // Not "a new student": the saved profile just didn't load. Save nothing this session, so nothing
      // real is overwritten, and say so (layout banner); a reload tries again.
      this.failed = true;
      this.economy.failed = true;
      this.loaded = true;
      return;
    }
    // Deploy previews: each anonymous sign-in is a new account. Reuse this browser's last anonymous
    // placement instead of asking for the maths mark every time.
    if (this.user.anonymous && !this.profile.placement?.tiers) {
      const saved = readAnonPlacement();
      if (saved) {
        this.profile = { ...this.profile, placement: saved };
        void this.backend.setPlacement(this.user.uid, saved).catch(() => {});
      }
    }
    // The account's settings follow the student to this device.
    this.applySettings();
    this.seenChange = this.profile.changedAt ?? 0;
    this.profile = { ...this.profile, stats: roll(this.profile.stats, perthDay()) };
    this.loaded = true;
    // Counters only this browser had are saved with the next batched write.
    if (this.dirty) this.schedule();
    else this.saveLocal();
    const today = perthDay();
    if (this.profile.lastVisitDay !== today) await this.grant(XP.firstVisitOfDay, { visitDay: today });
    // Only now that the profile has loaded: name, email and last seen.
    void this.backend.markSeen(this.user).catch(() => {});
    void this.economy.load();
    this.follow();
  }

  /**
   * A solution was shown before the question was answered (docs/proposal-solution-peek.md): answering that
   * question, or that generation of it, within 7 days counts as practice only.
   */
  peek(key: string) {
    if (!this.loaded || this.failed || activePeek(this.profile.peeks, key)) return;
    const before = this.profile.peeks ?? {};
    const at = Date.now();
    const after = addPeek(before, key, at);
    // Expired ones go too.
    const gone = Object.fromEntries(Object.keys(before).filter((k) => !(k in after)).map((k) => [k, null]));
    void this.hold((p) => ({ ...p, peeks: addPeek(p.peeks ?? {}, key, at) }), () => this.backend.savePeeks(this.user.uid, { ...gone, [key]: at })).catch(() => {});
  }
  /** The peeked question (or generation) was answered: later answers count in full again. */
  answeredPeek(key: string) {
    if (!(key in (this.profile.peeks ?? {})) || this.failed) return;
    void this.hold((p) => ({ ...p, peeks: clearPeek(p.peeks ?? {}, key) }), () => this.backend.savePeeks(this.user.uid, { [key]: null })).catch(() => {});
  }

  /** Iterate Mode for a course (docs/proposal-iterate-mode.md). */
  iterateOn(course: string): boolean {
    return this.profile.iterate?.[course]?.on === true;
  }

  /** Settings › Iterate Mode, per course: saved to the account with the time, so the latest change wins. */
  async setIterate(course: string, on: boolean) {
    await this.saveSettings({ iterate: { [course]: { on, at: Date.now() } } });
  }

  /** The courses the student is signed up to (SPEC §2.2). */
  get enrolled(): string[] {
    return enrolledIds(this.profile);
  }
  /** The course that opens after sign-in (SPEC §2.2). */
  get defaultCourse(): string {
    return defaultCourseId(this.profile);
  }

  /** Sign up to or leave a course (Settings or onboarding). The last course can't be left. */
  async setEnrolled(course: string, on: boolean) {
    // The list is saved whole, so start from the latest saved one.
    await this.refresh();
    const next = withCourse(this.profile, course, on);
    if (!next) throw new Error("Keep at least one course");
    await this.saveCourses(next);
  }

  /** Make a course the default, signing up to it if needed. */
  async setDefaultCourse(course: string) {
    await this.refresh();
    await this.saveCourses(withDefault(this.profile, course));
  }

  /** Onboarding: the courses chosen, the first of them the default. */
  async chooseCourses(courses: string[]) {
    if (!courses.length) throw new Error("Choose at least one course");
    await this.saveCourses({ courses, defaultCourse: courses[0]! });
  }

  private async saveCourses(next: Required<Pick<Profile, "courses" | "defaultCourse">>) {
    await this.saveSettings(next);
  }

  /** The picture was saved or removed: open pages on other devices load it again. */
  async pictureChanged() {
    await this.saveSettings({ pictureAt: Date.now() });
  }

  /** The monthly problems' honor pledge (SPEC §8.6), agreed once before the first submission. */
  async pledgeMonthly() {
    await this.saveSettings({ monthlyPledge: Date.now() });
  }

  /** A Lemmas hub tab note or the Paper first tip was dismissed (SPEC §13.11, §16.5a): saved to the account, so other devices skip it too. */
  dismissHubNote(id: string) {
    if (this.profile.hubNotes?.includes(id)) return;
    const apply = (p: Profile) => ({ ...p, hubNotes: [...new Set([...(p.hubNotes ?? []), id])] });
    if (!this.loaded || this.failed) this.profile = apply(this.profile);
    else void this.hold(apply, () => this.backend.dismissHubNote(this.user.uid, id)).catch(() => {});
  }

  /**
   * The year group (SPEC §5.3a): from onboarding or Settings, or when the student moves up. `due` queues a Year
   * in Review (§5.3a) in the same write, so moving up and its card can't come apart.
   */
  async setYearGroup(yearGroup: StoredYear, due?: YearReviewDue | null) {
    await this.saveSettings({ yearGroup, ...(due ? { yearReviewDue: due } : {}) });
  }

  /** Settings › Hide Year 12 on the map (SPEC §5.3a). */
  async setHideYear12(on: boolean) {
    await this.saveSettings({ hideYear12: on });
  }

  /** Keep a WACE Rewind (SPEC §5.3a) and clear the one that was due, in one write. */
  async saveYearReview(review: YearReview) {
    if (this.failed) return;
    await this.saveSettings({ yearReviews: { [review.schoolYear]: review }, yearReviewDue: null });
  }

  /** Settings › Show rewards (SPEC §13). */
  async setShowRewards(on: boolean) {
    await this.saveSettings({ showRewards: on });
  }

  /** Settings › Handwriting pad (SPEC §7.2). */
  async setHandwriting(on: boolean) {
    setStylus(on);
    await this.saveSettings({ handwriting: on });
  }

  /** Settings › Marking effort (SPEC §10.4), per marker. */
  async setEffort(marker: MarkProvider, level: number) {
    await this.saveSettings({ effort: { [marker]: level } });
  }

  /** History › Clear history (SPEC §16.4b): answers up to now stay hidden on every device. */
  async clearHistory(course: string) {
    await this.saveSettings({ historyClearedAt: { [course]: Date.now() } });
  }

  /** Add XP (and its Lemmas, SPEC §13.1), update the level immediately, and persist. */
  /** `stamp`: record `questionId` as earned even with no XP (a monthly result applied once, SPEC §8.6). */
  async grant(amount: number, extra: { questionId?: string; generationId?: string; visitDay?: string; stamp?: boolean } = {}, source: LemmaSource = "other") {
    if (this.failed || (amount <= 0 && !extra.visitDay && !(extra.stamp && extra.questionId))) return;
    const before = levelProgress(this.profile.xp);
    const stamp = Date.now();
    this.profile = {
      ...this.profile,
      xp: this.profile.xp + amount,
      questionXpAt: extra.questionId
        ? { ...this.profile.questionXpAt, [extra.questionId]: stamp, ...(extra.generationId ? { [extra.generationId]: stamp } : {}) }
        : this.profile.questionXpAt,
      lastVisitDay: extra.visitDay ?? this.profile.lastVisitDay,
      stats: addXp(this.profile.stats, perthDay(), amount),
    };
    if (amount > 0) this.activity = addXp(this.activity, perthDay(), amount);
    this.schedule();
    const after = levelProgress(this.profile.xp);
    if (amount > 0) this.economy.award(source, amount);
    if (after.level > before.level) {
      const newTier = after.tier.key !== before.tier.key;
      this.levelUp = { level: after.level, tier: after.tier, newTier };
      if (newTier) {
        const packs = this.economy.onTier(after.tier.key);
        celebrate({ kind: "tier", level: after.level, tier: after.tier, packs });
      } else toast({ kind: "levelUp", level: after.level, tier: after.tier });
    }
    const { stamp: _stamp, ...saved } = extra;
    this.unsentXp += amount;
    // A save that fails is sent again later; practice itself is unaffected.
    await this.hold((p) => p, async () => {
      await this.backend.grantXp(this.user, { amount, ...saved });
      this.unsentXp -= amount;
    }).catch(() => {});
  }

  /** Change the display name (onboarding or Settings). Checked for banned words by the caller and the rules. */
  async rename(name: string) {
    await this.backend.setDisplayName(this.user, name);
    this.user = { ...this.user, displayName: name };
    this.profile = { ...this.profile, nameSet: true, displayName: name };
  }

  /** Save the phone keyboard Shift keys (SPEC §7.2), on this device and the account. */
  async setShiftKeys(map: ShiftMap) {
    if (this.failed) throw new Error(NOT_LOADED);
    const shiftKeys = shiftOverrides(map);
    storeShiftOverrides(shiftKeys);
    await this.hold((p) => ({ ...p, shiftKeys }), () => this.backend.saveShiftKeys(this.user.uid, shiftKeys));
  }

  /** Save the onboarding placement; new skills start at its tier for their course from now on. */
  async setPlacement(placement: Placement) {
    if (this.failed) throw new Error("Your profile didn't load. Reload the page.");
    setStartTiers(placement.tiers);
    if (this.user.anonymous) writeAnonPlacement(placement);
    await this.hold((p) => ({ ...p, placement }), () => this.backend.setPlacement(this.user.uid, placement));
  }

  /**
   * Record a daily problem (SPEC §8.5): solving the student's own year group's extends the course's streak; trying without solving doesn't break
   * today's entry; after the solution was revealed nothing counts. `bonus` is the daily bonus XP granted
   * (SPEC §12.4: 30 + 10 × tier on the first solve of each day's problem); `solved` whether it counted as a solve.
   */
  async recordDaily(key: string, day: string, solved: boolean, tier = 0): Promise<{ bonus: number; solved: boolean }> {
    if (this.failed) return { bonus: 0, solved: false };
    const prev = await this.latestDaily();
    if (prev.done[key] === "revealed") return { bonus: 0, solved: false };
    if (prev.done[key] === "solved" || (!solved && prev.done[key] === "tried")) return { bonus: 0, solved };
    const firstOfDay = solved && prev.lastSolved !== day && !Object.entries(prev.done).some(([k, v]) => v === "solved" && k.startsWith(`${day}:`));
    const daily = recordDay(prev, key, solved ? "solved" : "tried", ownYearGroup(this.profile));
    this.profile = { ...this.profile, daily };
    if (solved) this.economy.onDailySolved(firstOfDay, fullWeek(daily, day));
    this.schedule();
    // Sent again later if it fails, with anything newer.
    await this.hold((p) => ({ ...p, daily: newerDaily(daily, p.daily) }), () => this.backend.saveDaily(this.user, ($state.snapshot(this.profile.daily) as DailyRecord | null) ?? daily)).catch(() => {});
    if (!solved || !tier) return { bonus: 0, solved };
    const bonus = XP.daily(tier);
    await this.grant(bonus, {}, "daily");
    return { bonus, solved };
  }

  /**
   * The solution of a daily problem was shown before it was solved (SPEC §8.5): that day's problem can no
   * longer count as solved. Does nothing once it's solved.
   */
  async revealDaily(key: string): Promise<void> {
    if (this.failed) return;
    const prev = await this.latestDaily();
    if (prev.done[key] === "solved" || prev.done[key] === "revealed") return;
    const daily = recordDay(prev, key, "revealed", ownYearGroup(this.profile));
    this.profile = { ...this.profile, daily };
    this.schedule();
    // Sent again later if it fails, with anything newer.
    await this.hold((p) => ({ ...p, daily: newerDaily(daily, p.daily) }), () => this.backend.saveDaily(this.user, ($state.snapshot(this.profile.daily) as DailyRecord | null) ?? daily)).catch(() => {});
  }

  /** The daily record is saved whole: start from the latest saved one, not this tab's copy. */
  private async latestDaily(): Promise<DailyRecord> {
    const latest = await this.backend.loadProfile(this.user.uid).catch(() => null);
    if (latest) this.profile = { ...this.profile, daily: newerDaily(this.profile.daily, latest.daily) };
    return this.profile.daily ?? { lastSolved: null, streak: 0, best: 0, done: {} };
  }

  /**
   * XP for a marked written answer (SPEC §12.4: the tier's written XP × rubric score, the score taking the kept
   * submission's credit). Answered again within 30 days: a fifth, whatever the numbers. After that, full.
   */
  async grantWritten(questionId: string, tier: number, score: number): Promise<number> {
    const full = XP.freeResponse(tier, score);
    const amount = Math.round(full * repeatXpRate({ written: true, questionAt: this.profile.questionXpAt[questionId] }));
    await this.grant(amount, { questionId }, "question");
    return amount;
  }

  /** XP for reading a skill's tutorial, the first time only (SPEC §12.4). */
  async grantTutorial(course: string, skill: string): Promise<number> {
    const key = `tutorial:${course}:${skill}`;
    if (!this.loaded || this.profile.questionXpAt[key]) return 0;
    await this.grant(XP.tutorialFirstRead, { questionId: key });
    return XP.tutorialFirstRead;
  }

  /** XP for a discussion post or comment (SPEC §12.4: 20, at most 3 a Perth day). */
  async grantPost(): Promise<number> {
    const day = perthDay();
    const n = [1, 2, 3].find((i) => !this.profile.questionXpAt[`post:${day}:${i}`]);
    if (!this.loaded || !n) return 0;
    await this.grant(XP.discussionPost, { questionId: `post:${day}:${n}` });
    return XP.discussionPost;
  }

  /**
   * XP for a resolved question, applying the repeat rules (SPEC §12.4): within 30 days, the same generation
   * (variant and words) earns nothing and a different one half. `generationId` is the generation's key; for
   * a question with one fixed form it's the question id.
   */
  async grantQuestion(questionId: string, tier: number, outcome: number, generationId: string = questionId): Promise<number> {
    const times = this.profile.questionXpAt;
    const rate = repeatXpRate({ written: false, questionAt: times[questionId], generationAt: times[generationId] });
    const amount = Math.round(XP.question(tier, outcome) * rate);
    await this.grant(amount, { questionId, ...(generationId !== questionId ? { generationId } : {}) }, "question");
    return amount;
  }
}

/** The Monday of `day`'s Mon–Sun week when every day of it has a solved daily problem (a Full Week, P8). */
export function fullWeek(daily: DailyRecord, day: string): string | null {
  const at = new Date(`${day}T00:00:00Z`);
  const monday = new Date(at.getTime() - ((at.getUTCDay() + 6) % 7) * 86_400_000);
  const days = Array.from({ length: 7 }, (_, i) => new Date(monday.getTime() + i * 86_400_000).toISOString().slice(0, 10));
  const solved = new Set(Object.entries(daily.done).filter(([, v]) => v === "solved").map(([k]) => k.split(":")[0]));
  return days.every((d) => solved.has(d)) ? days[0]! : null;
}

/** A repeated written answer earns this share of its XP (SPEC §12.4). */
export { WRITTEN_REPEAT_RATE } from "@intellectify/engine";

let current: { key: string; store: ProfileStore } | null = null;
/**
 * The profile store for the signed-in user, created and loaded on first use. It's built detached, so a
 * caller's `$derived` re-running (Firebase reports the same user more than once) can't destroy its deriveds.
 */
export function profileFor(backend: Backend | null, user: User | null): ProfileStore | null {
  if (!backend || !user) {
    // Signed out: the next sign-in loads afresh.
    if (backend && current) {
      current.store.stop();
      current = null;
    }
    return null;
  }
  if (current?.key === user.uid) current.store.adopt(user);
  else {
    current?.store.stop();
    // The old store's root is left alone: a save it started may still read its deriveds.
    const store = detached(() => {
      const s = new ProfileStore(backend, user);
      void s.load();
      return s;
    });
    current = { key: user.uid, store };
    setPeekSource(() => current?.store.profile.peeks ?? {});
  }
  return current.store;
}

/** The signed-in student's economy, if a profile store exists. */
export const currentEconomy = (): EconomyStore | null => current?.store.economy ?? null;
/** The signed-in student's profile store, if one exists. */
export const currentProfile = (): ProfileStore | null => current?.store ?? null;
