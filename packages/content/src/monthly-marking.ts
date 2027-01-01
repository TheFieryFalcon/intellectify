/**
 * Monthly problems at run time (SPEC §8.6), shared by the Worker and the browser: keys and dates, the
 * problem as a milestone-marked rubric question, and the follow-up check. Browser- and Worker-safe.
 */
import { chatJson, MarkingError } from "./marking";
import type { MonthlyProblemT, MonthlySecretT, QuestionT } from "./schema";

/** "specialist-2026-12-y11": the Firestore document and the Worker's request key. */
export const monthlyKey = (course: string, month: string, yearGroup: number) => `${course}-${month}-y${yearGroup}`;
/** The problem file's name for a key's month and year group: "2026-12-y11". */
export const monthlyFile = (month: string, yearGroup: number) => `${month}-y${yearGroup}`;

/** Free marking cap per student per Perth day (SPEC §8.6); a lent key has none. */
export const MONTHLY_DAILY_CAP = 20;
/** Days after the month closes for moderation before results count (SPEC §8.6). */
export const MODERATION_DAYS = 7;
/** Seconds allowed to answer the follow-up questions. */
export const FOLLOW_UP_SECONDS = 10 * 60;

const PERTH = 8 * 3_600_000;
/** The Perth month of a moment: "2026-12". */
export const perthMonth = (at = Date.now()) => new Date(at + PERTH).toISOString().slice(0, 7);
/** When a month opens and closes: midnight Perth time at its start and at the next month's start, in ms. */
export function monthOpens(month: string): number {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return Date.UTC(y, m - 1, 1) - PERTH;
}
export function monthEnd(month: string): number {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return Date.UTC(y, m, 1) - PERTH;
}
export const monthOpen = (month: string, at = Date.now()) => at >= monthOpens(month) && at < monthEnd(month);
/** Results count once the moderation window after the month has passed. */
export const resultsFinal = (month: string, at = Date.now()) => at >= monthEnd(month) + MODERATION_DAYS * 86_400_000;

export const totalPoints = (p: Pick<MonthlyProblemT, "milestones">) => p.milestones.reduce((t, m) => t + m.points, 0);

/**
 * The problem as a rubric question with one written part and a criterion per milestone. With the secret
 * part (on the Worker only), each criterion says what earns it and the solution is the official one; without
 * it (in the browser), criteria are just the milestone names.
 */
export function monthlyQuestion(p: MonthlyProblemT, secret?: MonthlySecretT): QuestionT {
  return {
    id: p.id,
    version: p.version,
    status: "reviewed",
    skills: p.skills,
    rating: p.rating,
    responseSkills: p.responseSkills,
    requiresCalculator: false,
    pool: "practice",
    requires: [],
    title: p.title,
    stem: p.stem,
    parts: [
      {
        id: "a",
        marks: 1,
        rubric: {
          criteria: p.milestones.map((m) => ({
            id: m.id,
            description: secret ? `${m.name}: ${secret.criteria[m.id] ?? ""}` : m.name,
            points: m.points,
            dimension: m.dimension,
          })),
        },
      },
    ],
    solution: secret?.solution ?? "The solution is revealed when the month ends.",
  };
}

/** Milestone ID → points awarded, from a mark. */
export const milestonesOf = (criteria: { id: string; awarded: number }[]) => Object.fromEntries(criteria.map((c) => [c.id.replace(/^a\./, ""), c.awarded]));

/** The better of two milestone sets, milestone by milestone (SPEC §8.6: the best milestone set achieved). */
export function bestMilestones(a: Record<string, number>, b: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = { ...a };
  for (const [id, v] of Object.entries(b)) out[id] = Math.max(out[id] ?? 0, v);
  return out;
}
export const pointsOf = (m: Record<string, number>) => Object.values(m).reduce((t, v) => t + v, 0);

/* ───────────── Follow-up check (SPEC §8.6) ───────────── */

export const FOLLOW_UP_ASK_SCHEMA = {
  type: "object",
  properties: { questions: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 2 } },
  required: ["questions"],
  additionalProperties: false,
} as const;

export const FOLLOW_UP_MARK_SCHEMA = {
  type: "object",
  properties: {
    answers: { type: "array", items: { type: "object", properties: { ok: { type: "boolean" }, note: { type: "string" } }, required: ["ok", "note"], additionalProperties: false } },
    verdict: { type: "string", enum: ["consistent", "doubtful"] },
    summary: { type: "string" },
  },
  required: ["answers", "verdict", "summary"],
  additionalProperties: false,
} as const;

