/**
 * Monthly problems on the Worker (SPEC §8.6). The marking guide and solution are sealed in the public
 * content files; only this Worker opens them, with the secret MONTHLY_PRIVATE_KEY, so they never reach a
 * browser while the month is open.
 *
 *   POST /api/monthly/mark        mark a submission against the milestones: Gemini Flash on the owner's key
 *                                 (not Groq, which marks long proofs too harshly), or a key the student lends
 *                                 for this one request (used once, never stored or logged)
 *   POST /api/monthly/follow-up   ask, then judge, one or two questions about the student's own solution
 *   POST /api/monthly/solution    the official solution and milestone guide, once the month has ended
 */
import { effortLevel, GEMINI_ENDPOINT, GROQ_ENDPOINT, MARKING_MODELS, MAX_ANSWER, markWithModels, MarkingError, type MarkResult } from "../../packages/content/src/marking";
import { askFollowUp, markFollowUp, MODERATION_DAYS, monthEnd, monthlyFile, monthlyQuestion, monthOpen, type FollowUpOpts } from "../../packages/content/src/monthly-marking";
import { GiveUp, markWithOwnKey, RetryLater, type OwnKey } from "../../packages/content/src/own-key";
import { MonthlySecret, type MonthlyProblemT, type MonthlySecretT } from "../../packages/content/src/schema";
import { open } from "../../packages/content/src/seal";
import { authorize, fail, json, loadContent, type Deps } from "./mark";

const ID = /^[a-z0-9][a-z0-9-]{0,40}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const PROVIDERS = ["gemini", "openai", "anthropic"];

interface Base {
  course: string;
  month: string;
  yearGroup: 11 | 12;
}
type Parsed<T> = T | Response;

async function body<T extends Base>(req: Request, deps: Deps, check: (b: Partial<T>) => string | null): Promise<Parsed<T>> {
  if (req.method !== "POST") return fail(405, "POST only", { Allow: "POST" });
  const denied = await authorize(req, deps);
  if (denied) return denied;
  let b: Partial<T>;
  try {
    b = (await req.json()) as Partial<T>;
  } catch {
    return fail(400, "body must be JSON");
  }
  if (!b || typeof b !== "object") return fail(400, "body must be JSON");
  if (typeof b.course !== "string" || !ID.test(b.course)) return fail(400, "bad course");
  if (typeof b.month !== "string" || !MONTH.test(b.month)) return fail(400, "bad month");
  if (b.yearGroup !== 11 && b.yearGroup !== 12) return fail(400, "bad year group");
  const problem = check(b);
  return problem ? fail(400, problem) : (b as T);
}

/** The problem's public part from this deploy's content, and its secret part opened. */
async function load(deps: Deps, req: Request, r: Base): Promise<{ p: MonthlyProblemT; secret: MonthlySecretT } | Response> {
  const p = (await loadContent(deps, new URL(req.url).origin, `${r.course}/monthly/${monthlyFile(r.month, r.yearGroup)}.json`)) as MonthlyProblemT | null;
  if (!p) return fail(404, "no monthly problem for that month and year group");
  if (p.revealed) return { p, secret: p.revealed };
  if (!deps.monthlyKey) return fail(503, "monthly marking is not configured");
  try {
    return { p, secret: MonthlySecret.parse(JSON.parse(await open(p.sealed!, JSON.parse(deps.monthlyKey) as JsonWebKey, p.id))) };
  } catch (e) {
    console.error("monthly: can't open the sealed part:", (e as Error).message);
    return fail(503, "monthly marking is not configured");
  }
}

const now = (deps: Deps) => deps.now?.() ?? Date.now();
const groq = (deps: Deps): FollowUpOpts | null => (deps.groqKey ? { endpoint: GROQ_ENDPOINT, key: deps.groqKey, models: deps.groqModels ?? ["openai/gpt-oss-120b"], fetch: deps.fetch } : null);
const busy = (e: unknown) => {
  const err = e instanceof MarkingError ? e : new MarkingError(String(e), 503);
  console.error("monthly:", err.message);
  // The monthly page doesn't retry by itself, so these say what to do.
  if (err.status === 429) return fail(429, "The free marker has used its quota for now. Try again later, or mark with your own key.", { "Retry-After": "60" });
  if (err.status === 401 || err.status === 403) return fail(503, "Marking isn't set up yet.");
  return fail(503, "The marker didn't answer. Try again in a minute.", { "Retry-After": "20" });
};

export interface MonthlyMarkRequest extends Base {
  answer: string;
  /** Marking effort for the marker used (SPEC §10.4). */
  effort?: number;
  /** A key the student lends for this request (SPEC §8.6); never stored or logged. */
  key?: OwnKey;
}

