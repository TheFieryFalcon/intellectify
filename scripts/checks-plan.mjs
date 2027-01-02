/**
 * Which checks a change needs, from the files it touches (README "Checks", CLAUDE.md).
 * Used by `pnpm check` and by CI, so both run the same checks.
 *
 * Code: a package's tests and type check run for the package and for everything that imports it.
 * Content: the content build always; SymPy only for questions (just the changed files) and the code that checks them
 * (every question).
 * Docs and repository settings: nothing, or a light check of their own. An unknown path runs everything.
 */

/** Workspace units, with who imports them (a change reaches its importers too). */
const UNITS = {
  engine: { tests: ["packages/engine/test"], typecheck: "pnpm --filter @intellectify/engine typecheck", importedBy: ["content", "web"] },
  checker: { tests: ["packages/checker/test"], typecheck: "pnpm --filter @intellectify/checker typecheck", importedBy: ["content", "web"] },
  content: { tests: ["packages/content/test"], typecheck: "pnpm --filter @intellectify/content typecheck", importedBy: ["web", "worker"] },
  // Add worker here when it runs the game.
  game: { tests: ["packages/game/test"], typecheck: "pnpm --filter @intellectify/game typecheck", importedBy: ["web"] },
  web: { tests: ["apps/web/src"], typecheck: "pnpm --filter @intellectify/web typecheck", importedBy: [] },
  worker: { tests: ["worker"], typecheck: "pnpm exec tsc --noEmit -p worker", importedBy: [] },
  scripts: { tests: ["scripts"], typecheck: null, importedBy: [] },
};

/**
 * Rules, first match wins. Each returns what the file needs:
 * units (code whose tests and type check run), content (content build), verify (SymPy over every question;
 * "changed": over the changed question files only),
 * build (web build), cards (card checks), toc (SPEC table of contents), contentTests (real-content tests).
 */
