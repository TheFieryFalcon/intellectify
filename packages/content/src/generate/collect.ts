/**
 * Turning batch answers into question files (docs/SPEC.md §11.5).
 *
 * Every draft is checked exactly as committed content is: the content build (schema, tagging, titles, diagrams,
 * answer keys against their own checkers) and the SymPy verify run, in a scratch copy of content/. Only drafts that
 * pass are added to the question files; the rest go to content/drafts/ with their errors, for fixing by hand.
 */
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { Document, isMap, isScalar, isSeq, parse as parseYaml, visit } from "yaml";
import { buildContent } from "../build.js";
import { Question } from "../schema.js";
import { questionsById, verifyQuestions } from "../verify-core.js";
import type { Job, SkillPlace } from "./plan.js";
import { rawQuestions, type QuestionFile } from "./prompt.js";

/** A parsed draft: the object as the model wrote it (so defaults aren't spelled out in the file), plus its ID. */
export interface Draft {
  id: string;
  skill: string;
  raw: Record<string, unknown>;
  /** The model's note on an uncertain rating (\`ratingNote\`), written as a comment above the question. */
  note?: string;
}

export interface Rejected {
  skill: string;
  id: string | null;
  raw: unknown;
  errors: string[];
}

/** Every YAML file under content/questions, split into questions. */
export function scanQuestionFiles(contentDir: string): QuestionFile[] {
  const out: QuestionFile[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir).sort()) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.ya?ml$/.test(name)) out.push({ path: p, questions: rawQuestions(readFileSync(p, "utf8")) });
    }
  };
  const qDir = join(contentDir, "questions");
  if (existsSync(qDir)) walk(qDir);
  return out;
}

/**
 * The YAML inside the answer's ```yaml fence. The closing fence is the first unindented ``` line, so diagram fences
 * inside indented block scalars don't end it.
 */
export function extractYaml(text: string): string | null {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => /^```ya?ml\s*$/.test(l));
  if (start < 0) return null;
  const end = lines.findIndex((l, i) => i > start && /^```\s*$/.test(l));
  return lines.slice(start + 1, end < 0 ? lines.length : end).join("\n");
}

