/**
 * The home page's problem gallery (SPEC §16.5b): hand-picked problems from Tier 1 to Tier 5, then the
 * monthly problems (Tier 6). Loaded live from the content files, so a problem that's renamed or removed
 * simply drops out. Numbers and names are filled from a fixed seed, so the gallery never changes between visits.
 * Also the home page's mathematicians: one from each era of the card collection (SPEC §13.7).
 */
import { tierOf } from "@intellectify/engine";
import { loadQuestions, loadWords, type CourseBundle, type QuestionT } from "./content";
import { seededRandom } from "./daily";
import { serveOne } from "./practice";
import { sharePath } from "./share";

export const SHOWCASE: Record<string, string[]> = {
  specialist: [
    "spec.combinatorics.combinations.handshakes",
    "spec.geometry.proof-methods.square-bigger",
    "spec.geometry.logic.contrapositive",
    "spec.combinatorics.pigeonhole.birthday-trio",
    "spec.geometry.proof-methods.no-smallest-positive",
    "spec.combinatorics.combinations.diagonals",
    "spec.vectors-2d.applications.collide-or-not",
    "spec.geometry.proof-methods.factorial-vs-power",
    "spec.geometry.proof-methods.square-not-4k-plus-3",
    "spec.combinatorics.combinations.increasing-digits",
    "spec.combinatorics.inclusion-exclusion.letters-envelopes",
    "spec.combinatorics.counting-principles.staircase",
    "spec.geometry.proof-methods.odd-coefficients",
    "spec.geometry.proof-methods.fermat-numbers",
    "spec.geometry.proof-methods.repunit-not-square",
    "spec.combinatorics.combinations.grid-triangles",
    "spec.trigonometry.compound-angles.cosine-product-sevenths",
    "spec.combinatorics.combinations.paths-below-diagonal",
  ],
};

export interface ShowcaseItem {
  id: string;
  title: string;
  stem: string;
  tier: number;
  rating: number;
  /** A written answer (marked against a rubric) rather than an auto-checked one. */
  written: boolean;
  /** Where the card leads: the problem itself, or the monthly page. */
  href: string;
}

/** A question's skill: its id without the last segment (content convention, SPEC §11.1). */
const skillOf = (id: string) => id.slice(0, id.lastIndexOf("."));

export async function loadShowcase(fetchFn: typeof fetch, course: CourseBundle): Promise<ShowcaseItem[]> {
  const ids = SHOWCASE[course.id] ?? [];
  const skills = [...new Set(ids.map(skillOf))];
  const [pools] = await Promise.all([Promise.all(skills.map((s) => loadQuestions(fetchFn, course.id, s).catch(() => [] as QuestionT[]))), loadWords(fetchFn)]);
  const byId = new Map(pools.flat().map((q) => [q.id, q]));
  const items: ShowcaseItem[] = [];
  for (const id of ids) {
    const q = byId.get(id);
    if (!q) continue;
    const served = serveOne(q, seededRandom(`showcase:${id}`));
    items.push({
      id,
      title: served.question.title ?? id,
      stem: served.question.stem,
      tier: tierOf(q.rating),
      rating: q.rating,
      written: q.parts.some((p) => !!p.rubric),
      href: sharePath(course.id, q, served.variant, served.words),
    });
  }
  items.sort((a, b) => a.rating - b.rating);
  // Tier 6: the monthly problems' public part (statement and rating).
  const monthly = [...(course.monthly ?? [])].sort((a, b) => b.month.localeCompare(a.month)).slice(0, 2);
  const problems = await Promise.all(
    monthly.map((m) => fetchFn(`/content/${course.id}/monthly/${m.month}-y${m.yearGroup}.json`).then((r) => (r.ok ? (r.json() as Promise<{ stem: string }>) : null)).catch(() => null)),
  );
  monthly.forEach((m, i) => {
    const p = problems[i];
    if (p) items.push({ id: `${m.month}-y${m.yearGroup}`, title: m.title, stem: p.stem, tier: 6, rating: m.rating, written: true, href: `/${course.id}/monthly?m=${m.month}` });
  });
  return items;
}

/** One mathematician per era, Antiquity to the Space Age (card ids in content/cards). */
export const MATHEMATICIANS = ["euclid", "brahmagupta", "descartes", "euler", "gauss", "noether", "terence-tao"];

export const ERA_NAMES: Record<string, string> = {
  antiquity: "Antiquity",
  "golden-age": "Golden Age",
  renaissance: "Renaissance",
  enlightenment: "Enlightenment",
  "steam-age": "Steam Age",
  "machine-age": "Machine Age",
  "space-age": "Space Age",
};

export interface Mathematician {
  id: string;
  name: string;
  era: string;
  portrait: string;
  credit: { author?: string; license?: string; source?: string };
}

interface EconomyCard {
  id: string;
  name: string;
  era: string;
  portrait?: { file?: string; author?: string; license?: string; source?: string };
}

/** The chosen mathematicians and their portrait credits (shown for every portrait, SPEC §13.11), plus the card count. */
export async function loadMathematicians(fetchFn: typeof fetch): Promise<{ people: Mathematician[]; cards: number }> {
  const economy = (await fetchFn("/content/economy.json").then((r) => (r.ok ? r.json() : null))) as { cards?: EconomyCard[] } | null;
  const cards = economy?.cards ?? [];
  const byId = new Map(cards.map((c) => [c.id, c]));
  const people = MATHEMATICIANS.flatMap((id) => {
    const c = byId.get(id);
    if (!c?.portrait?.file) return [];
    const { author, license, source } = c.portrait;
    return [{ id, name: c.name, era: ERA_NAMES[c.era] ?? c.era, portrait: `/content/cards/${c.portrait.file}`, credit: { author, license, source } }];
  });
  return { people, cards: cards.length };
}
