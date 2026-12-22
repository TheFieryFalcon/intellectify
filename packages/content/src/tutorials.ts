import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { diagramErrors } from "./diagram-check.js";
import { mathTextErrors, spellingErrors } from "./text-check.js";

/**
 * Tutorials (docs/SPEC.md §3.1): one Markdown file per skill at
 * content/tutorials/<course>/<skillId>.md, with YAML front matter.
 */
export const TutorialFront = z.object({
  skill: z.string(),
  status: z.enum(["draft", "reviewed"]).default("draft"),
  /** Glossary terms this tutorial defines (each defined exactly once per course). */
  terms: z.array(z.object({ term: z.string().min(1), definition: z.string().min(1) })).default([]),
});

export interface Tutorial {
  skill: string;
  status: "draft" | "reviewed";
  terms: { term: string; definition: string }[];
  markdown: string;
  proseWords: number;
  examples: number;
}

const REQUIRED_HEADINGS = ["## Key ideas", "## Method", "## Worked examples"];
/** A sentence about the tutorial itself or what it relies on; the prerequisites row already shows that (SPEC §3.1). */
const PREREQ_SENTENCE = /\b(This tutorial|This (section )?builds on|You (will )?need to know|Before reading this)\b/i;
export const PROSE_WARN = 1000;
export const PROSE_MAX = 1500;

/** Words of explanatory prose: excludes worked examples, display/inline math and headings. */
export function proseWordCount(markdown: string): number {
  const beforeExamples = markdown.split(/^## Worked examples/m)[0] ?? "";
  const after = markdown.split(/^## Watch out/m)[1] ?? "";
  const text = (beforeExamples + "\n" + after)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$]*\$/g, " ")
    .replace(/^#+ .*$/gm, " ")
    .replace(/[*_`>|-]/g, " ");
  return text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;
}

export function loadTutorials(contentDir: string, course: string, skillDotPoints: Map<string, string[]>, errors: string[], warnings: string[]): Map<string, Tutorial> {
  const dir = join(contentDir, "tutorials", course);
  const out = new Map<string, Tutorial>();
  const termOwner = new Map<string, string>();
  if (!existsSync(dir)) {
    warnings.push(`${course}: no tutorials yet`);
    return out;
  }
  for (const name of readdirSync(dir).filter((n) => n.endsWith(".md")).sort()) {
    const raw = readFileSync(join(dir, name), "utf8");
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const where = `tutorials/${course}/${name}`;
    if (!m) {
      errors.push(`${where}: missing front matter`);
      continue;
    }
    const front = TutorialFront.safeParse(parseYaml(m[1]!));
    if (!front.success) {
      errors.push(`${where}: ${front.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
      continue;
    }
    const { skill, status, terms } = front.data;
    const markdown = m[2]!.trim();
    if (`${skill}.md` !== name) errors.push(`${where}: file name should be ${skill}.md`);
    if (!skillDotPoints.has(skill)) errors.push(`${where}: unknown skill ${skill}`);
    for (const h of REQUIRED_HEADINGS) if (!markdown.includes(`\n${h}`) && !markdown.startsWith(h)) errors.push(`${where}: missing heading "${h}"`);
    for (const e of [...diagramErrors(markdown), ...mathTextErrors(markdown), ...spellingErrors(markdown)]) errors.push(`${where}: ${e}`);
    const examples = (markdown.match(/^### Example/gm) ?? []).length;
    if (examples < 1 || examples > 3) errors.push(`${where}: needs 1–3 worked examples ("### Example …"), found ${examples}`);
    // The page shows an idea's bold title as a subheading and folds an example's steps (SPEC §3.1), so both need their shape.
    const ideas = markdown.split(/^## /m).find((s) => s.startsWith("Key ideas")) ?? "";
    if (!/^\*\*[^\n]+?[.:?!]\*\*/m.test(ideas)) errors.push(`${where}: open each idea in Key ideas with a bold title ("**Order matters.** …")`);
    for (const e of markdown.split(/^(?=### )/m).filter((s) => s.startsWith("### Example"))) if (!/^1\. /m.test(e)) errors.push(`${where}: "${e.split("\n")[0]!.slice(4)}" needs numbered steps ("1. …")`);
    const proseWords = proseWordCount(markdown);
    if (proseWords > PROSE_MAX) errors.push(`${where}: ${proseWords} words of prose; the limit is ${PROSE_MAX}`);
    else if (proseWords > PROSE_WARN) warnings.push(`${where}: ${proseWords} words of prose; aim for at most ${PROSE_WARN}`);
    const watchOut = markdown.split(/^## Watch out/m)[1];
    if (watchOut && (watchOut.match(/^- /gm) ?? []).length > 3) errors.push(`${where}: "Watch out" has more than three points`);
    // Metadata (dot points, prerequisites) is rendered from the curriculum, not written in the body (SPEC §3.1, §16.1).
    if (!markdown.startsWith("## Key ideas")) errors.push(`${where}: the body must start at "## Key ideas"; dot points and prerequisites are shown from the curriculum`);
    const prereqLine = PREREQ_SENTENCE.exec(markdown);
    if (prereqLine) errors.push(`${where}: "${prereqLine[0]}…" talks about the tutorial or its prerequisites; the page shows prerequisites from the curriculum`);
    for (const t of terms) {
      const key = t.term.toLowerCase();
      if (termOwner.has(key)) errors.push(`${where}: glossary term "${t.term}" is already defined by ${termOwner.get(key)}`);
      else termOwner.set(key, skill);
    }
    out.set(skill, { skill, status, terms, markdown, proseWords, examples });
  }
  return out;
}
