import type { WordPicks } from "@intellectify/content/template";
import type { AnswerMode, EconomyState, Equipped, MarkSource, RankLevel, SkillState, Tier } from "@intellectify/engine";
import type { MarkProvider, MarkResult } from "@intellectify/content/marking";
import type { ActivityStats } from "../activity";
import type { HistoryMode } from "../history";
import type { Settings } from "../settings";
export type { ActivityStats };

export interface User {
  uid: string;
  displayName: string;
  email: string | null;
  /** True for the local-only guest used when Firebase isn't configured. */
  local: boolean;
  /** Signed in anonymously (Firebase), e.g. to test deploy previews. Kept off public leaderboards. */
  anonymous?: boolean;
  /** Signed in with Google: the name came from Google, so onboarding asks for one. */
  google?: boolean;
  /** When the account was created (ms), shown on the profile page as "Joined". */
  joined?: number;
}

/** A skill's stored state: the engine's state plus selection history. */
export interface StoredSkillState extends SkillState {
  /** Question IDs answered in this skill, most recent last (bounded). */
  seen: string[];
  updatedAt: number;
  /**
   * Highest rank ever reached (missing on older states: use `rank`). Rank-up XP pays only above it, so a
   * skill that slips below a rank's floor and climbs back doesn't pay that rank again.
   */
  best?: RankLevel;
}

export interface AttemptRecord {
  id: string;
  course: string;
  questionId: string;
  questionVersion: number;
  variant: number | null;
  skill: string;
  rating: number;
  outcome: number;
  /** Attempt number that solved each part, or null if not solved. */
  parts: { id: string; solvedOn: number | null; answers: string[] }[];
  deltaTheta: number;
  at: number;
  /** For the answer history (SPEC §16.4b). Missing on answers saved before it followed the account. */
  words?: WordPicks | null;
  mode?: HistoryMode;
  iterate?: boolean;
}

export interface CourseProgress {
  skills: Record<string, StoredSkillState>;
  responseSkills: Record<string, StoredSkillState>;
  /** Rolled-up ranks for sections/units/course, kept for the hidden buffer. */
  rollupRanks: Record<string, RankLevel>;
}

export const emptyProgress = (): CourseProgress => ({ skills: {}, responseSkills: {}, rollupRanks: {} });

