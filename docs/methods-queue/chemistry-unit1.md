# Chemistry Unit 1: Writing Queue

Rules: `docs/methods-queue/README.md` and `docs/science-questions.md`.

Claim: 2026-12-22 20:27 UTC

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `chem.atoms.atomic-structure` | 15 | written |
| `chem.atoms.periodic-trends` | 25 | written |
| `chem.atoms.spectroscopy` | 15 | written |
| `chem.atoms.isotopes` | 10 | written |
| `chem.atoms.relative-atomic-mass` | 15 | written |
| `chem.materials.mixtures` | 10 | written |
| `chem.materials.nanomaterials` | 10 | written |
| `chem.materials.ionic-formulas` | 15 | written |
| `chem.materials.ionic-bonding` | 15 | written |
| `chem.materials.metallic-bonding` | 15 | written |
| `chem.materials.covalent-molecular` | 15 | written |
| `chem.materials.covalent-networks` | 15 | written |
| `chem.materials.bonding-properties` | 25 | written |
| `chem.materials.percentage-composition` | 10 | written |
| `chem.materials.naming-hydrocarbons` | 15 | written |
| `chem.materials.hydrocarbon-reactions` | 15 | written |
| `chem.reactions.equations` | 15 | written |
| `chem.reactions.enthalpy` | 15 | written |
| `chem.reactions.fuels` | 10 | written |
| `chem.reactions.mole` | 15 | written |
| `chem.reactions.mass-stoichiometry` | 40 | written |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Properties and structure of atoms: section quiz | written |
| Properties and structure of atoms: Section Challenge | written |
| Properties and structure of materials: section quiz | written |
| Properties and structure of materials: Section Challenge | written |
| Chemical reactions: reactants, products and energy change: section quiz | written |
| Chemical reactions: reactants, products and energy change: Section Challenge | written |
| Unit 1 quiz | todo |

## Needs the Owner

- `chem.atoms.atomic-structure` (`second-electron-for-oxygen`, `how-much-nucleus-does-it-feel`): Tier 5 questions on the energy of gaining an electron and on one-electron ions, with the data given. The syllabus names neither. Decide whether to keep them.
- `chem.atoms.periodic-trends` (`dips-in-the-graph`): gives sublevels in the stem to explain the dips from Be to B and from N to O. The syllabus stops at energy levels. Decide whether to keep it, with `gallium-is-too-small` (18 electrons in the third level) and `electronegativity-from-energies` (Mulliken's scale).
- `chem.atoms.periodic-trends`: ionization energies are in kJ mol⁻¹ before the mole is taught (1.3), so the tutorial calls it the energy for a certain very large number of atoms. Confirm that this is enough.
- `chem.atoms.isotopes` (`how-identical-are-they`): shows that isotopes can react at different speeds, with the data given, although the syllabus says that their chemical properties are the same. Decide whether to keep it.
- `chem.atoms.relative-atomic-mass`: the tutorial describes a mass spectrometer that separates ions with a magnetic field. The rubrics accept other ways of separating by mass-to-charge ratio. Confirm that this is the kind to teach.
- `chem.materials.mixtures` (`boils-like-a-pure-liquid`, `two-stage-column`): a mixture that boils at one temperature, and repeated distillation as a ratio. Each idea is explained in the question. Decide whether to keep them.
- `chem.materials.ionic-formulas`: students are expected to know 13 polyatomic ions by heart (the table in the tutorial). Confirm the list against what the exam expects.
- `chem.materials.ionic-bonding` (`a-solid-that-conducts`): silver iodide conducts as a solid, with the experiment given. It is an exception to the rule in the syllabus. Decide whether to keep it.
- `chem.materials.metallic-bonding`: the tutorial and rubrics describe cations and delocalized electrons, as `docs/science-questions.md` does, but the curriculum summary says "metal atoms and delocalized electrons". Confirm that cations is the wording to require.
- `chem.materials.metallic-bonding` (`atoms-that-get-in-the-way`) and `chem.materials.bonding-properties` (`teeth-of-a-drill`): mixtures of metals and composites, with the data given. The syllabus names neither. Decide whether to keep them.
- `chem.materials.covalent-networks` (`diamonds-with-other-atoms`) and `chem.materials.bonding-properties` (`silicon-when-hot`): how semiconductors conduct, without the term. Decide whether to keep them.
- `chem.materials.naming-hydrocarbons`: *cis* and *trans* forms are left out, so but-2-ene counts as one compound. Structures are typed as condensed formulas, because the app has no way to draw one. Confirm both.
- `chem.materials.hydrocarbon-reactions` (`cutting-the-double-bond`, `one-flash-of-light`): ozone cutting a double bond, and the steps of a substitution reaction. Each is explained in the question. Decide whether to keep them.
- `chem.materials.hydrocarbon-reactions`: it needs balanced equations, but `chem.reactions.equations` comes later in the map. Its tutorial links there. Decide whether to make equations a suggested prerequisite.
- `chem.reactions.enthalpy`: the checker marks a value typed with a plus sign ("+181 kJ") wrong, with the message "Give the answer to 3 significant figures". Chemists write the sign of a positive ΔH, so no question here has a positive ΔH as an auto-marked answer. Decide whether to accept the sign: Units 2 to 4 need positive values too.
- `chem.reactions.enthalpy`: ΔH is in kJ for the moles in the equation as written, not kJ mol⁻¹. Heat and amount comes before the mole (`chem.reactions.mole`) in the map, so the tutorial explains a mole in one line. Confirm both, or make the mole a prerequisite.
- `chem.reactions.enthalpy` (`broken-minus-formed`, `strongest-bond-best-fuel`, `reaction-nobody-can-measure`): ΔH from bond energies, and one ΔH from two others by conservation of energy, with the data given. The syllabus asks only for the explanation. Decide whether to keep them.
- `chem.reactions.fuels`: calls the fuel petrol, as WA does, not gasoline. Confirm.
- `chem.reactions.fuels` (`how-long-to-repay`, `wood-instead-of-coal`): the emission figures are rounded typical values, not from one source. Confirm that this is enough.
- `chem.reactions.mass-stoichiometry` (`best-antacid-tablet`): needs equations for acids with bases and carbonates, which are taught in 2.2. Decide whether to give them.
- `chem.atoms.ch.helium-that-thinks-it-is-hydrogen`, `chem.atoms.ch.x-rays-put-the-table-in-order` and `chem.materials.ch.why-magnesium-gives-two`: muons, X-rays from inner electrons, and adding up the energies of forming an ionic solid. Each is explained in the question, but none is in the syllabus. Decide whether to keep them.
