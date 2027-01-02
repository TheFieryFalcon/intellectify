/**
 * Past papers (SPEC §8.7): loading, scoring and the results table. Students mark their own papers part by part;
 * everything here is computed in the browser from the paper files and the saved points.
 */
import { DIFFICULTIES, type Difficulty, type PastPaperT, type PastPapersIndex } from "@intellectify/content/past-paper-format";
import type { PaperMarks, PastPaperMarks } from "./backend";
import type { CourseBundle } from "./content";

type Fetch = typeof fetch;
export type { PastPaperT, PastPapersIndex };

export const emptyIndex = (): PastPapersIndex => ({ papers: [], bySkill: {} });
export async function loadPastPapersIndex(fetchFn: Fetch, course: string): Promise<PastPapersIndex> {
  const r = await fetchFn(`/content/${course}/past-papers.json`);
  return r.ok ? ((await r.json()) as PastPapersIndex) : emptyIndex();
}
export async function loadPastPaper(fetchFn: Fetch, course: string, year: number): Promise<PastPaperT | null> {
  const r = await fetchFn(`/content/${course}/past-papers/${year}.json`);
  return r.ok ? ((await r.json()) as PastPaperT) : null;
}

/** The key a part's points are saved under: "12.b.i", or "12" for a question without parts. */
export const markKey = (question: number, part: string) => (part ? `${question}.${part}` : String(question));

/** Below this many points available, a skill is shown but never ranked as a strength or weakness. */
export const MIN_EVIDENCE = 6;

export interface Tally {
  earned: number;
  available: number;
}
const pct = (t: Tally) => (t.available > 0 ? t.earned / t.available : null);
const add = (m: Map<string, Tally>, k: string, earned: number, available: number) => {
  const t = m.get(k) ?? { earned: 0, available: 0 };
  t.earned += earned;
  t.available += available;
  m.set(k, t);
};

export interface PaperResult {
  sections: { id: "one" | "two"; tally: Tally; parts: number; entered: number }[];
  /** The weighted percentage (0–1), or null with nothing entered. */
  score: number | null;
  /** "Section One only", "38 of 61 parts", or null when every part has points. */
  partial: string | null;
}

/** A paper's result (SPEC §8.7): each section's share of its points × its weight; one section alone if the other is left out. */
export function paperResult(paper: PastPaperT, marks: PaperMarks | undefined): PaperResult {
  const parts = marks?.parts ?? {};
  const sections = paper.sections.map((s) => {
    const tally = { earned: 0, available: 0 };
    let count = 0;
    let entered = 0;
    for (const q of s.questions)
      for (const p of q.parts) {
        count++;
        const v = parts[markKey(q.number, p.id)];
        if (v === undefined) continue;
        entered++;
        tally.earned += v;
        tally.available += p.points;
      }
    return { id: s.id, tally, parts: count, entered, weight: s.weight };
  });
  const used = sections.filter((s) => s.entered > 0);
  const weight = used.reduce((t, s) => t + s.weight, 0);
  const score = used.length ? used.reduce((t, s) => t + s.weight * (s.tally.earned / s.tally.available), 0) / weight : null;
  const total = sections.reduce((t, s) => t + s.parts, 0);
  const entered = sections.reduce((t, s) => t + s.entered, 0);
  const name = (id: string) => paper.sections.find((s) => s.id === id)!.name;
  const partial =
    entered === total || !entered
      ? null
      : used.length === 1 && used[0]!.entered === used[0]!.parts
        ? `${name(used[0]!.id)} only`
        : `${entered} of ${total} parts`;
  return { sections: sections.map(({ id, tally, parts: n, entered: e }) => ({ id, tally, parts: n, entered: e })), score, partial };
}

export interface ResultRow {
  kind: "unit" | "section" | "skill";
  id: string;
  name: string;
  tally: Tally;
  /** 0–1, or null when nothing tagged with it was marked. */
  score: number | null;
  /** Fewer than MIN_EVIDENCE points available: shown muted, sorted last. */
  thin: boolean;
  /** Exam revision for this skill (SPEC §8.5a), when it has questions. */
  practice: string | null;
}

export interface Results {
  /** Mean of the marked papers' weighted percentages. */
  average: number | null;
  calculatorFree: number | null;
  calculatorAssumed: number | null;
  marked: number;
  /** Each difficulty with points marked, easiest first. */
  byDifficulty: { difficulty: Difficulty; tally: Tally; score: number | null }[];
  /** Every unit, section and skill the papers test, in syllabus order. */
  rows: ResultRow[];
}

/**
 * Results across every marked paper (SPEC §8.7). A part counts in full for every skill it's tagged with, and once
 * for each unit and section it touches.
 */
