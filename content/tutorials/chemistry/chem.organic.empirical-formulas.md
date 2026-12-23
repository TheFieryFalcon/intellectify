---
skill: chem.organic.empirical-formulas
status: draft
terms:
  - term: combustion analysis
    definition: Finding the composition of a compound by burning a weighed sample completely and weighing the carbon dioxide and water that form.
---
## Key ideas

**Two formulas for one compound.** The [molecular formula](/chemistry/learn/chem.materials.naming-hydrocarbons) shows how many atoms of each element are in a molecule. The [empirical formula](/chemistry/learn/chem.materials.ionic-formulas) shows only the simplest whole-number ratio. Ethanoic acid is $\ce{C2H4O2}$, and its empirical formula is $\ce{CH2O}$. Glucose, $\ce{C6H12O6}$, has the same one.

An experiment that measures *masses* gives the ratio of the atoms, so it leads to the empirical formula first. One more piece of data, the molar mass, then gives the molecular formula.

**From masses to a ratio.** A ratio of masses isn't a ratio of atoms, because the atoms have different masses. So change each mass to [moles](/chemistry/learn/chem.reactions.mole). With percentages, imagine a sample of exactly 100 g, in which 40.0% carbon is 40.0 g of carbon.

A table keeps the work clear. For a compound with 52.1% C, 13.1% H and 34.7% O:

| | C | H | O |
|---|---|---|---|
| $m$ in 100 g (g) | 52.1 | 13.1 | 34.7 |
| $n = \dfrac{m}{M}$ (mol) | $\dfrac{52.1}{12.01} = 4.338$ | $\dfrac{13.1}{1.008} = 13.00$ | $\dfrac{34.7}{16.00} = 2.169$ |
| divide by the smallest | $\dfrac{4.338}{2.169} = 2.00$ | $\dfrac{13.00}{2.169} = 5.99$ | $\dfrac{2.169}{2.169} = 1$ |

The empirical formula is $\ce{C2H6O}$. Dividing by the smallest number doesn't change the ratio. It only makes the smallest part 1.

**When a number isn't whole.** Small differences, like 5.99, come from rounding. But 1.33, 1.5 or 2.67 are too far from a whole number to be rounded. Multiply *every* number by 2, 3 or 4 until all of them are whole:

| Ratio ends in | Multiply by |
|---|---|
| .5 | 2 |
| .33 or .67 | 3 |
| .25 or .75 | 4 |

So $1 : 1.33 : 1$ becomes $3 : 4 : 3$.

**Combustion analysis.** The percentages are often found by burning a weighed sample in excess oxygen. All of the carbon becomes $\ce{CO2}$ and all of the hydrogen becomes $\ce{H2O}$, and both are collected and weighed.

- $n(\ce{C}) = n(\ce{CO2})$, because each $\ce{CO2}$ contains 1 carbon atom.
- $n(\ce{H}) = 2 \times n(\ce{H2O})$, because each $\ce{H2O}$ contains 2 hydrogen atoms.

*Oxygen can't be found in this way.* The oxygen in the products comes partly from the sample and partly from the gas. Find it by subtraction:

$$m(\ce{O}) = m(\text{sample}) - m(\ce{C}) - m(\ce{H})$$

**From empirical to molecular.** A molecule contains a whole number of empirical formula units. Divide the molar mass by the mass of one unit:

$$\text{number of units} = \frac{M(\text{compound})}{M(\text{empirical formula})}$$

The molar mass can come from the [volume of a gas](/chemistry/learn/chem.gases.gas-volumes), $M = \dfrac{m}{n}$ with $n = \dfrac{V}{22.71}$ at STP, from a titration, or from a mass spectrum.

**From molecular formula to structure.** A formula usually fits several [isomers](/chemistry/learn/chem.organic.isomers). [Reactions](/chemistry/learn/chem.organic.organic-reactions) show which functional group is present, and what is left over must be the carbon chain.

| Formula | Possible classes (with one group and no rings) |
|---|---|
| $\ce{C_nH_{2n}}$ | alkene |
| $\ce{C_nH_{2n+2}O}$ | alcohol |
| $\ce{C_nH_{2n}O}$ | aldehyde, ketone |
| $\ce{C_nH_{2n}O2}$ | carboxylic acid, ester |

## Method

Set out a combustion analysis like this, with the quantity and the substance on every line:

1. $n(\ce{CO2}) = \dfrac{m}{M}$, then $n(\ce{C}) = n(\ce{CO2})$ and $m(\ce{C})$.
2. $n(\ce{H2O}) = \dfrac{m}{M}$, then $n(\ce{H}) = 2 \times n(\ce{H2O})$ and $m(\ce{H})$.
3. $m(\ce{O})$ by subtraction, then $n(\ce{O})$.
4. Divide by the smallest, and multiply up to whole numbers.
5. State the empirical formula, and use the molar mass for the molecular formula.

Keep 4 figures in all of the steps, so that rounding doesn't spoil the ratio.

## Worked examples

### Example 1
A compound has the empirical formula $\ce{CH2}$ and a molar mass of 84.2 g mol⁻¹. Find its molecular formula.

1. $M(\ce{CH2}) = 12.01 + 2 \times 1.008 = 14.03$ g mol⁻¹
2. The number of units is $\dfrac{84.2}{14.03} = 6.00$.
3. The molecular formula is $\ce{C6H12}$.

### Example 2
A compound contains 62.0% C, 10.4% H and 27.6% O by mass. Find its empirical formula.

1. In 100 g: $n(\ce{C}) = \dfrac{62.0}{12.01} = 5.162$ mol, $n(\ce{H}) = \dfrac{10.4}{1.008} = 10.32$ mol, $n(\ce{O}) = \dfrac{27.6}{16.00} = 1.725$ mol
2. Divide by 1.725: $2.99 : 5.98 : 1$
3. The empirical formula is $\ce{C3H6O}$.

### Example 3
Complete combustion of 0.600 g of a compound of C, H and O gives 0.880 g of $\ce{CO2}$ and 0.360 g of $\ce{H2O}$. Find its empirical formula.

1. $n(\ce{C}) = n(\ce{CO2}) = \dfrac{0.880}{44.01} = 0.02000$ mol, so $m(\ce{C}) = 0.02000 \times 12.01 = 0.2401$ g
2. $n(\ce{H}) = 2 \times n(\ce{H2O}) = 2 \times \dfrac{0.360}{18.016} = 0.03996$ mol, so $m(\ce{H}) = 0.03996 \times 1.008 = 0.0403$ g
3. $m(\ce{O}) = 0.600 - 0.2401 - 0.0403 = 0.3196$ g, so $n(\ce{O}) = \dfrac{0.3196}{16.00} = 0.01998$ mol
4. Divide by 0.01998: $1.00 : 2.00 : 1$
5. The empirical formula is $\ce{CH2O}$.

## Watch out
- Water contains *two* hydrogen atoms. Double $n(\ce{H2O})$.
- Subtract *masses* to find oxygen, never moles.
- Don't round 1.33 to 1, or 2.5 to 3.
