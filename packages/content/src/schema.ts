import { z } from "zod";

/* ───────────────────────── Curriculum (docs/SPEC.md §3) ───────────────────────── */

const dotPoint = z.string().regex(/^\d+\.\d+\.\d+$/, "dot point IDs look like 1.2.6");

export const ExternalPrereq = z.object({
  course: z.string(),
  version: z.string(),
  dotPoints: z.array(dotPoint).min(1),
  note: z.string(),
});

export const Skill = z
  .object({
    id: z.string().regex(/^[a-z]+\.[a-z0-9-]+\.[a-z0-9-]+$/, "skill IDs look like spec.section.skill"),
    name: z.string().min(1),
    summary: z.string().min(1),
    /** SPEC §3.2: sets the question targets and how much it takes to rank up. */
    size: z.enum(["small", "medium", "large", "cornerstone"]),
    dotPoints: z.array(dotPoint).default([]),
    /** Science inquiry points a skill covers in place of numbered dot points (SPEC §3): how many, which is its weight. */
    inquiryPoints: z.number().int().positive().optional(),
    prereqs: z.array(z.string()).default([]),
    external: z.array(ExternalPrereq).default([]),
    /**
     * Subsections (SPEC §3): the specific points the skill covers, named in words ("Pascal's rule"), never by
     * dot-point number. Every question in the skill is tagged with one.
     */
    subsections: z.array(z.string().min(1).max(60)).default([]),
  })
  .refine((k) => k.dotPoints.length > 0 || k.inquiryPoints, "a skill needs dot points, or inquiryPoints");

export const Section = z.object({
  id: z.string(),
  code: z.string().regex(/^\d\.\d$/),
  dotPointCount: z.number().int().positive(),
  name: z.string(),
  hours: z.number().positive(),
  reviewDotPoints: z.array(z.object({ dotPoints: z.array(dotPoint).min(1), skill: z.string() })).default([]),
  skills: z.array(Skill).min(1),
});

export const CurriculumVersion = z.object({
  id: z.string(),
  course: z.string(),
  year: z.union([z.literal(11), z.literal(12)]),
  source: z.object({ title: z.string(), publisher: z.string(), effectiveFrom: z.union([z.string(), z.date()]).transform(String) }),
  units: z.array(z.object({ number: z.number().int().min(1).max(4), sections: z.array(Section).min(1) })).min(1),
});

export const CourseManifest = z.object({
  id: z.string(),
  name: z.string(),
  shortName: z.string(),
  /** Where the course sits in course lists (SPEC §2.2): lower first. */
  order: z.number().int().positive().default(99),
  skillIdPrefix: z.string(),
  versions: z.record(z.object({ current: z.string(), available: z.array(z.string()).min(1) })),
});

/* ───────────────────────── Questions (docs/SPEC.md §7, §9, §11.1) ───────────────────────── */

const formRule = z.enum([
  "exact",
  "simplified-fraction",
  "rationalized-denominator",
  "factored",
  "expanded",
  "cartesian",
  "polar",
  "exponential",
  "constant-of-integration",
  "single-integral",
]);
const varSpec = z.object({
  domain: z.tuple([z.number(), z.number()]).optional(),
  avoid: z.array(z.number()).optional(),
  complex: z.boolean().optional(),
});
const vars = z.record(varSpec).optional();
const element = z.enum(["expression", "equation", "point"]);
const common = { form: z.array(formRule).optional(), tolerance: z.number().positive().optional() };

