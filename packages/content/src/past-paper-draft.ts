/**
 * Drafts a past paper's YAML from SCSA's PDFs with Gemini (SPEC §8.7), so a person only reviews the result.
 *
 *   pnpm past-paper-draft <year> <pdf-dir> [--course specialist] [--model gemini-3.8-flash] [--attempts 3] [--force | --fix]
 *
 * <pdf-dir> holds <year>-cf.pdf, <year>-cf-key.pdf, <year>-ca.pdf and <year>-ca-key.pdf (the calculator-free and
 * calculator-assumed papers and their marking keys). PDFs never go in the repo.
 * Each section is one request (the key, plus the paper for its cover, diagrams and any wording the key leaves out),
 * checked with the build's own checks; the errors go back to the model until the section passes or attempts run out.
 * A paper that passes is written to content/past-papers/<course>/<year>.yaml; one that doesn't goes to <pdf-dir>.
 * --fix starts from that draft and sends only the sections that fail the checks back, with their errors.
 * Needs GEMINI_API_KEY (in a cloud session the proxy supplies it; run with NODE_USE_ENV_PROXY=1).
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import { GEMINI_ENDPOINT } from "./marking.js";
import { checkPaper, checkSection, PastPaper, type PastPaperContext, type PastPaperT } from "./past-papers.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const contentDir = join(root, "content");
const SOURCE = "https://senior-secondary.scsa.wa.edu.au/further-resources/past-atar-course-exams/mathematics-specialist-past-atar-course-exams";
type Section = PastPaperT["sections"][number];
const SectionSchema = PastPaper.shape.sections.element;

function args() {
  const pos: string[] = [];
  const opt: Record<string, string | boolean> = {};
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (a[i] === "--force" || a[i] === "--fix") opt[a[i]!.slice(2)] = true;
    else if (a[i]!.startsWith("--")) opt[a[i]!.slice(2)] = a[++i] ?? "";
    else pos.push(a[i]!);
  }
  const [year, dir] = pos;
  if (!year || !/^\d{4}$/.test(year) || !dir) {
    console.error("usage: pnpm past-paper-draft <year> <pdf-dir> [--course specialist] [--model gemini-3.8-flash] [--attempts 3] [--force | --fix]");
    process.exit(2);
  }
  return {
    year: Number(year),
    dir: resolve(process.env.INIT_CWD ?? process.cwd(), dir),
    course: String(opt.course ?? "specialist"),
    model: String(opt.model ?? "gemini-3.8-flash"),
    attempts: Number(opt.attempts ?? 3),
    force: opt.force === true,
    fix: opt.fix === true,
  };
}

interface SkillInfo { id: string; name: string; section: string; unit: number }

/** The course's skills, from its curriculum files, for the prompt and the checks. */
function loadSkills(course: string): { prefix: string; skills: SkillInfo[] } {
  const dir = join(contentDir, "curriculum", course);
  const manifest = parseYaml(readFileSync(join(dir, "course.yaml"), "utf8")) as { skillIdPrefix: string };
  const skills: SkillInfo[] = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".yaml") && f !== "course.yaml").sort()) {
    const v = parseYaml(readFileSync(join(dir, f), "utf8")) as { units?: { number: number; sections: { name: string; skills: { id: string; name: string }[] }[] }[] };
    for (const u of v.units ?? []) for (const s of u.sections) for (const k of s.skills) skills.push({ id: k.id, name: k.name, section: s.name, unit: u.number });
  }
  return { prefix: manifest.skillIdPrefix, skills };
}

/** The diagram format, from the spec, so the prompt never drifts from what the renderer takes. */
function diagramDocs(): string {
  const spec = readFileSync(join(root, "docs/SPEC.md"), "utf8");
  const from = spec.indexOf("### 9.4 Diagrams");
  return from < 0 ? "" : spec.slice(from, spec.indexOf("\n### ", from + 10));
}

