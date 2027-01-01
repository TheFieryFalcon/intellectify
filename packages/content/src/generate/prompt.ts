/**
 * Prompts for batch question generation (docs/SPEC.md §11.5).
 *
 * The system prompt is the same for every request in a batch, so it is cached: the authoring rules are read from
 * the files that define them (SPEC.md sections, the question schema, the SymPy helpers, the word lists) so the
 * prompt never drifts from what the build checks. Per-skill context goes in the user message.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { BuildResult } from "../build.js";
import type { QuestionT } from "../schema.js";
import { isWritten, tierBand, type Job, type SkillPlace } from "./plan.js";

/** SPEC.md sections the author needs, by heading. Each runs to the next heading at its level or above. */
export const SPEC_SECTIONS = [
  "### 3.2 Skill sizes",
  "## 4. Difficulty",
  "### 5.6 Response skills",
  "### 7.1 Formats",
  "## 9. Answer checking",
  "### 11.1 Question files",
  "### 11.2 Verification",
];

/** One SPEC.md section, from its heading to the next heading of the same or a higher level. */
export function specSection(spec: string, heading: string): string {
  const lines = spec.split("\n");
  const start = lines.findIndex((l) => l.startsWith(heading));
  if (start < 0) throw new Error(`SPEC.md has no section "${heading}"`);
  const level = /^#+/.exec(heading)![0].length;
  let end = start + 1;
  while (end < lines.length && !(/^#+ /.test(lines[end]!) && /^#+/.exec(lines[end]!)![0].length <= level)) end++;
  return lines.slice(start, end).join("\n").trim();
}

/** A question file split into each top-level question's own text, comments between questions dropped. */
export function rawQuestions(text: string): { id: string; text: string }[] {
  const lines = text.split("\n");
  const starts = lines.flatMap((l, i) => (l.startsWith("- id: ") ? [i] : []));
  return starts.map((s, k) => {
    const chunk = lines.slice(s, starts[k + 1] ?? lines.length);
    while (chunk.length && (/^\s*(#.*)?$/.test(chunk[chunk.length - 1]!))) chunk.pop();
    return { id: chunk[0]!.slice("- id: ".length).trim(), text: chunk.join("\n") };
  });
}

export interface QuestionFile {
  path: string;
  questions: { id: string; text: string }[];
}

/**
 * House-style examples for the system prompt: the first practice question showing each feature, in file order,
 * so the choice (and the cached prompt) only changes when the content does.
 */
export function pickExamples(files: QuestionFile[], byId: Map<string, QuestionT>): string[] {
  const features: ((q: QuestionT) => boolean)[] = [
    (q) => Boolean(q.variants?.length && q.verify),
    (q) => Boolean(q.words),
    (q) => q.stem.includes("```diagram"),
    (q) => isWritten(q),
    (q) => q.parts.some((p) => p.answer?.type === "mcq"),
    (q) => q.parts.some((p) => p.answer?.type === "expression"),
    (q) => q.parts.some((p) => p.answer?.type === "vector"),
    (q) => q.parts.length > 1,
  ];
  const chosen: string[] = [];
  const seen = new Set<string>();
  for (const has of features) {
    outer: for (const f of files) {
      for (const raw of f.questions) {
        const q = byId.get(raw.id);
        if (!q || q.pool !== "practice" || seen.has(raw.id) || !has(q)) continue;
        seen.add(raw.id);
        chosen.push(raw.text);
        break outer;
      }
    }
  }
  return chosen;
}

export function systemPrompt(root: string, examples: string[]): string {
  const read = (p: string) => readFileSync(join(root, p), "utf8");
  const spec = read("docs/SPEC.md");
  const schema = read("packages/content/src/schema.ts");
  const questionSchema = schema.slice(schema.indexOf("/* ───────────────────────── Questions"), schema.indexOf("/** content/words.yaml"));
  const verifyDoc = /"""([\s\S]*?)"""/.exec(read("scripts/verify_questions.py"))?.[1]?.trim() ?? "";

  return `You write practice questions for Intellectify, a mastery-based practice site for the WA Mathematics Specialist ATAR course (Years 11 and 12). Students are 15–18. Every question you write is checked by a content build and by SymPy before a person reviews it, so it must follow the rules below exactly.

# How to answer

Reply with exactly one fenced \`\`\`yaml block holding a YAML list of the new questions, and nothing else.

- Each question is one list item in the same format as the examples and the schema below. Use \`|\` block scalars for \`stem\`, \`solution\` and \`verify\`.
- \`id\`: starts with the skill ID and a dot, then a short kebab-case name that no existing question of the skill uses.
- \`title\`: title case, says what the problem is about, no placeholders, unique in the course (a different wording from every existing title listed).
- \`skills.primary\` is the skill you are given. Use \`secondary\` only for a genuinely cross-skill question at Tier 4–5, naming suggested-first skills you are given, and then tag \`synthesis\`.
- \`subsection\`: exactly one of the skill's subsections, spelled as given.
- \`rating\`: set by the rating criteria below, judging the question you wrote, not the tier you were asked for. Aim each question at the requested band; if it rates below it, make the question harder, and if you can't, keep the lower rating. Never round a rating up into the band. When unsure between two ratings, choose the lower.
- \`ratingNote\`: for every question, one line naming its hardest step and the calibration anchor it is closest to, with that anchor's rating. It becomes a comment for the reviewer.
- Leave out \`status\`, \`version\` and \`pool\` (new questions are practice questions).
- Auto-marked questions: every computed answer needs \`verify\` code that recomputes it from scratch with SymPy (never by returning the key you typed), for every variant. Numeric questions normally come with 3–12 pre-generated variants whose numbers give clean answers; templates fill \`{{name}}\` from a variant.
- Numeric answers to a measured quantity (a length, time, speed, angle in degrees) set \`unit\` (\`m\`, \`cm\`, \`h\`, \`km/h\`, \`°\`), and the student must write it. Rounding follows WACE: exact decimals as they are, otherwise 2 places by default; set \`rounding: probability\` (4 places), \`regression\` (3) or \`money\` (always exactly 2), or \`places: n\` when the question names its own, with the exact value as the key (never a hand-rounded one). Use \`form: [exact]\` only when the question asks for an exact value.
- Written questions: every part has a \`rubric\` instead of an \`answer\`; criteria name response-skill dimensions, and each dimension is in \`responseSkills\`. No \`verify\` is needed when nothing is computed.
- Work each answer out yourself before writing it down, and make the solution a complete worked solution a student can follow.
- Use only terms the student has been taught (the glossary you are given and ordinary language); describe anything else in plain words without naming it.
- The app shuffles the options of a choice question, so a solution never points at one by its letter or place ("option b", "the first statement"): name what the option says.
- No new problem may repeat an existing one in different words.
- Use WA terminology, as the SCSA syllabus and WA textbooks and exams use it: gradient, not slope; auxiliary angle method, not harmonic form; dilation, not stretch; angle at the center and at the circumference, not central or inscribed angle; stationary point, not critical point; oblique asymptote, not slant; Cartesian form, not rectangular form; $\\sin^{-1} x$, not arcsin; sine and cosine rules, not law of sines; brackets, not parentheses; trapezium, not trapezoid. American spelling still applies to ordinary words.

# Rules from the specification

${SPEC_SECTIONS.map((h) => specSection(spec, h)).join("\n\n")}

# Rating criteria (docs/rating-criteria.md)

${read("docs/rating-criteria.md").trim()}

# Question schema (Zod, packages/content/src/schema.ts)

\`\`\`ts
${questionSchema.trim()}
\`\`\`

# SymPy verify code (scripts/verify_questions.py)

${verifyDoc}

Every SymPy name is available bare (\`binomial\`, \`sqrt\`, \`Matrix\`, \`symbols\`, \`solve\`, \`pi\`, …), as are these geometry helpers (scripts/verify_geometry.py):

\`\`\`python
${read("scripts/verify_geometry.py").trim()}
\`\`\`

# Response skills (content/response-skills.yaml)

\`\`\`yaml
${read("content/response-skills.yaml").trim()}
\`\`\`

# Word lists (content/words.yaml)

\`\`\`yaml
${read("content/words.yaml").trim()}
\`\`\`

# Examples from the course

\`\`\`yaml
${examples.join("\n\n")}
\`\`\``;
}

export interface SkillContext {
  place: SkillPlace;
  courseName: string;
  /** Existing questions whose primary skill this is, in every pool. */
  existing: QuestionT[];
  /** The same questions' text in their files, for house-style examples. */
  rawById: Map<string, string>;
  /** Suggested-first skills, with names. */
  prereqs: { id: string; name: string }[];
  /** Glossary terms taught up to and including this skill. */
  taughtTerms: string[];
  tutorial: string | null;
}

/** Context for one skill from the built content. */
export function skillContext(
  place: SkillPlace,
  bundle: BuildResult["bundles"][number],
  byId: Map<string, QuestionT>,
  rawById: Map<string, string>,
  order: string[],
  names: Map<string, string>,
): SkillContext {
  const upTo = new Set(order.slice(0, order.indexOf(place.skill.id) + 1));
  const tutorial = bundle.tutorials.find((t) => t.skill === place.skill.id);
  return {
    place,
    courseName: bundle.course.name,
    existing: [...byId.values()].filter((q) => q.skills.primary === place.skill.id),
    rawById,
    prereqs: place.skill.prereqs.map((id) => ({ id, name: names.get(id) ?? id })),
    taughtTerms: bundle.tutorials.filter((t) => upTo.has(t.skill)).flatMap((t) => t.terms.map((x) => x.term)),
    tutorial: tutorial?.markdown ?? null,
  };
}

/** Existing questions of the skill closest to the middle of the requested band, for house style. */
function styleExamples(ctx: SkillContext, job: Job, n = 2): string[] {
  const [lo, hi] = tierBand(job.tier);
  const mid = (lo + hi) / 2;
  const wantWritten = job.written > 0 && job.written >= job.count / 2;
  return [...ctx.existing]
    .filter((q) => ctx.rawById.has(q.id))
    .sort((a, b) => Number(isWritten(b) === wantWritten) - Number(isWritten(a) === wantWritten) || Math.abs(a.rating - mid) - Math.abs(b.rating - mid))
    .slice(0, n)
    .map((q) => ctx.rawById.get(q.id)!);
}

export function userPrompt(ctx: SkillContext, job: Job): string {
  const { place } = ctx;
  const k = place.skill;
  const [lo, hi] = tierBand(job.tier);
  const auto = job.count - job.written;
  const bySub = (n: string) => ctx.existing.filter((q) => q.subsection === n).length;
  const existingList = ctx.existing.length
    ? ctx.existing.map((q) => `- ${q.id} · "${q.title ?? ""}" · ${q.subsection ?? "?"} · ${q.rating} · ${isWritten(q) ? "written" : "auto-marked"}${q.pool !== "practice" ? ` · ${q.pool}` : ""}`).join("\n")
    : "None yet.";
  const examples = styleExamples(ctx, job);
  const kinds = [auto && `${auto} auto-marked`, job.written && `${job.written} written (rubric-marked)`].filter(Boolean).join(" and ");

  return `Write ${job.count} new practice question${job.count === 1 ? "" : "s"} for this skill at Tier ${job.tier} (rating ${lo}–${hi}): ${kinds}.

# Skill

- Course: ${ctx.courseName}, Year ${place.year}, Unit ${place.unit}, section ${place.section.code} ${place.section.name}
- ID: ${k.id}
- Name: ${k.name}
- Summary: ${k.summary}
- Size: ${k.size}
- Syllabus dot points: ${k.dotPoints.join(", ") || "science inquiry skills"}
- Subsections (existing questions in each; favor the emptiest): ${k.subsections.map((n) => `"${n}" (${bySub(n)})`).join(", ") || "none listed"}
- Suggested first: ${ctx.prereqs.map((p) => `${p.id} (${p.name})`).join(", ") || "none"}

# Terms taught so far

${ctx.taughtTerms.join(", ") || "No glossary terms yet; use only ordinary language and the skill's own syllabus words."}

# The skill's tutorial

${ctx.tutorial ?? "No tutorial yet."}

# Existing questions in this skill (id · title · subsection · rating · kind)

${existingList}
${examples.length ? `\n# Existing questions near this tier, for house style\n\n\`\`\`yaml\n${examples.join("\n\n")}\n\`\`\`\n` : ""}`;
}

export interface RequestOptions {
  model: string;
  effort: "low" | "medium" | "high" | "xhigh" | "max";
  maxTokens: number;
  /** Cache the shared system prompt (worth it from two requests up). */
  cache: boolean;
}

export function requestParams(system: string, user: string, o: RequestOptions): Anthropic.Messages.MessageCreateParamsNonStreaming {
  return {
    model: o.model,
    max_tokens: o.maxTokens,
    // Batches can sit queued longer than 5 minutes, so the shared prefix uses the 1-hour cache.
    system: [{ type: "text", text: system, ...(o.cache ? { cache_control: { type: "ephemeral" as const, ttl: "1h" as const } } : {}) }],
    output_config: { effort: o.effort },
    messages: [{ role: "user", content: user }],
  };
}
