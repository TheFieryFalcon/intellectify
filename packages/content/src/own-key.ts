/**
 * Marking with a student's own key (SPEC §10.4), shared by the browser and the Worker (monthly answers,
 * SPEC §8.6). Browser- and Worker-safe: the Claude SDK is loaded only when it's needed.
 */
import { consensus, allCriteria, GEMINI_ENDPOINT, MARK_SCHEMA, markingMessages, markWithModels, MarkingError, scoreMarking, type Appeal, type EffortLevel, type MarkResult } from "./marking";
import type { QuestionT } from "./schema";

export type OwnKeyProvider = "gemini" | "openai" | "anthropic";
export interface OwnKey {
  provider: OwnKeyProvider;
  key: string;
}

/** Busy, rate-limited or cut off: try again later (after retryAfterMs if given). */
export class RetryLater extends Error {
  constructor(
    message: string,
    readonly retryAfterMs = 0,
  ) {
    super(message);
  }
}
export class GiveUp extends Error {}

/**
 * Mark with a student's own key at a given effort level (SPEC §10.4): from the browser for ordinary answers,
 * or on the Worker for a monthly answer, where the student lends the key for that one request (SPEC §8.6).
 */
export async function markWithOwnKey(
  byok: OwnKey,
  level: EffortLevel,
  question: QuestionT,
  answers: Record<string, string>,
  appeal?: Appeal,
  /** Injected on the Worker (and in tests); the browser's own otherwise. */
  fetchFn?: typeof fetch,
): Promise<MarkResult> {
  if (byok.provider === "anthropic") {
    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey: byok.key, dangerouslyAllowBrowser: true, maxRetries: 1, ...(fetchFn ? { fetch: fetchFn } : {}) });
    const [system, user] = markingMessages(question, answers, appeal);
    const model = level.models[0]!;
    // One run: a refusal is final, a cut-off reply is retried later.
    const run = async () => {
      const res = await client.beta.messages
        .stream({
          model,
          max_tokens: 64000,
          // Haiku has no server-side fallback for refusals.
          ...(model.includes("haiku") ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }),
          output_config: { effort: level.effort, format: { type: "json_schema", schema: MARK_SCHEMA as unknown as Record<string, unknown> } },
          system: system!.content,
          messages: [{ role: "user", content: user!.content }],
        })
        .finalMessage();
      if (res.stop_reason === "refusal") throw new GiveUp("Claude declined to mark this answer.");
      if (res.stop_reason === "max_tokens") throw new RetryLater("Claude's reply was cut off.");
      return { reply: JSON.parse(res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("")) as unknown, model: res.model };
    };
    try {
      const settled = await Promise.allSettled(Array.from({ length: level.runs }, run));
      const ok = settled.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
      if (!ok.length) throw (settled[0] as PromiseRejectedResult).reason;
      return scoreMarking(question, consensus(ok.map((o) => o.reply), Object.fromEntries(allCriteria(question).map((c) => [c.id, c.points]))), ok[0]!.model);
    } catch (e) {
      if (e instanceof GiveUp || e instanceof RetryLater) throw e;
      if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) throw new GiveUp("Your Claude key was refused. Check it in Settings.");
      if (e instanceof Anthropic.RateLimitError) throw new RetryLater("Your Claude key is rate-limited.", 60_000);
      if (e instanceof Anthropic.APIError) throw new RetryLater(`Claude: ${e.message}`);
      throw new RetryLater((e as Error).message);
    }
  }
  const openai = byok.provider === "openai";
  try {
    return await markWithModels({
      question,
      answers,
      appeal,
      endpoint: openai ? "https://api.openai.com/v1/chat/completions" : GEMINI_ENDPOINT,
      key: byok.key,
      models: level.models,
      reasoningEffort: level.effort as "low" | "medium" | "high",
      samples: level.runs,
      fetch: fetchFn,
      // No 60 s function limit in the browser: room for slower models and more runs.
      timeout: 90_000,
      budget: 180_000,
    });
  } catch (e) {
    const err = e instanceof MarkingError ? e : new MarkingError((e as Error).message, 503);
    if (err.status === 401 || err.status === 403) throw new GiveUp(`Your ${openai ? "OpenAI" : "Gemini"} key was refused. Check it in Settings.`);
    throw new RetryLater(err.message, err.status === 429 ? 60_000 : 0);
  }
}

