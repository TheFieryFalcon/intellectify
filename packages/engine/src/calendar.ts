/**
 * WA school calendar (SPEC §8.5–8.6), ported from the owner's Connectify school-terms.js.
 * Term 1 starts on the Monday falling 1–4 Feb, else the Wednesday falling 31 Jan–3 Feb (Week 1 is then
 * Wed–Fri). Terms are 10 weeks with 2-week breaks. Early Easter makes Term 1 nine weeks and Term 2 eleven,
 * and is on when Easter Monday falls in Term 1 Week 10. Dates are UTC midnight of the local (Perth) date.
 */
const DAY = 86_400_000;
const utc = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, day));
const addDays = (date: Date, days: number) => new Date(date.getTime() + days * DAY);
const mondayOf = (date: Date) => addDays(date, -((date.getUTCDay() + 6) % 7));

export function term1Start(year: number): Date {
  for (let day = 1; day <= 4; day++) if (utc(year, 1, day).getUTCDay() === 1) return utc(year, 1, day);
  for (let day = 31; day <= 34; day++) if (utc(year, 0, day).getUTCDay() === 3) return utc(year, 0, day);
  throw new Error("unreachable");
}

/** Easter Monday by the anonymous Gregorian computus. */
export function easterMonday(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return addDays(utc(year, month - 1, day), 1);
}

/** Early Easter: Easter Monday falls in Term 1 Week 10. */
export function autoEarlyEaster(year: number): boolean {
  const week10 = addDays(mondayOf(term1Start(year)), 63);
  const monday = easterMonday(year);
  return monday >= week10 && monday <= addDays(week10, 4);
}

export interface Term {
  term: 1 | 2 | 3 | 4;
  /** First school day. */
  start: Date;
  /** Monday of Week 1. */
  monday: Date;
  weeks: number;
}

export function terms(year: number, early = autoEarlyEaster(year)): Term[] {
  const start = term1Start(year);
  const week1 = mondayOf(start);
  const monday = (weeks: number) => addDays(week1, weeks * 7);
  return [
    { term: 1, start, monday: week1, weeks: early ? 9 : 10 },
    { term: 2, start: monday(early ? 11 : 12), monday: monday(early ? 11 : 12), weeks: early ? 11 : 10 },
    { term: 3, start: monday(24), monday: monday(24), weeks: 10 },
    { term: 4, start: monday(36), monday: monday(36), weeks: 10 },
  ];
}

export interface SchoolPosition {
  year: number;
  term: 1 | 2 | 3 | 4;
  /** School week within the term (holidays count on past the last week, up to 12). */
  week: number;
  /** In a school week (not holidays, not before Term 1). */
  inTerm: boolean;
  /** Chronological order: 12 slots per term, (term − 1) × 12 + week. */
  order: number;
}

/** Where a date falls in the school year. Before Term 1 it is Term 1 Week 1, not in term. */
export function schoolPosition(date: Date, early?: boolean): SchoolPosition {
  const year = date.getUTCFullYear();
  return positionIn(date, terms(year, early ?? autoEarlyEaster(year)));
}

function positionIn(date: Date, list: Term[]): SchoolPosition {
  const year = date.getUTCFullYear();
  if (date < list[0]!.start) return { year, term: 1, week: 1, inTerm: false, order: 1 };
  let i = 0;
  while (i < 3 && date >= list[i + 1]!.monday) i++;
  const t = list[i]!;
  const raw = Math.floor((date.getTime() - t.monday.getTime()) / (7 * DAY)) + 1;
  const week = Math.min(12, Math.max(1, raw));
  return { year, term: t.term, week, inTerm: raw <= t.weeks, order: i * 12 + week };
}

/** "T2 W5" (or "Term 2 Week 5") as a 12-slot order. */
export function parseTermWeek(text: string): number | null {
  const m = text.match(/t(?:erm)?\s*(\d)\s*,?\s*w(?:eek)?\s*(\d{1,2})/i);
  return m ? (Number(m[1]) - 1) * 12 + Number(m[2]) : null;
}

/** School week n of a year (1 = Term 1 Week 1, holidays not counted) as a 12-slot order. */
export function orderOfSchoolWeek(n: number, year: number, calendars: readonly SchoolYear[] = []): number {
  let left = n;
  for (const [i, t] of termsFor(year, calendars).entries()) {
    if (left <= t.weeks) return i * 12 + left;
    left -= t.weeks;
  }
  return 48;
}

/** A Perth calendar date (YYYY-MM-DD) as the UTC-midnight Date this module works in. */
export const dateOfDay = (day: string) => new Date(`${day}T00:00:00Z`);

/* ───────────── Calendar files (SPEC §8.6): content/calendar/<year>.yaml ───────────── */

/** A school year as recorded in a calendar file: term dates (YYYY-MM-DD, first and last school day) and exam periods. */
export interface SchoolYear {
  year: number;
  terms: { term: 1 | 2 | 3 | 4; start: string; end: string }[];
  /** Semester 1 is Terms 1–2 and Semester 2 is Terms 3–4 unless a file says otherwise. */
  semesters?: { semester: 1 | 2; terms: number[] }[];
  exams?: { name: string; start: string; end: string; yearGroups?: number[] }[];
}

/** School weeks per unit (SPEC §8.6). */
export const UNIT_WEEKS = 15;

/** A calendar file's terms in this module's form; Week 1 starts on the Monday of the first school day's week. */
export function termsOf(cal: SchoolYear): Term[] {
  return [...cal.terms]
    .sort((a, b) => a.term - b.term)
    .map((t) => {
      const start = dateOfDay(t.start);
      const monday = mondayOf(start);
      const weeks = Math.floor((dateOfDay(t.end).getTime() - monday.getTime()) / (7 * DAY)) + 1;
      return { term: t.term, start, monday, weeks };
    });
}