/** Account-wide profile data (SPEC §12.4). */
export interface Profile {
  /** Total XP, never decreasing. */
  xp: number;
  /**
   * When each question last earned XP (key: question ID), for the 30-day repeat rule. One-off grants use
   * keys here too: `tutorial:<course>:<skill>` (first read) and `post:<day>:<n>` (discussion posts, 3 a day).
   */
  questionXpAt: Record<string, number>;
  /** Perth date (YYYY-MM-DD) of the last first-visit bonus. */
  lastVisitDay: string | null;
  /** Onboarding placement (SPEC §5.3): the maths mark given, where it's from, and the starting tier per course. */
  placement: Placement | null;
  /** Daily problems (SPEC §8.5): streak and recent days. */
  daily: DailyRecord | null;
  /** Problems done and XP by period, for leaderboards (SPEC §12.2). */
  stats: ActivityStats | null;
  /** The student has chosen their display name (sign-up form, onboarding or Settings). */
  nameSet?: boolean;
  /** The display name. With `nameSet`, it wins over the sign-in account's copy, which an open device keeps until a reload. */
  displayName?: string;
  /** When something was last saved and by which tab (SPEC §17.2a), so other open devices know to read it. */
  changedAt?: number;
  changedBy?: string;
  /** Marking effort per marker (SPEC §10.4), only where the student has changed it. */
  effort?: Partial<Record<MarkProvider, number>>;
  /** Settings › Handwriting pad (SPEC §7.2); missing means on. */
  handwriting?: boolean;
  /** When the profile picture was last saved or removed, so an open page on another device loads it again. */
  pictureAt?: number;
  /** When the student last cleared their answer history, per course (SPEC §16.4b): older answers stay hidden. */
  historyClearedAt?: Record<string, number>;
  /** Phone keyboard Shift keys the student changed from the defaults (SPEC §7.2); null = Shift types the key. */
  shiftKeys?: Record<string, string | null>;
  /** Settings › Show rewards (SPEC §13): false hides the whole Lemma economy for this student. */
  showRewards?: boolean;
  /** Solutions shown before answering (docs/proposal-solution-peek.md): question or generation key → time. */
  peeks?: Record<string, number>;
  /** Iterate Mode per course (docs/proposal-iterate-mode.md): on or off, and when it was last changed. */
  iterate?: Record<string, IterateSetting>;
  /** The courses the student is signed up to, in sign-up order (SPEC §2.2); missing means Specialist alone. */
  courses?: string[];
  /** The course that opens after sign-in (SPEC §2.2); missing, or one not signed up to, means the first course. */
  defaultCourse?: string;
  /** When the student agreed to the monthly problems' honor pledge (SPEC §8.6); missing until then. */
  monthlyPledge?: number;
  /** Lemmas hub tab notes the student dismissed (SPEC §13.11), so they stay dismissed on every device. */
  hubNotes?: string[];
  /** The student's year group and the school year it applies to (SPEC §5.3a); later years follow from it. */
  yearGroup?: StoredYear;
  /** Settings › Hide Year 12 on the map (SPEC §5.3a); missing means on, for Year 10s and 11s. */
  hideYear12?: boolean;
  /** A WACE Rewind waiting to be made (SPEC §5.3a): set when a Year 11 moves up, cleared once it's saved. */
  yearReviewDue?: YearReviewDue | null;
  /** Saved WACE Rewind cards, by the school year they cover (SPEC §5.3a). */
  yearReviews?: Record<string, YearReview>;
}

/** Totals at a moment, to count a school year's activity by difference (SPEC §5.3a). */
export interface YearTotals {
  /** Problems done (stats.problems). */
  problems: number;
  xp: number;
}

/** A year group as stored: `year` in school year `schoolYear`, and the totals when that school year began for the student. */
export interface StoredYear {
  year: 10 | 11 | 12;
  schoolYear: number;
  /** Totals when this record was made; null when unknown. */
  start?: YearTotals | null;
}

/** A WACE Rewind to make: the school year it covers and the totals at its start and end. */
export interface YearReviewDue {
  schoolYear: number;
  from: YearTotals | null;
  to: YearTotals;
  /** The start totals are from before that school year (the student joined earlier, before year groups were kept). */
  sinceJoining: boolean;
}

/** One self-marked paper (SPEC §8.7): points per part ("12.b.i"), only for parts entered. */
export interface PaperMarks {
  parts: Record<string, number>;
  updated: number;
}
/** A course's self-marked papers, by year. */
export interface PastPaperMarks {
  papers: Record<string, PaperMarks>;
}

/** A WACE Rewind card (SPEC §5.3a), saved so the Profile shows the same numbers later. */
export interface YearReview {
  schoolYear: number;
  sinceJoining: boolean;
  questions: number;
  written: number;
  /** Written answers counted from the latest 100 only, so there may be more. */
  writtenCapped: boolean;
  xp: number;
  /** Highest-ranked skills, best first. */
  best: { course: string; skill: string; name: string; rank: number }[];
  /** Skills at each rank (1 Bronze to 5 Diamond). */
  ranks: Record<string, number>;
  cards: number;
  axioms: number;
  at: number;
}

/** One course's Iterate Mode switch; the later `at` wins when two copies meet. */
export interface IterateSetting {
  on: boolean;
  at: number;
}

/** A skill's rank and θ (null until resolved), as shown to other students. */
export interface PublicSkill {
  r: RankLevel;
  t: number | null;
}

