/**
 * Draft practice questions with the Claude Message Batches API (docs/SPEC.md §11.5).
 *
 *   pnpm generate plan    --fill --unit 2 [--dump]             show what would be asked for; sends nothing
 *                                                              (--dump writes the requests to content/drafts/requests.json)
 *   pnpm generate submit  --skill <id> --tier 3 --count 5      send a batch (repeat --skill for several skills)
 *   pnpm generate submit  --fill [--unit 2] [--section complex-numbers] [--skill <id>]
 *   pnpm generate status  [batch-id]
 *   pnpm generate collect [batch-id] [--wait]                  check the drafts and add the ones that pass
 *
 * Options: --written <n> (written answers among --count), --model, --effort, --max-tokens, --max-requests (default 40).
 * The batch ID defaults to the last one submitted from this checkout. Needs ANTHROPIC_API_KEY.
 */
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import Anthropic from "@anthropic-ai/sdk";
import { buildRequests, collect, DEFAULTS, draftsDir, lastBatchId, loadContent, planJobs, reportMarkdown, submit, type Selection } from "./batch.js";
import { tierBand, type GenTier } from "./plan.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const contentDir = join(root, "content");

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    skill: { type: "string", multiple: true, default: [] },
    tier: { type: "string" },
    count: { type: "string" },
    written: { type: "string" },
    fill: { type: "boolean", default: false },
    unit: { type: "string" },
    section: { type: "string" },
    model: { type: "string", default: DEFAULTS.model },
    effort: { type: "string", default: DEFAULTS.effort },
    "max-tokens": { type: "string", default: String(DEFAULTS.maxTokens) },
    "max-requests": { type: "string", default: "40" },
    wait: { type: "boolean", default: false },
    dump: { type: "boolean", default: false },
  },
});
const [command, arg] = positionals;

const int = (v: string | undefined, name: string): number | undefined => {
  if (v === undefined) return undefined;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0) throw new Error(`--${name} must be a whole number`);
  return n;
};

function selection(): Selection {
  const tier = int(values.tier, "tier");
  if (tier !== undefined && (tier < 1 || tier > 5)) throw new Error("--tier is 1–5 (Tier 6 is the monthly problems)");
  return {
    skills: values.skill,
    tier: tier as GenTier | undefined,
    count: int(values.count, "count"),
    written: int(values.written, "written"),
    fill: values.fill,
    unit: int(values.unit, "unit"),
    section: values.section,
  };
}

function batchId(): string {
  const id = arg ?? lastBatchId(contentDir);
  if (!id) throw new Error("no batch ID given, and none submitted from this checkout");
  return id;
}

async function main(): Promise<void> {
  if (command === "plan" || command === "submit") {
    const jobs = planJobs(loadContent(contentDir), selection());
    if (!jobs.length) {
      console.log("Nothing to ask for: every selected skill meets its targets.");
      return;
    }
    const questions = jobs.reduce((n, j) => n + j.count, 0);
    for (const j of jobs) console.log(`${j.skill} · Tier ${j.tier} (${tierBand(j.tier).join("–")}) · ${j.count} question(s)${j.written ? `, ${j.written} written` : ""}`);
    console.log(`\n${jobs.length} request(s), ${questions} question(s), model ${values.model}, effort ${values.effort}`);
    const cap = int(values["max-requests"], "max-requests")!;
    if (jobs.length > cap) throw new Error(`${jobs.length} requests is over --max-requests ${cap}; narrow the selection or raise the cap`);
    const opts = { ...DEFAULTS, model: values.model, effort: values.effort as typeof DEFAULTS.effort, maxTokens: int(values["max-tokens"], "max-tokens")! };
    if (command === "plan") {
      if (values.dump) {
        const requests = buildRequests(root, loadContent(contentDir), jobs, opts);
        mkdirSync(draftsDir(contentDir), { recursive: true });
        writeFileSync(join(draftsDir(contentDir), "requests.json"), JSON.stringify(requests, null, 2));
        console.log(`Wrote the requests to content/drafts/requests.json`);
      }
      return;
    }
    const batch = await submit(new Anthropic(), root, contentDir, jobs, opts);
    console.log(`\nSubmitted batch ${batch.id}. Collect it with: pnpm generate collect ${batch.id} --wait`);
    // For the GitHub workflow: hand the ID to the next step.
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `batch_id=${batch.id}\n`);
    return;
  }

  if (command === "status" || command === "collect") {
    const client = new Anthropic();
    const id = batchId();
    let batch = await client.messages.batches.retrieve(id);
    const line = () => {
      const c = batch.request_counts;
      return `${id}: ${batch.processing_status} · ${c.processing} processing, ${c.succeeded} succeeded, ${c.errored} errored, ${c.expired} expired, ${c.canceled} canceled`;
    };
    console.log(line());
    if (command === "status") return;
    let polls = 0;
    while (values.wait && batch.processing_status !== "ended") {
      await new Promise((r) => setTimeout(r, 60_000));
      batch = await client.messages.batches.retrieve(id);
      if (++polls % 5 === 0 || batch.processing_status === "ended") console.log(line());
    }
    if (batch.processing_status !== "ended") {
      console.log("Not finished yet. Run again later, or add --wait.");
      process.exitCode = 2;
      return;
    }
    const report = await collect(client, contentDir, id);
    console.log(`\n${reportMarkdown(report)}`);
    if (report.added.length) console.log("Next: review the added questions, then run pnpm content and pnpm verify before committing.");
    return;
  }

  console.log("Usage: pnpm generate plan|submit|status|collect (see packages/content/src/generate/cli.ts)");
  process.exitCode = 1;
}

main().catch((err: unknown) => {
  if (err instanceof Anthropic.AuthenticationError) console.error("The API key was refused. Set ANTHROPIC_API_KEY.");
  else if (err instanceof Anthropic.RateLimitError) console.error("Rate limited by the API; try again in a minute.");
  else if (err instanceof Anthropic.APIError) console.error(`API error ${err.status}: ${err.message}`);
  else if (/resolve authentication/.test((err as Error).message)) console.error("No API key. Set ANTHROPIC_API_KEY (or sign in with `ant auth login`).");
  else console.error((err as Error).message);
  process.exit(1);
});