const RULES = [
  // Docs and notes: only the SPEC's table of contents is checked.
  [/^docs\/SPEC\.md$/, { toc: true }],
  [/^(docs\/|LICENSE$|[^/]+\.md$|\.claude\/|\.gitignore$)/, {}],
  // CI workflows run themselves; Firebase rules and indexes have no local checks.
  [/^\.github\//, {}],
  [/^(firebase\.json|firestore\.rules|firestore\.indexes\.json|\.firebaserc)$/, {}],
  // Hosting config: the worker and the web build.
  [/^(wrangler\.jsonc|netlify\.toml|netlify\/)/, { units: ["worker"], build: true }],
  // Content. Questions need SymPy; cards have their own checker; the rest needs the build (and, for files the
  // real-content tests read, those tests).
  [/^content\/questions\/.*\.yaml$/, { content: true, verify: "changed" }],
  [/^content\/questions\//, { content: true, verify: true }],
  [/^content\/cards\//, { content: true, cards: true, contentTests: true }],
  [/^content\/(curriculum|economy\.yaml|achievements\.yaml)/, { content: true, contentTests: true, cards: true }],
  // The game manual is part of the web app, not the content build.
  [/^content\/change-of-state\/manual\//, { units: ["web"], build: true }],
  // Its maps and their names are checked by the game package's tests and drawn by the web app.
  [/^content\/change-of-state\/(maps\/|names\.json$)/, { units: ["game"], build: true }],
  [/^content\//, { content: true }],
  // The code that checks questions: SymPy runs again over every question.
  [/^scripts\/verify_(questions|geometry)\.py$/, { verify: true }],
  [/^scripts\/verify_cards\.py$/, { cards: true }],
  [/^scripts\/spec_toc\.py$/, { toc: true }],
  // The prototype the game package is checked against, and the games it writes for that.
  [/^scripts\/frontline_(play|fixture)\.py$/, { units: ["game"] }],
  [/^scripts\/checks/, { units: ["scripts"] }],
  [/^scripts\//, {}],
  [/^packages\/checker\//, { units: ["checker"], content: true, verify: true }],
  [/^packages\/content\/src\/(verify|verify-core|schema|template)\.ts$/, { units: ["content"], content: true, verify: true }],
  [/^packages\/content\/src\/(build|cli|diagram|diagram-check|text-check|expr|tutorials|reviews|achievements|economy|question-index|past-papers|past-paper-format|index)\.ts$/, { units: ["content"], content: true }],
  [/^packages\/content\//, { units: ["content"] }],
  [/^packages\/engine\//, { units: ["engine"], content: true }],
  [/^packages\/game\//, { units: ["game"] }],
  // The worker imports three web files.
  [/^apps\/web\/src\/lib\/(backend\/(deploy-)?context|seo)/, { units: ["web", "worker"], build: true }],
  [/^apps\/web\//, { units: ["web"], build: true }],
  [/^worker\//, { units: ["worker"] }],
  // Dependencies, the toolchain and shared config can change anything but the answers SymPy checks.
  [/^(package\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml|tsconfig\.base\.json|vitest\.config\.ts|\.node-version|\.npmrc)$/, { units: Object.keys(UNITS), content: true, build: true }],
];

const EVERYTHING = { units: Object.keys(UNITS), content: true, verify: true, build: true, cards: true, toc: true, contentTests: true };

/** What one path needs, and the rule that matched (null: unknown path, so everything). */
export function needsOf(path) {
  for (const [re, need] of RULES) if (re.test(path)) return { need, known: true };
  return { need: EVERYTHING, known: false };
}

/** Every unit a change to these units reaches, through importers. */
function reach(units) {
  const out = new Set();
  const visit = (u) => {
    if (out.has(u)) return;
    out.add(u);
    for (const i of UNITS[u].importedBy) visit(i);
  };
  units.forEach(visit);
  return out;
}

/**
 * The checks for a list of changed paths, in the order to run them.
 * `all: true` (or a path with no rule) runs everything.
 */
export function planChecks(paths, { all = false } = {}) {
  const need = { units: new Set(), content: false, verify: false, build: false, cards: false, toc: false, contentTests: false };
  const unknown = [];
  /** Changed question files, verified on their own unless something needs every question checked. */
  const questionFiles = [];
  let verifyAll = false;
  const add = (n) => {
    for (const u of n.units ?? []) need.units.add(u);
    for (const k of ["content", "verify", "build", "cards", "toc", "contentTests"]) if (n[k]) need[k] = true;
    if (n.verify === true) verifyAll = true;
  };
  if (all) add(EVERYTHING);
  for (const p of paths) {
    const { need: n, known } = needsOf(p);
    if (!known) unknown.push(p);
    if (n.verify === "changed") questionFiles.push(p);
    add(n);
  }
  const units = reach([...need.units]);
  // Anything that reaches the web app could break its build.
  if (units.has("web")) need.build = true;
  const steps = [];
  const unitList = Object.keys(UNITS).filter((u) => units.has(u));
  if (units.has("web")) steps.push({ id: "sync", label: "SvelteKit sync", cmd: "pnpm --filter @intellectify/web sync" });
  for (const u of unitList) if (UNITS[u].typecheck) steps.push({ id: `typecheck:${u}`, label: `Type check: ${u}`, cmd: UNITS[u].typecheck });
  const testDirs = unitList.flatMap((u) => UNITS[u].tests);
  if (need.contentTests && !units.has("content")) testDirs.push("packages/content/test/content.test.ts");
  if (testDirs.length) steps.push({ id: "tests", label: `Tests: ${testDirs.join(", ")}`, cmd: `pnpm exec vitest run ${testDirs.join(" ")}` });
  if (need.content || need.verify || need.build) steps.push({ id: "content", label: "Content build", cmd: "pnpm content" });
  if (need.verify) {
    const files = verifyAll ? [] : questionFiles;
    const label = files.length ? `SymPy verification: ${files.length} changed question file(s)` : "SymPy verification";
    steps.push({ id: "verify", label, cmd: ["pnpm verify", ...files.map((f) => `'${f.replaceAll("'", "'\\''")}'`)].join(" "), python: true });
  }
  if (need.cards) steps.push({ id: "cards", label: "Card checks", cmd: "python3 scripts/verify_cards.py", python: true });
  if (need.toc) steps.push({ id: "toc", label: "SPEC contents", cmd: "python3 scripts/spec_toc.py --check", python: true });
  if (need.build) steps.push({ id: "build", label: "Web build", cmd: "pnpm --filter @intellectify/web build" });
  return {
    steps,
    unknown,
    /** Whether anything needs node_modules (docs-only changes don't). */
    install: steps.some((s) => s.cmd.startsWith("pnpm")),
    /** Whether anything needs Python with SymPy and PyYAML. */
    python: steps.some((s) => s.python),
  };
}