export function prompt(o: { year: number; section: "one" | "two"; first: number; skills: SkillInfo[]; example: string; format: string; diagram: string }) {
  const calc = o.section === "one" ? "Calculator-free" : "Calculator-assumed";
  const skillList = o.skills.map((k) => `${k.id}: ${k.name} (Unit ${k.unit}, ${k.section})`).join("\n");
  return `You are transcribing Section ${o.section === "one" ? "One" : "Two"} (${calc}) of the ${o.year} WACE Mathematics Specialist ATAR exam into YAML for a revision site.

The first PDF is SCSA's marking key for this section: transcribe every question, part, solution and point allocation from it.
The second PDF is the question paper: use it for the cover (reading and working minutes, the section's points and its % of the exam), for diagrams, tables and any wording the key leaves out. Where they differ, follow the paper for the question and the key for the solution.

Output exactly one YAML mapping for this section, in one \`\`\`yaml fence, and nothing else. Its shape is the Section schema below; questions are numbered from ${o.first}.

## Schema (zod)
\`\`\`ts
${o.format}
\`\`\`

## Rules
- Section: id "${o.section}", name "Section ${o.section === "one" ? "One" : "Two"}: ${calc}", calculator ${o.section === "two"}, weight and points from the cover.
- A question with no parts has one part with id "" and an empty prompt; its text goes in the stem. Several parts: ids a, b, c, or a.i, a.ii for subparts, as on the paper. A part with subparts is never a part on its own: its lead-in text goes at the start of each subpart's prompt, or in the stem.
- Points per part come from the key and must add up to the question's points, and the questions to the section's points.
- difficulty: one of trivial (one step or recall, e.g. reading a value off a graph), easy (a routine procedure), medium (several standard steps, or choosing the method), hard (non-routine: linking ideas or long working), discriminator (the parts that separate the top students: an unfamiliar idea, a subtle proof or justification). Rate the part for a well-prepared Year 12 Specialist student.
- skills: every skill the part tests, from the list below (at least one, ids exactly as listed). Prefer the most specific skill; add a Year 11 skill only when the part really needs it.
- key: SCSA's solution in Markdown with $…$ and $$…$$ LaTeX, then a line "**Points**" and the point allocation as a list, one "- ✔ …" item per criterion, worded as the key states it. A criterion the key marks with a double tick (✓✓, worth 2 points) is one "- ✔✔ …" item. Never split, merge or invent criteria to make the count match the points (a key may say "any two of the following"). An alternative solution in the key goes under "**Alternative solution**" with its own ✔ list. Break long working into $$\\begin{aligned}…\\end{aligned}$$ lines.
- Recheck every final answer in the key. Only where the key is clearly wrong (a wrong number, sign, rounding or set), keep the key as printed and add keyNote: a short Markdown correction, e.g. "$e^3 = 20.0855…$, so $1 \\le x \\le 20.09$." Never add a keyNote for style or method.
- LaTeX: \\operatorname{cis}, \\operatorname{Arg}, \\mathbf{a} for vectors, \\text{…} for words inside maths. Write money as \\$52. Never put ordinary words inside $…$.
- Diagrams: redraw every figure, graph, Argand diagram and 3D sketch as a \`\`\`diagram block (format below), with alt text. Give blank axes and grids a student draws on too (a grid with only axes needs one element, e.g. { type: point, at: [0, 0], dot: false }). Tables become Markdown tables.
- Wording: keep SCSA's wording, spelling and hyphenation exactly as printed (metres, centre, modelled, anticlockwise, anti-differentiates, co-ordinate). Don't change it to American spelling or tidy it. This is for SCSA's text only: diagram format keys stay as documented (center:, color:).
- YAML: use | block scalars for every stem, prompt, key and keyNote; quote strings that contain ": " or start with a special character.

## Skills
${skillList}

## Diagram format
${o.diagram}

## Example: Section ${o.section === "one" ? "One" : "Two"} of the 2025 exam, transcribed the same way
\`\`\`yaml
${o.example}
\`\`\`
`;
}

interface Msg { role: "user" | "assistant"; content: string | object[] }

async function ask(model: string, messages: Msg[]): Promise<string> {
  const key = process.env.GEMINI_API_KEY ?? "supplied-by-proxy";
  for (let wait = 20; ; wait *= 2) {
    // Streamed, with the model's thought summaries, so data keeps flowing while it thinks: a long silent
    // request is dropped upstream. A dropped connection is retried like an overloaded model.
    const res = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 65536,
        stream: true,
        stream_options: { include_usage: true },
        extra_body: { google: { thinking_config: { include_thoughts: true, thinking_level: "high" } } },
      }),
    }).catch((e: Error) => ({ status: 0, ok: false, text: async () => e.message }) as unknown as Response);
    const reply = res.ok ? await readStream(res).catch(() => null) : null;
    if (reply === null && (res.ok || res.status === 0 || res.status === 429 || res.status >= 500) && wait <= 640) {
      console.error(`  ${res.ok ? "stream cut off" : res.status || "connection lost"}, retrying in ${wait}s`);
      await new Promise((r) => setTimeout(r, wait * 1000));
      continue;
    }
    if (reply === null) throw new Error(`Gemini ${res.status}: ${(await res.text().catch(() => "")).slice(0, 500)}`);
    return reply;
  }
}

