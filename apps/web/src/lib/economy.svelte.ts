/**
 * The Lemma economy for the signed-in student (SPEC §13): earning alongside XP, Research, purchases, packs,
 * Axioms, Conjectures and cosmetics. Formulas are in @intellectify/engine (economy.ts); this store holds the
 * state, saves it with the profile's batched write and keeps the celebration queue fed.
 */
import {
  axiomsReached,
  balanceOf,
  buyCheapest,
  buyCosmetic,
  buyInstitute,
  buyPacks,
  buyTheorem,
  collectedCount,
  emptyEconomy,
  eraComplete,
  equippedColors,
  freePackEra,
  grantPacks,
  HOUR_MS,
  latestEra,
  LEVEL_TIERS,
  lemmaAward,
  mergeEconomy,
  addGains,
  GAIN_IDS,
  gainsOver,
  type Gain,
  openPack,
  proveAxioms,
  proveConjecture,
  researchDue,
  researchRate,
  setStaff,
  staffSlots,
  tierPacks,
  timeWarp,
  type AchievementTier,
  type AwardPart,
  type AxiomDef,
  type BuyAmount,
  type CardDef,
  type ConjectureDef,
  type CosmeticDef,
  type ColorDef,
  type CosmeticStyle,
  type CosmeticSlot,
  type EconomyConfig,
  type EconomyContext,
  type EconomyState,
  type Equipped,
  type LemmaSource,
  type PackResult,
  type TheoremId,
} from "@intellectify/engine";
import { withRetry } from "./retry";
import type { Backend, EconomySave, PublicEconomy, User } from "./backend";
import type { ProfileStore } from "./profile.svelte";
import { celebrate } from "./celebrations.svelte";

/** A card as the app gets it (content/cards, built into economy.json). */
export interface Card extends CardDef {
  flourished?: number;
  circa?: ("born" | "died")[];
  wikidata?: string;
  portrait: { file: string; source: string; author: string; license: string } | null;
  related?: string[];
  blurb: string;
}
export interface EconomyData {
  config: EconomyConfig;
  cards: Card[];
}

let dataPromise: Promise<EconomyData> | null = null;
export const loadEconomyData = (f: typeof fetch = fetch): Promise<EconomyData> =>
  (dataPromise ??= f("/content/economy.json").then(async (r) => {
    if (!r.ok) throw new Error(`economy.json: ${r.status}`);
    const data = (await r.json()) as EconomyData;
    cosmetics.map = Object.fromEntries([...data.config.shop, ...data.config.axioms.list.flatMap((a) => a.cosmetics)].map((c) => [c.id, c]));
    cosmetics.colors = Object.fromEntries((data.config.colors ?? []).map((c) => [c.id, c]));
    return data;
  }));

/** Every shop and Axiom cosmetic by id, once economy.json has loaded: how each one is drawn. */
export const cosmetics = $state<{ map: Record<string, CosmeticDef>; colors: Record<string, ColorDef> }>({ map: {}, colors: {} });
export const styleOf = (id: string | null | undefined): CosmeticStyle | null => (id ? (cosmetics.map[id]?.style ?? null) : null);

export const portraitUrl = (c: Pick<Card, "portrait">) => (c.portrait ? `/content/cards/${c.portrait.file}` : null);

/** Listeners told when the economy changes (economy achievements re-check then). */
const changeListeners = new Set<() => void>();
export const onEconomyChange = (fn: () => void) => changeListeners.add(fn);

/** What the answer just shown earned in Lemmas (SPEC §13.11 Result row). */
export interface AnswerLemmas {
  parts: AwardPart[];
  warp: { hours: number; lemmas: number } | null;
  /** Ranks reached for the first time with this answer and the XP each paid (included in the answer's XP). */
  rankUps: { label: string; xp: number }[];
}
export const answerLemmas = $state<{ current: AnswerLemmas | null }>({ current: null });
/** A new answer is being recorded: its Lemmas start from zero. */
export const beginAnswer = () => (answerLemmas.current = { parts: [], warp: null, rankUps: [] });

const tierIndex = (key: string) => LEVEL_TIERS.findIndex((t) => t.key === key);

