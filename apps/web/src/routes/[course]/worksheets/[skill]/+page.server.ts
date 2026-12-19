import { error } from "@sveltejs/kit";
import { indexSkills, loadCourse, loadQuestions, loadWords } from "$lib/content";
import { worksheetQuestions } from "$lib/worksheet";
import { loadPastPapersIndex } from "$lib/pastPapers";

/**
 * A skill's worksheet (SPEC §16.5c), rendered at build time so search engines read it. Read here, at build
 * time, so the built page carries only the questions as shown, not the question files with their solutions.
 */
export const ssr = true;
export const prerender = true;

export async function load({ fetch, params }) {
  const course = await loadCourse(fetch, params.course).catch(() => null);
  const entry = course ? indexSkills(course).get(params.skill) : undefined;
  if (!course || !entry) error(404, "No such worksheet");
  const [questions, words, pastPapers] = await Promise.all([loadQuestions(fetch, course.id, entry.skill.id), loadWords(fetch), loadPastPapersIndex(fetch, course.id).catch(() => null)]);
  const list = worksheetQuestions(course.id, questions, words);
  if (!list.length) error(404, "No worksheet yet");
  const where = `${course.name}, Unit ${entry.unit}, ${entry.section.name}`;
  return {
    questions: list,
    pastParts: pastPapers?.bySkill[entry.skill.id] ?? [],
    meta: {
      title: `${entry.skill.name} Practice Questions and Worksheet, WACE ${course.name}`,
      description: `${list.length} free practice questions on ${entry.skill.name} for WACE ATAR ${where}, easiest first. Print them or answer them online.`,
    },
  };
}
