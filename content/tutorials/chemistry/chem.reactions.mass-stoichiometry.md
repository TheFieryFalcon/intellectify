---
skill: chem.reactions.mass-stoichiometry
status: draft
terms:
  - term: stoichiometry
    definition: Working out the amounts of substances that react or are made, using a balanced equation.
  - term: mole ratio
    definition: The ratio of the moles of two substances in a reaction. It is the ratio of their coefficients in the balanced equation.
  - term: hydrated salt
    definition: An ionic solid with water molecules held in its crystals in a fixed ratio, such as CuSO4·5H2O.
  - term: water of crystallization
    definition: The water held in the crystals of a hydrated salt. Heating the salt removes it.
---
## Key ideas

**Mass is conserved.** A reaction only rearranges atoms, so the total mass of the products equals the total mass of the reactants. If 4.0 g of hydrogen reacts completely with 32.0 g of oxygen, 36.0 g of water forms.

An open container can seem to break this rule. If a gas escapes, the mass left in the container falls. If a metal takes in oxygen from the air, the mass of the solid rises. The total, with the gas counted, never changes.

**Coefficients count moles, not grams.** Take

$$\ce{N2 + 3H2 -> 2NH3}.$$

One molecule of nitrogen reacts with 3 molecules of hydrogen. So 1 mol of nitrogen reacts with 3 mol of hydrogen. It is *not* true that 1 g of nitrogen reacts with 3 g of hydrogen, because the molecules have different masses.

**The mole ratio.** The **mole ratio** of two substances comes from their coefficients. Write the substance you want on top, and the substance you know on the bottom:

$$n(\ce{NH3}) = \frac{2}{3} \times n(\ce{H2}).$$

So 0.60 mol of hydrogen makes $\frac{2}{3} \times 0.60 = 0.40$ mol of ammonia.

**From mass to mass.** A balance measures mass, but the equation compares moles. So every calculation goes through moles:

$$\text{mass of known} \;\longrightarrow\; \text{moles of known} \;\longrightarrow\; \text{moles of wanted} \;\longrightarrow\; \text{mass of wanted}$$

- The first step uses $n = \dfrac{m}{M}$, where $n$ is the number of moles, $m$ is the mass in grams and $M$ is the molar mass in g mol⁻¹.
- The middle step uses the mole ratio.
- The last step uses $m = nM$.

**Set out the working.** Several quantities appear in one calculation, so a bare "0.250" on a line tells the reader nothing. Every line needs a **subject**: the quantity, with its substance in brackets.

| Unclear | Clear |
|---|---|
| $\dfrac{8.00}{40.00} = 0.200$ | $n(\ce{NaOH}) = \dfrac{m}{M} = \dfrac{8.00}{40.00} = 0.200\ \text{mol}$ |
| $0.200 \div 2 = 0.100$ | $n(\ce{Na2SO4}) = \dfrac{1}{2} \times n(\ce{NaOH}) = 0.100\ \text{mol}$ |

Each clear line shows the subject, the formula or mole ratio, the values, and the result with its unit. Points are given for this setting out, not only for the final number.

**Rounding.** Give final answers to 3 significant figures, even when the question doesn't say so. Keep extra figures in your calculator until the end, because rounding early can change the last figure. If a question asks for the *appropriate* number of significant figures, use as many as the least precise value in the calculation. Coefficients are exact, so they don't limit the answer. When you subtract two readings, keep their number of decimal places: $25.80 - 25.46 = 0.34$ g, which has only 2 significant figures.

**Organic salts.** In the formula of an [organic salt](/chemistry/learn/chem.materials.ionic-formulas), the metal is last, because it takes the place of the last hydrogen of the acid: $\ce{CH3COOH}$ gives $\ce{CH3COONa}$ and $\ce{(CH3COO)2Ca}$. Write the formula first, because the molar mass and the mole ratio both depend on it.

**Hydrated salts.** Some ionic solids hold water in their crystals in a fixed ratio. Blue copper(II) sulfate is $\ce{CuSO4*5H2O}$: 5 water molecules for each $\ce{CuSO4}$. Heating removes this **water of crystallization** and leaves the anhydrous salt, which has no water in its crystals:

$$\ce{CuSO4*5H2O(s) -> CuSO4(s) + 5H2O(g)}$$

The mass lost is the mass of the water. The molar mass of a hydrated salt includes its water.

**Mixtures.** If only one part of a mixture reacts, use the product to find the mass of that part. Then

$$\text{percentage by mass} = \frac{\text{mass of the part}}{\text{mass of the mixture}} \times 100\%.$$

## Method

1. Write the balanced equation, if it isn't given.
2. Find the moles of the substance whose mass you know: $n = \dfrac{m}{M}$. Change kilograms or milligrams to grams first.
3. Multiply by the mole ratio, with the wanted substance on top.
4. Change to a mass: $m = nM$.
5. Round at the end, give the unit, and check that every line has a subject.

## Worked examples

### Example 1
Aluminum reacts with chlorine: $\ce{2Al + 3Cl2 -> 2AlCl3}$. Find the moles of chlorine that react with 0.150 mol of aluminum.

1. The coefficients are 3 for $\ce{Cl2}$ and 2 for $\ce{Al}$. Chlorine is wanted, so its coefficient goes on top.
2. $n(\ce{Cl2}) = \dfrac{3}{2} \times n(\ce{Al}) = \dfrac{3}{2} \times 0.150 = 0.225\ \text{mol}$

### Example 2
Sodium reacts with water: $\ce{2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)}$. Find the mass of hydrogen made from 5.00 g of sodium.

1. $n(\ce{Na}) = \dfrac{m}{M} = \dfrac{5.00}{22.99} = 0.21749\ \text{mol}$
2. $n(\ce{H2}) = \dfrac{1}{2} \times n(\ce{Na}) = \dfrac{1}{2} \times 0.21749 = 0.10874\ \text{mol}$
3. $m(\ce{H2}) = nM = 0.10874 \times 2.016 = 0.219\ \text{g}$

### Example 3
A 4.00 g mixture of sand and sodium hydrogencarbonate is heated to constant mass, which means until its mass stops changing. The sand doesn't react. The sodium hydrogencarbonate decomposes:

$$\ce{2NaHCO3(s) -> Na2CO3(s) + H2O(g) + CO2(g)}$$

The mixture loses 0.930 g. Find the percentage by mass of sodium hydrogencarbonate.

1. The mass lost is the water and the carbon dioxide together. They form in equal moles, and 1 mol of each has a mass of $18.02 + 44.01 = 62.03$ g.
2. $n(\ce{CO2}) = \dfrac{0.930}{62.03} = 0.014993\ \text{mol}$
3. $n(\ce{NaHCO3}) = 2 \times n(\ce{CO2}) = 0.029986\ \text{mol}$
4. $M(\ce{NaHCO3}) = 84.01\ \text{g mol}^{-1}$, so $m(\ce{NaHCO3}) = nM = 0.029986 \times 84.01 = 2.5191\ \text{g}$
5. $\%(\ce{NaHCO3}) = \dfrac{2.5191}{4.00} \times 100\% = 63.0\%$

## Watch out
- Coefficients never go into a molar mass. $M(\ce{H2O})$ is 18.02 g mol⁻¹ even when the equation has $\ce{2H2O}$.
- Check which way up the mole ratio goes. If the equation has more of the wanted substance, its moles should be larger.