export async function handleMonthlyMark(req: Request, deps: Deps): Promise<Response> {
  const r = await body<MonthlyMarkRequest>(req, deps, (b) => {
    if (typeof b.answer !== "string" || !b.answer.trim() || b.answer.length > MAX_ANSWER) return `the answer must be 1–${MAX_ANSWER} characters`;
    if (b.effort !== undefined && !Number.isInteger(b.effort)) return "bad effort";
    if (b.key !== undefined && (typeof b.key?.key !== "string" || !b.key.key || b.key.key.length > 500 || !PROVIDERS.includes(b.key.provider))) return "bad key";
    return null;
  });
  if (r instanceof Response) return r;
  if (!monthOpen(r.month, now(deps))) return fail(409, `the ${r.month} problem is closed`);
  const loaded = await load(deps, req, r);
  if (loaded instanceof Response) return loaded;
  const question = monthlyQuestion(loaded.p, loaded.secret);
  const answers = { a: r.answer };
  try {
    let result: MarkResult;
    if (r.key) {
      result = await markWithOwnKey(r.key, effortLevel(r.key.provider, r.effort), question, answers, undefined, deps.fetch);
    } else {
      // Gemini Flash, not Groq: in testing Groq gave a correct but messy proof 0% where Flash gave it full
      // marks, and a monthly mark matters too much for that. One request per answer at either free effort
      // level, to spare Gemini's free quota (shared with reading photos).
      if (!deps.key) return fail(503, "marking is not configured");
      result = await markWithModels({
        question,
        answers,
        endpoint: GEMINI_ENDPOINT,
        key: deps.key,
        models: deps.monthlyModels ?? MARKING_MODELS,
        reasoningEffort: "medium",
        samples: 1,
        fetch: deps.fetch,
        timeout: 40_000,
        budget: 90_000,
      });
    }
    return json({ result, questionVersion: loaded.p.version, marker: r.key?.provider ?? "free" });
  } catch (e) {
    // The lent key's problems are the student's to fix; never echo the key itself.
    if (e instanceof GiveUp) return fail(400, e.message);
    if (e instanceof RetryLater) return fail(503, e.message, { "Retry-After": String(Math.max(20, Math.round(e.retryAfterMs / 1000))) });
    return busy(e);
  }
}

export interface MonthlyFollowUpRequest extends Base {
  action: "ask" | "mark";
  answer: string;
  questions?: string[];
  replies?: string[];
}

export async function handleMonthlyFollowUp(req: Request, deps: Deps): Promise<Response> {
  const r = await body<MonthlyFollowUpRequest>(req, deps, (b) => {
    if (b.action !== "ask" && b.action !== "mark") return "action is ask or mark";
    if (typeof b.answer !== "string" || !b.answer.trim() || b.answer.length > MAX_ANSWER) return `the answer must be 1–${MAX_ANSWER} characters`;
    if (b.action === "mark") {
      const strings = (x: unknown, max: number) => Array.isArray(x) && x.length >= 1 && x.length <= 2 && x.every((s) => typeof s === "string" && s.length <= max);
      if (!strings(b.questions, 1000) || !strings(b.replies, 3000) || b.questions!.length !== b.replies!.length) return "questions and replies must match";
    }
    return null;
  });
  if (r instanceof Response) return r;
  const t = now(deps);
  if (t < monthEnd(r.month) - 40 * 86_400_000 || t > monthEnd(r.month) + MODERATION_DAYS * 86_400_000) return fail(409, `the ${r.month} problem is closed`);
  const p = (await loadContent(deps, new URL(req.url).origin, `${r.course}/monthly/${monthlyFile(r.month, r.yearGroup)}.json`)) as MonthlyProblemT | null;
  if (!p) return fail(404, "no monthly problem for that month and year group");
  const opts = groq(deps);
  if (!opts) return fail(503, "marking is not configured");
  try {
    if (r.action === "ask") return json({ questions: await askFollowUp(opts, p.stem, r.answer) });
    return json({ result: await markFollowUp(opts, p.stem, r.answer, r.questions!, r.replies!) });
  } catch (e) {
    return busy(e);
  }
}

export async function handleMonthlySolution(req: Request, deps: Deps): Promise<Response> {
  const r = await body<Base>(req, deps, () => null);
  if (r instanceof Response) return r;
  if (now(deps) < monthEnd(r.month)) return fail(403, `the solution is revealed when ${r.month} ends`);
  const loaded = await load(deps, req, r);
  if (loaded instanceof Response) return loaded;
  const { p, secret } = loaded;
  return json({ solution: secret.solution, milestones: p.milestones.map((m) => ({ ...m, criterion: secret.criteria[m.id] ?? "" })) }, 200, { "Cache-Control": "private, max-age=3600" });
}
