/**
 * Batch question generation with the Claude Message Batches API (docs/SPEC.md §11.5): half the price of normal
 * requests, answers within 24 hours (usually under one).
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import { buildContent, type BuildResult } from "../build.js";
import { questionsById } from "../verify-core.js";
import { appendQuestions, checkDrafts, parseAnswer, scanQuestionFiles, targetFile, writeRejects, type Draft, type Rejected } from "./collect.js";
import { customId, fillJobs, parseCustomId, skillPlaces, splitJob, writtenNeeded, type GenTier, type Job, type SkillPlace } from "./plan.js";
import { pickExamples, requestParams, skillContext, systemPrompt, userPrompt, type RequestOptions } from "./prompt.js";

export const DEFAULTS: RequestOptions = { model: "claude-opus-5-5", effort: "high", maxTokens: 32000, cache: true };

/** Content the generator works from. Refuses to run on content that doesn't build. */
export function loadContent(contentDir: string) {
  const built = buildContent(contentDir);
  if (built.errors.length) throw new Error(`content has ${built.errors.length} error(s); run pnpm content and fix them first:\n${built.errors.slice(0, 10).join("\n")}`);
  const byId = questionsById(built.bundles);
  const files = scanQuestionFiles(contentDir);
  const rawById = new Map(files.flatMap((f) => f.questions.map((q) => [q.id, q.text] as const)));
  const places = skillPlaces(built.bundles);
  return { built, byId, files, rawById, places };
}
type Content = ReturnType<typeof loadContent>;

export interface Selection {
  skills: string[];
  tier?: GenTier;
  count?: number;
  written?: number;
  /** Fill skills up to their size targets (SPEC §3.2) instead of an explicit tier and count. */
  fill?: boolean;
  unit?: number;
  section?: string;
}

/** The jobs a selection asks for, already split into requests. */
/** Courses the generation prompt is written for (SPEC §11.5): Methods waits until the prompt covers it. */
export const GENERATED_COURSES = ["specialist"];

export function planJobs(content: Content, sel: Selection): Job[] {
  for (const s of sel.skills) if (!content.places.has(s)) throw new Error(`unknown skill ${s}`);
  for (const s of sel.skills) if (!GENERATED_COURSES.includes(content.places.get(s)!.course)) throw new Error(`${s}: question generation is set up for ${GENERATED_COURSES.join(", ")} only`);
  const existing = (skill: string) => [...content.byId.values()].filter((q) => q.skills.primary === skill && q.pool === "practice");
  let jobs: Job[];
  if (sel.fill) {
    const picked = [...content.places.values()].filter(
      (p) => GENERATED_COURSES.includes(p.course) && (!sel.skills.length || sel.skills.includes(p.skill.id)) && (sel.unit === undefined || p.unit === sel.unit) && (!sel.section || p.section.id === sel.section),
    );
    if (!picked.length) throw new Error("no skills match");
    jobs = picked.flatMap((p) => fillJobs(p, existing(p.skill.id)));
  } else {
    if (!sel.skills.length || !sel.tier || !sel.count) throw new Error("give --skill, --tier and --count, or --fill");
    jobs = sel.skills.map((skill) => {
      const written = sel.written ?? writtenNeeded(content.places.get(skill)!, existing(skill), sel.count!);
      if (written > sel.count!) throw new Error("--written can't be more than --count");
      return { skill, tier: sel.tier!, count: sel.count!, written };
    });
  }
  return jobs.flatMap(splitJob);
}

function bundleOf(built: BuildResult, place: SkillPlace) {
  return built.bundles.find((b) => b.course.id === place.course)!;
}

/** Batch requests for the jobs. */
export function buildRequests(root: string, content: Content, jobs: Job[], opts: RequestOptions): Anthropic.Messages.Batches.BatchCreateParams.Request[] {
  const system = systemPrompt(root, pickExamples(content.files, content.byId));
  const cache = opts.cache && jobs.length > 1;
  const names = new Map([...content.places.values()].map((p) => [p.skill.id, p.skill.name]));
  return jobs.map((job, i) => {
    const place = content.places.get(job.skill)!;
    const bundle = bundleOf(content.built, place);
    const order = bundle.course.units.flatMap((u) => u.sections.flatMap((s) => s.skills.map((k) => k.id)));
    const ctx = skillContext(place, bundle, content.byId, content.rawById, order, names);
    return { custom_id: customId(i, job), params: requestParams(system, userPrompt(ctx, job), { ...opts, cache }) };
  });
}

