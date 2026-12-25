---
skill: chem.acids.acid-strength
status: draft
terms:
  - term: percentage ionization
    definition: The percentage of the acid molecules in a solution that have donated a proton at equilibrium.
  - term: acidity constant
    definition: The equilibrium constant for the transfer of a proton from an acid to water. Its symbol is Ka.
---
## Key ideas

**Strength is about how far the reaction goes.** When an acid is dissolved, its molecules donate protons to water. The *strength* of the acid says how many of them have done so at equilibrium.

- In a [strong acid](/chemistry/learn/chem.solutions.arrhenius), practically all of them have. The reaction goes to completion, so we write a one-way arrow:

$$\ce{HNO3(aq) + H2O(l) -> H3O+(aq) + NO3-(aq)}$$

- In a weak acid, only a small fraction have. The reaction reaches an [equilibrium](/chemistry/learn/chem.equilibrium.dynamic-equilibrium) that favors the reactants, so we write a double arrow:

$$\ce{CH3COOH(aq) + H2O(l) <=> CH3COO-(aq) + H3O+(aq)}$$

**Percentage ionization.** The **percentage ionization** is the percentage of the acid molecules that have donated a proton:

$$\text{percentage ionization} = \frac{[\ce{H3O+}]}{\text{concentration of the acid}} \times 100\%$$

Here the concentration of the acid is the amount that was dissolved in each liter, ionized or not. For example, 0.100 mol L⁻¹ ethanoic acid has $[\ce{H3O+}] = 0.00133$ mol L⁻¹, so it is 1.33% ionized. The other 98.67% are still $\ce{CH3COOH}$ molecules.

**The acidity constant.** An equilibrium has an [equilibrium law expression](/chemistry/learn/chem.equilibrium.equilibrium-constant). For a weak acid $\ce{HA}$,

$$\ce{HA(aq) + H2O(l) <=> H3O+(aq) + A-(aq)} \qquad K_a = \frac{[\ce{H3O+}][\ce{A-}]}{[\ce{HA}]}$$

$K_a$ is the **acidity constant**. Water is the solvent, so it is left out. Here $[\ce{HA}]$ is the concentration of the molecules that are *not* ionized.

A larger $K_a$ means more ions and fewer molecules at equilibrium, so *the larger the $K_a$, the stronger the acid*.

| Acid | $K_a$ at 25°C |
|---|---|
| hydrofluoric acid, $\ce{HF}$ | $6.8 \times 10^{-4}$ |
| ethanoic acid, $\ce{CH3COOH}$ | $1.8 \times 10^{-5}$ |
| carbonic acid, $\ce{H2CO3}$ | $4.3 \times 10^{-7}$ |
| hydrocyanic acid, $\ce{HCN}$ | $6.2 \times 10^{-10}$ |

Hydrofluoric acid is the strongest of these four, but it is still weak. Strong acids have such large constants that tables often just say "very large".

**Polyprotic acids.** Each step has its own constant. For phosphoric acid, $K_{a1} = 7.5 \times 10^{-3}$, $K_{a2} = 6.2 \times 10^{-8}$ and $K_{a3} = 4.8 \times 10^{-13}$. They get much smaller, because each proton has to leave a more negative particle.

**Strength isn't concentration.** Concentration says how much acid was dissolved in each liter. Strength says how much of it ionizes. Compare two solutions:

| | 0.0010 mol L⁻¹ $\ce{HCl}$ | 1.0 mol L⁻¹ $\ce{CH3COOH}$ |
|---|---|---|
| Strength | strong | weak |
| Ionized | 100% | 0.42% |
| $[\ce{H3O+}]$ | 0.0010 mol L⁻¹ | 0.0042 mol L⁻¹ |

The weak acid has the higher $[\ce{H3O+}]$, and so the lower pH, because it is 1000 times as concentrated. So pH alone doesn't tell us the strength. To compare strengths fairly, compare solutions of the *same concentration*.

**What dilution changes.** Diluting a weak acid lowers $[\ce{H3O+}]$, so the pH rises. The system shifts to the side with more dissolved particles, so a *larger percentage* is ionized. But $K_a$ depends only on temperature, so it stays the same. The acid isn't any stronger.

**Acids and their conjugate bases.** A strong acid gives up its proton easily, so its conjugate base hardly ever takes one back: $\ce{Cl-}$ and $\ce{NO3-}$ don't act as bases in water. A weak acid holds its proton more tightly, so its conjugate base does accept protons. *The weaker the acid, the stronger its conjugate base.*

## Method

To compare two acids:

1. Check the concentrations. If they are equal, the stronger acid has the higher $[\ce{H3O+}]$.
2. Compare the $K_a$ values, or the percentage ionization at the same concentration.
3. Write an equation for each, with the right arrow.
4. Link the concentration of *ions* to the property: pH, conductivity or the rate of a reaction.

## Worked examples

### Example 1
Write the equation and the $K_a$ expression for hypochlorous acid, $\ce{HOCl}$, a weak acid.

1. One proton moves to water: $\ce{HOCl(aq) + H2O(l) <=> H3O+(aq) + OCl-(aq)}$
2. Leave out the water: $K_a = \dfrac{[\ce{H3O+}][\ce{OCl-}]}{[\ce{HOCl}]}$

### Example 2
In 0.0200 mol L⁻¹ propanoic acid, $[\ce{H3O+}] = 5.1 \times 10^{-4}$ mol L⁻¹. Find the percentage ionization.

1. $\dfrac{5.1 \times 10^{-4}}{0.0200} \times 100\% = 2.55\%$

### Example 3
Solutions of ethanoic acid and hydrocyanic acid have the same concentration. Compare their pH, and explain.

1. Both are weak acids: $\ce{HA(aq) + H2O(l) <=> H3O+(aq) + A-(aq)}$.
2. The $K_a$ of ethanoic acid is larger, so a larger fraction of its molecules is ionized.
3. The concentrations are the same, so the ethanoic acid has the higher $[\ce{H3O+}]$.
4. A higher $[\ce{H3O+}]$ means a lower pH. The ethanoic acid has the lower pH.

## Watch out
- A low pH doesn't prove that an acid is strong. A concentrated weak acid can have a low pH too.
- In $K_a$, $[\ce{HA}]$ is what is left as molecules, not everything that was dissolved.
- Diluting a weak acid raises the percentage ionization but not $K_a$.
