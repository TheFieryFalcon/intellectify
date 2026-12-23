# Physics Unit 4: Writing Queue

Rules: `docs/methods-queue/README.md` and `docs/science-questions.md`.

Claim: 2026-12-23 11:46

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `phys.electromagnetism.coulombs-law` | 15 | written |
| `phys.electromagnetism.electric-fields` | 25 | written |
| `phys.electromagnetism.electric-work` | 15 | written |
| `phys.electromagnetism.magnetic-fields` | 15 | written |
| `phys.electromagnetism.magnetic-force` | 40 | written |
| `phys.electromagnetism.motors` | 25 | written |
| `phys.electromagnetism.moving-conductor` | 15 | written |
| `phys.electromagnetism.induction` | 40 | written |
| `phys.electromagnetism.lenzs-law` | 25 | written |
| `phys.electromagnetism.transformers` | 25 | written |
| `phys.particles.charged-particles` | 40 | written |
| `phys.particles.relativistic-momentum` | 15 | written |
| `phys.particles.relativistic-energy` | 25 | written |
| `phys.quantum.light-waves` | 15 | written |
| `phys.quantum.photons` | 25 | written |
| `phys.quantum.photoelectric` | 40 | written |
| `phys.quantum.spectra` | 40 | written |
| `phys.quantum.duality` | 15 | written |
| `phys.quantum.cosmology` | 15 | written |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Electromagnetism: section quiz | written |
| Electromagnetism: Section Challenge | written |
| Particle accelerators and mass-energy: section quiz | written |
| Particle accelerators and mass-energy: Section Challenge | written |
| Quantum theory and cosmology: section quiz | todo |
| Quantum theory and cosmology: Section Challenge | written |
| Unit 4 quiz | todo |

## Needs the Owner