/** The answer in a streamed reply, without the <thought> summaries. Throws if the stream ends early. */
export async function readStream(res: { body: ReadableStream<Uint8Array> | null }): Promise<string> {
  let text = "", buf = "", usage: { prompt_tokens?: number; completion_tokens?: number } | undefined, finish = "", done = false;
  const decoder = new TextDecoder();
  for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
    buf += decoder.decode(chunk, { stream: true });
    let nl;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (data === "[DONE]") { done = true; continue; }
      const j = JSON.parse(data) as { choices?: { delta?: { content?: string }; finish_reason?: string }[]; usage?: typeof usage };
      text += j.choices?.[0]?.delta?.content ?? "";
      finish = j.choices?.[0]?.finish_reason ?? finish;
      usage = j.usage ?? usage;
    }
  }
  if (!done) throw new Error("stream ended early");
  console.error(`  ${usage?.prompt_tokens ?? "?"} in, ${usage?.completion_tokens ?? "?"} out, ${finish || "stop"}`);
  return text.replace(/<thought>[\s\S]*?<\/thought>/g, "").trim();
}

/** The YAML inside the reply's fence (or the whole reply, if it has none). */
export const fenced = (reply: string) => (reply.match(/```ya?ml\s*\n([\s\S]*?)\n```/)?.[1] ?? reply).trim();

/** The section in a reply, or why it can't be used. */
export function readSection(reply: string, id: "one" | "two", first: number, ctx: PastPaperContext): { section?: Section; errors: string[] } {
  let raw: unknown;
  try {
    raw = parseYaml(fenced(reply));
  } catch (e) {
    return { errors: [`the YAML doesn't parse: ${(e as Error).message.split("\n")[0]}`] };
  }
  const parsed = SectionSchema.safeParse(raw);
  if (!parsed.success) return { errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`) };
  const errors = checkSection(parsed.data, first, ctx);
  if (parsed.data.id !== id) errors.unshift(`id should be ${id}`);
  return { section: parsed.data, errors };
}

const pdf = (path: string) => ({ type: "image_url", image_url: { url: `data:application/pdf;base64,${readFileSync(path).toString("base64")}` } });

async function main() {
  const o = args();
  const out = join(contentDir, "past-papers", o.course, `${o.year}.yaml`);
  // --fix starts from the last draft (in the repo, or the one left in <pdf-dir>) and redoes only sections that fail the checks.
  const partial = join(o.dir, `${o.year}.yaml`);
  const previous = o.fix ? [out, partial].filter((f) => existsSync(f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0] : undefined;
  if (o.fix && !previous) throw new Error(`no draft of ${o.year} to fix`);
  if (existsSync(out) && !o.force && !o.fix) {
    console.error(`${out} exists; pass --fix to repair it or --force to redraft it`);
    process.exit(1);
  }
  const old = previous ? (parseYaml(readFileSync(previous, "utf8")) as { sections?: unknown[] }).sections : undefined;
  const { prefix, skills } = loadSkills(o.course);
  const ctx: PastPaperContext = { courseId: o.course, skillIdPrefix: prefix, skills: new Set(skills.map((k) => k.id)) };
  const exampleText = readFileSync(join(contentDir, "past-papers", o.course, "2025.yaml"), "utf8");
  const format = readFileSync(join(root, "packages/content/src/past-paper-format.ts"), "utf8");
  const formatSchema = format.slice(format.indexOf("/** Whole points"), format.indexOf("export type PastPaperT"));
  const diagram = diagramDocs();

  const sections: Section[] = [];
  const failed: string[] = [];
  let first = 1;
  for (const [i, id] of (["one", "two"] as const).entries()) {
    const tag = id === "one" ? "cf" : "ca";
    const files = [join(o.dir, `${o.year}-${tag}-key.pdf`), join(o.dir, `${o.year}-${tag}.pdf`)];
    for (const f of files) if (!existsSync(f)) throw new Error(`missing ${f}`);
    // The example is the 2025 section of the same kind, cut from the file so its formatting is kept.
    const lines = exampleText.split("\n");
    const starts = lines.flatMap((l, n) => (/^  - id: (one|two)$/.test(l) ? [n] : []));
    const exampleSection = lines.slice(starts[i], i === 0 ? starts[1] : undefined).map((l) => l.slice(4)).join("\n").replace(/^- /, "");
    const messages: Msg[] = [
      { role: "user", content: [{ type: "text", text: prompt({ year: o.year, section: id, first, skills, example: exampleSection, format: formatSchema, diagram }) }, ...files.map(pdf)] },
    ];
    let best: { section?: Section; errors: string[]; reply: string } = { errors: ["no reply"], reply: "" };
    const kept = old?.[i] ? "```yaml\n" + stringifyYaml(old[i], { lineWidth: 0 }) + "```" : undefined;
    for (let attempt = 1; attempt <= o.attempts + (kept ? 1 : 0); attempt++) {
      const reply = attempt === 1 && kept ? kept : (console.error(`${o.year} section ${id}, attempt ${attempt}`), await ask(o.model, messages));
      const r = readSection(reply, id, first, ctx);
      if (!best.section || (r.section && r.errors.length <= best.errors.length)) best = { ...r, reply };
      if (r.section && !r.errors.length) break;
      console.error(r.errors.map((e) => `  ${e}`).join("\n"));
      messages.push(
        { role: "assistant", content: reply },
        { role: "user", content: `The build rejected it:\n${r.errors.map((e) => `- ${e}`).join("\n")}\n\nFix these against the PDFs and send the whole section again, in one \`\`\`yaml fence.` },
      );
    }
    if (!best.section) {
      writeFileSync(join(o.dir, `${o.year}-${id}.rejected.yaml`), best.reply);
      throw new Error(`section ${id} never parsed; the last reply is in ${o.dir}`);
    }
    failed.push(...best.errors.map((e) => `section ${id}: ${e}`));
    sections.push(best.section);
    first = (best.section.questions.at(-1)?.number ?? first - 1) + 1;
    // Progress so far, so a crash in a later section loses nothing: --fix picks up from here.
    writeFileSync(partial, sectionsYaml({ id: `${prefix}.exam.${o.year}`, year: o.year, source: SOURCE, sections } as PastPaperT));
  }

  const paper: PastPaperT = { id: `${prefix}.exam.${o.year}`, year: o.year, source: SOURCE, sections };
  const errors = [...failed, ...checkPaper(paper, `${o.year}.yaml`, ctx).filter((e) => !failed.some((f) => f.endsWith(e)))];
  const body = sectionsYaml(paper);
  // What's written must read back as the same paper.
  const back = PastPaper.safeParse(parseYaml(body));
  if (!back.success || JSON.stringify(trimmed(back.data)) !== JSON.stringify(trimmed(paper))) errors.push("the written YAML doesn't read back as the same paper");
  const header = `# ${o.year} WACE Mathematics Specialist ATAR exam, transcribed from SCSA's marking key (SPEC §8.7).\n# Drafted by ${o.model} with pnpm past-paper-draft; check it against the paper before relying on it.\n`;
  if (errors.length) {
    const at = join(o.dir, `${o.year}.yaml`);
    writeFileSync(at, header + body);
    console.error(`${errors.length} problems left, so the draft went to ${at}:\n${errors.map((e) => `  ${e}`).join("\n")}`);
    process.exit(1);
  }
  writeFileSync(out, header + body);
  console.error(`wrote ${out}`);
}

