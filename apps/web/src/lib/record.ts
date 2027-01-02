/**
 * Record a resolved question: update every skill it touches, save, and grant XP (SPEC §5, §12.4).
 * Shared by practice, quizzes and Section Challenges.
 */
import { takeSignals } from "./paste";
import { tierOf, XP, type AnswerMode, type RankLevel } from "@intellectify/engine";
import type { CourseBundle } from "./content";
import { indexSkills } from "./content";
import { computeRollups, getStartTier, reachedRank, reviseMarked, scoreMarked, scoreQuestion, type PartResult, type ResultSummary, type Served, type WrittenTerms } from "./practice";
import type { MarkResult } from "@intellectify/content/marking";
import type { QuestionT } from "./content";
import type { ProfileStore } from "./profile.svelte";
import type { CourseProgressStore } from "./session.svelte";
import type { AchievementsStore } from "./achievements.svelte";
import { addHistory, type HistoryMode } from "./history";
import { onAppeal, onMarked } from "./achievements";
import { answerLemmas, beginAnswer } from "./economy.svelte";
import { toast } from "./celebrations.svelte";
import { playCelebration } from "./fx.svelte";
import { RANK_LABEL } from "./ranks";
import { currentEconomy } from "./profile.svelte";
import { isRubricMarked } from "@intellectify/content/marking";
import { activePeek, peekedAnswer, peekKey } from "./peeks.svelte";

/**
 * A peeked answer (peeks.svelte.ts) counts as practice only: θ and ranks stay as they were. The summary
 * shows no change, and nothing is saved to the skills.
 */
function practiceOnly(result: ResultSummary): ResultSummary {
  const p = result.primary;
  return { ...result, primary: { ...p, after: p.before, deltaTheta: 0, rankAfter: p.rankBefore }, changes: { skills: {}, responseSkills: {} } };
}

/** Rank-up toasts, one per skill that ranked up, and the equipped celebration (SPEC §13.11). */
function celebrateResult(course: CourseBundle, store: CourseProgressStore, result: ResultSummary, correct: boolean) {
  const names = new Map([...indexSkills(course)].map(([id, x]) => [id, x.skill.name]));
  let ranked = false;
  for (const [id, st] of Object.entries(result.changes.skills)) {
    const before = store.progress.skills[id]?.rank ?? 0;
    if (st.rank > before) {
      ranked = true;
      toast({ kind: "rankUp", rank: st.rank, label: `${names.get(id) ?? id}: ${RANK_LABEL[st.rank as RankLevel]}` });
    }
  }
  for (const [id, st] of Object.entries(result.changes.responseSkills)) {
    if (st.rank > (store.progress.responseSkills[id]?.rank ?? 0)) {
      ranked = true;
      toast({ kind: "rankUp", rank: st.rank, label: `${course.responseSkills.find((r) => r.id === id)?.name ?? id}: ${RANK_LABEL[st.rank as RankLevel]}` });
    }
  }
  if (ranked || correct) playCelebration(currentEconomy()?.state.equipped.celebration, ranked ? "rankUp" : "correct");
}

/** The skills a question touches, as last saved by any device: an answer builds on those (SPEC §17.2a). */
const latest = (store: CourseProgressStore, q: QuestionT) => store.freshen([q.skills.primary, ...q.skills.secondary], Object.keys(q.responseSkills));

