/**
 * Verify every question's answer key against its SymPy `verify` code (docs/SPEC.md §11.2).
 *   pnpm verify                  (from the repo root; needs python3 with sympy and pyyaml)
 *   pnpm verify FILE.yaml ...    only the questions in these files (CI passes the changed ones)
 * The checking itself is in verify-core.ts, shared with the batch question generator.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";
import { buildContent } from "./build.js";
import { questionsById, verifyQuestions } from "./verify-core.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const { bundles, errors: buildErrors } = buildContent(join(root, "content"));
if (buildErrors.length) {
  buildErrors.forEach((e) => console.error(`content error: ${e}`));
  process.exit(1);
}

// File arguments are relative to the repo root (pnpm runs this from packages/content). Deleted files are skipped.
const files = process.argv.slice(2).filter((a) => a !== "--").map((f) => resolve(root, f));
const present = files.filter((f) => existsSync(f));
if (files.length && !present.length) {
  console.log("no question files left to verify");
  process.exit(0);
}
const only = present.length
  ? new Set(present.flatMap((f) => ((parseYaml(readFileSync(f, "utf8")) as { id: string }[] | null) ?? []).map((q) => q.id)))
  : undefined;

let result: ReturnType<typeof verifyQuestions>;
try {
  result = verifyQuestions(questionsById(bundles), present.length ? present : join(root, "content/questions"), { only });
} catch (err) {
  console.error((err as Error).message);
  process.exit(1);
}
if (result.errors.length) {
  result.errors.forEach((e) => console.error(`error: ${e}`));
  console.error(`\n${result.errors.length} verification error(s).`);
  process.exit(1);
}
console.log(`verified ${result.answers} answer(s) across ${result.covered} question/variant(s)`);