/** Texts without trailing whitespace, for the read-back comparison. */
const trimmed = (p: PastPaperT) => JSON.parse(JSON.stringify(p), (_k, v) => (typeof v === "string" ? v.replace(/\s+$/, "") : v));

/** The paper as YAML in the 2025 file's layout: block scalars for every text. */
export function sectionsYaml(p: PastPaperT): string {
  const str = (s: string) => JSON.stringify(s);
  // A block scalar can't start with a space or carry trailing spaces; those texts are written as JSON strings.
  const block = (pad: string, key: string, text: string) =>
    !text ? "" : /^\s|[ \t]\n|\t/.test(text) ? `${pad}${key}: ${str(text)}\n`
      : `${pad}${key}: |\n${text.replace(/\s+$/, "").split("\n").map((l) => (l ? `${pad}  ${l}` : "")).join("\n")}\n`;
  let y = `id: ${p.id}\nyear: ${p.year}\nsource: ${p.source}\nsections:\n`;
  for (const s of p.sections) {
    y += `  - id: ${s.id}\n    name: ${str(s.name)}\n    calculator: ${s.calculator}\n    readingMinutes: ${s.readingMinutes}\n    workingMinutes: ${s.workingMinutes}\n    weight: ${s.weight}\n    points: ${s.points}\n    questions:\n`;
    for (const q of s.questions) {
      y += `      - number: ${q.number}\n        points: ${q.points}\n${block("        ", "stem", q.stem)}        parts:\n`;
      for (const x of q.parts) {
        y += `          - id: ${x.id || '""'}\n${block("            ", "prompt", x.prompt)}            points: ${x.points}\n            difficulty: ${x.difficulty}\n            skills: [${x.skills.join(", ")}]\n`;
        y += block("            ", "key", x.key) + (x.keyNote ? block("            ", "keyNote", x.keyNote) : "");
      }
    }
  }
  return y;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
