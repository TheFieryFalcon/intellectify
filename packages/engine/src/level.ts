/**
 * Global level and XP (docs/SPEC.md §12.4).
 * Going from L to L + 1 costs 101 + 2L, plus an early-levels extra that is 60 at level 1 and shrinks
 * evenly to 0 at level 50: new students earn fast (first-visit, tutorial, rank-up and daily bonuses), so
 * the first levels take about 10 minutes each instead of a few. From level 50 the curve is unchanged.
 * At about 400 XP per hour, level 500 (Solarium) takes about 750 hours.
 */
const CURVE = 101;
/** The early-levels extra: EARLY_EXTRA × (EARLY_UNTIL − L) / (EARLY_UNTIL − 1) on top of level L's cost, for L < EARLY_UNTIL. */
const EARLY_EXTRA = 60;
const EARLY_UNTIL = 50;

/** One level's early extra, a whole number (so level costs never go down). */
const earlyAt = (L: number) => (L < EARLY_UNTIL ? Math.round((EARLY_EXTRA * (EARLY_UNTIL - L)) / (EARLY_UNTIL - 1)) : 0);
/** The early extra summed over levels 1 … m. */
const EARLY_SUMS = [0];
for (let L = 1; L < EARLY_UNTIL; L++) EARLY_SUMS.push(EARLY_SUMS[L - 1]! + earlyAt(L));
const earlyExtra = (m: number) => EARLY_SUMS[Math.max(0, Math.min(m, EARLY_UNTIL - 1))]!;

export const LEVEL_TIERS = [
  { key: "basic", name: "Basic", minLevel: 1 },
  { key: "bronze", name: "Bronze", minLevel: 10 },
  { key: "silver", name: "Silver", minLevel: 25 },
  { key: "gold", name: "Gold", minLevel: 50 },
  { key: "platinum", name: "Platinum", minLevel: 100 },
  { key: "diamond", name: "Diamond", minLevel: 150 },
  { key: "ruby", name: "Ruby", minLevel: 200 },
  { key: "tanzanite", name: "Tanzanite", minLevel: 300 },
  { key: "vibranium", name: "Vibranium", minLevel: 400 },
  { key: "solarium", name: "Solarium", minLevel: 500 },
  { key: "antimatter", name: "Antimatter", minLevel: 750 },
] as const;
export type LevelTier = (typeof LEVEL_TIERS)[number];

/** Total XP needed to reach `level`. */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return (level - 1) * (level + CURVE) + earlyExtra(level - 1);
}

/** Level reached with `xp` total XP (no cap). */
export function levelForXp(xp: number): number {
  if (xp <= 0) return 1;
  // Solve (L − 1)(L + c) = xp, i.e. L² + (c − 1)L − (c + xp) = 0, then correct for rounding.
  const b = CURVE - 1;
  let level = Math.floor((-b + Math.sqrt(b * b + 4 * (CURVE + xp))) / 2);
  while (xpForLevel(level + 1) <= xp) level++;
  while (level > 1 && xpForLevel(level) > xp) level--;
  return Math.max(1, level);
}

export function tierForLevel(level: number): LevelTier {
  let tier: LevelTier = LEVEL_TIERS[0];
  for (const t of LEVEL_TIERS) if (level >= t.minLevel) tier = t;
  return tier;
}

export interface LevelProgress {
  level: number;
  tier: LevelTier;
  /** XP earned since the start of the current level. */
  into: number;
  /** XP the current level needs in total (101 + 2L, plus the early extra below level 50). */
  needed: number;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelForXp(xp);
  return { level, tier: tierForLevel(level), into: xp - xpForLevel(level), needed: xpForLevel(level + 1) - xpForLevel(level) };
}

/* ───────────────────────── XP sources (SPEC §12.4, starting values) ───────────────────────── */
// Every source was cut to two thirds of its earlier value (rounded); Lemmas follow XP, so they fell too.

// Question XP follows the usual solve times (SPEC §4), and XP a minute rises with the tier: about 4 at
// Tier 1, 5, 5.7, 6.5 and 7.5 at Tier 5, so challenging yourself pays. Rank-ups pay most at the top ranks.
const CORRECT_XP: Record<number, number> = { 1: 1, 2: 5, 3: 20, 4: 65, 5: 150 };
const WRITTEN_XP: Record<number, number> = { 1: 5, 2: 18, 3: 45, 4: 150, 5: 375 };
const RANK_UP_XP: Record<number, number> = { 1: 13, 2: 27, 3: 80, 4: 240, 5: 400 };

/** Tiers above 5 (monthly problems) pay as Tier 5. */
const tierKey = (tier: number) => Math.min(Math.max(Math.round(tier), 1), 5);
const correctXp = (tier: number) => CORRECT_XP[tierKey(tier)] ?? 150;
/** XP for a wrong or given-up answer: a tenth of a correct one, rounded down (none at Tiers 1–2). */
const effortXp = (tier: number) => Math.floor(correctXp(tier) / 10);

export const XP = {
  /** A resolved auto-marked question. `outcome` > 0 counts as correct, scaled by credit. */
  question(tier: number, outcome: number): number {
    if (outcome <= 0) return effortXp(tier);
    return Math.max(1, effortXp(tier), Math.round(correctXp(tier) * outcome));
  },
  /** A marked free-response answer with rubric score s ∈ [0, 1]. */
  freeResponse(tier: number, s: number): number {
    return Math.round((WRITTEN_XP[tierKey(tier)] ?? 375) * s);
  },
  tutorialFirstRead: 27,
  sectionQuiz: 33,
  unitQuiz: 67,
  sectionChallenge: 133,
  daily(tier: number): number {
    return 20 + Math.round((20 * tier) / 3);
  },
  monthlyMilestone: 67,
  /** A skill reaching `rank` for the first time. */
  rankUp(rank: number): number {
    return RANK_UP_XP[rank] ?? 0;
  },
  /**
   * A response skill reaching `rank` for the first time: a third of a skill's. Every question in the course
   * feeds all four response skills, so they rank up far sooner than any one skill.
   */
  responseRankUp(rank: number): number {
    return Math.round((RANK_UP_XP[rank] ?? 0) / 3);
  },
  achievement(points: number): number {
    return Math.round((8 * points) / 3);
  },
  discussionPost: 13,
  confirmedReport: 33,
  firstVisitOfDay: 13,
} as const;

/** Repeat discounts apply within this window of the last XP for a question; after it, full XP again (SPEC §12.4). */
export const XP_REPEAT_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;
/** An auto-marked question answered again with different numbers or words, within the window. */
export const NEW_GENERATION_REPEAT_RATE = 0.5;
/** A written question answered again (any generation), within the window: it's much easier the second time. */
export const WRITTEN_REPEAT_RATE = 0.2;

/**
 * Share of the XP a repeat earns (SPEC §12.4). `questionAt` is the last XP for the question (any generation),
 * `generationAt` the last XP for this exact generation (auto-marked only). Within 30 days: auto-marked
 * same generation 0, a different generation ½; written ⅕. After 30 days, full.
 */
export function repeatXpRate(opts: { written: boolean; questionAt?: number | null; generationAt?: number | null; now?: number }): number {
  const now = opts.now ?? Date.now();
  const recent = (t?: number | null) => !!t && now - t < XP_REPEAT_WINDOW_MS;
  if (opts.written) return recent(opts.questionAt) ? WRITTEN_REPEAT_RATE : 1;
  if (recent(opts.generationAt)) return 0;
  return recent(opts.questionAt) ? NEW_GENERATION_REPEAT_RATE : 1;
}
