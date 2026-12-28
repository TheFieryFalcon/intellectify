/**
 * The auto-checked parts of a question that also has written parts (SPEC §6.3). They are answered on the
 * same card and checked here when the mark arrives, then counted with the written parts.
 * An answer is kept as text: option IDs joined by commas, or one line per feature ("none" for None).
 */
import type { AnswerSpec } from "@intellectify/checker";
import type { AutoVerdict } from "@intellectify/content/marking";
import type { QuestionT } from "./content";
import { chemLatex } from "@intellectify/checker";

type Part = QuestionT["parts"][number];
export const autoParts = (q: QuestionT): Part[] => q.parts.filter((p) => p.answer);

/** Every box of this part has something in it. */
export function answered(part: Part, given: string | undefined): boolean {
  if (part.answer?.type !== "features") return !!given?.trim();
  const lines = (given ?? "").split("\n");
  return part.answer.features.every((_, j) => !!lines[j]?.trim());
}

/** Check a question's auto-checked parts. Parts with no saved answer (submitted before they were shown) are left out. */
export async function checkAutoParts(q: QuestionT, answers: Record<string, string>): Promise<Record<string, AutoVerdict>> {
  const parts = autoParts(q).filter((p) => answers[p.id] !== undefined);
  if (!parts.length) return {};
  const { checkAnswer } = await import("@intellectify/checker");
  return Object.fromEntries(
    parts.map((p) => {
      const spec = p.answer as AnswerSpec;
      const given = answers[p.id]!;
      const v = checkAnswer(spec, spec.type === "multi-select" ? given.split(",") : spec.type === "features" ? given.split("\n") : given);
      return [p.id, { correct: v.correct, message: v.correct ? "Correct" : v.message }];
    }),
  );
}

/** An answer as the student gave it: option text for choices, typeset math otherwise. */
export function shownAnswer(part: Part, given: string): string {
  if (!given) return "";
  if (part.rubric) return given;
  if (part.answer?.type === "mcq" || part.answer?.type === "multi-select")
    return given
      .split(",")
      .map((id) => part.options?.find((o) => o.id === id)?.text ?? id)
      .join("; ");
  if (part.answer?.type === "features") {
    const lines = given.split("\n");
    return part.answer.features.map((f, j) => `${f.label}: ${lines[j] === "none" || !lines[j] ? "None" : "$" + lines[j] + "$"}`).join("  \n");
  }
  if (part.answer?.type === "formula" || part.answer?.type === "chemical-equation" || part.answer?.type === "structure") {
    const tex = chemLatex(given);
    return tex ? "$" + tex + "$" : given;
  }
  return "$" + given + "$";
}
