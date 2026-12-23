---
skill: chem.equilibrium.equilibrium-constant
status: draft
terms:
  - term: equilibrium law expression
    definition: The fraction, made of the concentrations of the products over those of the reactants, that has a constant value at equilibrium.
  - term: equilibrium constant
    definition: The value of the equilibrium law expression at equilibrium. It is constant at a given temperature. Its symbol is K.
  - term: homogeneous system
    definition: A system in which all the reactants and products are in the same state, such as all gases or all dissolved in water.
  - term: heterogeneous system
    definition: A system whose reactants and products are in more than one state, such as a solid and a gas.
  - term: position of equilibrium
    definition: How far a reaction has gone toward the products when it reaches equilibrium.
---
## Key ideas

**A fraction that is always the same.** Different amounts of $\ce{N2O4}$ and $\ce{NO2}$ were sealed in three flasks at the same temperature. Each flask reached [equilibrium](/chemistry/learn/chem.equilibrium.dynamic-equilibrium):

$$\ce{N2O4(g) <=> 2NO2(g)}$$

Square brackets mean concentration in mol L⁻¹, so $[\ce{NO2}]$ is the concentration of $\ce{NO2}$.

| Flask | $[\ce{N2O4}]$ | $[\ce{NO2}]$ | $\dfrac{[\ce{NO2}]^2}{[\ce{N2O4}]}$ |
|---|---|---|---|
| 1 | 0.0100 | 0.0600 | 0.360 |
| 2 | 0.0400 | 0.120 | 0.360 |
| 3 | 0.0900 | 0.180 | 0.360 |

The concentrations are different, but the fraction in the last column is the same every time.

**The equilibrium law expression.** Every equilibrium has a fraction like this. For

$$a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$$

the **equilibrium law expression** is

$$K = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}$$

- The products go on the top, and the reactants on the bottom.
- The concentrations are *multiplied*, never added.
- Each coefficient in the equation becomes an index.

Its value $K$ is the **equilibrium constant**. $K$ is constant at a given temperature. We write it without a unit.

**Homogeneous systems.** In a **homogeneous system**, everything is in the same state. All of the substances go into the expression. For example,

$$\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \qquad K = \frac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$$

**Heterogeneous systems.** A **heterogeneous system** has substances in more than one state. *Leave out every pure solid and pure liquid.* For

$$\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$$

the expression is just $K = [\ce{CO2}]$.

The reason is that the concentration of a solid can't change. A larger piece of calcium carbonate has more particles, but it takes up more space in the same proportion. The number of moles in each liter of solid is always the same. It is a constant, so it is already included in the value of $K$.

**Water.** Look at its state.

- $\ce{H2O(g)}$ is a gas like any other, so *include* it.
- $\ce{H2O(l)}$ is *left out*, both as a separate liquid and as the solvent of a dilute solution. There is so much water in the solution that its concentration hardly changes when some of it reacts.

For example,

$$\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)} \qquad K = \frac{[\ce{NH4+}][\ce{OH-}]}{[\ce{NH3}]}$$

**What the size of K says.** $K$ is products over reactants. So its size tells us the **position of equilibrium**: how far the reaction has gone when it reaches equilibrium.

| $K$ | Equilibrium mixture |
|---|---|
| very large, such as $10^{10}$ | almost all products; the products are favored |
| close to 1 | significant amounts of both |
| very small, such as $10^{-10}$ | almost all reactants; the reactants are favored |

$K$ says nothing about the rate. A reaction can have a huge $K$ and still be too slow to notice, because its rate depends on the [activation energy](/chemistry/learn/chem.rates.activation-energy).

**Only temperature changes K.** Other changes can alter the concentrations, but at the same temperature they settle again at values that give the same $K$. This is true if we add or remove a substance, or change the volume. A catalyst speeds up both reactions equally, so it doesn't change $K$ either.

Heating makes both reactions faster, but it has a larger effect on the one with the higher activation energy. This is always the endothermic direction. So

- if the forward reaction is *endothermic*, $K$ is *larger* at a higher temperature
- if the forward reaction is *exothermic*, $K$ is *smaller* at a higher temperature.

## Method

To write an equilibrium law expression:

1. Check that the equation is balanced, and read the state symbols.
2. Cross out the pure solids, the pure liquids and the solvent water.
3. Write the concentrations of the remaining products on the top and of the reactants on the bottom, all multiplied.
4. Turn each coefficient into an index.

If only solids and liquids are on one side, write 1 for that side. When the reactants are all solids, the expression is just the product of the concentrations on the top.

## Worked examples

### Example 1
Write the equilibrium law expression for $\ce{4HCl(g) + O2(g) <=> 2Cl2(g) + 2H2O(g)}$.

1. All four substances are gases, so all of them are included.
2. $K = \dfrac{[\ce{Cl2}]^2[\ce{H2O}]^2}{[\ce{HCl}]^4[\ce{O2}]}$

### Example 2
Write the equilibrium law expression for $\ce{Ag2CO3(s) <=> 2Ag+(aq) + CO3^2-(aq)}$. Its value at 25°C is $8 \times 10^{-12}$. State what this shows.

1. $\ce{Ag2CO3}$ is a pure solid, so it is left out: $K = [\ce{Ag+}]^2[\ce{CO3^2-}]$
2. $K$ is very small, so the reactant is favored. At equilibrium, very few ions are in the solution: silver carbonate is almost insoluble.

### Example 3
For $\ce{H2(g) + I2(g) <=> 2HI(g)}$, $K = 54$ at 430°C and 62 at 390°C. State whether the forward reaction is exothermic or endothermic, and explain.

1. $K$ is smaller at the higher temperature.
2. So at a higher temperature the equilibrium mixture has a smaller proportion of product: heating favors the reverse reaction.
3. Heating always favors the endothermic direction. The reverse reaction is endothermic, so the forward reaction is exothermic.

## Watch out
- Don't write a coefficient in front of a concentration. $\ce{2NO2}$ gives $[\ce{NO2}]^2$, not $2[\ce{NO2}]$.
- A large $K$ doesn't mean a fast reaction.
- Adding a reactant changes the concentrations, but not $K$.
