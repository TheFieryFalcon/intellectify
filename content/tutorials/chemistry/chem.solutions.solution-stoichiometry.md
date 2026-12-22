---
skill: chem.solutions.solution-stoichiometry
status: draft
terms:
  - term: excess reactant
    definition: A reactant that is present in more than the amount needed, so some of it is left when the reaction stops.
---
## Key ideas

**Moles connect everything.** An equation gives a ratio of *moles*. So every calculation goes through moles, whatever is measured. There are now three ways in and out.

| What is measured | Moles from it | Used for |
|---|---|---|
| mass | $n = \dfrac{m}{M}$ | a pure solid, a precipitate |
| volume and concentration | $n = cV$ | a solution, with $V$ in liters |
| volume of a gas at STP | $n = \dfrac{V}{22.71}$ | a gas |

Use $n = cV$ only for a solution, and 22.71 L mol⁻¹ only for a [gas at STP](/chemistry/learn/chem.gases.gas-volumes).

**The path is always the same.** Start with the substance you know the most about. Change it to moles, use the ratio in the balanced equation, and change to the quantity that you want.

$$\text{measurement of A} \rightarrow n(\text{A}) \rightarrow n(\text{B}) \rightarrow \text{quantity of B}$$

**The ratio.** To find moles of B from moles of A, multiply by the coefficient of B over the coefficient of A. For

$$\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O},$$

$$n(\ce{NaOH}) = \frac{2}{1} \times n(\ce{H2SO4}).$$

It makes sense: each molecule of sulfuric acid gives 2 hydrogen ions, so it needs 2 hydroxide ions.

**Volumes that react.** When two solutions react exactly, neither reactant is left over. The volume and concentration of one then give the moles of the other. If the other volume is known, its concentration follows; if its concentration is known, its volume follows.

Adding water to a flask *after* a volume has been measured into it doesn't change the number of moles. So it doesn't change the volume of the other solution that is needed.

**Reactants in excess.** Often one reactant is added in more than the amount needed. It is the **excess reactant**, and some of it is left at the end. The other reactant is used up completely. Start the calculation with the one that is **used up**, because that is the one that decides how much product forms.

**Mass of a precipitate.** A precipitate can be filtered off, washed, dried and weighed. Its mass gives the moles of the ion that it came from. For example, every $\ce{Cl-}$ ion in a sample ends up in $\ce{AgCl}$ if there is an excess of silver ions, so $n(\ce{Cl-}) = n(\ce{AgCl})$.

**A sample of a larger solution.** If 20.0 mL is taken from 250.0 mL of a solution, it contains $\dfrac{20.0}{250.0}$ of the moles. The *concentration* is the same in both.

**Setting out the working.** A marker has to see which substance each number belongs to. Start every line with a subject: a quantity and its substance.

| Loses points | Earns points |
|---|---|
| $0.200 \times 0.0250 = 0.00500$ | $n(\ce{HCl}) = cV = 0.200 \times 0.0250 = 5.00 \times 10^{-3}\ \text{mol}$ |
| $0.00500 \div 2 = 0.00250$ | $n(\ce{CaCO3}) = \dfrac{1}{2} \times n(\ce{HCl}) = 2.50 \times 10^{-3}\ \text{mol}$ |

If one substance appears with two different amounts, label them: $n(\ce{HCl},\ \text{total})$ and $n(\ce{HCl},\ \text{left over})$.

**Significant figures.** Keep at least one extra figure in each line, and round only the final answer. Give it to 3 significant figures, unless the question asks for the appropriate number.

## Method

1. Write the balanced equation.
2. Find the moles of the substance that is used up, from its mass, or its concentration and volume, or its gas volume.
3. Use the ratio of coefficients to find the moles of the substance you want.
4. Change this to a mass, a concentration, a volume of solution or a volume of gas.
5. Check the unit and the number of significant figures.

## Worked examples

### Example 1
Calculate the volume of 0.150 mol L⁻¹ nitric acid that neutralizes 30.0 mL of 0.0400 mol L⁻¹ barium hydroxide solution.

1. $\ce{Ba(OH)2 + 2HNO3 -> Ba(NO3)2 + 2H2O}$
2. $n(\ce{Ba(OH)2}) = cV = 0.0400 \times 0.0300 = 1.20 \times 10^{-3}\ \text{mol}$
3. $n(\ce{HNO3}) = \dfrac{2}{1} \times n(\ce{Ba(OH)2}) = 2.40 \times 10^{-3}\ \text{mol}$
4. $V(\ce{HNO3}) = \dfrac{n}{c} = \dfrac{2.40 \times 10^{-3} }{0.150} = 0.0160\ \text{L}$, which is 16.0 mL

### Example 2
Excess sodium carbonate solution is added to 80.0 mL of 0.125 mol L⁻¹ zinc nitrate solution. Calculate the mass of the precipitate.

1. $\ce{Zn^2+(aq) + CO3^2-(aq) -> ZnCO3(s)}$
2. The zinc ions are used up. $n(\ce{Zn^2+}) = cV = 0.125 \times 0.0800 = 0.0100\ \text{mol}$
3. $n(\ce{ZnCO3}) = \dfrac{1}{1} \times n(\ce{Zn^2+}) = 0.0100\ \text{mol}$
4. $m(\ce{ZnCO3}) = nM = 0.0100 \times 125.39 = 1.25\ \text{g}$

### Example 3
Excess magnesium reacts with 75.0 mL of hydrochloric acid and produces 511 mL of hydrogen, measured at STP. Calculate the concentration of the acid.

1. $\ce{Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)}$
2. $n(\ce{H2}) = \dfrac{V}{22.71} = \dfrac{0.511}{22.71} = 0.02250\ \text{mol}$
3. $n(\ce{HCl}) = \dfrac{2}{1} \times n(\ce{H2}) = 0.04500\ \text{mol}$. The magnesium is in excess, so this is all of the acid.
4. $c(\ce{HCl}) = \dfrac{n}{V} = \dfrac{0.04500}{0.0750} = 0.600\ \text{mol L}^{-1}$

## Watch out
- Change milliliters to liters before using $n = cV$.
- Volumes of solutions react in the ratio of the coefficients only when their concentrations are equal.
- Start with the reactant that is used up, never with the one in excess.