export async function recordResult(opts: {
  course: CourseBundle;
  store: CourseProgressStore;
  profile: ProfileStore | null;
  served: Served;
  parts: PartResult[];
  answers: string[];
  achievements?: AchievementsStore | null;
  mode?: HistoryMode;
  /** The rules it was served under (docs/proposal-iterate-mode.md); normal by default. */
  answerMode?: AnswerMode;
}): Promise<{ summary: ResultSummary; xp: number; peeked: boolean }> {
  const { course, store, profile, served, parts } = opts;
  const answerMode = opts.answerMode ?? "normal";
  beginAnswer();
  const question = served.question;
  const index = indexSkills(course);
  await latest(store, question);
  const before = store.progress.skills[question.skills.primary];
  // Solution shown first (docs/proposal-solution-peek.md): practice only, then the peek is used up.
  const key = peekKey(question.id, served.variant, served.words, isRubricMarked(question));
  const peeked = activePeek(profile?.profile.peeks, key);
  peekedAnswer.current = peeked;
  if (peeked) profile?.answeredPeek(key);
  const scored = scoreQuestion(store.progress, question, parts, (id) => index.get(id)?.skill.size ?? "medium", getStartTier(course.id), answerMode);
  const result = peeked ? practiceOnly(scored) : scored;
  const after = { ...store.progress, skills: { ...store.progress.skills, ...result.changes.skills }, responseSkills: { ...store.progress.responseSkills, ...result.changes.responseSkills } };
  const rollups = computeRollups(course, after);
  // The history and the saved answer share an id, so the account's copy isn't listed twice (SPEC §16.4b).
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  addHistory({
    id,
    course: course.id,
    skill: question.skills.primary,
    questionId: question.id,
    variant: served.variant,
    words: served.words,
    mode: opts.mode ?? "practice",
    answers: question.parts.map((_, i) => opts.answers[i] ?? ""),
    solvedOn: parts.map((p) => p.solvedOn),
    outcome: result.outcome,
    signals: takeSignals(),
    ...(answerMode === "iterate" ? { iterate: true } : {}),
  });

  const rankXp = rankUpXp(course, store, result);
  if (!peeked) celebrateResult(course, store, result, result.outcome > 0.6);

  await store.save(
    { ...result.changes, rollupRanks: rollups.ranks },
    {
      id,
      course: course.id,
      questionId: question.id,
      questionVersion: question.version,
      variant: served.variant,
      words: served.words,
      mode: opts.mode ?? "practice",
      ...(answerMode === "iterate" ? { iterate: true } : {}),
      skill: question.skills.primary,
      rating: question.rating,
      outcome: result.outcome,
      parts: question.parts.map((p, i) => ({ id: p.id, solvedOn: parts[i]!.solvedOn, answers: [opts.answers[i] ?? ""] })),
      deltaTheta: result.primary.deltaTheta,
      at: Date.now(),
    },
  );
  profile?.countProblem();
  profile?.publishCourse(course, store.progress);
  if (peeked) return { summary: result, xp: 0, peeked };
  await opts.achievements?.question(
    {
      skill: question.skills.primary,
      tier: tierOf(question.rating),
      outcome: result.outcome,
      firstTry: parts.every((p) => p.solvedOn === 1),
      lastSolvedOn: Math.max(0, ...parts.map((p) => p.solvedOn ?? 0)),
      crossSkill: question.skills.secondary.length > 0,
      before,
      after: result.changes.skills,
      at: Date.now(),
      iterate: answerMode === "iterate",
    },
    store,
    profile,
  );
  let xp = 0;
  if (profile) {
    // The repeat rule tells generations apart (SPEC §12.4): the same numbers and words earn nothing within 30 days.
    xp = (await profile.grantQuestion(question.id, tierOf(question.rating), result.outcome, peekKey(question.id, served.variant, served.words))) + rankXp;
    if (rankXp) await profile.grant(rankXp, {}, "rankUp");
  }
  return { summary: result, xp, peeked };
}

/**
 * XP for every rank reached for the first time across the changed skills (SPEC §12.4): a skill that slips
 * below a rank and climbs back doesn't pay it again. A live answer lists each paying rank-up on its result row.
 */
function rankUpXp(course: CourseBundle, store: CourseProgressStore, result: ResultSummary, live = true): number {
  const names = new Map([...indexSkills(course)].map(([id, x]) => [id, x.skill.name]));
  const ups: { label: string; xp: number }[] = [];
  const gained = (label: string, before: RankLevel, now: RankLevel, pay: (rank: number) => number) => {
    let xp = 0;
    for (let r = before + 1; r <= now; r++) xp += pay(r);
    if (xp > 0) ups.push({ label: `${label} ${RANK_LABEL[now]}`, xp });
  };
  for (const [id, st] of Object.entries(result.changes.skills)) gained(names.get(id) ?? id, reachedRank(store.progress.skills[id]), st.rank, XP.rankUp);
  for (const [id, st] of Object.entries(result.changes.responseSkills))
    gained(course.responseSkills.find((r) => r.id === id)?.name ?? id, reachedRank(store.progress.responseSkills[id]), st.rank, XP.responseRankUp);
  if (live && answerLemmas.current) answerLemmas.current.rankUps = ups;
  return ups.reduce((t, u) => t + u.xp, 0);
}

/**
 * Apply an LLM mark to a free-response answer (SPEC §6.3, §10.2): skills, response skills by rubric
 * dimension, XP and achievements, using θ as it is now (the answer may have been marked later).
 * `question` is the filled question that was marked.
 */
