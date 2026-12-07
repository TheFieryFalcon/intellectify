import { getContext, setContext } from "svelte";

/**
 * Course glossary (SPEC §3.1): terms defined in tutorials. Wherever a term appears in a tutorial,
 * question or solution, its first mention shows the definition on hover, tap or focus.
 */
export interface GlossaryTerm {
  term: string;
  definition: string;
  skill: string;
}

const state = $state<{ course: string | null; terms: GlossaryTerm[] }>({ course: null, terms: [] });
const cache = new Map<string, Promise<GlossaryTerm[]>>();

/** Load a course's glossary once and make it the active one. */
export async function useGlossary(fetchFn: typeof fetch, course: string): Promise<void> {
  if (!cache.has(course))
    cache.set(course, fetchFn(`/content/${course}/glossary.json`).then((r) => (r.ok ? (r.json() as Promise<GlossaryTerm[]>) : [])).catch(() => []));
  const terms = await cache.get(course)!;
  state.course = course;
  state.terms = terms;
}

/** The active glossary's terms (reactive). */
export const glossaryTerms = (): GlossaryTerm[] => state.terms;

const SKILL_KEY = Symbol("glossary-skill");
/**
 * The skill the text below this component belongs to (a question's primary skill, a tutorial's skill), so a bare
 * term means the section's own one (SPEC §3.1). Call during component setup; a getter keeps it current.
 */
export const setGlossarySkill = (skill: () => string | undefined) => setContext(SKILL_KEY, skill);
/** The getter set by the nearest ancestor, if any. Call during component setup. */
export const glossarySkill = (): (() => string | undefined) => getContext<(() => string | undefined) | undefined>(SKILL_KEY) ?? (() => undefined);