/** One course on a public profile: what the read-only tech tree and the course board need. */
export interface PublicCourse {
  rank: RankLevel;
  theta: number | null;
  skills: Record<string, PublicSkill>;
  responseSkills: Record<string, PublicSkill>;
  /** The hidden-buffer roll-up ranks ("section:<id>", "unit:<n>", "course"). */
  rollupRanks: Record<string, RankLevel>;
}

/**
 * The public mirror of a student (publicProfiles/{uid}): everything leaderboards and profile pages show,
 * in one document, so a board costs one read per student (SPEC §12.2–12.3, §17.3).
 */
export interface PublicProfile {
  uid: string;
  displayName: string;
  xp: number;
  stats: ActivityStats | null;
  daily: (PublicStreak & { /** By course; missing until the student's next visit after streaks became per course. */ courses?: Record<string, PublicStreak> }) | null;
  /** Earned achievement ids and their points, per course. */
  achievements: Record<string, { ids: string[]; points: number }>;
  courses: Record<string, PublicCourse>;
  updatedAt: number;
  /** When the account was created (ms). */
  joined?: number;
  /** Set in the browser from bans/{uid}, never saved: an active ban keeps the student off every board (SPEC §12.2a). */
  banned?: boolean;
  /** The Lemma economy's public side (SPEC §13.10): what's equipped, the collection, and two board values. */
  economy?: PublicEconomy;
}

export interface PublicStreak {
  streak: number;
  best: number;
  last: string | null;
}

export interface PublicEconomy {
  equipped: Pick<Equipped, "title" | "frame" | "pictureFrame" | "banner" | "nameOrnament" | "showcase">;
  /** Collected card ids: 1 for a foil, 0 otherwise. */
  cards: Record<string, 0 | 1>;
  lemmasEarned: number;
  axiomsProven: number;
}

/** One batched save of users/{uid}/meta/economy: everything but the two counters, which move by increments. */
export interface EconomySave {
  fields: Omit<EconomyState, "lemmasEarned" | "lemmasSpent" | "researchCreditedAt">;
  earned: number;
  spent: number;
  /** The last save id in the copy these fields were worked out from: refused (EconomyMoved) if another save came since. */
  after: string | null;
}
/** Another device saved the economy between reading it and saving: read it again and retry. */
export class EconomyMoved extends Error {}

/** A ban from monthly problems and leaderboards: bans/{uid} (SPEC §12.2a). Only the owner writes them. */
export interface Ban {
  uid: string;
  at: number;
  /** When it ends (ms), or null for no end. */
  until: number | null;
  by: string;
}

/** A moderator's decision on a monthly record (SPEC §8.6). */
export interface MonthlyReview {
  status: "verified" | "rejected" | "needs-follow-up";
  /** Milestone ID → points the moderator accepts (at most the student's best). */
  milestones: Record<string, number>;
  points: number;
  /** A full solve, or the top finisher, explained live (Specialist). */
  liveExplained: boolean;
  note: string;
  at: number;
  by: string;
}

/** The follow-up check on a monthly answer (SPEC §8.6). */
export interface MonthlyFollowUp {
  /** The submission it asked about. */
  submission: string;
  questions: string[];
  replies: string[];
  /** Seconds taken to answer, against the limit. */
  seconds: number;
  result: { answers: { ok: boolean; note: string }[]; verdict: "consistent" | "doubtful"; summary: string } | null;
  at: number;
}

/** A student's record for one monthly problem: monthly/{key}/students/{uid} (SPEC §8.6). */
export interface MonthlyRecord {
  uid: string;
  name: string;
  course: string;
  month: string;
  yearGroup: number;
  problemId: string;
  /** The best milestone set: milestone ID → most points awarded in any submission. */
  best: Record<string, number>;
  points: number;
  total: number;
  submissions: number;
  /** Free-marker submissions on one Perth day, for the daily cap. */
  today: { day: string; count: number };
  /** The submission that reached the current best points. */
  bestSubmission: string | null;
  firstAt: number;
  updatedAt: number;
  followUp?: MonthlyFollowUp;
  review?: MonthlyReview;
}

