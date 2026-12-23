# Physics Unit 2: Writing Queue

Rules: `docs/methods-queue/README.md` and `docs/science-questions.md`.

Claim: 2026-12-23 01:52 UTC

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `phys.waves.wave-types` | 10 | written |
| `phys.waves.wave-properties` | 15 | written |
| `phys.waves.reflection-refraction` | 15 | written |
| `phys.waves.standing-waves` | 40 | written |
| `phys.waves.resonance` | 10 | written |
| `phys.nuclear.nucleus` | 10 | written |
| `phys.nuclear.decay` | 15 | written |
| `phys.nuclear.quarks` | 10 | written |
| `phys.nuclear.radiation-properties` | 10 | written |
| `phys.nuclear.half-life` | 25 | written |
| `phys.nuclear.dose` | 15 | written |
| `phys.nuclear.binding-energy` | 25 | written |
| `phys.nuclear.fission` | 15 | written |
| `phys.nuclear.fusion` | 15 | written |
| `phys.electricity.charge-current` | 10 | written |
| `phys.electricity.potential-difference` | 15 | written |
| `phys.electricity.resistance` | 15 | written |
| `phys.electricity.electrical-power` | 15 | written |
| `phys.electricity.circuits` | 40 | written |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Waves: section quiz | written |
| Waves: Section Challenge | written |
| Ionizing radiation and nuclear reactions: section quiz | written |
| Ionizing radiation and nuclear reactions: Section Challenge | written |
| Electrical forces and energy: section quiz | written |
| Electrical forces and energy: Section Challenge | written |
| Unit 2 quiz | todo |

## Needs the Owner

- `phys.nuclear.decay`: conservation is taught for the number of nucleons, charge, energy and momentum. Lepton number is left out. Confirm that the syllabus doesn't need it.
- `phys.nuclear.decay` (`heaviest-element`, `track-that-isnt-there`): making oganesson, and finding an antineutrino's momentum with vectors. The syllabus names neither. Decide whether to keep them.
- `phys.nuclear.quarks` (`antiparticle-quarks`, `always-a-whole-charge`, `new-particle-from-energy`): antiquarks and particles made of two quarks, each explained in the question. Decide whether to keep them.
- `phys.nuclear.radiation-properties` (`half-thickness-of-lead`, `distance-or-lead`) and `phys.nuclear.dose` (`lead-for-the-shift`): the thickness that halves gamma rays, and the area of a sphere for the fall with distance, both explained in the question. Decide whether to keep them.
- `phys.nuclear.half-life`: *activity* and the becquerel are taught here. A time or half-life that isn't a whole number of half-lives is found by solving on a calculator, with no logarithms. Confirm.
- `phys.nuclear.half-life` and other skills: the answer checker has no units for days, years or u, so those answers are asked for "in days", "in years" or "in u" and typed as numbers. Decide whether to add the units.
- `phys.nuclear.dose`: quality factors are 1 (gamma, beta), 3 (slow neutrons), 10 (fast neutrons) and 20 (alpha), from memory of the SCSA data booklet. Questions give the neutron values. Check them against the current booklet.
- `phys.nuclear.binding-energy`, `phys.nuclear.fission`, `phys.nuclear.fusion`: use 1 u = 931 MeV, 1 u = 1.66 × 10⁻²⁷ kg and c = 3.00 × 10⁸ m s⁻¹, from memory of the booklet. The masses in the tables are of nuclei, not atoms. Check the values and confirm the choice.
- `phys.nuclear.binding-energy` (`peak-of-the-curve`, `mirror-nuclei`, `electron-meets-positron`): a formula for the whole curve, the potential energy of two protons, and annihilation, with the data given. Decide whether to keep them.
- `phys.nuclear.fission` (`one-percent-too-many`, `size-of-the-critical-ball`) and `phys.nuclear.fusion` (`too-cold-to-fuse`, `thermostat-of-the-sun`): delayed neutrons, a model of the critical mass, the energy of particles in a plasma, and the balance inside a star, each explained in the question. Decide whether to keep them.
- `phys.electricity.charge-current` (`slower-than-a-snail`, `charge-comes-in-lumps`): the speed of electrons in a wire, and Millikan's measurements. The syllabus names neither. Decide whether to keep them.
- `phys.electricity.potential-difference` (`pulling-charged-plates-apart`, `tubes-of-an-accelerator`): the energy of two charged plates, as an average potential difference, and a particle accelerator, both explained in the question. Decide whether to keep them.
- `phys.electricity.resistance`: the tutorial says in words how resistance depends on material, length, thickness and temperature, and introduces diodes and thermistors. The formula R = ρl/A isn't used. Confirm that the syllabus doesn't need it.
- `phys.electricity.resistance` (`strain-gauge`, `every-square-the-same`) and `phys.electricity.electrical-power` (`wire-that-melts`): use proportions between resistance, length and area, given in the question or shown in it. Decide whether to keep them.
- `phys.electricity.circuits` (`resistance-inside-a-battery`, `headlights-dim`) and the electricity Section Challenge (`shock-from-an-eel`, `two-real-batteries`): the resistance inside a battery, explained in the question without the terms internal resistance or emf. Decide whether to keep them, or to teach it.
- `phys.electricity.circuits` (`across-a-cube`) and the waves Section Challenge (`faster-than-its-own-sound`): known puzzles, but every step follows from the course. Decide whether to keep them.
- The curriculum has no skill for electrical safety (fuses, circuit breakers, earth wires). A few questions touch on it. Check whether the syllabus needs it.
- The nuclear Section Challenge (`when-splitting-pays`, `chain-that-dies-out`, `heavy-stars-die-young`): formulas for the energy of a nucleus, chances in a chain reaction, and the power of stars, each given in the question. Decide whether to keep them.
- Checks: `verify` can't return a "select all" answer with more than one option, so such a part can't share a question with a calculated part. Decide whether to change this.