export interface FollowUpResult {
  answers: { ok: boolean; note: string }[];
  verdict: "consistent" | "doubtful";
  summary: string;
}

const ASK_SYSTEM = `You help check that a student wrote their own solution to a hard mathematics or science problem (Western Australian Year 11–12).
Read the problem and the student's solution. Ask one or two short questions about specific steps in the student's own solution: why a step holds, where a fact they used comes from, or what would change if a detail were different.
The author of the solution should be able to answer each in two or three sentences, without notes, in a few minutes. Someone who copied the solution without understanding it should find them hard.
Quote or point to the step you mean. Never ask them to solve the problem again, never introduce new results, and never hint at a better or official method.
Reply only with JSON: {"questions": ["...", "..."]}.`;

const MARK_SYSTEM = `You help check that a student wrote their own solution to a hard mathematics or science problem (Western Australian Year 11–12).
You get the problem, the student's solution, follow-up questions about it, and the student's answers, written under a time limit without notes.
For each answer decide whether it shows the understanding the author of the solution would have (ok: true) or not (ok: false), with a one-sentence note. Brief, informal answers are fine; judge understanding, not polish.
Then give an overall verdict: "consistent" if the answers fit the student having written the solution, "doubtful" if they suggest otherwise, and a one-sentence summary for the moderator.
Reply only with JSON matching the schema.`;

export interface FollowUpOpts {
  endpoint: string;
  key: string;
  models: string[];
  fetch?: typeof fetch;
}

async function firstModel<T>(opts: FollowUpOpts, run: (model: string) => Promise<T>): Promise<T> {
  let last = new MarkingError("no models", 503);
  for (const model of opts.models) {
    try {
      return await run(model);
    } catch (e) {
      last = e instanceof MarkingError ? e : new MarkingError((e as Error).message, 503);
      if (last.status === 401 || last.status === 403) throw last;
    }
  }
  throw last;
}

/** One or two questions about the student's own solution. */
export async function askFollowUp(opts: FollowUpOpts, problem: string, answer: string): Promise<string[]> {
  return firstModel(opts, async (model) => {
    const reply = (await chatJson({
      endpoint: opts.endpoint,
      key: opts.key,
      model,
      fetch: opts.fetch,
      reasoningEffort: "medium",
      schema: { name: "follow_up", schema: FOLLOW_UP_ASK_SCHEMA },
      signal: AbortSignal.timeout(40_000),
      messages: [
        { role: "system", content: ASK_SYSTEM },
        { role: "user", content: `PROBLEM\n${problem}\n\nSTUDENT'S SOLUTION\n${answer}` },
      ],
    })) as { questions?: unknown };
    const qs = Array.isArray(reply.questions) ? reply.questions.filter((q): q is string => typeof q === "string" && q.trim().length > 0).slice(0, 2) : [];
    if (!qs.length) throw new MarkingError(`${model}: no follow-up questions`, 502);
    return qs;
  });
}

/** Judge the follow-up answers. */
export async function markFollowUp(opts: FollowUpOpts, problem: string, answer: string, questions: string[], replies: string[]): Promise<FollowUpResult> {
  return firstModel(opts, async (model) => {
    const qa = questions.map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${replies[i]?.trim() || "(no answer)"}`).join("\n\n");
    const reply = (await chatJson({
      endpoint: opts.endpoint,
      key: opts.key,
      model,
      fetch: opts.fetch,
      reasoningEffort: "medium",
      schema: { name: "follow_up_mark", schema: FOLLOW_UP_MARK_SCHEMA },
      signal: AbortSignal.timeout(40_000),
      messages: [
        { role: "system", content: MARK_SYSTEM },
        { role: "user", content: `PROBLEM\n${problem}\n\nSTUDENT'S SOLUTION\n${answer}\n\nFOLLOW-UP\n${qa}` },
      ],
    })) as Partial<FollowUpResult>;
    const answers = Array.isArray(reply.answers) ? reply.answers.map((a) => ({ ok: a?.ok === true, note: String(a?.note ?? "") })) : [];
    if (answers.length !== questions.length || (reply.verdict !== "consistent" && reply.verdict !== "doubtful")) throw new MarkingError(`${model}: bad follow-up mark`, 502);
    return { answers, verdict: reply.verdict, summary: String(reply.summary ?? "") };
  });
}