/** One marked monthly submission: monthly/{key}/students/{uid}/submissions/{id}. */
export interface MonthlySubmission {
  id: string;
  at: number;
  answer: string;
  result: import("@intellectify/content/marking").MarkResult;
  /** "free", or the provider of a lent key. */
  marker: string;
  /** Paste detector signals (SPEC §7.2). */
  signals: { blocked: number; bursts: number; seconds: number } | null;
}

export type DailyState = "solved" | "tried" | "revealed";

/** One course's daily streak (SPEC §8.5). */
export interface CourseStreak {
  /** Perth date of the last solve that counted. */
  lastSolved: string | null;
  streak: number;
  best: number;
  /** The year group whose problem counts, by day: fixed by the first try at the student's own, so a later change of year can't save a streak. */
  years?: Record<string, 11 | 12>;
}

export interface DailyRecord {
  /** Perth date of the last solved daily problem in any course. */
  lastSolved: string | null;
  /** The longest streak alive after the last solve, and the best ever, over every course. */
  streak: number;
  best: number;
  /** Streaks by course. Missing on a record from when one streak covered every course (see courseStreak). */
  courses?: Record<string, CourseStreak>;
  /**
   * Recent daily problems by "<day>:<course>:<year group>": solved; tried without solving; or revealed
   * (the solution was shown before solving, so that day's problem can no longer count as solved).
   */
  done: Record<string, DailyState>;
}

export interface Placement {
  mark: number;
  source: MarkSource;
  /** Starting tier per course id, e.g. { specialist: 4, methods: 5 }. */
  tiers: Record<string, Tier>;
  at: number;
}

export const emptyProfile = (): Profile => ({ xp: 0, questionXpAt: {}, lastVisitDay: null, placement: null, daily: null, stats: null });

export interface XpGrant {
  amount: number;
  /** Question that earned it, recorded for the repeat rule. */
  questionId?: string;
  /** The exact generation (variant and words) that earned it, when it differs from the question (SPEC §12.4). */
  generationId?: string;
  /** Set when this grant is the first-visit bonus for that day. */
  visitDay?: string;
}

/** Everything the app needs from a backend. Firebase and local storage both implement it. */
/** Saved Section Challenge progress (SPEC §8.4: untimed, resumable). */
export interface ChallengeState {
  questions: { id: string; variant: number | null; words?: WordPicks | null }[];
  /** One entry per finished question, in order. A written answer has a null outcome until its mark lands. */
  results: { id: string; outcome: number | null; firstTry: boolean; jobId?: string; skipped?: boolean }[];
  startedAt: number;
  finishedAt: number | null;
}

/** Achievement stats (opaque here; see lib/achievements.ts) and earned achievements with their dates. */
export interface AchievementRecord {
  stats: unknown;
  earned: Record<string, number>;
}

/**
 * A free-response answer waiting for, or holding, its LLM mark (SPEC §10.2). Saved before the first
 * marking attempt, so it survives closing the app; the open app retries with backoff.
 */
