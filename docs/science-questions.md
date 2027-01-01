# Writing Chemistry and Physics

The owner's rules for the two science courses, on top of the ones for every course (SPEC §3.1, §4, §7.1, §9, §11). They apply to questions, solutions, rubrics and tutorials. Model content: `content/questions/chemistry/unit1/reactions/`, `content/questions/physics/unit1/motion/` and the tutorials of the same skills.

## Wording

- **Use the technical term.** Empirical formula, effervescence, precipitate, decomposes, aqueous, diatomic, reduces, heated to constant mass, produced. Not "full formula", "bubbles", "breaks down", "made". Use the terms of the SCSA syllabus. American spelling (aluminum, sulfur, vapor).
- **Never state what the student is expected to know.** The question gives the situation and the data, as an exam would, and nothing else. Leave out:
  - reminders of what a term rules out ("not ionic", "full formulas only", "state symbols are not needed"). "Balanced equation" means a molecular equation, so ions are wrong; a question that wants ions says "ionic equation"
  - formulas the student should know or work out from a name
  - equations the student should be able to write. Give one only when the reaction isn't in the course
  - molar masses, atomic masses and constants that are in the SCSA data booklet, and formulas from it. The solution shows the values it uses
  - "show your working", "to 3 significant figures", "include units", and the name of the method
- Ask for state symbols only when they are the point ("including state symbols"), and set `states: true` only then.

## Organic salts

Write an organic salt like the organic substance it came from, **with the metal last**: `CH3COONa`, `(CH3COO)2Ca`, `C17H35COOK`. Never `NaCH3COO` or `Ca(CH3COO)2`. The checker and the build enforce it. Many students lose points here, so every skill where these salts appear has questions that need one written, at more than one tier, and the tutorial says why.

## Calculations that are out of scope in Chemistry

- Nothing that needs a quadratic equation.
- No calculations with $K$, $K_a$ or buffers. Expressions for them, and what a large or small value means, are in.
- $K_w$ and pH calculations for strong acids and bases are in.

## Significant figures and units

- Every calculated answer is to 3 significant figures: `sigFigs: 3`. The question doesn't say so.
- **Appropriate figures.** Some Chemistry questions (at least 1 in 8 of the calculated ones, spread over the skills, never in Physics) say "Give the answer to the appropriate number of significant figures". Add `workOutSigFigs: true` and set `sigFigs` to what the data give. Vary the data: leading zeros, trailing zeros, one value less precise than the rest, exact coefficients, and a difference of two readings, which keeps their decimal places and so loses figures. All variants of a question need the same number. A pH has as many decimal places as the concentration has significant figures, so count its figures that way.
- `unit` and `anyUnit: true` on every quantity: any equivalent unit counts (0.500 kJ for 500 J). Leave `anyUnit` off only when the question asks for a particular unit.
- Give the key to at least one more figure than the answer needs, from exact values. `verify` checks this.
- `tolerance` allows for rounding part of the way and for booklets that differ in the last figure: 0.005 for a calculation of several steps. None for one step.

## The data booklets

Values follow the SCSA booklets (Year 11 Physics 2025, the others 2026), never memory. Students have them, so questions leave these out:

- **Chemistry:** atomic masses, $R$, $N_A$, $K_w$, 22.71 L mol⁻¹ at 0°C and 100 kPa, solubility, colors, standard electrode potentials (the table in the tutorial `chem.redox.electrode-potentials` matches), and the names and structures of the 20 α-amino acids.
- **Physics, Year 11:** $g = 9.80$, $c$, $e$, 1 eV, 1 u = $1.66 \times 10^{-27}$ kg = 931 MeV, the masses of the electron, proton, neutron and alpha particle, −273°C, specific heat capacities of water ($4.18 \times 10^3$), ice ($2.10 \times 10^3$) and steam ($2.00 \times 10^3$), latent heats of water ($3.34 \times 10^5$ and $2.26 \times 10^6$), and quality factors (gamma and beta 1, slow neutrons 3, fast neutrons 10, alpha 20).
- The speed of sound is 346 m s⁻¹ in air at 25°C. Give another value when the air isn't at 25°C.
- **Physics, Year 12:** $g = 9.80$, $G$, $c$, $h$, $\varepsilon_0$, $\mu_0$, the masses of the electron and proton, $e$, 1 eV, 1 AU, 1 light-year, 1 Mpc, and the Earth (radius $6.37 \times 10^6$ m, mass $5.97 \times 10^{24}$ kg), the Moon and the Sun.
- **Not in them, so questions give them:** the ranges of indicators, equilibrium constants, any potential missing from the table, and in Year 12 Physics the masses of the neutron and the alpha particle.
- Copper metal is "salmon pink". An answer of "red-brown" counts too.
- $\ce{PbCl2}$, $\ce{PbBr2}$ and $\ce{Sr(OH)2}$ are slightly soluble, and sulfides are insoluble except with group 1 ions and $\ce{NH4+}$.

