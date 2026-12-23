# Physics Unit 3: Writing Queue

Rules: `docs/methods-queue/README.md` and `docs/science-questions.md`.

Claim: 2026-12-23 05:36 UTC

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `phys.equilibrium-circular.center-of-mass` | 12 | written |
| `phys.equilibrium-circular.torque` | 17 | written |
| `phys.equilibrium-circular.static-equilibrium` | 41 | written |
| `phys.equilibrium-circular.circular-motion` | 40 | written |
| `phys.equilibrium-circular.circular-energy` | 17 | written |
| `phys.gravity.gravitation` | 19 | written |
| `phys.gravity.gravitational-field` | 19 | written |
| `phys.gravity.gravitational-work` | 18 | written |
| `phys.gravity.projectiles` | 41 | written |
| `phys.gravity.orbits` | 40 | tutorial |
| `phys.relativity.postulates` | 14 | tutorial |
| `phys.relativity.simultaneity` | 13 | tutorial |
| `phys.relativity.time-length-velocity` | 26 | tutorial |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Static equilibrium and circular motion: section quiz | todo |
| Static equilibrium and circular motion: Section Challenge | todo |
| Gravity and motion: section quiz | todo |
| Gravity and motion: Section Challenge | todo |
| Special relativity: section quiz | todo |
| Special relativity: Section Challenge | todo |
| Unit 3 quiz | todo |

## Needs the Owner

- `phys.equilibrium-circular.center-of-mass` (`sign-with-one-arm`, `steadiest-can`): the center of mass of two parts, with the formula given in the question. The syllabus asks only how its location decides stability. Decide whether to keep them.
- `phys.equilibrium-circular.torque` (`runaway-spool`): a known puzzle, but every step follows from torque about the point of contact, which the question names. Decide whether to keep it.
- `phys.equilibrium-circular.static-equilibrium` (`three-lines-one-point`, `rough-wall-and-rough-floor`, `two-fingers-under-a-ruler`): a proof that three forces meet at a point, friction at both ends of a ladder, and a known demonstration. The syllabus names none of them. Decide whether to keep them.
- The answer checker has no unit for tonnes, so those answers are asked for "in tonnes" and typed as numbers. Decide whether to add it.
- `phys.equilibrium-circular.circular-motion` (`banked-and-rough`, `ball-in-a-funnel`, `whirling-rope`): friction on a banked curve, a ball inside a cone, and the tension inside a heavy rope, each worked out from the forces. The syllabus names none of them. Decide whether to keep them.
- `phys.equilibrium-circular.circular-energy` (`sliding-off-a-dome`, `string-goes-slack`): the net force toward the center at a point that is neither the top, the bottom nor level with the center, which needs a component of the weight. Decide whether to keep them.
- `phys.gravity.gravitation` and later skills use G = 6.67 × 10⁻¹¹, and 5.97 × 10²⁴ kg and 6.38 × 10⁶ m for the Earth, 7.35 × 10²² kg for the Moon and 1.99 × 10³⁰ kg for the Sun, from memory of the SCSA data booklet. Answers allow for 6.37 × 10⁶ m. Check the values against the current booklet.
- `phys.gravity.gravitation` (`pull-of-the-tides`, `ball-with-a-hole`): tides, and the pull of a ball with a hollow, both explained in the question. Decide whether to keep them.
- `phys.gravity.gravitational-field` (`deep-mine-high-balloon`, `ore-under-the-desert`, `close-to-a-neutron-star`): the field inside a planet, the extra field of an ore body, and the stretching of an object near a star, each explained in the question. Decide whether to keep them.
- `phys.gravity.gravitational-work`: far above a planet, the work is taught as the area under a force-distance graph, or the average force times the distance when the graph is nearly straight. The formula with 1/r appears only in `never-coming-back`, where it is given. Confirm this, and that the syllabus needs no more.
- `phys.gravity.projectiles` (`two-ways-to-the-target`, `ball-down-a-shaft`, `weightless-on-purpose`): a quadratic in tan θ with the identity given, a ball that bounces between walls, and the circle that fits the top of a path. Decide whether to keep them.
- CI can't check new content while `content/questions/methods/unit3/integrals/exp-trig-integrals.yaml` isn't valid YAML (Year 12 review, commit 5a0ffe2, also noted in `chemistry-unit3.md`). `exponential-times-x-backward` was moved, but its parts and solution stayed behind. Moving them back under the question fixes it. The file is outside this lane, so it was left alone.
- Skills marked `tutorial` from `phys.gravity.orbits` on have their tutorial and all of their questions pushed. Only green CI is missing, because of the line above. Once CI can run, fix what it reports and mark them `written`.
- `phys.gravity.orbits` (`twin-stars`, `two-unequal-stars`, `missing-mass`, `always-between-earth-and-sun`): two stars around a common point, the mass inside a galaxy, and a spacecraft held in line by the Earth and the Sun, each worked out from the forces. The syllabus names only satellites and planets. Decide whether to keep them.
- `phys.gravity.orbits`: a geostationary period of 24 hours is used, not 23 h 56 min. Confirm.
- `phys.relativity.time-length-velocity`: speeds as multiples of *c* are typed as numbers alone, and years as numbers, because the checker has no unit for either. Decide whether to add them.
- `phys.relativity.time-length-velocity` (`long-train-short-tunnel`): a known puzzle about a contracted train, but the question names the two lengths and the order of the strikes as the steps. Decide whether to keep it.
- `phys.relativity.time-length-velocity` (`one-message-a-year`, `slanted-rod`, `clock-on-an-airplane`): radio messages from a moving spacecraft, contraction of a slanted rod, and an approximation that is given. The syllabus names none of them. Decide whether to keep them.
- `phys.relativity.postulates` and `phys.relativity.simultaneity` have a few calculations (an echo from a spacecraft, the time between two arrivals of light). The syllabus asks only for explanations. Decide whether to keep them.