- `phys.electromagnetism.coulombs-law` and later skills use ε₀ = 8.85 × 10⁻¹² F m⁻¹, so 1/(4πε₀) = 8.99 × 10⁹, from memory of the SCSA data booklet. Answers allow for 9.00 × 10⁹. Check the value against the current booklet.
- `phys.electromagnetism.coulombs-law` (`ruler-picks-up-paper`, `charge-from-a-gradient` part b): charge that moves inside a neutral or charged metal object. The syllabus doesn't name it. Decide whether to keep them.
- `phys.electromagnetism.electric-fields` (`molecule-with-two-ends`, `twice-the-angle`): a polar molecule in a field, and a ball that swings when a field is switched on, with the identities given. The syllabus names neither. Decide whether to keep them.
- `phys.electromagnetism.electric-work` (`ball-that-never-rests`): a ball that takes on charge from each plate that it touches, explained in the question. Decide whether to keep it.
- `phys.electromagnetism.magnetic-fields` uses μ₀ = 4π × 10⁻⁷ T m A⁻¹, so μ₀/2π = 2.00 × 10⁻⁷. Answers allow for 1.26 × 10⁻⁶. Check the value against the current SCSA data booklet.
- `phys.electromagnetism.magnetic-fields` (`needle-under-a-wire`, `two-fields-at-right-angles`, `three-wires-in-a-triangle`): fields that add as vectors in two dimensions. The syllabus gives only the field of one wire. Decide whether to keep them.
- `phys.electromagnetism.magnetic-force`: the direction is taught with a right-hand palm rule (fingers along the field, thumb along the current, palm pushes). Confirm that this is the rule used in class.
- `phys.electromagnetism.magnetic-force` (`force-between-two-cables`, `why-parallel-currents-attract`, `loop-beside-a-cable`, `spring-that-dances`): the force between two currents, found in two steps from the field of a wire. The syllabus doesn't name it. Decide whether to keep them.
- `phys.electromagnetism.magnetic-force` (`ions-in-an-artery`, `wire-that-leaps`, `shape-does-not-matter`): a voltage from separated ions, a charge found from an impulse, and a proof about bent wires, each worked out from the course. Decide whether to keep them.
- `phys.electromagnetism.motors`: the torque on a coil is taught as τ = 2rF and as τ = NBIA cos θ, with θ from the field to the plane of the coil. The booklet may give only τ = 2rF. Confirm that both are fine.
- `phys.electromagnetism.motors` (`motor-on-the-mains`, `coil-that-moves-a-needle`, `two-coils-crossed`, `work-in-one-turn`, `round-coil`): a motor on alternating current, an old ammeter, two coils, the work in one turn and a coil of any shape, each explained in the question. The syllabus names none of them. Decide whether to keep them.
- `phys.electromagnetism.moving-conductor`: the tutorial completes the circuit, so it uses I = ε/R and the magnetic force on the rod against its motion, before Lenz's law is named. Confirm the overlap.
- `phys.electromagnetism.moving-conductor` (`motor-with-a-top-speed`, `rod-that-turns`, `how-far-does-it-coast`): a top speed set by the induced emf, a rod that turns about one end, and a stopping distance from the charge that passes. The syllabus names none of them. Decide whether to keep them.
- `phys.electromagnetism.induction`: the tilted coil is taught as Φ = BA sin θ with θ from the field to the *plane* of the coil, to match the motors tutorial. Some textbooks measure from the line at right angles to the plane and write cos θ. Confirm.
- `phys.electromagnetism.induction` (`current-in-two-steps`, `charge-that-was-pushed`, `rod-on-v-shaped-rails`, `field-of-the-earth-by-turning`, `a-sine-curve-from-circles`, `two-heaters-out-of-step`): the rms value of a current that isn't a sine curve, a charge from a change of flux, rails in a V, and proofs of the sine curve and of the factor √2. The syllabus names none of them. Decide whether to keep them.
- `phys.electromagnetism.lenzs-law`: the tutorial defines eddy currents, which the syllabus doesn't name, because braking and hotplates need them. Confirm.
- `phys.electromagnetism.lenzs-law` (`resistance-from-two-speeds`, `equal-areas`, `most-powerful-speed`, `plate-that-swings`, `ring-that-jumps`): two unknowns of a motor, areas under a graph of the emf, the largest power of a motor, and two known demonstrations. The syllabus names none of them. Decide whether to keep them.
- `phys.electromagnetism.transformers` (`two-possible-currents`, `resistance-seen-through-a-transformer`, `metal-saved-by-voltage`, `more-load-more-current`): a quadratic equation for the current in a line, solved on a calculator, a resistor behind a transformer, the metal in the cables, and why the primary current follows the load. The syllabus names none of them. Decide whether to keep them.
- `phys.particles.charged-particles` (`path-like-a-spring`, `focus-after-half-a-circle`, `drifting-along-a-border`, `field-that-switches-off-a-current`, `two-steps-to-the-electron`): a spiral path, circles that meet again, two fields side by side, an electron that turns back between plates, and the experiment that found the charge of the electron divided by its mass. The syllabus names none of them. Decide whether to keep them.
- `phys.particles.charged-particles`: the tutorial covers the linear accelerator, the cyclotron and the synchrotron. Confirm that all three belong in the course.
- `phys.particles.relativistic-momentum` (`push-until-it-is-fast`, `when-the-cyclotron-falls-behind`, `deflecting-a-very-fast-electron`): a constant force at high speed, the time for one turn at high speed, and the deflection found from the two components of the momentum. The syllabus names none of them. Decide whether to keep them.
- `phys.particles.relativistic-energy` (`hot-gas-in-a-box`, `mass-of-two-flashes`, `why-accelerators-collide-two-beams`, `pion-at-rest-decays`, `two-flashes-from-a-moving-particle`): the mass of a system, and energy and momentum together in collisions and decays. The syllabus gives the formulas but not these uses. Decide whether to keep them.
- `phys.quantum.light-waves`: the tutorial covers two slits with the path difference only, and says in words how the distance between bands changes. The formula λL/d is left for a proof (`formula-for-the-bands`). Decide whether to teach it.
- `phys.quantum.light-waves` (`film-over-one-slit`, `third-filter-lets-light-through`, `two-lamps-no-pattern`): a film over a slit, the component rule for filters, given in the question, and why two lamps make no bands. The syllabus names none of them. Decide whether to keep them.
- `phys.quantum.photons`: black body curves are taught in words, without a formula for the peak or the power. Confirm.
- `phys.quantum.photons` (`push-of-a-laser-beam`, `sail-driven-by-sunlight`, `stopping-an-atom-with-light`, `dust-that-the-sun-pushes-away`, `photon-with-a-little-less-energy`, `molecules-that-stop-vibrating`): the force of light, recoil and quantized vibrations, worked out from the course. The syllabus names none of them. Decide whether to keep them.
- `phys.quantum.photoelectric` (`sphere-that-charges-itself`, `spot-on-the-collector`, `free-electron-says-no`): a ball that charges itself, the spread of the electrons on the collector, and a proof that a free electron can't absorb a photon. The syllabus names none of them. Decide whether to keep them.
- `phys.quantum.spectra`: the tutorial says that electrons that hit an atom can give part of their energy, and explains the sharp X-ray peaks by a gap in a low level. Confirm that both belong in the course.
- `phys.quantum.spectra` (`steps-in-mercury-vapor`, `ion-with-one-electron`, `red-line-of-a-hot-star`, `atom-hits-atom`, `lines-and-atoms`, `radio-waves-from-huge-atoms`): the electron collision experiment, levels with 1/n², given in the question, lines in stars, and a counting proof. The syllabus names none of them. Decide whether to keep them.
- `phys.quantum.duality`: the tutorial says that a detector at the slits makes the bands disappear. The syllabus names only the experiment with one photon or electron at a time. Confirm.
- `phys.quantum.duality` (`layers-in-a-crystal`, `electron-between-two-walls`, `bohr-levels-from-waves`, `fast-electrons-need-relativity`): reflection from two layers of atoms, standing waves of an electron and the proof of Bohr's levels. The syllabus names none of them. Decide whether to keep them.
- `phys.quantum.cosmology` uses 1 ly = 9.46 × 10¹⁵ m, 1 pc = 3.09 × 10¹⁶ m = 3.26 ly and 1 AU = 1.50 × 10¹¹ m, and gives the Hubble constant in each question. Check them against the current SCSA data booklet.
- `phys.quantum.cosmology` (`parsec-from-its-definition`, `every-galaxy-sees-the-same`, `could-stars-have-made-it`): the parsec from an angle, a proof that no galaxy is at the center, and an estimate of the helium made by stars. The syllabus names none of them. Decide whether to keep them.
- Unit 4 skills written on 2026-12-23: `phys.particles.charged-particles` has only 3 questions about speeding up between plates, because `phys.electromagnetism.electric-work` already covers it. Add more if wanted.
- Electromagnetism Section Challenge (`cheapest-cable`, `three-coils-three-cables`, `speed-in-two-constants`, `no-field-inside-a-pipe`, `ring-that-remembers`, `one-force-two-names`): the least total cost, three-phase power, the field of a charged line, a metal without resistance, and magnetism from relativity, each explained in the question. The syllabus names none of them. Decide whether to keep them.
- Section Challenges in Unit 4 (`cheapest-cable`, `smallest-spot`, `why-atoms-do-not-collapse`): each finds a smallest value, by a derivative or by algebra. Physics students may not all take Methods. Decide whether this is fair.
- Particle accelerators Section Challenge (`why-momentum-needs-a-root`, `flash-that-comes-back`, `box-that-moves-itself`): where the momentum formula comes from, radiation that bounces off an electron, and Einstein's box. The syllabus names none of them. Decide whether to keep them.
- Quantum Section Challenge (`coating-that-hides-a-reflection`, `temperature-of-a-planet`, `missing-element`, `when-photons-work-together`, `why-is-the-night-sky-dark`, `atom-with-a-heavy-electron`, `climbing-photon`): thin films, the T⁴ law, X-ray peaks against Z, two photons for one electron, the dark night sky, a muon in an atom and gravity's effect on light, each explained in the question. The syllabus names none of them. Decide whether to keep them.