## Equations and formulas

- `type: formula` and `type: chemical-equation`, typed as `Fe^3+`, `(NH4)2SO4`, `CuSO4·5H2O`, `2H2 + O2 -> 2H2O`, `N2 + 3H2 <=> 2NH3`, `e^-`. The build checks that a key balances, so they need no `verify`.
- `accept` lists other correct ways to write a formula (`CH3CH2OH`, `C2H5OH`), when the question allows them.
- `arrow: true` only when the question turns on whether the reaction is reversible.
- In Markdown, write chemistry as `$\ce{…}$`.

## Drawings

- **Structures:** `type: structure`, keyed in SMILES (SPEC §9.2), for Lewis structures (`lonePairs: true`), structural formulas and repeating units (`*` for each open bond). It is checked exactly and costs no marking, so prefer it to describing a structure in words. Quote the SMILES. Show the structure in the solution with a ` ```molecule ` block.
- **Graphs, energy profiles, cells and shapes in three dimensions:** a written part with `drawing: true`, or `drawing: { x: Time, y: Rate }` to start with axes. Ask for the drawing ("Draw a rate-time graph …"), say what to label, and write criteria for what the drawing shows. A machine describes the drawing to the marker, so a criterion can't depend on exact heights or neatness; ask for labels where a size matters.
- Ask the student to draw, never to "describe a drawing".

## Written answers

- **Chemistry: at least 45% of a skill's questions are written** (rubric-marked), and at least 60% in skills that are mostly explanation (bonding, trends, equilibrium shifts, collision theory, acid strength, properties of materials). The exam is mostly explanation, so this is well above the maths courses.
- **Physics: about the same share as Methods and Specialist outside Geometry**, 15 to 25%.
- **Stoichiometry.** At least a third of the questions in a stoichiometry skill are full written calculations. Their rubric has one criterion for clear subjects (Clarity): every line names the quantity and the substance, n(NaOH) = cV = …. It has one for the mole ratio (Reasoning), one for the final value with its unit and figures (Precision), and the rest for the steps (Calculation).
- **Explanations.** The rubric has at least one Precision criterion that names the exact terms needed (for example "electrostatic attraction between cations and delocalized electrons"), and separate Reasoning criteria for the cause and for the link to the effect. An answer in vague words must lose points.
- Every solution is set out as a full-score answer: subjects on every line in Chemistry; the relationship first, then values, and a direction for a vector, in Physics.

## Tiers

The scale is the exam's, as in every course (SPEC §4). Tier 3 is a typical ATAR exam question in that subject, Tier 4 the hardest part of one, and Tier 5 beyond it: an unfamiliar setting or two ideas that have to be joined. Tier 5 never needs content outside the course.

| Tier | Chemistry | Physics |
|---|---|---|
| 1 | One fact, definition or formula; one-step n = m/M | One relationship, one step |
| 2 | A routine equation; two-step calculation; state and link one cause | Two or three steps, no choice of method |
| 3 | Mass to mass through an equation; explain a trend with cause and effect | Choose the relationship; resolve a vector, then use it |
| 4 | Limiting reagent with purity or a gas; back titration; explain a result that looks wrong | Stages or connected objects; a graph that has to be made linear first |
| 5 | Unknowns found from two pieces of data; compare competing explanations of new data | An unfamiliar system that needs two sections joined |

Section Challenges in science take the same shape as the others. Practical and data questions (controlled variables, graphs, validity) belong in the skill they are about: about 1 question in 8.

## Uncertainty in Physics

Uncertainty has its own skill, `phys.motion.uncertainty`, the first in Unit 1.

- Its settings need only everyday quantities (lengths, times, masses, areas, densities, average speeds), since it comes before the rest of the course.
- Combining: add absolute uncertainties for a sum or difference, add percentage uncertainties for a product or quotient, and count the percentage uncertainty once for each power.
- Percentage uncertainties are to 3 significant figures like every other answer. Choose the data so an absolute uncertainty comes out exact at 1 or 2 significant figures, and leave `sigFigs` off it. Ask for a value and its uncertainty as separate parts.
- Leave out the uncertainty of a gradient from its steepest and shallowest lines: the syllabus asks only for uncertainty bars to be used when drawing a line of best fit.
- Other Physics skills may use uncertainty in a practical question, with this skill as a secondary one, but don't teach it again.
