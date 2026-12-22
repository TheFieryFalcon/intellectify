# Physics Unit 1: Writing Queue

Rules: `docs/methods-queue/README.md` and `docs/science-questions.md`.

Claim: 2026-12-22 21:14 UTC

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `phys.motion.uncertainty` | 25 | written |
| `phys.motion.vectors` | 15 | written |
| `phys.motion.displacement-velocity` | 10 | written |
| `phys.motion.uniform-acceleration` | 40 | written |
| `phys.motion.motion-graphs` | 25 | written |
| `phys.motion.vertical-motion` | 15 | written |
| `phys.motion.free-body-diagrams` | 15 | written |
| `phys.motion.newtons-laws` | 40 | written |
| `phys.motion.weight-friction` | 15 | written |
| `phys.motion.inclined-planes` | 25 | written |
| `phys.motion.momentum` | 25 | written |
| `phys.motion.impulse` | 15 | written |
| `phys.energy.conservation-energy` | 25 | written |
| `phys.energy.work` | 15 | written |
| `phys.energy.collisions` | 15 | written |
| `phys.energy.power` | 15 | written |
| `phys.energy.kinetic-theory` | 10 | written |
| `phys.energy.heat-capacity` | 15 | written |
| `phys.energy.latent-heat` | 15 | written |
| `phys.energy.thermal-equilibrium` | 25 | written |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Motion and forces: section quiz | written |
| Motion and forces: Section Challenge | written |
| Mechanical and thermal energy: section quiz | written |
| Mechanical and thermal energy: Section Challenge | written |
| Unit 1 quiz | todo |

## Needs the Owner

- `phys.motion.uncertainty`: the tutorial uses half of the smallest division for a scale, one unit in the last digit for a digital display and half of the range for repeats. Schools differ on the digital rule. Confirm these.
- `phys.motion.uncertainty` (`steady-tap`): asks whether any straight line can pass through all the uncertainty bars. It doesn't find the uncertainty of a gradient. Decide whether to keep it.
- `phys.motion.newtons-laws`: the tutorial gives W = mg, because lifts and hanging masses need it. `phys.motion.weight-friction`, which comes next, covers it in full. Confirm the overlap.
- `phys.motion.newtons-laws` (`pulley-that-moves`) and `phys.motion.inclined-planes` (`wedge-that-accelerates`): Tier 5 questions with a movable pulley and an accelerating wedge. The syllabus names neither. Decide whether to keep them.
- `phys.motion.inclined-planes` (`quickest-roof`) and `phys.motion.weight-friction` (`best-angle-to-pull`): Tier 5 questions that need the lowest point of a graph on a graphics calculator. Confirm that this is fair in Physics.
- Written share: `uncertainty` (31%), `displacement-velocity` (29%), `motion-graphs` (28%), `uniform-acceleration` (27%) and `weight-friction` (26%) are above the 15 to 25% for Physics, counting any question with a written part. Decide whether this matters.
- `phys.energy.heat-capacity`, `phys.energy.latent-heat`, `phys.energy.thermal-equilibrium`: questions leave out the values for water, ice and steam, as booklet constants. The keys use 4.18 × 10³ (water), 2.10 × 10³ (ice), 3.34 × 10⁵ and 2.26 × 10⁶. Check these against the current SCSA data booklet.
- `phys.motion.momentum` (`two-stones-one-at-a-time`, `ball-against-the-wall`) and `phys.energy.power` (`flight-of-a-bird`): Tier 5 questions on thrown masses, repeated throws and the lowest point of a graph on a calculator. The syllabus names none of them. Decide whether to keep them.
- `phys.energy.work` (`force-distance-graph`, `stretching-a-spring`, `rope-half-the-force`) and `phys.energy.heat-capacity` (`capacity-that-changes`): work from the area under a force-distance graph, a spring, a movable pulley, and energy from an area under a graph of c. The syllabus names none of them. Decide whether to keep them.
- `phys.energy.collisions` (`relative-speed-reversed`, `best-target-mass`): algebra proofs about elastic collisions. Decide whether they suit Physics.
- `phys.energy.kinetic-theory`: the tutorial teaches that the average translational kinetic energy is proportional to the temperature in kelvin, and T = °C + 273. The syllabus point doesn't mention a ratio. Confirm this.
- `phys.energy.power`: the percentage of energy that is useful is taught without the word "efficiency", which the curriculum doesn't list. Decide whether to define the term.
- CI: SymPy checks only the question files changed in the latest push. If a push fails in the content build and the fix touches other files, the first files are never verified, although CI turns green. It happened to `impulse`, `power` and `heat-capacity`, which were pushed again so that they were checked. Decide whether `scripts/checks-plan.mjs` should compare with the last green commit.
- Motion and forces Section Challenge (`letting-go-of-a-spring`, `twisting-out-a-cork`, `sailing-toward-the-wind`, `four-against-four`): the force of a spring, friction as a vector, the force on a sail and a pulley that hangs from a pulley. Each idea is explained in the question. The syllabus names none of them. Decide whether to keep them.
- Mechanical and thermal energy Section Challenge (`gases-that-escape`, `milk-now-or-later`, `throwing-a-ball-on-a-train`, `ball-in-the-middle`): the speed of gas particles, cooling at a rate proportional to a temperature difference, work seen from the ground and from a train, and an elastic collision formula given in the question. The syllabus names none of them. Decide whether to keep them.