export const draftsDir = (contentDir: string) => join(contentDir, "drafts");

/** Batches submitted from this checkout (gitignored), newest last. */
export function lastBatchId(contentDir: string): string | null {
  const log = join(draftsDir(contentDir), "batches.jsonl");
  if (!existsSync(log)) return null;
  const lines = readFileSync(log, "utf8").trim().split("\n").filter(Boolean);
  return lines.length ? (JSON.parse(lines[lines.length - 1]!) as { id: string }).id : null;
}

export async function submit(client: Anthropic, root: string, contentDir: string, jobs: Job[], opts: RequestOptions): Promise<Anthropic.Messages.Batches.MessageBatch> {
  const content = loadContent(contentDir);
  const requests = buildRequests(root, content, jobs, opts);
  const batch = await client.messages.batches.create({ requests });
  mkdirSync(draftsDir(contentDir), { recursive: true });
  appendFileSync(join(draftsDir(contentDir), "batches.jsonl"), `${JSON.stringify({ id: batch.id, created: batch.created_at, model: opts.model, requests: requests.length })}\n`);
  return batch;
}

/** Batch prices per million tokens (half the standard rate), as of 2026-11. Cache writes use the 1-hour TTL (2× input). */
const BATCH_PRICE: Record<string, { input: number; output: number; cacheRead: number }> = {
  "claude-opus-5-5": { input: 2, output: 10, cacheRead: 0.1 },
  "claude-sonnet-5-5": { input: 1, output: 5, cacheRead: 0.05 },
  "claude-haiku-5-5": { input: 0.05, output: 0.25, cacheRead: 0.005 },
};

export interface Usage {
  input: number;
  cacheWrite: number;
  cacheRead: number;
  output: number;
}

export function estimateCost(model: string, u: Usage): number | null {
  const p = BATCH_PRICE[model];
  if (!p) return null;
  return (u.input * p.input + u.cacheWrite * p.input * 2 + u.cacheRead * p.cacheRead + u.output * p.output) / 1e6;
}

export interface CollectReport {
  batchId: string;
  model: string | null;
  added: { file: string; ids: string[] }[];
  failed: { file: string; count: number }[];
  /** Requests that produced nothing usable, with what to rerun. */
  problems: { customId: string; job: Job; problem: string }[];
  usage: Usage;
  cost: number | null;
}

/**
 * Read a finished batch, check every draft and file the ones that pass.
 * Passing questions are appended to their skill's question file under a header naming the batch; everything else
 * goes to content/drafts/<batch>/.
 */
