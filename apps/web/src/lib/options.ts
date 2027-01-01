/**
 * The order a choice question's options are shown in (SPEC §7): always shuffled, whatever order the file
 * lists them in. Answers are saved and checked by option ID, so the order never matters to them.
 */
import { hash53, seededRandom } from "@intellectify/engine";

type Option = { id: string; text: string };

export const shuffle = <T>(xs: readonly T[], rand: () => number): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
};

/** Perth date, without the cost of importing the profile (these run on public pages too). */
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Perth" }).format(new Date());

/**
 * `day`: the order changes from one day to the next, and stays over a reload. Pages built ahead of time pass
 * a fixed one. Parts of a question with the same options share an order, as the seed is the options' texts.
 */
export function shownOptions(questionId: string, options: readonly Option[] | undefined, day = today()): Option[] {
  if (!options?.length) return [];
  return shuffle(options, seededRandom(hash53([day, questionId, ...options.map((o) => o.text)].join("\u0001"))));
}