export function results(course: CourseBundle, papers: PastPaperT[], marks: PastPaperMarks): Results {
  const skill = new Map<string, Tally>();
  const section = new Map<string, Tally>();
  const unit = new Map<string, Tally>();
  const calc = new Map<string, Tally>();
  const level = new Map<string, Tally>();
  const where = new Map<string, { section: string; unit: number }>();
  for (const u of course.units) for (const s of u.sections) for (const k of s.skills) where.set(k.id, { section: s.id, unit: u.number });
  const scores: number[] = [];
  for (const paper of papers) {
    const m = marks.papers[paper.year];
    if (!m) continue;
    const r = paperResult(paper, m);
    if (r.score === null) continue;
    scores.push(r.score);
    for (const s of paper.sections)
      for (const q of s.questions)
        for (const p of q.parts) {
          const v = m.parts[markKey(q.number, p.id)];
          if (v === undefined) continue;
          add(calc, s.calculator ? "assumed" : "free", v, p.points);
          add(level, p.difficulty, v, p.points);
          for (const k of p.skills) add(skill, k, v, p.points);
          for (const sec of new Set(p.skills.map((k) => where.get(k)?.section).filter(Boolean))) add(section, sec!, v, p.points);
          for (const un of new Set(p.skills.map((k) => where.get(k)?.unit).filter(Boolean))) add(unit, String(un), v, p.points);
        }
  }
  const tested = new Set(papers.flatMap((p) => p.sections.flatMap((s) => s.questions.flatMap((q) => q.parts.flatMap((x) => x.skills)))));
  const row = (kind: ResultRow["kind"], id: string, name: string, t: Tally | undefined, practice: string | null = null): ResultRow => {
    const tally = t ?? { earned: 0, available: 0 };
    return { kind, id, name, tally, score: pct(tally), thin: tally.available < MIN_EVIDENCE, practice: tally.available ? practice : null };
  };
  const rows: ResultRow[] = [];
  for (const u of course.units) {
    const skills = u.sections.flatMap((s) => s.skills).filter((k) => tested.has(k.id));
    if (!skills.length) continue;
    rows.push(row("unit", String(u.number), `Unit ${u.number}`, unit.get(String(u.number))));
    for (const s of u.sections) {
      const ks = s.skills.filter((k) => tested.has(k.id));
      if (!ks.length) continue;
      rows.push(row("section", s.id, s.name, section.get(s.id)));
      for (const k of ks) {
        const t = skill.get(k.id);
        const level = t && t.available && t.earned / t.available < 0.5 ? "easy" : "hard";
        rows.push(row("skill", k.id, k.name, t, k.questionCount > 0 ? `/${course.id}/revision/run?mode=exam&scope=skill:${k.id}&level=${level}` : null));
      }
    }
  }
  const mean = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
  const byDifficulty = DIFFICULTIES.filter((d) => level.get(d)?.available).map((d) => ({ difficulty: d, tally: level.get(d)!, score: pct(level.get(d)!) }));
  return { average: mean, calculatorFree: pct(calc.get("free") ?? { earned: 0, available: 0 }), calculatorAssumed: pct(calc.get("assumed") ?? { earned: 0, available: 0 }), marked: scores.length, byDifficulty, rows };
}

/** Sort for the % column: weakest or strongest first; rows with little evidence or none always last. Syllabus order otherwise. */
export function sortRows(rows: ResultRow[], order: "syllabus" | "weakest" | "strongest"): ResultRow[] {
  if (order === "syllabus") return rows;
  const rank = (r: ResultRow) => (r.score === null ? 2 : r.thin ? 1 : 0);
  return [...rows].sort((a, b) => rank(a) - rank(b) || (order === "weakest" ? (a.score ?? 0) - (b.score ?? 0) : (b.score ?? 0) - (a.score ?? 0)));
}

/** "2025", or "2020–2025" for several years. */
export const yearSpan = (years: number[]) => {
  if (!years.length) return "";
  const lo = Math.min(...years), hi = Math.max(...years);
  return lo === hi ? `${lo}` : `${lo}–${hi}`;
};

/** "74%" */
export const percent = (x: number | null) => (x === null ? "–" : `${Math.round(x * 100)}%`);

/** Signed-out marks live in this browser until sign-in (SPEC §8.7). */
const guestKey = (course: string) => `intellectify:past-papers-guest:${course}`;
export function readGuestMarks(course: string): PastPaperMarks {
  try {
    return { papers: {}, ...(JSON.parse(localStorage.getItem(guestKey(course)) ?? "{}") as Partial<PastPaperMarks>) };
  } catch {
    return { papers: {} };
  }
}
export function writeGuestMarks(course: string, marks: PastPaperMarks) {
  if (Object.keys(marks.papers).length) localStorage.setItem(guestKey(course), JSON.stringify(marks));
  else localStorage.removeItem(guestKey(course));
}
/**
 * After sign-in: the browser's papers to save to the account. The account's own record wins, so a stale browser
 * copy never overwrites real data.
 */
export const guestPapersToClaim = (account: PastPaperMarks, guest: PastPaperMarks): [string, PaperMarks][] =>
  Object.entries(guest.papers).filter(([year]) => !account.papers[year]);

/**
 * A paper's points as entered here, over what another device saved since marking started: a part left as it was
 * keeps the other device's points.
 */
export function mergeEntered(entered: Record<string, number>, started: Record<string, number>, saved: Record<string, number>): Record<string, number> {
  const out = { ...saved, ...entered };
  for (const k of new Set([...Object.keys(started), ...Object.keys(saved), ...Object.keys(entered)])) {
    if (entered[k] !== started[k]) {
      if (entered[k] === undefined) delete out[k];
    } else if (saved[k] === undefined) delete out[k];
    else out[k] = saved[k]!;
  }
  return out;
}
