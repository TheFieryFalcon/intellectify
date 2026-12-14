/**
 * The past paper format (SPEC §8.7), browser-safe: the schema, its types and how parts are labeled.
 * Loading and the build checks are in past-papers.ts.
 */
import { z } from "zod";

/** Whole points, or halves where SCSA's key gives them. */
const points = z.number().positive().refine((n) => Number.isInteger(n * 2), "points must be whole or halves");

/** How hard a part is, broadly, from routine recall to the parts that separate the top students (SPEC §8.7). */
export const DIFFICULTIES = ["trivial", "easy", "medium", "hard", "discriminator"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];
export const DIFFICULTY_LABEL: Record<Difficulty, string> = { trivial: "Trivial", easy: "Easy", medium: "Medium", hard: "Hard", discriminator: "Discriminator" };
/** Its step on the shared difficulty colors (1–5, as Tiers 1–5). */
export const difficultyStep = (d: Difficulty) => DIFFICULTIES.indexOf(d) + 1;

const Part = z.object({
  /** "" for a question without parts; else a, b, b.i, b.ii as on the paper. */
  id: z.string().regex(/^([a-z](\.(i|ii|iii|iv|v|vi|vii|viii))?)?$/, "part ids look like a, b or b.ii"),
  /** The part's own wording (Markdown and KaTeX, diagrams as fenced blocks). Empty for a question without parts. */
  prompt: z.string().default(""),
  points,
  difficulty: z.enum(DIFFICULTIES),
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
  difficulty: Difficulty;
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
