/**
 * Past papers (SPEC §8.7): SCSA's ATAR exams, transcribed with their marking keys and tagged by skill.
 * One file per course and year: content/past-papers/<course>/<year>.yaml. The format is in past-paper-format.ts.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { PastPaper, type PastPapersIndex, type PastPaperT, type PastPartRef } from "./past-paper-format.js";

type SectionT = PastPaperT["sections"][number];
import { mapDiagrams } from "./diagram.js";
import { diagramErrors } from "./diagram-check.js";
import { mathTextErrors } from "./text-check.js";

export * from "./past-paper-format.js";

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
  const bySkill = pastPartsBySkill(papers);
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

/**
 * Each skill's tagged parts, in one descending order (SPEC §8.7): newest year first, and within a paper the last
 * question and part first (2020 Question 19(b), 19(a), …, 1(a), then 2019). Papers are walked back to front, since a
 * paper's sections, questions and parts are stored in paper order.
 */
export function pastPartsBySkill(papers: PastPaperT[]): Record<string, PastPartRef[]> {
  const bySkill: Record<string, PastPartRef[]> = {};
  for (const p of [...papers].sort((a, b) => b.year - a.year))
    for (const s of [...p.sections].reverse())
      for (const q of [...s.questions].reverse())
        for (const part of [...q.parts].reverse())
          for (const skill of part.skills) (bySkill[skill] ??= []).push({ year: p.year, question: q.number, part: part.id, section: s.id, calculator: s.calculator, points: part.points, difficulty: part.difficulty });
  return bySkill;
}

/** The build checks for one paper (SPEC §8.7). */
export function checkPaper(p: PastPaperT, file: string, ctx: PastPaperContext): string[] {
  const errors: string[] = [];
  if (file !== `${p.year}.yaml`) errors.push(`file name should be ${p.year}.yaml`);
  if (p.id !== `${ctx.skillIdPrefix}.exam.${p.year}`) errors.push(`id should be ${ctx.skillIdPrefix}.exam.${p.year}`);
  if (p.sections[0]!.id !== "one" || p.sections[1]!.id !== "two") errors.push("sections should be one, then two");
  if (sum(p.sections.map((s) => s.weight)) !== 100) errors.push("section weights should add up to 100");
  let next = 1;
  for (const s of p.sections) {
    errors.push(...checkSection(s, next, ctx));
    next = (s.questions.at(-1)?.number ?? next - 1) + 1;
  }
  return errors;
}

/** One section's checks; its questions are numbered on from `first` (SPEC §8.7). */
export function checkSection(s: SectionT, first: number, ctx: PastPaperContext): string[] {
  const errors: string[] = [];
  const total = sum(s.questions.map((q) => q.points));
  if (total !== s.points) errors.push(`section ${s.id}: questions add up to ${total}, the cover says ${s.points}`);
  let last = first - 1;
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
    const texts: [string, string][] = [[`${at} stem`, q.stem]];
    for (const x of q.parts) {
      const pat = `${at}${x.id ? ` (${x.id})` : ""}`;
      for (const k of x.skills) if (!ctx.skills.has(k)) errors.push(`${pat}: unknown skill ${k}`);
      if (new Set(x.skills).size !== x.skills.length) errors.push(`${pat}: repeated skill`);
      texts.push([`${pat} prompt`, x.prompt], [`${pat} key`, x.key], [`${pat} key note`, x.keyNote ?? ""]);
    }
    for (const [what, md] of texts) {
      // No spelling check: a past paper keeps SCSA's own (Australian) spelling.
      for (const e of [...diagramErrors(md), ...mathTextErrors(md)]) errors.push(`${what}: ${e}`);
      mapDiagrams(md, (d) => (d.alt ? "" : (errors.push(`${what}: a diagram has no alt text`), "")), () => "");
    }
  }
  return errors;
}
