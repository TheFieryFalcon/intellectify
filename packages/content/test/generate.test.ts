import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { SKILL_SIZE } from "@intellectify/engine";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildContent } from "../src/build.js";
import { collect, planJobs, loadContent, submit, DEFAULTS } from "../src/generate/batch.js";
import { extractYaml, parseAnswer, questionsYaml } from "../src/generate/collect.js";
import { customId, fillJobs, parseCustomId, splitJob, type SkillPlace } from "../src/generate/plan.js";
import { SPEC_SECTIONS, rawQuestions, specSection, systemPrompt } from "../src/generate/prompt.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const hasSympy = spawnSync("python3", ["-c", "import sympy, yaml"]).status === 0;

describe("planning", () => {
  it("round-trips the job through the request ID, within the API's 64 characters", () => {
    const job = { skill: "spec.differential-equations.related-rates", tier: 4 as const, count: 5, written: 2 };
    const id = customId(12, job);
    expect(id.length).toBeLessThanOrEqual(64);
    expect(id).toMatch(/^[a-zA-Z0-9_-]+$/);
    expect(parseCustomId(id)).toEqual({ ...job, index: 12 });
  });

  it("splits big jobs into requests of at most 5, spreading the written ones", () => {
    const parts = splitJob({ skill: "spec.a.b", tier: 3, count: 12, written: 6 });
    expect(parts.map((p) => p.count)).toEqual([5, 5, 2]);
    expect(parts.reduce((n, p) => n + p.written, 0)).toBe(6);
    expect(parts.every((p) => p.written <= p.count)).toBe(true);
  });

  it("fills an empty skill to its size targets: Tier 5 minimum, a couple at Tiers 1–2, the rest at 3–4", () => {
    const place = { skill: { id: "spec.vectors-3d.lines", size: "medium" }, section: { id: "vectors-3d" } } as unknown as SkillPlace;
    const jobs = fillJobs(place, []);
    const byTier = Object.fromEntries(jobs.map((j) => [j.tier, j.count]));
    const { minQuestions, minTier5 } = SKILL_SIZE.medium;
    const middle = minQuestions - minTier5 - 4;
    expect(byTier).toEqual({ 1: 2, 2: 2, 3: Math.ceil(middle / 2), 4: Math.floor(middle / 2), 5: minTier5 });
    expect(jobs.every((j) => j.written === 0)).toBe(true);
  });

  it("gives Geometry skills enough written questions for a 55% share", () => {
    const place = { skill: { id: "spec.geometry.new", size: "small" }, section: { id: "geometry" } } as unknown as SkillPlace;
    const jobs = fillJobs(place, []);
    const total = jobs.reduce((n, j) => n + j.count, 0);
    expect(jobs.reduce((n, j) => n + j.written, 0)).toBeGreaterThanOrEqual(Math.ceil(0.55 * total));
  });

  it("asks for nothing where the real content already meets its targets", () => {
    const content = loadContent(join(root, "content"));
    expect(planJobs(content, { skills: [], fill: true, unit: 1 })).toEqual([]);
    expect(() => planJobs(content, { skills: ["spec.nope.nope"], tier: 3, count: 2 })).toThrow(/unknown skill/);
    // The prompt is written for Specialist: Methods skills are never planned (SPEC §11.5).
    expect(() => planJobs(content, { skills: ["meth.probability.combinations"], tier: 3, count: 2 })).toThrow(/set up for specialist only/);
  });
});

describe("prompt", () => {
  const spec = readFileSync(join(root, "docs/SPEC.md"), "utf8");

  it("finds every SPEC section it quotes, each ending at the next heading of its level", () => {
    for (const h of SPEC_SECTIONS) expect(specSection(spec, h).startsWith(h)).toBe(true);
    const s = specSection(spec, "### 11.1 Question files");
    expect(s).not.toContain("### 11.2");
  });

  it("includes the rating criteria and the schema", () => {
    const text = systemPrompt(root, []);
    expect(text).toContain("# Rating criteria (docs/rating-criteria.md)");
    expect(text).toContain("## 6. Calibration anchors");
    expect(text).toContain("export const Question = z.object");
  });

  it("asks for honest ratings: the tier is a target for the question, never rounded into", () => {
    const text = systemPrompt(root, []);
    expect(text).toContain("Never round a rating up into the band.");
    expect(text).not.toContain("change the question, never the rating");
    expect(text).toContain("Unit 2 (trigonometry, matrices, real and complex numbers):");
  });

  it("asks for WA terminology", () => {
    const text = systemPrompt(root, []);
    expect(text).toContain("Use WA terminology");
    expect(text).toContain("auxiliary angle method, not harmonic form");
  });

  it("splits a question file into questions without the comments between them", () => {
    const qs = rawQuestions("# head\n- id: a\n  x: 1\n\n# ── Tier 2 ──\n- id: b\n  y: 2\n");
    expect(qs).toEqual([
      { id: "a", text: "- id: a\n  x: 1" },
      { id: "b", text: "- id: b\n  y: 2" },
    ]);
  });
});

