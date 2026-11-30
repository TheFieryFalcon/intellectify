#!/usr/bin/env node
/**
 * Run only the checks a change needs (scripts/checks-plan.mjs has the rules).
 *
 *   pnpm check                 changes since the branch's upstream, plus uncommitted ones
 *   pnpm check --base <ref>    changes since <ref>
 *   pnpm check --all           everything
 *   pnpm check --plan          print the plan, run nothing
 *
 * CI passes --base (the commit before the push, or the pull request's base) and --github-output, which writes
 * `install` and `python` so the workflow skips setup a change doesn't need. A base it can't diff runs everything.
 */
import { execSync, spawnSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { planChecks } from "./checks-plan.mjs";

const { values } = parseArgs({
  options: {
    base: { type: "string" },
    all: { type: "boolean", default: false },
    plan: { type: "boolean", default: false },
    "github-output": { type: "boolean", default: false },
  },
});

const git = (args) => execSync(`git ${args}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
const tryGit = (args) => {
  try {
    return git(args);
  } catch {
    return null;
  }
};

/** Changed paths, or null when there's no usable base (then everything runs). */
function changedPaths() {
  let base = values.base;
  if (base && /^0+$/.test(base)) return null; // a new branch: no commit before the push
  if (!base) base = tryGit("merge-base HEAD @{upstream}") ?? "HEAD";
  if (tryGit(`cat-file -e ${base}^{commit}`) === null) return null;
  const diff = tryGit(`diff --name-only ${base}`) ?? "";
  const untracked = tryGit("ls-files --others --exclude-standard") ?? "";
  return [...new Set([...diff.split("\n"), ...untracked.split("\n")].filter(Boolean))];
}

const paths = values.all ? [] : changedPaths();
const plan = planChecks(paths ?? [], { all: values.all || paths === null });

if (paths === null && !values.all) console.log("No base to compare with, so running everything.");
else if (!values.all) console.log(`${paths.length} changed file(s).`);
if (plan.unknown.length) console.log(`No rule for ${plan.unknown.join(", ")}, so running everything.`);
if (!plan.steps.length) console.log("Nothing to check.");
for (const s of plan.steps) console.log(`- ${s.label}`);

if (values["github-output"] && process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `install=${plan.install}\npython=${plan.python}\n`);
}
if (values.plan) process.exit(0);

const failed = [];
for (const s of plan.steps) {
  console.log(`\n▶ ${s.label}\n  ${s.cmd}`);
  const r = spawnSync(s.cmd, { shell: true, stdio: "inherit" });
  if (r.status !== 0) failed.push(s.label);
}
if (failed.length) {
  console.error(`\nFailed: ${failed.join(", ")}`);
  process.exit(1);
}
if (plan.steps.length) console.log("\nAll checks passed.");
