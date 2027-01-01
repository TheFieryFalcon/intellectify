---
skill: chem.redox.half-equations
status: draft
terms:
  - term: half-equation
    definition: An equation for only the oxidation or only the reduction in a redox reaction, with the electrons shown.
---
## Key ideas

**Half of a reaction.** A [redox reaction](/chemistry/learn/chem.redox.oxidation-numbers) has two halves: one species loses electrons and another gains them. A **half-equation** shows one of these with its electrons. When zinc is added to a solution of silver ions:

- Oxidation: $\ce{Zn(s) -> Zn^2+(aq) + 2e-}$. The electrons are lost, so they are on the *right*.
- Reduction: $\ce{Ag+(aq) + e- -> Ag(s)}$. The electrons are gained, so they are on the *left*.

**Atoms and charge.** A half-equation must be balanced in two ways. The atoms must be the same on both sides, and so must the total charge. The two sides don't have to have a charge of zero, only the *same* charge. In the oxidation above, the charge is 0 on the left, and $(2+) + (2-) = 0$ on the right.

**Balancing in acid.** Many oxidizing agents contain oxygen, such as $\ce{MnO4-}$ and $\ce{Cr2O7^2-}$. In an acidic solution there is plenty of $\ce{H2O}$ and $\ce{H+}$ to take part. Balance in this order:

1. the main element
2. oxygen, by adding $\ce{H2O}$
3. hydrogen, by adding $\ce{H+}$
4. charge, by adding $\ce{e-}$.

For $\ce{MnO4-}$ becoming $\ce{Mn^2+}$:

| Step | Half-equation so far |
|---|---|
| 1. Manganese is balanced | $\ce{MnO4- -> Mn^2+}$ |
| 2. Add 4 $\ce{H2O}$ for 4 oxygen atoms | $\ce{MnO4- -> Mn^2+ + 4H2O}$ |
| 3. Add 8 $\ce{H+}$ for 8 hydrogen atoms | $\ce{MnO4- + 8H+ -> Mn^2+ + 4H2O}$ |
| 4. Charge: $7+$ on the left, $2+$ on the right | $\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$ |

Electrons are negative, so add them to the side with the *higher* charge. Check with oxidation numbers: manganese goes from $+7$ to $+2$, a decrease of 5, and 5 electrons are gained.

$\ce{H+}$ is a short way to write $\ce{H3O+}$, and it keeps these equations simpler.

**Combining half-equations.** The electrons that one species loses are the ones that the other gains. None are left over. So multiply the half-equations until both have the same number of electrons, add them, and cancel the electrons.

$$\ce{Zn -> Zn^2+ + 2e-}$$

$$2 \times (\ce{Ag+ + e- -> Ag})$$

$$\ce{Zn(s) + 2Ag+(aq) -> Zn^2+(aq) + 2Ag(s)}$$

If $\ce{H+}$ or $\ce{H2O}$ is on both sides after adding, cancel it too, so that it is on one side only.

**Ionic equations.** Redox equations are usually written with only the species that change. Spectator ions, such as $\ce{K+}$ from $\ce{KMnO4}$, are left out.

**Redox stoichiometry.** A redox equation gives mole ratios like any other equation. So a solution of an oxidizing agent can be used in a [titration](/chemistry/learn/chem.acids.titrations) of a reducing agent. Permanganate is common, because it is its own indicator: $\ce{MnO4-}$ is purple and $\ce{Mn^2+}$ is almost colorless. While the reducing agent is left in the flask, each drop loses its color. The first drop in excess turns the solution pale pink, and this is the end point.

## Method

To write a redox equation in acidic conditions:

1. Use oxidation numbers to find what is oxidized and what is reduced.
2. Write and balance each half-equation: main element, $\ce{H2O}$, $\ce{H+}$, $\ce{e-}$.
3. Multiply so that the numbers of electrons are equal.
4. Add. Cancel the electrons, and any $\ce{H+}$ or $\ce{H2O}$ that is on both sides.
5. Check the atoms and the total charge.

## Worked examples

### Example 1
Write the half-equation for $\ce{NO3-}$ becoming $\ce{NO2}$ in acidic solution.

1. Nitrogen is balanced. Add 1 $\ce{H2O}$ for oxygen: $\ce{NO3- -> NO2 + H2O}$
2. Add 2 $\ce{H+}$ for hydrogen: $\ce{NO3- + 2H+ -> NO2 + H2O}$
3. The charge is $1+$ on the left and 0 on the right, so add 1 electron on the left: $\ce{NO3- + 2H+ + e- -> NO2 + H2O}$

### Example 2
In acidic solution, dichromate ions oxidize $\ce{Sn^2+}$ to $\ce{Sn^4+}$, and become $\ce{Cr^3+}$. Write the overall equation.

1. Reduction: $\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$. There are 2 chromium atoms on each side.
2. Oxidation: $\ce{Sn^2+ -> Sn^4+ + 2e-}$
3. Multiply the oxidation by 3, so that both have 6 electrons: $\ce{3Sn^2+ -> 3Sn^4+ + 6e-}$
4. Add and cancel: $\ce{Cr2O7^2- + 14H+ + 3Sn^2+ -> 2Cr^3+ + 7H2O + 3Sn^4+}$
5. Check the charge: left $(2-) + (14+) + (6+) = 18+$, right $(6+) + (12+) = 18+$.

### Example 3
A 25.00 mL aliquot of a solution of $\ce{Fe^2+}$ needs 18.60 mL of 0.0200 mol L⁻¹ potassium permanganate solution in acidic conditions. Calculate the concentration of $\ce{Fe^2+}$.

1. $\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$ and $\ce{Fe^2+ -> Fe^3+ + e-}$, so $\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 4H2O + 5Fe^3+}$
2. $n(\ce{MnO4-}) = cV = 0.0200 \times 0.01860 = 3.720 \times 10^{-4}$ mol
3. $n(\ce{Fe^2+}) = \dfrac{5}{1} \times n(\ce{MnO4-}) = 1.860 \times 10^{-3}$ mol
4. $c(\ce{Fe^2+}) = \dfrac{1.860 \times 10^{-3}}{0.02500} = 0.0744$ mol L⁻¹

## Watch out
- Balance the main element first. $\ce{Cr2O7^2-}$ gives *two* $\ce{Cr^3+}$, so it gains 6 electrons, not 3.
- No electrons are left in the overall equation.
- Balanced atoms aren't enough. Always check the charge as well.
