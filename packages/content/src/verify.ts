/**
 * Verify every question's answer key against its SymPy `verify` code (docs/SPEC.md §11.2).
 *   pnpm verify            (from the repo root; needs python3 with sympy and pyyaml)
 * The checking itself is in verify-core.ts, shared with the batch question generator.
 */
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildContent } from "./build.js";
import { questionsById, verifyQuestions } from "./verify-core.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const { bundles, errors: buildErrors } = buildContent(join(root, "content"));
if (buildErrors.length) {
  buildErrors.forEach((e) => console.error(`content error: ${e}`));
  process.exit(1);
}

let result: ReturnType<typeof verifyQuestions>;
try {
  result = verifyQuestions(questionsById(bundles), join(root, "content/questions"));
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
