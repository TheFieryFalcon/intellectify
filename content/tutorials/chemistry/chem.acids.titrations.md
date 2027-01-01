---
skill: chem.acids.titrations
status: draft
terms:
  - term: primary standard
    definition: A substance pure and stable enough that a solution of known concentration can be made by weighing it.
  - term: burette
    definition: A long tube with a scale and a tap, used to deliver a measured volume of solution in a titration.
  - term: pipette
    definition: A glass tube that delivers one fixed volume accurately, such as 20.00 mL.
  - term: aliquot
    definition: A volume of solution measured with a pipette, taken from a larger volume.
  - term: titer
    definition: The volume delivered from the burette in one titration, from the start to the end point.
  - term: concordant titers
    definition: Titers that agree closely, usually within 0.10 mL of each other.
  - term: back titration
    definition: A method in which a measured excess of a reactant is added to a sample, and the amount left over is found by titration.
---
## Key ideas

**What a titration gives.** At the [equivalence point](/chemistry/learn/chem.acids.indicators), the acid and the base have reacted in the mole ratio of the equation. If the concentration of one solution is known, the volumes give the concentration of the other.

In the equation, write the salt of an organic acid with the metal last, because it takes the place of the hydrogen that was lost: $\ce{CH3COOH}$ gives $\ce{CH3COONa}$ and $\ce{(CH3COO)2Ba}$.

**Standard solutions.** The known solution is a [standard solution](/chemistry/learn/chem.atoms.spectroscopy). The best way to make one is to weigh a **primary standard**. This is a substance that

- is available very pure
- doesn't react with, or absorb, anything from the air
- has a known formula, and dissolves in water
- has a high molar mass, so that a small error in weighing matters less.

Anhydrous sodium carbonate is a common one. Sodium hydroxide isn't suitable: it absorbs water from the air and reacts with carbon dioxide. A solution of it has to be titrated against a primary standard first.

To make the solution, weigh the solid and dissolve it in a beaker of distilled water. Rinse everything into a volumetric flask, which holds one exact volume. Add distilled water up to the line, and mix.

**The measurements.** A **pipette** delivers an **aliquot** of one solution into a conical flask, and an indicator is added. The other solution is added from a **burette** until the color just changes. The volume delivered is the **titer** (also spelled *titre*):

$$\text{titer} = \text{final reading} - \text{initial reading}$$

The titration is repeated until there are **concordant titers**, which agree within 0.10 mL. Only these are averaged. The first one is usually a rough trial, so it is left out.

**Rinsing.** What is left inside the glassware matters.

| Glassware | Rinse last with | Reason |
|---|---|---|
| burette | the solution it will hold | water would dilute the solution |
| pipette | the solution it will hold | water would dilute the solution |
| conical flask | distilled water | the solution would add extra moles |
| volumetric flask | distilled water | the solution would add extra moles |

Water in the conical flask does no harm. The number of moles in the aliquot is already fixed.

**Dilution.** A concentrated solution is diluted before it is titrated, so that the titer is a sensible volume. The titration gives the concentration of the *diluted* solution. To return to the original one, multiply by the dilution factor:

$$c(\text{original}) = c(\text{diluted}) \times \frac{V(\text{diluted})}{V(\text{original})}$$

**Solids in a volumetric flask.** Often a solid is dissolved in 250.0 mL, and only 20.00 mL is titrated. The aliquot contains $\frac{20.00}{250.0}$ of the moles. Multiply by $\frac{250.0}{20.00}$ to find the moles in the whole flask.

**Back titration.** Some substances can't be titrated directly, because they don't dissolve in water, react slowly, or escape as a gas. Then use a **back titration**:

1. Add a known amount of acid (or base), more than enough to react with the sample.
2. Titrate what is left over.
3. Subtract:

$$n(\text{reacted}) = n(\text{added}) - n(\text{left over})$$

**Percentage purity.** A titration gives the mass of the substance that reacts. Compare it with the mass of the whole sample:

$$\% \text{ purity} = \frac{m(\text{pure substance})}{m(\text{sample})} \times 100\%$$

**Errors in technique.** To find the effect of an error, follow it through the calculation one line at a time. For example, a burette is rinsed with water and then filled with the standard base:

