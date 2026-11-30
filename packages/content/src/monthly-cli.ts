/**
 * Monthly problem tools (SPEC §8.6). The repository is public, so a problem's secret part (what earns
 * each milestone, the solution, the time estimate) is committed only sealed.
 *
 *   pnpm monthly keygen --private-out <file>   new key pair: public key to content/monthly/public-key.json,
 *                                              private key to <file> (outside the repo); once only
 *   pnpm monthly seal <source.yaml>            check a plaintext source and write the sealed problem file
 *   pnpm monthly open <problem.yaml> [--out <file>]     the plaintext source again (needs the private key)
 *   pnpm monthly reveal <problem.yaml>         after the month ends: put the secret part in the open
 *
 * The private key comes from MONTHLY_PRIVATE_KEY (the JWK as JSON) or --key <file>.
 * A source file is the problem file's public fields plus `course:` and a `secret:` block (schema.ts
 * MonthlySecret). It holds the solution, so it never goes in the repository.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parse as parseYaml, stringify } from "yaml";
import { monthEnd, secretErrors } from "./monthly.js";
import { generateKeyPair, open, seal, type PublicKeyJwk } from "./seal.js";
import { MonthlyProblem, MonthlySecret, type MonthlyProblemT, type MonthlySecretT } from "./schema.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const publicKeyPath = join(root, "content/monthly/public-key.json");
const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { "private-out": { type: "string" }, key: { type: "string" }, out: { type: "string" }, force: { type: "boolean", default: false } },
});
/** Paths are as typed: pnpm runs this from the package folder, so resolve them from where pnpm was run. */
const here = (path: string) => resolve(process.env.INIT_CWD ?? process.cwd(), path);
const [command, typed] = positionals;
const file = typed ? here(typed) : undefined;
const keyFile = values.key ? here(values.key) : undefined;
const outFile = values.out ? here(values.out) : undefined;

const die = (message: string): never => {
  console.error(message);
  process.exit(1);
};
/** Plaintext secrets and the private key must never land in the repository. */
const outsideRepo = (path: string, what: string) => {
  const rel = relative(root, resolve(path));
  if (!rel.startsWith("..") && !rel.startsWith("/")) die(`${what} would be inside the repository (${rel}); put it outside, e.g. in your scratchpad`);
};
const privateKey = (): JsonWebKey => {
  const text = keyFile ? readFileSync(keyFile, "utf8") : process.env.MONTHLY_PRIVATE_KEY;
  if (!text) return die("needs the private key: set MONTHLY_PRIVATE_KEY or pass --key <file>");
  return JSON.parse(text) as JsonWebKey;
};
const dump = (v: unknown) => stringify(v, { lineWidth: 0 });
const problemPath = (course: string, p: Pick<MonthlyProblemT, "month" | "yearGroup">) => join(root, "content/monthly", course, `${p.month}-y${p.yearGroup}.yaml`);
const courseOf = (path: string) => resolve(path).split("/").at(-2)!;

/** Run a secret part's SymPy check: its `verify` code defines check(), which raises if the claim is wrong. */
function runVerify(code: string) {
  const dir = mkdtempSync(join(tmpdir(), "monthly-verify-"));
  const script = join(dir, "run.py");
  writeFileSync(join(dir, "check.py"), code);
  writeFileSync(
    script,
    "import sympy, sys\nns = {'sympy': sympy, **{k: getattr(sympy, k) for k in dir(sympy) if not k.startswith('_')}}\nexec(open(sys.argv[1]).read(), ns)\nns['check']()\nprint('verify: ok')\n",
  );
  const r = spawnSync("python3", [script, join(dir, "check.py")], { encoding: "utf8" });
  if (r.status !== 0) die(`verify failed:\n${r.stderr || r.stdout}`);
  process.stdout.write(r.stdout);
}

async function main() {
  if (command === "keygen") {
    const out = here(values["private-out"] ?? die("keygen needs --private-out <file> (outside the repository)"));
    outsideRepo(out, "the private key");
    if (existsSync(publicKeyPath) && !values.force) die("content/monthly/public-key.json already exists; a new pair can't open problems sealed with the old one (--force to replace it)");
    const { publicJwk, privateJwk } = await generateKeyPair();
    writeFileSync(out, JSON.stringify(privateJwk), { mode: 0o600 });
    mkdirSync(dirname(publicKeyPath), { recursive: true });
    writeFileSync(publicKeyPath, `${JSON.stringify(publicJwk, null, 2)}\n`);
    console.log(`public key: ${relative(root, publicKeyPath)}\nprivate key: ${out} (set it as the Worker secret MONTHLY_PRIVATE_KEY and keep a copy safe)`);
    return;
  }
  if (!file) return die("usage: pnpm monthly keygen|seal|open|reveal <file>");

  if (command === "seal") {
    outsideRepo(file, "the plaintext source");
    const src = parseYaml(readFileSync(file, "utf8")) as Record<string, unknown>;
    const { course, secret: rawSecret, ...rest } = src;
    if (typeof course !== "string") die("the source needs `course:`");
    const secret: MonthlySecretT = MonthlySecret.parse(rawSecret);
    const draft = MonthlyProblem.safeParse({ ...rest, sealed: "pending" });
    if (!draft.success) die(draft.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("\n"));
    const p = draft.data!;
    const problems = secretErrors(course as string, p, secret);
    if (problems.length) die(problems.join("\n"));
    if (secret.verify) runVerify(secret.verify);
    if (!existsSync(publicKeyPath)) die("no content/monthly/public-key.json yet: run pnpm monthly keygen first");
    const publicJwk = JSON.parse(readFileSync(publicKeyPath, "utf8")) as PublicKeyJwk;
    const sealed = await seal(JSON.stringify(secret), publicJwk, p.id);
    const out = problemPath(course as string, p);
    mkdirSync(dirname(out), { recursive: true });
    const header = `# ${p.title}: Year ${p.yearGroup} monthly problem for ${p.month} (SPEC §8.6).\n# The secret part is sealed; pnpm monthly open shows it to the private key's holder.\n`;
    writeFileSync(out, header + dump({ ...rest, sealed }));
    console.log(`sealed → ${relative(root, out)}`);
    return;
  }

  if (outFile) outsideRepo(outFile, "the plaintext source");
  const p = MonthlyProblem.parse(parseYaml(readFileSync(file, "utf8")));
  const secret: MonthlySecretT = p.revealed ?? MonthlySecret.parse(JSON.parse(await open(p.sealed!, privateKey(), p.id)));
  const { sealed: _s, revealed: _r, ...pub } = p;

  if (command === "open") {
    const text = dump({ course: courseOf(file), ...pub, secret });
    if (outFile) {
      outsideRepo(outFile, "the plaintext source");
      writeFileSync(outFile, text, { mode: 0o600 });
      console.log(`opened → ${outFile}`);
    } else process.stdout.write(text);
    return;
  }
  if (command === "reveal") {
    if (Date.now() < monthEnd(p.month)) die(`${p.month} hasn't ended (Perth time), so its solution stays sealed`);
    writeFileSync(file, `# ${p.title}: Year ${p.yearGroup} monthly problem for ${p.month} (SPEC §8.6). Revealed.\n${dump({ ...pub, revealed: secret })}`);
    console.log(`revealed → ${file}`);
    return;
  }
  die(`unknown command ${command}`);
}

main().catch((e) => die((e as Error).message));