export interface MarkingJob {
  id: string;
  course: string;
  skill: string;
  questionId: string;
  questionVersion: number;
  variant: number | null;
  /** Words picked when it was served (SPEC §9.6). */
  words?: WordPicks | null;
  /** Set for a daily problem (SPEC §8.5): "<day>:<course>:<year group>", so the mark can extend the streak. */
  daily?: string | null;
  /** For a daily problem: no earlier attempt at it that day (SPEC §8.5), so a solve counts as first-try. Missing means true. */
  dailyFirst?: boolean;
  answers: Record<string, string>;
  createdAt: number;
  /** pending: waiting to be marked; marked: has a result; failed: can't be marked (e.g. the question was removed). */
  status: "pending" | "marked" | "failed";
  attempts: number;
  nextTryAt: number;
  lastError: string | null;
  result: MarkResult | null;
  /** The result has been applied to θ, ranks, XP and achievements. */
  applied: boolean;
  /** What applying it did, shown under the mark like an auto-marked result (XP includes a daily bonus). */
  effect?: { peeked?: boolean; xp: number; lemmas?: number; outcome: number; theta: number; deltaTheta: number; rankBefore: number; rankAfter: number } | null;
  /** Paste detector signals (SPEC §7.2): blocked outside pastes, bursts, seconds to answer. */
  signals?: { blocked: number; bursts: number; seconds: number } | null;
  /**
   * Written submissions (docs/proposal-iterate-mode.md §6, §9.1). `submission` is 1-based (missing = 1) and
   * `credit` its share of the score (missing = 1). `decision`: "pending" waits for the student to keep the
   * score or resubmit; "resubmitted" was replaced by `nextJobId` and is never applied; "dropped" was an Iterate
   * proof left 7 days without a passing mark (never applied); missing means kept
   * (older answers, and the daily, which has its own Try again).
   */
  answerMode?: AnswerMode;
  submission?: number;
  credit?: number;
  decision?: "pending" | "kept" | "resubmitted" | "dropped";
  previousJobId?: string | null;
  nextJobId?: string | null;
  /** Where it was answered (practice, quiz, …), so a resubmission is logged the same way. */
  from?: "practice" | "quiz" | "challenge" | "daily" | "revision" | "shared";
  /** When the mark arrived; an undecided mark (normal mode) is kept automatically 24 hours later. */
  markedAt?: number;
  /** When this job was last saved, so other devices read only what changed. */
  updatedAt?: number;
  /** The tab marking it or applying its mark, and until when: two open devices never do either twice. */
  lease?: { by: string; until: number } | null;
  /** One appeal per marked answer (SPEC §10.3). */
  appeal: {
    argument: string;
    status: "pending" | "marked" | "failed";
    attempts: number;
    nextTryAt: number;
    lastError: string | null;
    result: MarkResult | null;
    applied: boolean;
  } | null;
}

/** A discussion thread for one daily problem (SPEC §14.1): key "<day>:<course>:<year group>". */
export interface ThreadSummary {
  key: string;
  day: string;
  course: string;
  year: number;
  questionId: string;
  posts: number;
  updatedAt: number;
  /** Every post's text, for search. */
  text: string;
}

export interface Post {
  id: string;
  uid: string;
  name: string;
  /** Markdown and LaTeX, with ||spoilers||. */
  body: string;
  at: number;
  /** The post this comments on; null for a top-level post. */
  parent: string | null;
}

/** An error report on a question or tutorial (SPEC §11.4). The owner confirms or dismisses it. */
export interface Report {
  id: string;
  uid: string;
  name: string;
  course: string;
  kind: "question" | "tutorial";
  /** Question ID, or the skill ID for a tutorial. */
  target: string;
  /** The exact variant and words the student saw (questions only). */
  variant: number | null;
  words: Record<string, number> | null;
  /** The question's highest tier (questions only), for Counterexample (D21). */
  tier: number | null;
  note: string;
  at: number;
  status: "open" | "confirmed" | "dismissed";
}
export type NewReport = Omit<Report, "id" | "uid" | "name" | "at" | "status">;

export interface Backend {
  readonly kind: "firebase" | "local";
  /** Subscribe to sign-in changes; returns an unsubscribe function. */
  onUser(cb: (user: User | null) => void): () => void;
  signInWithGoogle(): Promise<void>;
  signInWithEmail(email: string, password: string): Promise<void>;
  signUpWithEmail(name: string, email: string, password: string): Promise<void>;
  sendPasswordReset(email: string): Promise<void>;
  /** Local mode only: the single browser-local guest. */
  signInAsGuest(): Promise<void>;
  signOut(): Promise<void>;
  /**
   * Anonymous accounts only (SPEC §2.1a): keep the progress by adding a login to this account, or, if
   * that login already has an account, by logging in to it and merging this progress in. Resolves true
   * once signed in to the permanent account (false if the student cancelled).
   */
  upgradeWithGoogle(): Promise<boolean>;
  upgradeWithEmail(mode: "sign-up" | "sign-in", name: string, email: string, password: string): Promise<boolean>;

