/**
 * The home page's problem gallery (SPEC §16.5b): hand-picked problems from every course, Tier 1 to Tier 5, and the
 * monthly problems (Tier 6). Each visit draws one per tier (drawGallery). Loaded from the content files, so a problem
 * that's renamed or removed simply drops out. Numbers and names are filled from a fixed seed.
 * Also the home page's thinkers: one mathematician or philosopher from each era of the card collection (SPEC §13.7).
 */
import { tierOf } from "@intellectify/engine";
import { loadQuestions, loadWords, type CourseBundle, type QuestionT } from "./content";
import { seededRandom } from "./daily";
import { openedMonthly } from "./monthly";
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
  methods: [
    "meth.logarithms.log-models.time-to-double",
    "meth.differentiation.optimization.best-number-to-make",
    "meth.probability.conditional.percent-of-which-group",
    "meth.proportions.confidence-intervals.expected-to-miss",
    "meth.further-differentiation.trig-derivatives.rider-height",
    "meth.sequences.arithmetic-series.derive-the-formula",
    "meth.probability.independence.due-for-a-win",
    "meth.functions.quadratic-graphs.truck-under-an-arch",
    "meth.differentiation.derivative-meaning.filling-a-vase",
    "meth.trigonometry.equations.at-most-one-solution",
    "meth.logarithms.log-models.two-doses",
    "meth.trigonometry.angle-sums.always-the-same-total",
    "meth.further-differentiation.combined-rules.e-to-the-pi",
    "meth.logarithms.log-equations.wave-against-a-logarithm",
    "meth.sequences.geometric-series.one-less-than-a-power-of-two",
  ],
  chemistry: [
    "chem.solutions.solubility.gas-and-temperature",
    "chem.gases.kinetic-theory.cause-of-pressure",
    "chem.synthesis.enzymes.conditions-for-yeast",
    "chem.materials.covalent-networks.hardness-of-diamond",
    "chem.gases.intermolecular-forces.halogens-gas-liquid-solid",
    "chem.materials.covalent-molecular.sugar-in-the-circuit",
    "chem.materials.metallic-bonding.bending-and-shattering",
    "chem.materials.covalent-networks.two-dioxides",
    "chem.gases.shapes.which-are-flat",
    "chem.gases.kinetic-theory.balloon-in-a-freezer",
    "chem.acids.buffers.lake-on-limestone",
    "chem.organic.addition-polymers.why-the-bag-lasts",
    "chem.gases.kinetic-theory.why-helium-balloons-shrink",
    "chem.atoms.spectroscopy.shadow-of-a-flame",
    "chem.solutions.ph-scale.build-a-universal-indicator",
  ],
  physics: [
    "phys.quantum.photons.color-of-a-hotter-star",
    "phys.relativity.postulates.headlights-of-a-spacecraft",
    "phys.gravity.orbits.once-a-day",
    "phys.motion.impulse.egg-on-a-pillow",
    "phys.equilibrium-circular.circular-motion.why-airplanes-tilt",
    "phys.gravity.projectiles.off-a-jetty",
    "phys.gravity.gravitational-field.no-gravity-in-space",
    "phys.nuclear.half-life.gone-in-two-half-lives",
    "phys.quantum.duality.looking-at-the-slits",
    "phys.relativity.postulates.riding-beside-a-light-wave",
    "phys.gravity.gravitation.sun-pulls-harder",
    "phys.motion.newtons-laws.fan-on-a-sailing-cart",
    "phys.nuclear.nucleus.particles-that-bounce-back",
    "phys.gravity.gravitational-field.close-to-a-neutron-star",
    "phys.nuclear.quarks.quarks-changing-in-the-sun",
    "phys.quantum.spectra.radio-waves-from-huge-atoms",
    "phys.electricity.potential-difference.drops-that-charge-a-can",
  ],
};

export interface ShowcaseItem {
  id: string;
  /** The course's short name, shown on the card. */
  course: string;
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
      course: course.shortName,
      title: served.question.title ?? id,
      stem: served.question.stem,
      tier: tierOf(q.rating),
      rating: q.rating,
      written: q.parts.some((p) => !!p.rubric),
      href: sharePath(course.id, q, served.variant, served.words),
    });
  }
  // Tier 6: the monthly problems' public part (statement and rating).
  const monthly = openedMonthly(course.monthly).sort((a, b) => b.month.localeCompare(a.month)).slice(0, 2);
  const problems = await Promise.all(
    monthly.map((m) => fetchFn(`/content/${course.id}/monthly/${m.month}-y${m.yearGroup}.json`).then((r) => (r.ok ? (r.json() as Promise<{ stem: string }>) : null)).catch(() => null)),
  );
  monthly.forEach((m, i) => {
    const p = problems[i];
    if (p) items.push({ id: `${m.month}-y${m.yearGroup}`, course: course.shortName, title: m.title, stem: p.stem, tier: 6, rating: m.rating, written: true, href: `/${course.id}/monthly?m=${m.month}&y=${m.yearGroup}` });
  });
  return items;
}

/** The gallery's order: it opens on Tier 3 and loops round. */
export const GALLERY_TIERS = [3, 4, 5, 6, 1, 2];

/** One random problem per tier, in the gallery's order, with the courses spread as evenly as the tiers allow. */
export function drawGallery(pool: ShowcaseItem[], rand: () => number = Math.random): ShowcaseItem[] {
  const pick = <T>(list: T[]): T => list[Math.floor(rand() * list.length)]!;
  const used = new Map<string, number>();
  const uses = (course: string) => used.get(course) ?? 0;
  return GALLERY_TIERS.flatMap((tier) => {
    const items = pool.filter((p) => p.tier === tier);
    if (!items.length) return [];
    // The course first, so a course with more problems listed isn't drawn more often.
    const courses = [...new Set(items.map((p) => p.course))];
    const least = Math.min(...courses.map(uses));
    const course = pick(courses.filter((c) => uses(c) === least));
    used.set(course, uses(course) + 1);
    return [pick(items.filter((p) => p.course === course))];
  });
}

/** One thinker per era, Antiquity to the Space Age (card ids in content/cards). */
export const THINKERS = ["socrates", "brahmagupta", "descartes", "leibniz", "gauss", "noether", "terence-tao"];

export const ERA_NAMES: Record<string, string> = {
  antiquity: "Antiquity",
  "golden-age": "Golden Age",
  renaissance: "Renaissance",
  enlightenment: "Enlightenment",
  "steam-age": "Steam Age",
  "machine-age": "Machine Age",
  "space-age": "Space Age",
};

export interface Thinker {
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

/** The chosen thinkers and their portrait credits (shown for every portrait, SPEC §13.11), plus the card count. */
export async function loadThinkers(fetchFn: typeof fetch): Promise<{ people: Thinker[]; cards: number }> {
  const economy = (await fetchFn("/content/economy.json").then((r) => (r.ok ? r.json() : null))) as { cards?: EconomyCard[] } | null;
  const cards = economy?.cards ?? [];
  const byId = new Map(cards.map((c) => [c.id, c]));
  const people = THINKERS.flatMap((id) => {
    const c = byId.get(id);
    if (!c?.portrait?.file) return [];
    const { author, license, source } = c.portrait;
    return [{ id, name: c.name, era: ERA_NAMES[c.era] ?? c.era, portrait: `/content/cards/${c.portrait.file}`, credit: { author, license, source } }];
  });
  return { people, cards: cards.length };
}