export async function recordMarked(opts: {
  course: CourseBundle;
  store: CourseProgressStore;
  profile: ProfileStore | null;
  achievements?: AchievementsStore | null;
  question: QuestionT;
  variant: number | null;
  answers: Record<string, string>;
  mark: MarkResult;
  jobId: string;
  /** When the answer was submitted: a solution shown after that doesn't count against it. */
  answeredAt?: number;
  /** The rules and the kept submission's credit (docs/proposal-iterate-mode.md §6, §9.1). */
  terms?: WrittenTerms;
}): Promise<{ summary: ResultSummary; xp: number; peeked: boolean }> {
  const { course, store, profile, question } = opts;
  const credit = opts.terms?.credit ?? 1;
  beginAnswer();
  const index = indexSkills(course);
  await latest(store, question);
  const before = store.progress.skills[question.skills.primary];
  // A written question is flagged as a whole (docs/proposal-solution-peek.md).
  const peeked = activePeek(profile?.profile.peeks, question.id, opts.answeredAt ?? Date.now());
  peekedAnswer.current = peeked;
  if (peeked) profile?.answeredPeek(question.id);
  const scored = scoreMarked(store.progress, question, opts.mark, (id) => index.get(id)?.skill.size ?? "medium", getStartTier(course.id), opts.terms);
  const result = peeked ? practiceOnly(scored) : scored;
  const after = { ...store.progress, skills: { ...store.progress.skills, ...result.changes.skills }, responseSkills: { ...store.progress.responseSkills, ...result.changes.responseSkills } };
  const rankXp = rankUpXp(course, store, result);
  if (!peeked) celebrateResult(course, store, result, result.outcome > 0.6);
  await store.save(
    { ...result.changes, rollupRanks: computeRollups(course, after).ranks },
    {
      id: opts.jobId,
      course: course.id,
      questionId: question.id,
      questionVersion: question.version,
      variant: opts.variant,
      skill: question.skills.primary,
      rating: question.rating,
      outcome: result.outcome,
      parts: question.parts.map((p) => ({ id: p.id, solvedOn: result.outcome > 0 ? 1 : null, answers: [opts.answers[p.id] ?? ""] })),
      deltaTheta: result.primary.deltaTheta,
      at: Date.now(),
    },
  );
  profile?.countProblem();
  profile?.publishCourse(course, store.progress);
  if (peeked) return { summary: result, xp: 0, peeked };
  await opts.achievements?.question(
    {
      skill: question.skills.primary,
      tier: tierOf(question.rating),
      outcome: result.outcome,
      // A later submission is like a later attempt: not first-try.
      firstTry: result.outcome > 0.6 && credit === 1,
      lastSolvedOn: result.outcome > 0 ? 1 : 0,
      crossSkill: question.skills.secondary.length > 0,
      before,
      after: result.changes.skills,
      at: Date.now(),
      iterate: opts.terms?.mode === "iterate",
    },
    store,
    profile,
    (st) => onMarked(st, { score: opts.mark.score }),
  );
  let xp = 0;
  if (profile) {
    xp = (await profile.grantWritten(question.id, tierOf(question.rating), opts.mark.score * credit)) + rankXp;
    if (rankXp) await profile.grant(rankXp, {}, "rankUp");
  }
  return { summary: result, xp, peeked };
}

/** Correct an applied mark after its appeal (SPEC §10.3). The re-mark is final, up or down; XP isn't clawed back. */
export async function recordAppeal(opts: {
  course: CourseBundle;
  store: CourseProgressStore;
  profile: ProfileStore | null;
  question: QuestionT;
  first: MarkResult;
  second: MarkResult;
  achievements?: AchievementsStore | null;
  /** The appealed submission's credit: the re-mark keeps it. */
  credit?: number;
}): Promise<{ summary: ResultSummary; xp: number }> {
  const { course, store, profile, question } = opts;
  const index = indexSkills(course);
  await latest(store, question);
  const result = reviseMarked(store.progress, question, opts.first, opts.second, (id) => index.get(id)?.skill.size ?? "medium", getStartTier(course.id), opts.credit ?? 1);
  const after = { ...store.progress, skills: { ...store.progress.skills, ...result.changes.skills }, responseSkills: { ...store.progress.responseSkills, ...result.changes.responseSkills } };
  const rankXp = rankUpXp(course, store, result, false);
  await store.save({ ...result.changes, rollupRanks: computeRollups(course, after).ranks }, null);
  opts.profile?.publishCourse(course, store.progress);
  await opts.achievements?.event((st) => onAppeal(st, { before: opts.first.score, after: opts.second.score }), store, profile);
  if (profile && rankXp) await profile.grant(rankXp, {}, "rankUp");
  return { summary: result, xp: rankXp };
}

/**
 * Apply a verified monthly result once its month is final (SPEC §8.6): θ for the tagged skills with outcome
 * = the accepted milestone points fraction, and 67 XP per milestone accepted in full (SPEC §12.4). The grant
 * stamps the problem ID even when it's 0 XP, so the result is applied once; nothing is applied for no points.
 */
export async function recordMonthly(opts: {
  course: CourseBundle;
  store: CourseProgressStore;
  profile: ProfileStore;
  question: QuestionT;
  mark: MarkResult;
  milestones: number;
  key: string;
}): Promise<{ xp: number } | null> {
  const { course, store, profile, question, mark } = opts;
  if (profile.profile.questionXpAt[question.id] || mark.score <= 0) return null;
  const index = indexSkills(course);
  await latest(store, question);
  const result = scoreMarked(store.progress, question, mark, (id) => index.get(id)?.skill.size ?? "medium", getStartTier(course.id));
  const after = { ...store.progress, skills: { ...store.progress.skills, ...result.changes.skills }, responseSkills: { ...store.progress.responseSkills, ...result.changes.responseSkills } };
  await store.save(
    { ...result.changes, rollupRanks: computeRollups(course, after).ranks },
    {
      id: `monthly-${opts.key}`,
      course: course.id,
      questionId: question.id,
      questionVersion: question.version,
      variant: null,
      skill: question.skills.primary,
      rating: question.rating,
      outcome: result.outcome,
      parts: [{ id: "a", solvedOn: 1, answers: [] }],
      deltaTheta: result.primary.deltaTheta,
      at: Date.now(),
    },
  );
  profile.publishCourse(course, store.progress);
  const xp = XP.monthlyMilestone * opts.milestones;
  await profile.grant(xp, { questionId: question.id, stamp: true }, "question");
  return { xp };
}