/** Parse one answer into drafts, rejecting anything that isn't a well-formed question of the requested skill. */
export function parseAnswer(text: string, job: Job): { drafts: Draft[]; rejected: Rejected[]; problem: string | null } {
  const yamlText = extractYaml(text);
  if (yamlText === null) return { drafts: [], rejected: [], problem: "no ```yaml block in the answer" };
  let doc: unknown;
  try {
    doc = parseYaml(yamlText);
  } catch (err) {
    return { drafts: [], rejected: [], problem: `the YAML doesn't parse: ${(err as Error).message}` };
  }
  if (!Array.isArray(doc)) return { drafts: [], rejected: [], problem: "the YAML isn't a list of questions" };
  const drafts: Draft[] = [];
  const rejected: Rejected[] = [];
  const ids = new Set<string>();
  for (const item of doc) {
    const id = item && typeof item === "object" && typeof (item as { id?: unknown }).id === "string" ? (item as { id: string }).id : null;
    const errors: string[] = [];
    const parsed = Question.safeParse(item);
    if (!parsed.success) errors.push(...parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`));
    else {
      const q = parsed.data;
      if (q.skills.primary !== job.skill) errors.push(`primary skill is ${q.skills.primary}, not ${job.skill}`);
      if (!q.id.startsWith(`${job.skill}.`)) errors.push(`ID should start with ${job.skill}.`);
      if (q.pool !== "practice") errors.push(`pool is ${q.pool}; generated questions are practice questions`);
      if (ids.has(q.id)) errors.push("ID repeated in the same answer");
    }
    if (id) ids.add(id);
    if (errors.length) rejected.push({ skill: job.skill, id, raw: item, errors });
    else {
      const { ratingNote, ...raw } = item as Record<string, unknown>;
      drafts.push({ id: id!, skill: job.skill, raw, ...(typeof ratingNote === "string" && ratingNote.trim() ? { note: ratingNote.trim() } : {}) });
    }
  }
  return { drafts, rejected, problem: null };
}

/**
 * Where a skill's new questions go: the file that already holds the skill's practice questions of that kind
 * (written ones in `<skill>-proofs.yaml` where that exists), else content/questions/<course>/unit<N>/<section>/<skill>.yaml.
 */
export function targetFile(contentDir: string, files: QuestionFile[], place: SkillPlace, written: boolean, primaryOf: Map<string, string>): string {
  const own = files.filter((f) => !f.path.split(sep).includes("reviews") && f.questions.some((q) => primaryOf.get(q.id) === place.skill.id));
  const proofs = own.find((f) => f.path.endsWith("-proofs.yaml"));
  const plain = own.find((f) => !f.path.endsWith("-proofs.yaml"));
  if (written && proofs) return proofs.path;
  if (plain) return plain.path;
  if (proofs) return proofs.path;
  const last = place.skill.id.split(".").pop()!;
  const suffix = written && place.section.id === "geometry" ? "-proofs" : "";
  return join(contentDir, "questions", place.course, `unit${place.unit}`, place.section.id, `${last}${suffix}.yaml`);
}

const comment = (text: string) => text.split("\n").map((l) => `# ${l}`.trimEnd()).join("\n") + "\n";

/** One question in house style: block scalars for multi-line text, short all-scalar maps and lists inline. */
function questionYaml(raw: unknown): string {
  const doc = new Document([raw]);
  visit(doc, {
    Collection(_, node, path) {
      if (path.length < 4) return; // the list and the question itself stay block style
      const values = isMap(node) ? node.items.map((p) => p.value) : isSeq(node) ? node.items : [];
      if (values.every((v) => isScalar(v) && !String(v.value).includes("\n")) && JSON.stringify(node.toJSON()).length <= 100) node.flow = true;
    },
  });
  return doc.toString({ lineWidth: 0, blockQuote: "literal", flowCollectionPadding: true });
}

/** YAML for questions as top-level list items, each under its note if any. */
export function questionsYaml(items: { raw: unknown; note?: string }[]): string {
  return items.map(({ raw, note }) => `${note ? comment(`Rating note: ${note}`) : ""}${questionYaml(raw)}`).join("\n");
}

export function appendQuestions(file: string, header: string, items: { raw: unknown; note?: string }[], fileTitle: string): void {
  mkdirSync(dirname(file), { recursive: true });
  const existing = existsSync(file) ? readFileSync(file, "utf8") : `# ${fileTitle}\n`;
  const sep = existing.endsWith("\n") ? "" : "\n";
  writeFileSync(file, `${existing}${sep}\n# ─────────────── ${header} ───────────────\n${questionsYaml(items)}`);
}

/** Does this error message name the question? IDs are followed by a space, ")", ":" or the end. */
const mentions = (error: string, id: string) => new RegExp(`(^|[\\s(])${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[\\s):])`).test(error);

export interface CheckResult {
  passed: Draft[];
  failed: { draft: Draft; errors: string[] }[];
}

/**
 * Check drafts with the content build and SymPy, in a scratch copy of content/ with every draft added to its
 * target file. Drafts named in an error are dropped and the rest rechecked, until a run is clean. Errors that
 * name no draft fail every remaining draft, so nothing unchecked is ever written.
 */
export function checkDrafts(contentDir: string, drafts: { draft: Draft; file: string }[]): CheckResult {
  const failed: CheckResult["failed"] = [];
  let pending = [...drafts];
  for (let round = 0; round < 5 && pending.length; round++) {
    const tmp = mkdtempSync(join(tmpdir(), "intellectify-drafts-"));
    try {
      cpSync(contentDir, tmp, { recursive: true });
      const byFile = new Map<string, Draft[]>();
      for (const { draft, file } of pending) byFile.set(file, [...(byFile.get(file) ?? []), draft]);
      for (const [file, ds] of byFile) appendQuestions(join(tmp, relative(contentDir, file)), "draft", ds, "draft");

      const built = buildContent(tmp);
      let errors = built.errors;
      if (!errors.length) {
        try {
          errors = verifyQuestions(questionsById(built.bundles), join(tmp, "questions"), { only: new Set(pending.map((p) => p.draft.id)) }).errors;
        } catch (err) {
          errors = [`verification couldn't run: ${(err as Error).message}`];
        }
      }
      if (!errors.length) return { passed: pending.map((p) => p.draft), failed };

      const named = new Map<string, string[]>();
      for (const e of errors) for (const { draft } of pending) if (mentions(e, draft.id)) named.set(draft.id, [...(named.get(draft.id) ?? []), e]);
      if (!named.size) {
        for (const { draft } of pending) failed.push({ draft, errors });
        return { passed: [], failed };
      }
      for (const { draft } of pending) if (named.has(draft.id)) failed.push({ draft, errors: named.get(draft.id)! });
      pending = pending.filter((p) => !named.has(p.draft.id));
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  }
  for (const { draft } of pending) failed.push({ draft, errors: ["still failing after 5 checks"] });
  return { passed: [], failed };
}

/** Failed drafts, each under its errors as comments, for fixing by hand. */
export function writeRejects(file: string, items: { raw: unknown; errors: string[] }[]): void {
  mkdirSync(dirname(file), { recursive: true });
  appendFileSync(file, items.map(({ raw, errors }) => `${comment(errors.join("\n"))}${questionsYaml([{ raw }])}`).join("\n"));
}