/** The year's terms: from its calendar file when there is one, else by the rule above. */
export function termsFor(year: number, calendars: readonly SchoolYear[] = []): Term[] {
  const cal = calendars.find((c) => c.year === year);
  return cal ? termsOf(cal) : terms(year);
}

/** Where a date falls, using the calendar files where they exist. */
export function schoolPositionIn(date: Date, calendars: readonly SchoolYear[] = []): SchoolPosition {
  return positionIn(date, termsFor(date.getUTCFullYear(), calendars));
}

/** School weeks started so far this year (holidays don't count; 0 before Term 1). */
export function schoolWeek(date: Date, calendars: readonly SchoolYear[] = []): number {
  const list = termsFor(date.getUTCFullYear(), calendars);
  let n = 0;
  for (const t of list) {
    if (date < t.monday) break;
    n += Math.min(t.weeks, Math.floor((date.getTime() - t.monday.getTime()) / (7 * DAY)) + 1);
  }
  return n;
}

/**
 * The unit a year group is in (SPEC §8.6): every unit is 15 school weeks from the start of the year,
 * so Year 11 is in Unit 1 for weeks 1–15 and Unit 2 after; Year 12 in Units 3 and 4. Before Term 1
 * starts, a year group is still in the last unit of the year before (Year 11 then counts as Year 10).
 */
export function unitAt(date: Date, yearGroup: 11 | 12, calendars: readonly SchoolYear[] = []): { unit: number | "year10"; week: number } {
  const week = schoolWeek(date, calendars);
  if (week === 0) return { unit: yearGroup === 11 ? "year10" : 2, week };
  const first = yearGroup === 11 ? 1 : 3;
  return { unit: week <= UNIT_WEEKS ? first : first + 1, week };
}

/** Units a year group has finished by a date (0–2): one every 15 school weeks (SPEC §8.6). */
export function unitsFinished(date: Date, calendars: readonly SchoolYear[] = []): 0 | 1 | 2 {
  const week = schoolWeek(date, calendars);
  return Math.min(2, Math.floor(Math.max(0, week - 1) / UNIT_WEEKS)) as 0 | 1 | 2;
}

/**
 * What a monthly problem covers (SPEC §8.6): the unit its year group finished most recently, judged on the
 * first day of the month. Year 12 covers Unit 2, then 3, then (from week 31, Term 4) 4. Year 11 covers Unit 1,
 * then 2; until Unit 1 is done it has finished no unit (0), and covers only the opening topics of Unit 1.
 */
export function monthlyScope(date: Date, yearGroup: 11 | 12, calendars: readonly SchoolYear[] = []): number {
  return unitsFinished(date, calendars) + (yearGroup === 11 ? 0 : 2);
}

/** The first day of a month ("2026-12") as this module's UTC-midnight date. */
export const monthStart = (month: string) => dateOfDay(`${month}-01`);

/** The first month of the year with a Year 11 monthly problem: March, once the opening topics have been taught. */
export const YEAR_11_FIRST_MONTH = 3;

/**
 * Year groups with a monthly problem in a month (SPEC §8.6). Year 11 has none before March. A year group has
 * none in a month that starts after its last exam period of that year has ended: Year 12 has finished its WACE
 * exams by December.
 */
export function monthlyYearGroups(month: string, calendars: readonly SchoolYear[] = []): (11 | 12)[] {
  const first = monthStart(month);
  const cal = calendars.find((c) => c.year === first.getUTCFullYear());
  const finished = (y: number) => {
    const ends = (cal?.exams ?? []).filter((e) => e.yearGroups?.includes(y)).map((e) => dateOfDay(e.end).getTime());
    return ends.length > 0 && first.getTime() > Math.max(...ends);
  };
  const started = (y: number) => y !== 11 || first.getUTCMonth() + 1 >= YEAR_11_FIRST_MONTH;
  return ([11, 12] as const).filter((y) => started(y) && !finished(y));
}

/** Exam periods running on a date. */
export function examsOn(date: Date, calendars: readonly SchoolYear[] = []) {
  const cal = calendars.find((c) => c.year === date.getUTCFullYear());
  return (cal?.exams ?? []).filter((e) => date >= dateOfDay(e.start) && date <= dateOfDay(e.end));
}

/* ───────────── School years and year groups (SPEC §5.3a) ───────────── */

/** The last school day of a year: the end of Term 4 in its calendar file, else the Friday of Term 4's last week. */
export function lastSchoolDay(year: number, calendars: readonly SchoolYear[] = []): Date {
  const cal = calendars.find((c) => c.year === year);
  const t4 = cal ? [...cal.terms].sort((a, b) => b.term - a.term)[0] : undefined;
  if (t4) return dateOfDay(t4.end);
  const t = terms(year)[3]!;
  return addDays(t.monday, t.weeks * 7 - 3);
}

/**
 * The school year a Perth date belongs to for year groups: a school year runs to its last school day, and the
 * next one starts the day after (so 18 Dec 2026 is already school year 2027, and students have moved up).
 */
export function schoolYearOf(date: Date, calendars: readonly SchoolYear[] = []): number {
  const year = date.getUTCFullYear();
  return date > lastSchoolDay(year, calendars) ? year + 1 : year;
}

/** A student's school year group. Year 12 is the last: Year 12s stay Year 12. */
export type StudentYear = 10 | 11 | 12;

/** The year group of a student who was in `year` in school year `since`, in school year `schoolYear`. */
export function yearGroupIn(year: StudentYear, since: number, schoolYear: number): StudentYear {
  return Math.min(12, year + Math.max(0, schoolYear - since)) as StudentYear;
}