/**
 * The browser copy of the economy (local-first): the state as this browser last saw it, the Lemmas earned
 * and spent that haven't reached the server yet, and the saves sent but not yet confirmed. It's written on
 * every change, so a reload inside the batched-save window loses nothing.
 */
interface LocalEconomy {
  state: EconomyState;
  pendingEarned: number;
  pendingSpent: number;
  inflight: InFlight[];
  /** What was added here and may not be in the saved copy yet; missing in copies written before January 2027. */
  gains?: Gain[];
}
/** A save sent with id `id`; it landed once the saved copy lists the id in `saveIds`. */
interface InFlight {
  id: string;
  earned: number;
  spent: number;
}
/** How many recent save ids the saved copy keeps. */
const SAVE_IDS = 20;
const localKey = (uid: string) => `intellectify:economy:${uid}`;
export function readLocalEconomy(uid: string): LocalEconomy | null {
  try {
    const l = JSON.parse(localStorage.getItem(localKey(uid)) ?? "null") as LocalEconomy | null;
    return l?.state ? { state: { ...emptyEconomy(), ...l.state }, pendingEarned: l.pendingEarned || 0, pendingSpent: l.pendingSpent || 0, inflight: l.inflight ?? [], gains: l.gains } : null;
  } catch {
    return null;
  }
}
const newSaveId = () => (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`);

/**
 * The browser copy combined with the saved copy: never lower than either, with this browser's unsaved
 * increments (and sends that never landed) on top of the saved counters.
 */
export function combineEconomy(local: LocalEconomy | null, saved: EconomyState | null): { state: EconomyState; pendingEarned: number; pendingSpent: number; gains: Gain[] } {
  if (!local) return { state: saved ?? emptyEconomy(), pendingEarned: 0, pendingSpent: 0, gains: [] };
  const landed = new Set(saved?.saveIds ?? []);
  let pendingEarned = local.pendingEarned;
  let pendingSpent = local.pendingSpent;
  for (const f of local.inflight) {
    if (landed.has(f.id)) continue;
    pendingEarned += f.earned;
    pendingSpent += f.spent;
  }
  const base = saved ?? emptyEconomy();
  // Packs, levels and purchases made here are added to the saved ones, so two devices' both count.
  const { state: merged, gains, refund } = addGains(saved ? mergeEconomy(local.state, saved) : local.state, base, local.gains ?? gainsOver(local.state, base, newSaveId));
  pendingSpent = Math.max(0, pendingSpent - refund);
  // Two devices can spend the same Lemmas before either hears of the other. Firestore refuses spending past
  // earnings, which would block every later save, so what was bought stays and the balance stops at zero.
  pendingSpent = Math.min(pendingSpent, Math.max(0, base.lemmasEarned + pendingEarned - base.lemmasSpent));
  return {
    state: { ...merged, lemmasEarned: base.lemmasEarned + pendingEarned, lemmasSpent: base.lemmasSpent + pendingSpent, researchCreditedAt: saved?.researchCreditedAt ?? local.state.researchCreditedAt, saveIds: saved?.saveIds ?? [], gainIds: saved?.gainIds ?? [] },
    pendingEarned,
    pendingSpent,
    gains,
  };
}

export class EconomyStore {
  state = $state<EconomyState>(emptyEconomy());
  data = $state<EconomyData | null>(null);
  loaded = $state(false);
  /** The saved economy couldn't be loaded: nothing is saved this session. */
  failed = $state(false);
  /** Research per day, all multipliers included. */
  rate = $derived(this.data && this.loaded ? researchRate(this.data.config, this.state, this.cardMap, this.ctx) : 0);
  balance = $derived(balanceOf(this.state));
  /** Snapshot at the end of the last visit to the site (SPEC §13.11 Since last visit). */
  visitStart = $state<EconomyState["lastVisit"]>(null);

  /** Earned and spent since the last successful save; they go out as increments. */
  private pendingEarned = 0;
  private pendingSpent = 0;
  /** Saves sent and not yet confirmed (see LocalEconomy). */
  private inflight: InFlight[] = [];
  /** Packs, levels and purchases not yet confirmed saved (see Gain). */
  private gains: Gain[] = [];
  private sending = false;
  private retouch = false;
  /** Awards and events that arrived before the economy loaded, applied once it has. */
  private queued: (() => void)[] = [];
  /** Run now if loaded, else once loaded (a failed load is tried again, see refresh). */
  private whenLoaded(fn: () => void) {
    if (this.loaded && !this.failed && this.data) fn();
    else this.queued.push(fn);
  }
  private researchTimer: ReturnType<typeof setInterval> | null = null;
  /** When the page was last hidden, to tell a short tab switch from the end of a visit. */
  private hiddenAt: number | null = null;
  private stopWatching: (() => void) | null = null;

  constructor(
    private readonly backend: Backend,
    private readonly user: User,
    private readonly profile: ProfileStore,
  ) {
    // Registered before the profile's own save-on-hide, so the visit's end goes out with that save.
    if (typeof document !== "undefined") {
      const visibility = () => {
        if (document.visibilityState === "hidden") {
          this.hiddenAt = Date.now();
          this.endVisit();
        } else if (this.hiddenAt !== null && Date.now() - this.hiddenAt >= VISIT_GAP_MS) {
          this.startVisit();
        }
      };
      const pagehide = () => this.endVisit();
      document.addEventListener("visibilitychange", visibility);
      addEventListener("pagehide", pagehide);
      this.stopWatching = () => {
        document.removeEventListener("visibilitychange", visibility);
        removeEventListener("pagehide", pagehide);
      };
    }
  }

  get config(): EconomyConfig | null {
    return this.data?.config ?? null;
  }
  get cardMap(): Map<string, Card> {
    if (this.#cardsFrom !== this.data) {
      this.#cardsFrom = this.data;
      this.#cardMap = new Map((this.data?.cards ?? []).map((c) => [c.id, c]));
    }
    return this.#cardMap;
  }
  #cardMap = new Map<string, Card>();
  #cardsFrom: EconomyData | null = null;
  cardsOf(era: string): Card[] {
    return (this.data?.cards ?? []).filter((c) => c.era === era);
  }
  get released(): Set<string> {
    return new Set((this.data?.cards ?? []).map((c) => c.era));
  }
  get ctx(): EconomyContext {
    const cfg = this.data?.config;
    return {
      questions: this.profile.profile.stats?.problems ?? 0,
      dailyDays: this.state.dailyDays,
      tiers: Math.max(0, tierIndex(this.profile.progress.tier.key)),
      eraSets: cfg ? cfg.eras.filter((e) => eraComplete(this.state, this.cardsOf(e.id))).length : 0,
    };
  }
  /** Settings › Show rewards (SPEC §13): the economy keeps running, but nothing of it shows. */
  get visible(): boolean {
    return this.profile.profile.showRewards !== false;
  }

  async load() {
    try {
      this.data = await loadEconomyData();
      const saved = await withRetry(() => this.backend.loadEconomy(this.user.uid));
      const c = combineEconomy(readLocalEconomy(this.user.uid), saved);
      this.state = c.state;
      this.pendingEarned = c.pendingEarned;
      this.pendingSpent = c.pendingSpent;
      this.gains = c.gains;
      this.inflight = [];
    } catch {
      this.failed = true;
      this.loaded = true;
      return;
    }
    this.failed = false;
    this.loaded = true;
    this.visitStart = this.state.lastVisit;
    this.saveLocal();
    // Lemmas from a session that closed before its batched save go out with the next one.
    if (this.pendingEarned || this.pendingSpent || this.gains.length) this.profile.touch();
    // Packs for level tiers already reached before the economy existed count once.
    const idx = tierIndex(this.profile.progress.tier.key);
    if (idx > this.state.tierReached) this.reachTier(idx);
    for (const fn of this.queued.splice(0)) fn();
    await this.creditResearch();
    // Crediting runs on load; while the app stays open it catches up every few minutes too.
    if (typeof window !== "undefined") this.researchTimer ??= setInterval(() => void this.creditResearch(), 10 * 60_000);
  }

  private refreshing = false;
  /** Take in what another device saved (SPEC §17.2a), or load again after a failed load. */
  async refresh() {
    if (this.refreshing || !this.loaded || this.profile.failed) return;
    this.refreshing = true;
    try {
      if (this.failed) return await this.load();
      if (this.sending) return;
      const saved = await this.backend.loadEconomy(this.user.uid);
      // A save that started meanwhile takes the saved copy in itself.
      if (this.sending) return;
      const c = combineEconomy({ state: $state.snapshot(this.state) as EconomyState, pendingEarned: this.pendingEarned, pendingSpent: this.pendingSpent, inflight: this.inflight, gains: this.gains }, saved);
      this.state = c.state;
      this.pendingEarned = c.pendingEarned;
      this.pendingSpent = c.pendingSpent;
      this.gains = c.gains;
      this.inflight = [];
      this.saveLocal();
      for (const fn of changeListeners) fn();
    } catch {
      /* offline: the next change or return to the page reads it */
    } finally {
      this.refreshing = false;
    }
  }

  /** Research due since it was last credited, in whole hours of server time (SPEC §13.3). */
  async creditResearch() {
    if (this.failed || !this.loaded || !this.data) return;
    const cfg = this.data.config;
    try {
      let credited = { hours: 0, lemmas: 0 };
      const saved = await this.backend.creditResearch(this.user.uid, (s, now) => {
        if (s.researchCreditedAt === null) return { lemmas: 0, hours: 0, creditedAt: now };
        const due = researchDue(s, now);
        // The rate as it is now, with this tab's unsaved purchases.
        const rate = researchRate(cfg, mergeEconomy(this.state, s), this.cardMap, this.ctx);
        credited = { hours: due.hours, lemmas: Math.floor((rate / 24) * due.hours) };
        return { ...credited, creditedAt: due.creditedAt };
      });
      // The transaction wrote lemmasEarned directly: take it in without counting it as pending.
      this.state = { ...this.state, lemmasEarned: this.state.lemmasEarned + credited.lemmas, researchHours: this.state.researchHours + credited.hours, researchCreditedAt: saved.researchCreditedAt };
      this.saveLocal();
    } catch {
      /* offline or refused: tried again later; being away never loses anything */
    }
  }

  /** Replace the state, counting what was earned or spent as pending, and schedule the batched save. */
  private apply(next: EconomyState, soon = false, gains: Gain[] = []) {
    // Nothing that couldn't be loaded is changed: it would look saved and be gone after a reload.
    if (this.failed || !this.loaded) return;
    this.pendingEarned += Math.max(0, next.lemmasEarned - this.state.lemmasEarned);
    this.pendingSpent += Math.max(0, next.lemmasSpent - this.state.lemmasSpent);
    this.gains.push(...gains);
    this.state = next;
    this.saveLocal();
    this.profile.touch(soon);
    for (const fn of changeListeners) fn();
  }

  /** Counts and feats for the economy achievements (SPEC §12.1, §13). */
  achievementStats(): { stats: Record<string, number>; feats: string[] } | null {
    if (!this.loaded || !this.data) return null;
    const cfg = this.data.config;
    const s = this.state;
    const held = Object.entries(s.cards).filter(([, c]) => c.n > 0);
    const diamondEras = new Set(held.map(([id]) => this.cardMap.get(id)).filter((c) => c?.rarity === "diamond").map((c) => c!.era));
    return {
      stats: {
        packsOpened: Object.values(s.packs).reduce((t, p) => t + p.opened, 0),
        institutes: Object.values(s.institutes).reduce((t, n) => t + n, 0),
        theoremLevels: Object.values(s.theorems).reduce((t, n) => t + (n ?? 0), 0),
        fullStaff: cfg.eras.filter((e) => staffSlots(cfg, s.institutes[e.id] ?? 0) >= cfg.staff.maxSlots && (s.staff[e.id] ?? []).slice(0, cfg.staff.maxSlots).filter(Boolean).length >= cfg.staff.maxSlots).length,
        foils: held.filter(([, c]) => c.foil).length,
        cards: held.length,
        sets: cfg.eras.filter((e) => eraComplete(s, this.cardsOf(e.id))).length,
        warps: s.warps ?? 0,
        diamondEras: diamondEras.size,
      },
      feats: s.feats ?? [],
    };
  }

  /**
   * Lemmas for an XP award (SPEC §13.1), plus the Time Warp it may fire (§13.3). Called by the profile for
   * every grant; awards before the economy has loaded wait for it.
   */
  award(source: LemmaSource, xp: number): AwardPart | null {
    if (xp <= 0 || this.profile.failed) return null;
    if (!this.loaded || this.failed || !this.data) {
      this.queued.push(() => void this.award(source, xp));
      return null;
    }
    const cfg = this.data.config;
    const part = lemmaAward(cfg, this.state, source, xp, this.ctx);
    const warp = timeWarp(cfg, this.state.warpXp, xp);
    const warpLemmas = warp.warps ? Math.floor((this.rate / 24) * cfg.timeWarp.hours * warp.warps) : 0;
    this.apply({
      ...this.state,
      lemmasEarned: this.state.lemmasEarned + part.lemmas + warpLemmas,
      warpXp: warp.warpXp,
      warps: (this.state.warps ?? 0) + warp.warps,
      researchHours: this.state.researchHours + cfg.timeWarp.hours * warp.warps,
    });
    const row = answerLemmas.current;
    if (row) {
      row.parts.push(part);
      if (warp.warps) row.warp = { hours: (row.warp?.hours ?? 0) + cfg.timeWarp.hours * warp.warps, lemmas: (row.warp?.lemmas ?? 0) + warpLemmas };
    }
    return part;
  }

  /** A level tier was reached (SPEC §13.7): its packs, in its era. Returns how many packs it granted now (0 if it had to wait for loading). */
  onTier(key: string): number {
    let packs = 0;
    this.whenLoaded(() => {
      const idx = tierIndex(key);
      if (idx <= this.state.tierReached) return;
      packs = this.reachTier(idx);
    });
    return packs;
  }
  private reachTier(idx: number): number {
    const r = tierPacks(this.data!.config, this.state, idx, this.released);
    this.apply(r.state, false, r.grants.map((g) => ({ id: newSaveId(), kind: "packs", key: g.era, n: g.packs, once: `tier:${g.tier}` })));
    return r.grants.reduce((t, g) => t + g.packs, 0);
  }
  /** Packs of an era and the gain that records them. */
  private grant(s: EconomyState, era: string | null, n: number, gains: Gain[], once?: string): EconomyState {
    if (era && n > 0) gains.push({ id: newSaveId(), kind: "packs", key: era, n, ...(once ? { once } : {}) });
    return grantPacks(s, era, n);
  }
  /** Save a purchase of theorem levels or institutes. */
  private bought(next: EconomyState) {
    const gains: Gain[] = [];
    for (const kind of ["theorems", "institutes"] as const) {
      const before = this.state[kind] as Record<string, number>;
      for (const [key, n] of Object.entries(next[kind])) {
        const max = kind === "theorems" ? this.data!.config.theorems.find((t) => t.id === key)?.maxLevel : undefined;
        if ((n ?? 0) > (before[key] ?? 0)) gains.push({ id: newSaveId(), kind, key, n: n! - (before[key] ?? 0), ...(max ? { max } : {}) });
      }
    }
    this.apply(next, true, gains);
  }

  /**
   * A course's earned achievements (on load, and after each new one): the corollary, titles and, for any
   * not counted yet (earned before the economy too), their packs (SPEC §13.5, §13.7, §13.9).
   */
  onAchievements(course: string, earned: { id: string; tier: string; points: number; title?: string }[]) {
    this.whenLoaded(() => this.syncAchievements(course, earned));
  }
  /** Calls back with the achievements this account has been credited for in a course: a second record of what was earned. */
  creditedAchievements(course: string, cb: (ids: string[]) => void) {
    this.whenLoaded(() => cb(Object.keys(this.state.achievements).filter((k) => k.startsWith(`${course}:`)).map((k) => k.slice(course.length + 1))));
  }
  private syncAchievements(course: string, earned: { id: string; tier: string; points: number; title?: string }[]) {
    const cfg = this.data!.config;
    let s = this.state;
    const achievements = { ...s.achievements };
    const titles = new Set(s.titles);
    const gains: Gain[] = [];
    for (const a of earned) {
      const key = `${course}:${a.id}`;
      const isNew = !(key in achievements);
      achievements[key] = a.points;
      if (a.title) titles.add(a.title);
      if (isNew) {
        const rule = cfg.packs.achievement[a.tier as AchievementTier];
        if (rule) s = this.grant(s, freePackEra(cfg, s, rule.era, this.released), rule.packs, gains, `achievement:${key}`);
      }
    }
    if (Object.keys(achievements).length === Object.keys(s.achievements).length && titles.size === s.titles.length && s === this.state && earned.every((a) => s.achievements[`${course}:${a.id}`] === a.points)) return;
    this.apply({ ...s, achievements, titles: [...titles] }, false, gains);
  }

  /** A Section Challenge finished (SPEC §13.7): 1 pack of the latest unlocked era. */
  onChallenge() {
    this.whenLoaded(() => {
      const gains: Gain[] = [];
      this.apply(this.grant(this.state, latestEra(this.data!.config, this.state, this.released), this.data!.config.packs.challenge, gains), false, gains);
    });
  }

  /** A daily problem solved on a new day (Geometric Series counts days), and a Full Week's pack. */
  onDailySolved(firstOfDay: boolean, fullWeekMonday: string | null) {
    this.whenLoaded(() => this.dailySolved(firstOfDay, fullWeekMonday));
  }
  private dailySolved(firstOfDay: boolean, fullWeekMonday: string | null) {
    if (!this.data) return;
    let s = this.state;
    const gains: Gain[] = [];
    if (firstOfDay) s = { ...s, dailyDays: s.dailyDays + 1 };
    if (fullWeekMonday && !s.fullWeeks.includes(fullWeekMonday)) {
      s = this.grant({ ...s, fullWeeks: [...s.fullWeeks, fullWeekMonday].slice(-60) }, latestEra(this.data.config, s, this.released), this.data.config.packs.fullWeek, gains, `week:${fullWeekMonday}`);
    }
    if (s !== this.state) this.apply(s, false, gains);
  }

  /* ───────────── Hub actions (SPEC §13.11). No confirmations, no undo. ───────────── */

  buyTheorem(id: TheoremId, amount: BuyAmount) {
    if (!this.data || this.failed) return 0;
    const r = buyTheorem(this.data.config, this.state, id, amount);
    if (r.count) this.bought(r.state);
    return r.count;
  }
  buyInstitute(era: string, amount: BuyAmount) {
    if (!this.data || this.failed) return 0;
    const r = buyInstitute(this.data.config, this.state, era, amount);
    if (r.count) this.bought(r.state);
    return r.count;
  }
  buyMax(tab: "theorems" | "research") {
    if (!this.data || this.failed) return { count: 0, cost: 0 };
    const r = buyCheapest(this.data.config, this.state, tab);
    if (r.count) this.bought(r.state);
    return r;
  }
  buyPacks(era: string, n: number) {
    if (!this.data || this.failed) return false;
    const e = this.data.config.eras.find((x) => x.id === era);
    if (!e || e.packPrice * n > this.balance) return false;
    const next = buyPacks(this.data.config, this.state, era, n);
    if (next === this.state) return false;
    this.apply(next, true, [{ id: newSaveId(), kind: "packs", key: era, n }]);
    return true;
  }
  /** Open up to `n` packs of an era; returns each pack's cards. */
  openPacks(era: string, n: number): PackResult[] {
    if (!this.data || this.failed) return [];
    const cards = this.cardsOf(era);
    const out: PackResult[] = [];
    let s = this.state;
    for (let i = 0; i < n; i++) {
      const p = s.packs[era];
      if (!p || p.granted - p.opened <= 0) break;
      const r = openPack(this.data.config, s, this.user.uid, era, cards);
      s = r.state;
      out.push(r.result);
    }
    if (out.some((r) => r.cards.filter((c) => c.rarity === "diamond").length >= 2) && !(s.feats ?? []).includes("luckyDraw")) s = { ...s, feats: [...(s.feats ?? []), "luckyDraw"] };
    if (out.length) this.apply(s, true);
    return out;
  }
  /** Prove every reached Axiom (free). The celebrations queue plays them. */
  proveAxioms(): AxiomDef[] {
    if (!this.data || this.failed) return [];
    const r = proveAxioms(this.data.config, this.state, Date.now());
    if (!r.proven.length) return [];
    this.apply(r.state, true);
    celebrate({ kind: "axiom", axioms: r.proven });
    return r.proven;
  }
  proveConjecture(): ConjectureDef | null {
    if (!this.data || this.failed) return null;
    const next = proveConjecture(this.data.config, this.state, Date.now());
    if (!next) return null;
    const c = this.data.config.conjectures.list[this.state.conjectures]!;
    const before = this.rate;
    this.apply(next, true, [{ id: newSaveId(), kind: "conjecture", key: this.state.conjectures, cost: next.lemmasSpent - this.state.lemmasSpent }]);
    celebrate({ kind: "conjecture", conjecture: c, index: next.conjectures - 1, rateBefore: before, rateAfter: researchRate(this.data.config, next, this.cardMap, this.ctx) });
    return c;
  }
  buyCosmetic(id: string) {
    if (!this.data || this.failed) return false;
    const next = buyCosmetic(this.data.config, this.state, id);
    if (!next) return false;
    this.apply(next, true, [{ id: newSaveId(), kind: "cosmetic", key: id, cost: next.lemmasSpent - this.state.lemmasSpent }]);
    return true;
  }
  /** Equip a cosmetic or title (null = Default). */
  equip(slot: CosmeticSlot, id: string | null) {
    this.apply({ ...this.state, equipped: { ...this.state.equipped, [slot]: id }, choicesAt: Date.now() }, true);
  }
  /** Equip a site color (null = Default) for light mode, dark mode or both (SPEC §13.8). */
  equipColor(id: string | null, mode: "light" | "dark" | "both") {
    const { light, dark } = equippedColors(this.state.equipped);
    const theme = mode === "dark" ? light : id;
    const themeDark = mode === "light" ? dark : id;
    this.apply({ ...this.state, equipped: { ...this.state.equipped, theme, themeDark }, choicesAt: Date.now() }, true);
  }
  setShowcase(ids: string[]) {
    this.apply({ ...this.state, equipped: { ...this.state.equipped, showcase: ids.slice(0, 3) }, choicesAt: Date.now() }, true);
  }
  setStaff(era: string, slot: number, card: string | null) {
    if (!this.data || this.failed) return;
    this.apply({ ...setStaff(this.data.config, this.state, era, slot, card), choicesAt: Date.now() }, true);
  }

  /**
   * A visit to the site starts when the app loads, or when the page comes back after being hidden for
   * VISIT_GAP_MS: Since last visit then counts from where the last visit ended.
   */
  private startVisit() {
    if (!this.loaded || this.failed) return;
    this.visitStart = this.state.lastVisit;
    void this.creditResearch();
  }
  /** Where this visit is now, saved whenever the page is hidden or closed: the next visit counts from it. */
  private endVisit() {
    if (!this.loaded || this.failed) return;
    this.apply({ ...this.state, lastVisit: { balance: this.balance, earned: this.state.lemmasEarned, researchHours: this.state.researchHours } });
  }

  /* ───────────── Ownership (SPEC §13.8–13.9) ───────────── */

  /** Cosmetics the student can equip in a slot: bought, from Axioms, or frames from completed sets. */
  ownedIn(slot: CosmeticSlot): string[] {
    if (!this.data) return [];
    if (slot === "title") return this.state.titles;
    if (slot === "frame") return this.data.config.eras.filter((e) => eraComplete(this.state, this.cardsOf(e.id))).map((e) => `frame-${e.id}`);
    const ids = [...this.data.config.shop, ...this.data.config.axioms.list.flatMap((a) => a.cosmetics)].filter((c) => c.slot === slot).map((c) => c.id);
    return ids.filter((id) => this.state.owned.includes(id));
  }

  /* ───────────── Saving ───────────── */

  /**
   * What the next batched save writes, after taking in the latest saved copy (another tab or device) so
   * nothing is lowered. Null when there's nothing to save or it can't be checked.
   */
  async takeSave(): Promise<EconomySave | null> {
    if (!this.loaded || this.failed) return null;
    // One save at a time: a second would send the first's increments again.
    if (this.sending) {
      this.retouch = true;
      return null;
    }
    let saved: EconomyState | null;
    try {
      saved = await this.backend.loadEconomy(this.user.uid);
    } catch {
      throw new Error("economy: couldn't read the saved copy");
    }
    // Earlier sends that never landed (a failed save may still have committed: the saved ids tell) go
    // back into the increments.
    const c = combineEconomy({ state: $state.snapshot(this.state) as EconomyState, pendingEarned: this.pendingEarned, pendingSpent: this.pendingSpent, inflight: this.inflight, gains: this.gains }, saved);
    this.inflight = [];
    const earned = c.pendingEarned;
    const spent = c.pendingSpent;
    const id = newSaveId();
    this.state = { ...c.state, saveIds: [...(saved?.saveIds ?? []), id].slice(-SAVE_IDS), gainIds: [...(saved?.gainIds ?? []), ...c.gains.map((g) => g.id)].slice(-Math.max(GAIN_IDS, c.gains.length)) };
    this.gains = c.gains;
    this.pendingEarned = 0;
    this.pendingSpent = 0;
    this.inflight = [{ id, earned, spent }];
    this.sending = true;
    this.saveLocal();
    // Left out: the two counters go out as increments, and Research credit has its own transaction.
    const fields = $state.snapshot(this.state) as EconomySave["fields"] & Partial<EconomyState>;
    delete fields.lemmasEarned;
    delete fields.lemmasSpent;
    delete fields.researchCreditedAt;
    return { fields, earned, spent, after: saved?.saveIds?.at(-1) ?? null };
  }
  /** The save went through. */
  confirmSave(s: EconomySave) {
    this.inflight = this.inflight.filter((f) => !s.fields.saveIds?.includes(f.id));
    this.gains = this.gains.filter((g) => !s.fields.gainIds?.includes(g.id));
    this.sending = false;
    this.saveLocal();
    if (this.retouch) this.profile.touch();
    this.retouch = false;
  }
  /**
   * The save failed. It stays in flight: the next save reads the saved copy and sends it again unless it
   * landed after all, so it's never lost or counted twice.
   */
  restoreSave(_s: EconomySave) {
    this.sending = false;
    this.retouch = false;
    this.saveLocal();
    this.profile.touch();
  }

  /** Write the browser copy (local-first: every change lands here at once). */
  private saveLocal() {
    if (this.failed || !this.loaded) return;
    try {
      const l: LocalEconomy = { state: $state.snapshot(this.state) as EconomyState, pendingEarned: this.pendingEarned, pendingSpent: this.pendingSpent, inflight: this.inflight, gains: this.gains };
      localStorage.setItem(localKey(this.user.uid), JSON.stringify(l));
    } catch {
      /* storage blocked or full: the batched save still runs */
    }
  }

  /** The public mirror's economy (SPEC §13.10). */
  publicMirror(): PublicEconomy | null {
    if (!this.loaded || this.failed) return null;
    const e = this.state.equipped;
    return {
      equipped: publicEquipped(e),
      cards: Object.fromEntries(Object.entries(this.state.cards).filter(([, c]) => c.n > 0).map(([id, c]) => [id, c.foil ? 1 : 0])),
      lemmasEarned: this.state.lemmasEarned,
      axiomsProven: this.state.axiomsProven,
    };
  }

  get collected() {
    return collectedCount(this.state);
  }
  get reached() {
    return this.data ? axiomsReached(this.data.config, this.state) : 0;
  }
  /** An Axiom is reached but not proven: the header's pip (SPEC §13.11). */
  get toProve() {
    return Math.max(0, this.reached - this.state.axiomsProven);
  }

  dispose() {
    if (this.researchTimer) clearInterval(this.researchTimer);
    this.stopWatching?.();
  }
}

/** What others see equipped. Firestore refuses undefined, so a slot an older copy lacks is null. */
export const publicEquipped = (e: Equipped): PublicEconomy["equipped"] => ({ title: e.title, frame: e.frame, pictureFrame: e.pictureFrame ?? null, banner: e.banner, nameOrnament: e.nameOrnament, showcase: e.showcase });

/** Hidden for this long, the page coming back is a new visit (a quick tab switch isn't). */
const VISIT_GAP_MS = 30 * 60_000;

/** Hours a duration in ms is, for "Research 14 h". */
export const hoursOf = (ms: number) => Math.floor(ms / HOUR_MS);
