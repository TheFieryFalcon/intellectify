/**
 * Verify questions' answer keys against their SymPy `verify` code (docs/SPEC.md §11.2).
 * Used by `pnpm verify` (verify.ts) and by the batch question generator (generate/), which checks drafts the same way.
 * SymPy's answer must pass the app's own checker against the question's key, for every variant.
 * Form rules are ignored here: this checks values; the build already checks that keys pass their form rules.
 */
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkAnswer, evaluate, parseLatex, type AnswerSpec } from "@intellectify/checker";
import type { BuildResult } from "./build.js";
import type { QuestionT } from "./schema.js";
import { fillTemplate } from "./template.js";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");

/** A key with `sigFigs` is written to at least one more figure than asked: within a twentieth of the last figure asked for. */
function keySlack(key: string, sigFigs: number): number {
  const k = Math.abs(evaluate(parseLatex(key)).re) || 1;
  return (0.05 * 10 ** (Math.floor(Math.log10(k) + 1e-12) - sigFigs + 1)) / k;
}

/** Every question in the built bundles, practice and review pools alike, by ID. */
export function questionsById(bundles: BuildResult["bundles"]): Map<string, QuestionT> {
  const byId = new Map<string, QuestionT>();
  for (const b of bundles) {
    const pools = [
      ...Object.values(b.questions),
      ...Object.values(b.sectionReviews).flatMap((r) => [r.sectionQuiz, r.challenge]),
      ...Object.values(b.unitReviews).map((r) => r.unitQuiz),
    ];
    for (const qs of pools) for (const q of qs) byId.set(q.id, q);
  }
  return byId;
}

type Line = { question: string; variant: number | null; part?: string; kind?: "latex" | "list" | "choice"; value?: string | string[]; error?: string };

/**
 * Run scripts/verify_questions.py over `paths` (question files or folders) and check each answer against the built
 * questions. With `only`, just those question IDs are run and must be covered. Each error starts with the question
 * ID it is about. Needs python3 with sympy and pyyaml.
 */
export function verifyQuestions(
  byId: Map<string, QuestionT>,
  paths: string | string[],
  { only }: { only?: Set<string> } = {},
): { errors: string[]; answers: number; covered: number } {
  // The IDs go through standard input: a large change has more of them than one argument can hold.
  const args = [join(repoRoot, "scripts/verify_questions.py"), ...(only ? ["--only", "-"] : []), ...[paths].flat()];
  const run = spawnSync("python3", args, { input: only ? [...only].join("\n") : "", encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (run.error) throw new Error(`couldn't run python3: ${run.error.message}`);
  if (run.status !== 0 && !run.stdout.trim()) throw new Error(`verify_questions.py failed: ${run.stderr.trim() || `exit ${run.status}`}`);

  const lines: Line[] = run.stdout.split("\n").filter(Boolean).map((l) => JSON.parse(l) as Line);
  const errors: string[] = [];
  const covered = new Map<string, Set<string>>();

  for (const line of lines) {
    const where = `${line.question}${line.variant !== null ? ` variant ${line.variant}` : ""}`;
    if (line.error) {
      errors.push(`${where}: verify code failed\n${line.error}`);
      continue;
    }
    const q = byId.get(line.question);
    if (!q) {
      errors.push(`${where}: unknown question`);
      continue;
    }
    const filled = line.variant !== null && q.variants ? fillTemplate(q, q.variants[line.variant]!) : q;
    const part = filled.parts.find((p) => p.id === line.part);
    if (!part?.answer) {
      errors.push(`${where}: verify returned part "${line.part}", which has no auto-marked answer`);
      continue;
    }
    (covered.get(where) ?? covered.set(where, new Set()).get(where)!).add(part.id);
    // SymPy gives the bare value, printed its own way: compare numbers by value alone, without units or rounding rules.
    const spec = (part.answer.type === "numeric" ? { type: "expression", key: String(part.answer.key), tolerance: part.answer.tolerance } : { ...part.answer, form: undefined }) as AnswerSpec;
    let given: string | string[];
    if (line.kind === "choice") given = String(line.value);
    else if (spec.type === "multi-select") given = [line.value].flat().map(String);
    else if (line.kind === "list") given = spec.type === "vector" ? `\\left(${(line.value as string[]).join(",")}\\right)` : (line.value as string[]).join(spec.type === "features" ? "\n" : ",");
    else given = String(line.value);
    try {
      // Measured quantities are compared by size: two tiny numbers aren't equal just because both are near 0.
      if (part.answer.type === "numeric" && part.answer.sigFigs !== undefined) {
        const key = String(part.answer.key);
        const [k, s] = [evaluate(parseLatex(key)).re, evaluate(parseLatex(String(line.value))).re];
        if (Math.abs(s - k) > keySlack(key, part.answer.sigFigs) * Math.abs(k)) errors.push(`${where} part ${part.id}: SymPy says ${s}, but the key is ${key}. Give the key to at least one more figure than the answer needs`);
        continue;
      }
      const verdict = checkAnswer(spec, given);
      if (!verdict.correct) errors.push(`${where} part ${part.id}: SymPy says ${JSON.stringify(given)}, which doesn't match the key ${JSON.stringify("key" in part.answer ? part.answer.key : part.answer.features.map((f) => f.key))} (${verdict.message})`);
    } catch (err) {
      errors.push(`${where} part ${part.id}: couldn't compare (${(err as Error).message})`);
    }
  }

  // Every auto-marked part of every question with verify code must be covered, for every variant.
  for (const q of byId.values()) {
    if (only && !only.has(q.id)) continue;
    // Formulas, equations and structures are checked by the build itself (balance, charge, states, valence).
    const byBuild = (p: { answer?: { type: string } }) => ["formula", "chemical-equation", "structure"].includes(p.answer?.type ?? "");
    const autoParts = q.parts.filter((p) => p.answer && !byBuild(p)).map((p) => p.id);
    if (!q.verify) {
      // Every computed answer must be machine-checked (SPEC §11.2).
      if (autoParts.length && q.parts.some((p) => p.answer && !byBuild(p) && p.answer.type !== "mcq" && p.answer.type !== "multi-select")) errors.push(`${q.id}: computed answers need verify code`);
      continue;
    }
    const variants = q.variants?.length ? q.variants.map((_, i) => `${q.id} variant ${i}`) : [q.id];
    for (const v of variants) for (const p of autoParts) if (!covered.get(v)?.has(p)) errors.push(`${v}: verify didn't return part ${p}`);
  }
  return { errors, answers: lines.length, covered: covered.size };
}