export async function collect(client: Anthropic, contentDir: string, batchId: string, today = new Date().toISOString().slice(0, 10)): Promise<CollectReport> {
  const batch = await client.messages.batches.retrieve(batchId);
  if (batch.processing_status !== "ended") throw new Error(`batch ${batchId} is still ${batch.processing_status} (${batch.request_counts.processing} request(s) processing)`);
  const content = loadContent(contentDir);
  const outDir = join(draftsDir(contentDir), batchId);
  const usage: Usage = { input: 0, cacheWrite: 0, cacheRead: 0, output: 0 };
  const problems: CollectReport["problems"] = [];
  const drafts: Draft[] = [];
  const rejected: Rejected[] = [];
  let model: string | null = null;

  for await (const res of await client.messages.batches.results(batchId)) {
    let job: Job;
    try {
      job = parseCustomId(res.custom_id);
    } catch {
      continue;
    }
    if (res.result.type !== "succeeded") {
      const why = res.result.type === "errored" ? `errored: ${res.result.error.error.type} ${res.result.error.error.message}` : res.result.type;
      problems.push({ customId: res.custom_id, job, problem: why });
      continue;
    }
    const msg = res.result.message;
    model = msg.model;
    usage.input += msg.usage.input_tokens;
    usage.cacheWrite += msg.usage.cache_creation_input_tokens ?? 0;
    usage.cacheRead += msg.usage.cache_read_input_tokens ?? 0;
    usage.output += msg.usage.output_tokens;
    const text = msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n");
    if (msg.stop_reason === "refusal" || msg.stop_reason === "max_tokens") {
      problems.push({ customId: res.custom_id, job, problem: msg.stop_reason === "refusal" ? "refused" : "ran out of tokens" });
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, `${res.custom_id}.txt`), text);
      continue;
    }
    const parsed = parseAnswer(text, job);
    if (parsed.problem) {
      problems.push({ customId: res.custom_id, job, problem: parsed.problem });
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, `${res.custom_id}.txt`), text);
      continue;
    }
    drafts.push(...parsed.drafts);
    rejected.push(...parsed.rejected);
  }

  // IDs must be new across the course and across the batch.
  const seen = new Set(content.byId.keys());
  const fresh: Draft[] = [];
  for (const d of drafts) {
    if (seen.has(d.id)) rejected.push({ skill: d.skill, id: d.id, raw: d.raw, errors: [`ID ${d.id} is already used`] });
    else fresh.push(d);
    seen.add(d.id);
  }

  const primaryOf = new Map([...content.byId.values()].map((q) => [q.id, q.skills.primary]));
  const placed = fresh.map((draft) => {
    const written = Array.isArray(draft.raw.parts) && (draft.raw.parts as { rubric?: unknown }[]).every((p) => Boolean(p.rubric));
    return { draft, file: targetFile(contentDir, content.files, content.places.get(draft.skill)!, written, primaryOf) };
  });
  const { passed, failed } = checkDrafts(contentDir, placed);

  const added: CollectReport["added"] = [];
  const passedIds = new Set(passed.map((d) => d.id));
  const byFile = new Map<string, Draft[]>();
  for (const { draft, file } of placed) if (passedIds.has(draft.id)) byFile.set(file, [...(byFile.get(file) ?? []), draft]);
  for (const [file, ds] of byFile) {
    const name = content.places.get(ds[0]!.skill)!.skill.name;
    appendQuestions(file, `Drafted by batch ${batchId}, ${today}`, ds, `${name} (${ds[0]!.skill})`);
    added.push({ file: relative(contentDir, file), ids: ds.map((d) => d.id) });
  }

  const failedOut = new Map<string, { raw: unknown; errors: string[] }[]>();
  for (const r of rejected) failedOut.set(r.skill, [...(failedOut.get(r.skill) ?? []), { raw: r.raw, errors: r.errors }]);
  for (const f of failed) failedOut.set(f.draft.skill, [...(failedOut.get(f.draft.skill) ?? []), { raw: f.draft.raw, errors: f.errors }]);
  const failedFiles: CollectReport["failed"] = [];
  for (const [skill, items] of failedOut) {
    const file = join(outDir, `${skill}.yaml`);
    writeRejects(file, items);
    failedFiles.push({ file: relative(contentDir, file), count: items.length });
  }

  const report: CollectReport = { batchId, model, added, failed: failedFiles, problems, usage, cost: model ? estimateCost(model, usage) : null };
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "report.md"), reportMarkdown(report));
  return report;
}

export function rerunCommand(job: Job): string {
  return `pnpm generate submit --skill ${job.skill} --tier ${job.tier} --count ${job.count} --written ${job.written}`;
}

export function reportMarkdown(r: CollectReport): string {
  const addedCount = r.added.reduce((n, a) => n + a.ids.length, 0);
  const failedCount = r.failed.reduce((n, f) => n + f.count, 0);
  const lines = [
    `# Batch ${r.batchId}`,
    "",
    `Added: ${addedCount}`,
    `Failed checks: ${failedCount}`,
    `Requests with no usable answer: ${r.problems.length}`,
    `Tokens: ${r.usage.input} input, ${r.usage.cacheWrite} cache write, ${r.usage.cacheRead} cache read, ${r.usage.output} output`,
    `Estimated cost: ${r.cost === null ? "unknown model" : `$${r.cost.toFixed(2)}`}`,
  ];
  if (r.added.length) lines.push("", "## Added", "", ...r.added.map((a) => `- content/${a.file}: ${a.ids.length} (${a.ids.join(", ")})`));
  if (r.failed.length) lines.push("", "## Failed checks (errors above each question)", "", ...r.failed.map((f) => `- content/${f.file}: ${f.count}`));
  if (r.problems.length) lines.push("", "## No usable answer (rerun)", "", ...r.problems.map((p) => `- ${p.customId}: ${p.problem}\n  \`${rerunCommand(p.job)}\``));
  return `${lines.join("\n")}\n`;
}