describe("parsing answers", () => {
  const job = { skill: "spec.combinatorics.combinations", tier: 3 as const, count: 1, written: 0 };

  it("keeps diagram fences inside the YAML", () => {
    const text = "Here:\n```yaml\n- id: x\n  stem: |\n    ```diagram\n    view: [0, 1, 0, 1]\n    ```\n```\nDone.";
    expect(extractYaml(text)).toBe("- id: x\n  stem: |\n    ```diagram\n    view: [0, 1, 0, 1]\n    ```");
  });

  it("rejects questions for another skill and turns a rating note into a comment", () => {
    const answer = `\`\`\`yaml
- id: spec.combinatorics.combinations.note-test
  title: "Note Test"
  skills: { primary: spec.combinatorics.combinations }
  subsection: "Choosing a group"
  rating: 1400
  ratingNote: Between Tiers 2 and 3; chose the lower.
  responseSkills: { calculation: 1350 }
  stem: Evaluate.
  parts:
    - id: a
      answer: { type: numeric, key: 1 }
  solution: One.
- id: spec.combinatorics.permutations.wrong-skill
  title: "Wrong Skill"
  skills: { primary: spec.combinatorics.permutations }
  rating: 1400
  stem: x
  parts: [{ id: a, answer: { type: numeric, key: 1 } }]
  solution: x
\`\`\``;
    const { drafts, rejected, problem } = parseAnswer(answer, job);
    expect(problem).toBeNull();
    expect(drafts.map((d) => d.id)).toEqual(["spec.combinatorics.combinations.note-test"]);
    expect(drafts[0]!.raw).not.toHaveProperty("ratingNote");
    expect(rejected[0]!.errors.join()).toMatch(/primary skill/);
    expect(questionsYaml(drafts)).toMatch(/^# Rating note: Between Tiers 2 and 3; chose the lower\.\n- id: spec\.combinatorics\.combinations\.note-test/);
  });

  it("reports an answer with no YAML", () => {
    expect(parseAnswer("Sorry.", job).problem).toMatch(/no ```yaml block/);
  });
});

/* End to end against a local stand-in for the Batches API: submit, then collect. */
describe.skipIf(!hasSympy)("submit and collect (mock API)", () => {
  let server: Server;
  let base = "";
  let contentDir = "";
  let submitted: { requests: { custom_id: string; params: Anthropic.Messages.MessageCreateParamsNonStreaming }[] } | null = null;

  const good = `- id: spec.combinatorics.combinations.batch-good
  title: "Choosing a Batch Test Panel"
  skills: { primary: spec.combinatorics.combinations }
  subsection: "Choosing a group"
  rating: 1410
  responseSkills: { calculation: 1360, reading: 1370 }
  stem: |
    In how many ways can a panel of 3 be chosen from 10 judges?
  parts:
    - id: a
      answer: { type: numeric, key: 120 }
  solution: |
    $\\dbinom{10}{3} = 120$.
  verify: |
    def answers():
        return {"a": binomial(10, 3)}`;
  // Its key disagrees with its own verify code, so SymPy must catch it.
  const bad = good.replaceAll("batch-good", "batch-bad").replace("Batch Test Panel", "Batch Test Jury").replace("key: 120", "key: 100");

  const message = (text: string): Anthropic.Messages.Message =>
    ({
      id: "msg_1",
      type: "message",
      role: "assistant",
      model: "claude-opus-5-5",
      content: [{ type: "text", text, citations: null }],
      stop_reason: "end_turn",
      stop_sequence: null,
      usage: { input_tokens: 2000, output_tokens: 3000, cache_creation_input_tokens: 12000, cache_read_input_tokens: 0 },
    }) as unknown as Anthropic.Messages.Message;

  beforeAll(async () => {
    contentDir = join(mkdtempSync(join(tmpdir(), "gen-test-")), "content");
    // One section's questions: the content is built several times here, and all of it takes about 5 minutes.
    const source = join(root, "content");
    const skipped = /[\\/]questions[\\/](?!specialist[\\/]unit1[\\/]combinatorics[\\/]).*\.yaml$/;
    cpSync(source, contentDir, { recursive: true, filter: (src) => !skipped.test(src.slice(source.length)) });
    server = createServer((req, res) => {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => {
        const json = (o: unknown) => res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(o));
        const batch = { id: "msgbatch_test", type: "message_batch", processing_status: "ended", created_at: "2026-11-30T00:00:00Z", ended_at: "2026-11-30T00:10:00Z", expires_at: "2026-12-01T00:00:00Z", archived_at: null, cancel_initiated_at: null, request_counts: { processing: 0, succeeded: 1, errored: 1, canceled: 0, expired: 0 }, results_url: `${base}/v1/messages/batches/msgbatch_test/results` };
        if (req.method === "POST" && req.url === "/v1/messages/batches") {
          submitted = JSON.parse(body);
          return json({ ...batch, processing_status: "in_progress" });
        }
        if (req.method === "GET" && req.url === "/v1/messages/batches/msgbatch_test") return json(batch);
        if (req.method === "GET" && req.url === "/v1/messages/batches/msgbatch_test/results") {
          const ids = submitted!.requests.map((r) => r.custom_id);
          const lines = [
            { custom_id: ids[0], result: { type: "succeeded", message: message(`\`\`\`yaml\n${good}\n${bad}\n\`\`\``) } },
            { custom_id: ids[1], result: { type: "errored", error: { type: "error", error: { type: "overloaded_error", message: "Overloaded" } } } },
          ];
          return res.writeHead(200, { "content-type": "application/binary" }).end(lines.map((l) => JSON.stringify(l)).join("\n") + "\n");
        }
        res.writeHead(404).end();
      });
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => {
    server.close();
    rmSync(dirname(contentDir), { recursive: true, force: true });
  });

  it("files the draft that passes, keeps the one SymPy rejects, and reports the failed request", async () => {
    const client = new Anthropic({ apiKey: "test", baseURL: base });
    const content = loadContent(contentDir);
    const jobs = planJobs(content, { skills: ["spec.combinatorics.combinations", "spec.combinatorics.pascal"], tier: 3, count: 2 });
    await submit(client, root, contentDir, jobs, DEFAULTS);

    expect(submitted!.requests).toHaveLength(2);
    const p = submitted!.requests[0]!.params;
    expect(p.model).toBe("claude-opus-5-5");
    expect(p.output_config).toEqual({ effort: "high" });
    expect(p).not.toHaveProperty("fallbacks");
    expect((p.system as Anthropic.Messages.TextBlockParam[])[0]!.cache_control).toEqual({ type: "ephemeral", ttl: "1h" });
    // The shared prefix must be byte-identical across requests, or the cache never hits.
    expect(submitted!.requests[1]!.params.system).toEqual(p.system);
    expect(JSON.stringify(p.messages)).toContain("spec.combinatorics.combinations");

    const report = await collect(client, contentDir, "msgbatch_test", "2026-11-30");
    expect(report.added).toEqual([{ file: "questions/specialist/unit1/combinatorics/combinations.yaml", ids: ["spec.combinatorics.combinations.batch-good"] }]);
    expect(report.failed).toEqual([{ file: "drafts/msgbatch_test/spec.combinatorics.combinations.yaml", count: 1 }]);
    expect(report.problems).toHaveLength(1);
    expect(report.problems[0]!.job.skill).toBe("spec.combinatorics.pascal");
    expect(report.cost).toBeCloseTo((2000 * 2 + 12000 * 4 + 3000 * 10) / 1e6);

    const file = readFileSync(join(contentDir, report.added[0]!.file), "utf8");
    expect(file).toContain("# ─────────────── Drafted by batch msgbatch_test, 2026-11-30 ───────────────");
    expect(file).not.toContain("batch-bad");
    const rejects = readFileSync(join(contentDir, report.failed[0]!.file), "utf8");
    expect(rejects).toMatch(/^# spec\.combinatorics\.combinations\.batch-bad part a: SymPy says "120"/);
    expect(existsSync(join(contentDir, "drafts/msgbatch_test/report.md"))).toBe(true);
    // The content still builds with the new question in it.
    expect(buildContent(contentDir).errors).toEqual([]);
  }, 180_000);
});