export const AnswerSpec = z.discriminatedUnion("type", [
  /** `rounding`: decimal places a rounded answer needs (default 2), or `places` when the question names them; `unit`: the answer must end with it (SPEC §9.2). */
  z.object({
    type: z.literal("numeric"),
    key: z.union([z.string(), z.number()]),
    sigFigs: z.number().int().positive().optional(),
    rounding: z.enum(["probability", "regression", "money"]).optional(),
    places: z.number().int().min(0).max(10).optional(),
    unit: z.string().min(1).optional(),
    /** Science: any equivalent unit counts, and scientific notation is read. */
    anyUnit: z.boolean().optional(),
    /** The student works out how many significant figures from the data ("to the appropriate number of significant figures"). */
    workOutSigFigs: z.boolean().optional(),
    ...common,
  }),
  z.object({ type: z.literal("expression"), key: z.string(), vars, samples: z.number().int().positive().optional(), upToConstant: z.boolean().optional(), ...common }),
  z.object({ type: z.literal("equation"), key: z.string(), vars, samples: z.number().int().positive().optional(), ...common }),
  z.object({ type: z.literal("vector"), key: z.array(z.string()).min(2).max(3), vars, ...common }),
  z.object({ type: z.literal("matrix"), key: z.array(z.array(z.string()).min(1)).min(1), vars, ...common }),
  z.object({ type: z.literal("set"), key: z.array(z.string()).min(1), vars, element: element.optional(), ...common }),
  z.object({ type: z.literal("list"), key: z.array(z.string()).min(1), vars, element: element.optional(), ...common }),
  /** A set of reals: interval notation or inequalities in `variable` (SPEC §7.1). */
  z.object({ type: z.literal("interval"), key: z.string(), variable: z.string().optional(), notation: z.enum(["interval", "inequality"]).optional(), ...common }),
  /** A complex number: value plus form; polar and exponential answers need r > 0 and −π < θ ≤ π unless `principal: false`. */
  z.object({ type: z.literal("complex"), key: z.string(), principal: z.boolean().optional(), ...common }),
  /** Feature entry (SPEC §7.1): a graph's features, each a set of equations, points or values; an empty key is "None". */
  z.object({
    type: z.literal("features"),
    features: z
      .array(z.object({ id: z.string(), label: z.string(), element, key: z.array(z.string()), vars, tolerance: z.number().positive().optional() }))
      .min(1),
  }),
  /** Chemistry, typed as text (SPEC §7.1): a formula (Fe^3+, CuSO4·5H2O) or a balanced equation. */
  z.object({ type: z.literal("formula"), key: z.string(), accept: z.array(z.string()).optional() }),
  z.object({ type: z.literal("chemical-equation"), key: z.string(), states: z.boolean().optional(), arrow: z.boolean().optional() }),
  /** A structure the student draws (SPEC §7.1), keyed in SMILES: a Lewis structure (`lonePairs`), a structural formula, or a repeating unit (`*` for each open bond). */
  z.object({
    type: z.literal("structure"),
    key: z.string().min(1),
    accept: z.array(z.string().min(1)).optional(),
    lonePairs: z.boolean().optional(),
    geometry: z.enum(["cis", "trans"]).optional(),
  }),
  z.object({ type: z.literal("mcq"), key: z.string() }),
  z.object({ type: z.literal("multi-select"), key: z.array(z.string()).min(1) }),
]);

export const Rubric = z.object({
  criteria: z.array(z.object({ id: z.string(), description: z.string(), points: z.number().positive(), dimension: z.string() })).min(1),
});

export const Part = z
  .object({
    id: z.string(),
    prompt: z.string().optional(),
    marks: z.number().positive().default(1),
    /** The part's own rating (SPEC §5.1); defaults to the question's. The question's rating is its hardest part's. */
    rating: z.number().int().min(1000).max(2400).optional(),
    /** Options for MCQ / multi-select parts. */
    options: z.array(z.object({ id: z.string(), text: z.string() }).strict()).optional(),
    answer: AnswerSpec.optional(),
    /** Free-response parts are LLM-marked against a rubric (Phase 1). */
    rubric: Rubric.optional(),
    /** The answer is a drawing (SPEC §7.2): the pad opens with these axes, or blank for `true`. */
    drawing: z.union([z.literal(true), z.object({ x: z.string().min(1), y: z.string().min(1) }).strict()]).optional(),
  })
  .refine((p) => Boolean(p.answer) !== Boolean(p.rubric), "a part needs exactly one of `answer` or `rubric`")
  .refine((p) => !p.drawing || Boolean(p.rubric), "only a written part (with a `rubric`) can be a `drawing`")
  .refine((p) => !(p.answer && (p.answer.type === "mcq" || p.answer.type === "multi-select")) || (p.options?.length ?? 0) >= 2, "MCQ parts need options");