  loadProfile(uid: string): Promise<Profile>;
  /** Call `cb` with the saved profile now and each time it changes, from the server only. Returns a function that stops it. */
  watchProfile(uid: string, cb: (saved: Profile) => void): () => void;
  /** The account's saved name differs from this sign-in's copy: use the saved one. */
  useName(uid: string, name: string): void;
  /** Save the onboarding placement. */
  setPlacement(uid: string, placement: Placement): Promise<void>;
  /** Save the student's phone keyboard Shift keys (only those changed from the defaults). */
  saveShiftKeys(uid: string, keys: Record<string, string | null>): Promise<void>;
  /** Change the display name everywhere it's stored (account, profile, public mirror). */
  setDisplayName(user: User, name: string): Promise<void>;
  /** Add XP to the profile. */
  grantXp(user: User, grant: XpGrant): Promise<void>;
  /**
   * Record name, email and "last seen" on the profile. Called only after the profile has loaded: written at
   * sign-in, the same moment as the load, it let Firestore answer the load with just these few fields.
   */
  markSeen(user: User): Promise<void>;
  /** Save the daily-problem record. */
  saveDaily(user: User, daily: DailyRecord): Promise<void>;
  /**
   * Save the activity counters and the public mirror together (one batch). Called at most every few
   * seconds, not per answer. Anonymous accounts keep their counters but stay off the public mirror.
   */
  savePublic(user: User, stats: ActivityStats | null, pub: PublicProfile, economy?: EconomySave | null): Promise<void>;
  /** Save changed solution peeks, null to forget one. Others are left alone. */
  savePeeks(uid: string, changes: Record<string, number | null>): Promise<void>;
  /** Save profile settings. Maps (Iterate Mode, effort) merge entry by entry. */
  saveSettings(uid: string, settings: Settings): Promise<void>;
  /** Add a dismissed hub note to the account (only ever adds, so two devices can't undo each other). */
  dismissHubNote(uid: string, id: string): Promise<void>;

  /** The Lemma economy (SPEC §13.10), from the server only; null before the first save. */
  loadEconomy(uid: string): Promise<EconomyState | null>;
  /**
   * Credit Research (SPEC §13.3) in one transaction, using the server's clock: `credit` gets the saved
   * state and the server time (ms) and returns the Lemmas to add and where crediting moves to.
   * Returns the saved state afterwards.
   */
  creditResearch(uid: string, credit: (saved: EconomyState, now: number) => { lemmas: number; hours: number; creditedAt: number }): Promise<EconomyState>;
  /** Every public profile, for leaderboards and profile pages. */
  listPublic(): Promise<PublicProfile[]>;

  /** Discussion threads with posts, most recently active first (SPEC §14). */
  listThreads(): Promise<ThreadSummary[]>;
  loadPosts(key: string): Promise<Post[]>;
  /** Add a post or comment, creating the thread on its first post. */
  addPost(user: User, thread: Pick<ThreadSummary, "key" | "day" | "course" | "year" | "questionId">, body: string, parent: string | null, name: string): Promise<Post>;
  /** Delete one of your own posts. */
  deletePost(key: string, post: Post): Promise<void>;

  /** Report an error in a question or tutorial (SPEC §11.4). */
  addReport(user: User, report: NewReport): Promise<void>;
  /** This student's confirmed reports in one course, for achievements and XP. */
  confirmedReports(uid: string, course: string): Promise<Report[]>;
  /** The owner's review page: true for the owner's account (or one with the `admin` claim). */
  isAdmin(): Promise<boolean>;
  /** Every report, newest first (admin only). */
  listReports(): Promise<Report[]>;
  setReportStatus(id: string, status: Report["status"]): Promise<void>;
  /** Every ban, ended ones included (SPEC §12.2a). */
  listBans(): Promise<Ban[]>;
  /** Ban a student, or change a ban's end (admin only). */
  setBan(uid: string, until: number | null): Promise<void>;
  /** Lift a ban (admin only). */
  liftBan(uid: string): Promise<void>;

