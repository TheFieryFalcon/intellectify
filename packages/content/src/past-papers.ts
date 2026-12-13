/**
 * Past papers (SPEC §8.7): SCSA's ATAR exams, transcribed with their marking keys and tagged by skill.
 * One file per course and year: content/past-papers/<course>/<year>.yaml.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { mapDiagrams } from "./diagram.js";
import { diagramErrors } from "./diagram-check.js";

/** Whole points, or halves where SCSA's key gives them. */
const points = z.number().positive().refine((n) => Number.isInteger(n * 2), "points must be whole or halves");

const Part = z.object({
  /** "" for a question without parts; else a, b, b.i, b.ii as on the paper. */
  id: z.string().regex(/^([a-z](\.(i|ii|iii|iv|v|vi|vii|viii))?)?$/, "part ids look like a, b or b.ii"),
  /** The part's own wording (Markdown and KaTeX, diagrams as fenced blocks). Empty for a question without parts. */
  prompt: z.string().default(""),
  points,
  /** Every skill the part tests. */
  skills: z.array(z.string().min(1)).min(1),
  /** SCSA's solution and point allocation, transcribed. */
  key: z.string().min(1),
  /** Where the key's answer is wrong: the correction, shown with the key. */
  keyNote: z.string().min(1).optional(),
});

const Question = z.object({
  number: z.number().int().positive(),
  points,
  /** The question's opening text, before its parts. */
  stem: z.string().default(""),
  parts: z.array(Part).min(1),
});

const Section = z.object({
  id: z.enum(["one", "two"]),
  name: z.string().min(1),
  calculator: z.boolean(),
  readingMinutes: z.number().int().positive(),
  workingMinutes: z.number().int().positive(),
  /** % of the exam, from the cover. */
  weight: z.number().positive(),
  /** The section's points, from the cover. */
  points,
  questions: z.array(Question).min(1),
});

export const PastPaper = z.object({
  id: z.string().min(1),
  year: z.number().int().min(2020),
  /** SCSA's page with the paper and its marking key. */
  source: z.string().url(),
  sections: z.array(Section).length(2),
});
export type PastPaperT = z.infer<typeof PastPaper>;

/** One part as listed per skill and on the index: where it is, and its points. */
export interface PastPartRef {
  year: number;
  question: number;
  part: string;
  section: "one" | "two";
  calculator: boolean;
  points: number;
}

export interface PastPapersIndex {
  papers: { year: number; sections: { id: "one" | "two"; name: string; calculator: boolean; points: number; weight: number }[]; parts: number }[];
  /** Every part tagged with each skill, newest paper first. */
  bySkill: Record<string, PastPartRef[]>;
}

/** "12(b)(ii)" for question 12, part b.ii. */
export const partLabel = (question: number, part: string) => `${question}${part ? part.split(".").map((p) => `(${p})`).join("") : ""}`;
/** The anchor on the paper's page: q12b, q12bii. */
export const partAnchor = (question: number, part: string) => `q${question}${part.replace(".", "")}`;

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const ORDER = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];
const partKey = (id: string) => {
  const [letter = "", roman = ""] = id.split(".");
  return (letter ? letter.charCodeAt(0) - 96 : 0) * 100 + ORDER.indexOf(roman);
};

export interface PastPaperContext {
  courseId: string;
  skillIdPrefix: string;
  skills: Set<string>;
}

/** Load, check and index a course's papers. Problems go to `errors`; nothing throws on bad content. */
export function loadPastPapers(contentDir: string, ctx: PastPaperContext, errors: string[]): { papers: PastPaperT[]; index: PastPapersIndex } {
  const dir = join(contentDir, "past-papers", ctx.courseId);
  const papers: PastPaperT[] = [];
  if (existsSync(dir)) {
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".yaml")).sort()) {
      const where = `past-papers/${ctx.courseId}/${file}`;
      const parsed = PastPaper.safeParse(parseYaml(readFileSync(join(dir, file), "utf8")));
      if (!parsed.success) {
        errors.push(`${where}: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
        continue;
      }
      const p = parsed.data;
      errors.push(...checkPaper(p, file, ctx).map((e) => `${where}: ${e}`));
      papers.push(p);
    }
  }
  papers.sort((a, b) => b.year - a.year);
  const bySkill: Record<string, PastPartRef[]> = {};
  for (const p of papers)
    for (const s of p.sections)
      for (const q of s.questions)
        for (const part of q.parts)
          for (const skill of part.skills) (bySkill[skill] ??= []).push({ year: p.year, question: q.number, part: part.id, section: s.id, calculator: s.calculator, points: part.points });
  return {
    papers,
    index: {
      papers: papers.map((p) => ({
        year: p.year,
        sections: p.sections.map((s) => ({ id: s.id, name: s.name, calculator: s.calculator, points: s.points, weight: s.weight })),
        parts: sum(p.sections.map((s) => sum(s.questions.map((q) => q.parts.length)))),
      })),
      bySkill,
    },
  };
}

/** The build checks for one paper (SPEC §8.7). */
export function checkPaper(p: PastPaperT, file: string, ctx: PastPaperContext): string[] {
  const errors: string[] = [];
  if (file !== `${p.year}.yaml`) errors.push(`file name should be ${p.year}.yaml`);
  if (p.id !== `${ctx.skillIdPrefix}.exam.${p.year}`) errors.push(`id should be ${ctx.skillIdPrefix}.exam.${p.year}`);
  if (p.sections[0]!.id !== "one" || p.sections[1]!.id !== "two") errors.push("sections should be one, then two");
  if (sum(p.sections.map((s) => s.weight)) !== 100) errors.push("section weights should add up to 100");
  let last = 0;
  for (const s of p.sections) {
    const total = sum(s.questions.map((q) => q.points));
    if (total !== s.points) errors.push(`section ${s.id}: questions add up to ${total}, the cover says ${s.points}`);
    for (const q of s.questions) {
      const at = `question ${q.number}`;
      if (q.number !== last + 1) errors.push(`${at}: expected question ${last + 1}`);
      last = q.number;
      const parts = sum(q.parts.map((x) => x.points));
      if (parts !== q.points) errors.push(`${at}: parts add up to ${parts}, the question says ${q.points}`);
      if (q.parts.length > 1 && q.parts.some((x) => !x.id)) errors.push(`${at}: every part needs an id when there are several`);
      const ids = q.parts.map((x) => x.id);
      if (new Set(ids).size !== ids.length) errors.push(`${at}: repeated part ids`);
      if (ids.some((id, i) => i > 0 && partKey(id) <= partKey(ids[i - 1]!))) errors.push(`${at}: parts out of order (${ids.join(", ")})`);
      const texts: [string, string][] = [["stem", q.stem]];
      for (const x of q.parts) {
        const pat = `${at}${x.id ? ` (${x.id})` : ""}`;
        for (const k of x.skills) if (!ctx.skills.has(k)) errors.push(`${pat}: unknown skill ${k}`);
        if (new Set(x.skills).size !== x.skills.length) errors.push(`${pat}: repeated skill`);
        texts.push([`${pat} prompt`, x.prompt], [`${pat} key`, x.key], [`${pat} key note`, x.keyNote ?? ""]);
      }
      for (const [what, md] of texts) {
        for (const e of diagramErrors(md)) errors.push(`${what}: ${e}`);
        mapDiagrams(md, (d) => (d.alt ? "" : (errors.push(`${what}: a diagram has no alt text`), "")), () => "");
      }
    }
  }
  return errors;
}
