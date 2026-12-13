/**
 * Worksheets (SPEC §16.5c): a skill's practice questions as one public page to read or print, for students
 * and search engines. Each question is shown as a fixed version (the first variant, the first word of each
 * list) with its parts and options, never its solution or answer.
 */
import { fillServed, pickWords, type WordLists } from "@intellectify/content/template";
import { isRubricMarked } from "@intellectify/content/marking";
import { tierOf } from "@intellectify/engine";
import type { QuestionT } from "./content";
import { sharePath } from "./share";

export interface WorksheetQuestion {
  id: string;
  title: string;
  tier: number;
  calculator: boolean;
  written: boolean;
  subsection: string;
  stem: string;
  parts: { id: string; prompt: string; options: { id: string; text: string }[] }[];
  /** The same problem in the app, numbers and names included (SPEC §16.4c). */
  href: string;
}

/** Practice questions as a worksheet: easiest first, then by title. */
export function worksheetQuestions(course: string, questions: QuestionT[], lists: WordLists): WorksheetQuestion[] {
  return questions
    .filter((q) => (q.pool ?? "practice") === "practice")
    .map((q) => {
      const variant = q.variants?.length ? 0 : null;
      const words = pickWords(q.words, lists, () => 0);
      const shown = fillServed(q, variant, words, lists);
      return {
        id: q.id,
        title: q.title ?? q.id,
        tier: tierOf(q.rating),
        rating: q.rating,
        calculator: !!q.requiresCalculator,
        written: isRubricMarked(q),
        subsection: q.subsection ?? "",
        stem: shown.stem,
        parts: shown.parts.map((p) => ({ id: p.id, prompt: p.prompt ?? "", options: p.options ?? [] })),
        href: sharePath(course, q, variant, words),
      };
    })
    .sort((a, b) => a.rating - b.rating || a.title.localeCompare(b.title))
    .map(({ rating: _rating, ...q }) => q);
}