  /** A course's saved states; with `since`, only those changed after it. */
  loadProgress(uid: string, course: string, since?: number): Promise<CourseProgress>;
  /** Just these skills' saved states (missing ones are left out). */
  loadStates(uid: string, course: string, skills: string[], responseSkills: string[]): Promise<Pick<CourseProgress, "skills" | "responseSkills">>;
  /** Recorded answers after `since`, newest first, at most `max`. */
  loadAttempts(uid: string, course: string, since: number, max: number): Promise<AttemptRecord[]>;
  /** Save changed states (and the attempt, if any) in one write batch. */
  saveResult(
    uid: string,
    course: string,
    changes: { skills: Record<string, StoredSkillState>; responseSkills: Record<string, StoredSkillState>; rollupRanks: Record<string, RankLevel> },
    attempt: AttemptRecord | null,
  ): Promise<void>;

  /** Achievement stats and earned achievements for one course (SPEC §12.1). */
  loadAchievements(uid: string, course: string): Promise<AchievementRecord | null>;
  /**
   * Change the saved record in one step: `update` gets what is saved right now (perhaps by another device) and
   * returns the new record, so no device ever saves over another's. It may run more than once. Rejects offline.
   */
  updateAchievements(uid: string, course: string, update: (saved: AchievementRecord | null) => AchievementRecord): Promise<AchievementRecord>;

  /** Self-marked past papers for one course (SPEC §8.7). Missing means none marked yet. */
  loadPastPaperMarks(uid: string, course: string): Promise<PastPaperMarks>;
  /** Replace one paper's record (only that paper's field), or remove it with null. */
  savePastPaperMark(uid: string, course: string, year: number, record: PaperMarks | null): Promise<void>;

  /** Section Challenge progress; `null` clears it (to start again). */
  loadChallenge(uid: string, course: string, section: string): Promise<ChallengeState | null>;
  saveChallenge(uid: string, course: string, section: string, state: ChallengeState | null): Promise<void>;

  /** Monthly problems (SPEC §8.6), by key ("specialist-2026-12-y11"). */
  loadMonthly(key: string, uid: string): Promise<MonthlyRecord | null>;
  /** Every student's record for one problem, for the leaderboard and moderation. */
  listMonthly(key: string): Promise<MonthlyRecord[]>;
  /**
   * Save a marked submission and the record in one transaction: `update` gets the saved record (null if
   * none) and returns the new one, so a stale copy in the page never overwrites a newer best.
   */
  addMonthlySubmission(key: string, uid: string, submission: MonthlySubmission, update: (saved: MonthlyRecord | null) => MonthlyRecord): Promise<MonthlyRecord>;
  /** Save the follow-up check on the student's own record. */
  saveMonthlyFollowUp(key: string, uid: string, followUp: MonthlyFollowUp): Promise<void>;
  /** A student's submissions, newest first (the student, or a moderator). */
  listMonthlySubmissions(key: string, uid: string): Promise<MonthlySubmission[]>;
  /** A moderator's decision (admin only). */
  reviewMonthly(key: string, uid: string, review: MonthlyReview): Promise<void>;

  /** Recent marking jobs, newest first. */
  loadMarkingJobs(uid: string, since?: number): Promise<MarkingJob[]>;
  /**
   * Change one saved job in one step: `update` gets what is saved right now (null if nothing is) and returns the
   * new job, or null to leave it. Resolves to the job as saved afterwards. Rejects offline.
   */
  updateMarkingJob(uid: string, id: string, update: (saved: MarkingJob | null) => MarkingJob | null): Promise<MarkingJob | null>;
  saveMarkingJob(uid: string, job: MarkingJob): Promise<void>;
  /** A fresh ID token for calls to /api/mark; null in local mode. */
  idToken(): Promise<string | null>;
}