export const Question = z.object({
  id: z.string().regex(/^[a-z0-9.-]+$/),
  version: z.number().int().positive().default(1),
  status: z.enum(["draft", "reviewed"]).default("draft"),
  skills: z.object({ primary: z.string(), secondary: z.array(z.string()).default([]) }),
  /** One of the primary skill's subsections (SPEC §3). */
  subsection: z.string().min(1).optional(),
  /** 1000 (incredibly easy) to 2000 (second-year uni); 2000+ is Tier 6. */
  rating: z.number().int().min(1000).max(2400),
  /**
   * Bookwork (SPEC §4): the task is to reproduce a proof the textbook teaches (a syllabus theorem or a standard
   * worked proof). Its ratings already include the 100-point bookwork discount.
   */
  bookwork: z.boolean().optional(),
  /** Difficulty per response skill, for auto-marked questions (SPEC §5.6). */
  responseSkills: z.record(z.number().int().min(1000).max(2400)).default({}),
  requiresCalculator: z.boolean().default(false),
  /** Which pool serves it (SPEC §8): practice, or a review pool that practice never serves. */
  pool: z.enum(["practice", "section-quiz", "unit-quiz", "challenge"]).default("practice"),
  /** Sections of later units (same year) this question draws on. In a Section Challenge, students may skip it (SPEC §8.4). */
  requires: z.array(z.string()).default([]),
  /** Short name for question lists; defaults to the id's last segment, humanized. */
  title: z.string().min(1).optional(),
  stem: z.string().min(1),
  parts: z.array(Part).min(1),
  solution: z.string().min(1),
  /** Pre-generated parameter sets; `{{name}}` placeholders are filled from one of these. */
  variants: z.array(z.record(z.union([z.string(), z.number()]))).optional(),
  /** Word variety (SPEC §9.6): slot → word list in content/words.yaml, picked at random on each serve. */
  words: z.record(z.string()).optional(),
  /** SymPy verification script, run offline (SPEC §11.2). */
  verify: z.string().optional(),
});

/** content/words.yaml: named word lists (SPEC §9.6). */
export const WordListsFile = z.record(z.array(z.union([z.string().min(1), z.record(z.string().min(1))])).min(2));

export const ResponseSkills = z.array(z.object({ id: z.string(), name: z.string() })).min(1);

export type SkillT = z.infer<typeof Skill>;
export type CurriculumVersionT = z.infer<typeof CurriculumVersion>;
export type CourseManifestT = z.infer<typeof CourseManifest>;
export type QuestionT = z.infer<typeof Question>;
export type AnswerSpecT = z.infer<typeof AnswerSpec>;

/** A part's rating: its own, or the question's (SPEC §5.1). */
export const partRating = (q: { rating: number }, p: { rating?: number }): number => p.rating ?? q.rating;

/* ───────────────────────── Monthly problems (docs/SPEC.md §8.6) ───────────────────────── */

/** A named checkpoint (5–7 per problem). Its name and points are public; how it's earned is sealed. */
export const MonthlyMilestone = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(60),
  points: z.number().int().positive(),
  /** The response skill it exercises (SPEC §5.6), as a rubric dimension. */
  dimension: z.string(),
});

/** The secret part: sealed until the month is over (SPEC §8.6). */
export const MonthlySecret = z.object({
  /** Milestone ID → what earns it, as a rubric criterion (a purpose, with the model solution's way as an example). */
  criteria: z.record(z.string().min(1)),
  solution: z.string().min(1),
  /** Python (SymPy) that checks the claim; raises if it's wrong. Run when the problem is sealed. */
  verify: z.string().optional(),
  /** Time standard (SPEC §8.6): hours per step of the intended solution, low and high, write-up included. */
  estimate: z.array(z.object({ step: z.string().min(1), hours: z.tuple([z.number().nonnegative(), z.number().nonnegative()]) })).min(1),
});

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "months look like 2026-12");

/** The public part of a monthly problem file: content/monthly/<course>/<month>-y<yearGroup>.yaml. */
export const MonthlyProblem = z
  .object({
    id: z.string().regex(/^[a-z0-9.-]+$/),
    version: z.number().int().positive().default(1),
    month,
    yearGroup: z.union([z.literal(11), z.literal(12)]),
    title: z.string().min(1),
    /** For a problem on Year 10 content: the Unit 1 skills it leads into. */
    skills: z.object({ primary: z.string(), secondary: z.array(z.string()).default([]) }),
    /** Every dot point the problem relies on; the build checks they're all in the month's scope. */
    dotPoints: z.array(z.string().regex(/^\d+\.\d+\.\d+$/)).default([]),
    /** For a Year 11 problem before Unit 1 is finished: the Year 10 content it relies on, instead of dot points. */
    year10: z.array(z.string().min(1)).default([]),
    rating: z.number().int().min(1800).max(2400),
    responseSkills: z.record(z.number().int().min(1000).max(2400)),
    stem: z.string().min(1),
    milestones: z.array(MonthlyMilestone).min(5).max(7),
    /** The secret part, sealed to content/monthly/public-key.json (packages/content/src/seal.ts). */
    sealed: z.string().optional(),
    /** The secret part in the open, once the month is over (`pnpm monthly reveal`). */
    revealed: MonthlySecret.optional(),
  })
  .refine((p) => Boolean(p.sealed) !== Boolean(p.revealed), "a monthly problem needs exactly one of `sealed` or `revealed`");

export type MonthlyProblemT = z.infer<typeof MonthlyProblem>;
export type MonthlySecretT = z.infer<typeof MonthlySecret>;