1. The base in the burette is more dilute than its label says.
2. A larger titer is needed to supply the same number of moles.
3. The calculation uses the label, so $n = cV$ comes out too large.
4. The calculated concentration of the acid is too high.

An error like this affects every titer in the same way. The titers are still concordant, so repeating the titration doesn't reveal it.

## Method

1. Write the balanced equation.
2. Average the concordant titers.
3. Find the moles of the substance whose concentration is known, with $n = cV$.
4. Use the mole ratio to find the moles of the other substance in the aliquot.
5. Scale up from the aliquot to the flask, or from the diluted solution to the original one.
6. Change to the quantity asked for, such as a concentration, a mass or a percentage.

Start every line with a quantity and its substance, such as $n(\ce{HCl}) =$.

## Worked examples

### Example 1
A 25.00 mL aliquot of potassium hydroxide solution is titrated with 0.0500 mol L⁻¹ sulfuric acid. The titers are 19.60, 18.92, 18.88 and 18.90 mL. Calculate the concentration of the potassium hydroxide.

1. $\ce{H2SO4 + 2KOH -> K2SO4 + 2H2O}$
2. The first titer isn't concordant with the others. Average titer $= \dfrac{18.92 + 18.88 + 18.90}{3} = 18.90$ mL
3. $n(\ce{H2SO4}) = cV = 0.0500 \times 0.01890 = 9.450 \times 10^{-4}$ mol
4. $n(\ce{KOH}) = \dfrac{2}{1} \times n(\ce{H2SO4}) = 1.890 \times 10^{-3}$ mol
5. $c(\ce{KOH}) = \dfrac{n}{V} = \dfrac{1.890 \times 10^{-3}}{0.02500} = 0.0756$ mol L⁻¹

### Example 2
A 10.00 mL sample of a drain cleaner containing sodium hydroxide is diluted to 500.0 mL. A 20.00 mL aliquot of the diluted solution needs 24.30 mL of 0.0980 mol L⁻¹ hydrochloric acid. Calculate the concentration of sodium hydroxide in the drain cleaner.

1. $\ce{HCl + NaOH -> NaCl + H2O}$
2. $n(\ce{HCl}) = cV = 0.0980 \times 0.02430 = 2.381 \times 10^{-3}$ mol
3. $n(\ce{NaOH},\ \text{aliquot}) = \dfrac{1}{1} \times n(\ce{HCl}) = 2.381 \times 10^{-3}$ mol
4. $c(\ce{NaOH},\ \text{diluted}) = \dfrac{2.381 \times 10^{-3}}{0.02000} = 0.1191$ mol L⁻¹
5. $c(\ce{NaOH},\ \text{original}) = 0.1191 \times \dfrac{500.0}{10.00} = 5.95$ mol L⁻¹

### Example 3
A 0.850 g sample of impure magnesium oxide is added to 50.00 mL of 1.00 mol L⁻¹ hydrochloric acid, an excess. The acid left over needs 22.00 mL of 0.500 mol L⁻¹ sodium hydroxide solution. Calculate the percentage purity of the magnesium oxide.

1. $\ce{MgO + 2HCl -> MgCl2 + H2O}$ and $\ce{HCl + NaOH -> NaCl + H2O}$
2. $n(\ce{HCl},\ \text{added}) = cV = 1.00 \times 0.05000 = 0.05000$ mol
3. $n(\ce{HCl},\ \text{left over}) = \dfrac{1}{1} \times n(\ce{NaOH}) = 0.500 \times 0.02200 = 0.01100$ mol
4. $n(\ce{HCl},\ \text{reacted}) = 0.05000 - 0.01100 = 0.03900$ mol
5. $n(\ce{MgO}) = \dfrac{1}{2} \times n(\ce{HCl},\ \text{reacted}) = 0.01950$ mol
6. $m(\ce{MgO}) = nM = 0.01950 \times 40.31 = 0.7860$ g
7. $\%\ \text{purity} = \dfrac{0.7860}{0.850} \times 100\% = 92.5\%$

## Watch out
- Leave out any titer that isn't concordant, instead of averaging all of them.
- In a back titration, the titer gives the amount *left over*, not the amount that reacted with the sample.
- Scale up exactly once: from the aliquot to the flask, or from the diluted solution to the original.
