---
skill: chem.equilibrium.dynamic-equilibrium
status: draft
terms:
  - term: open system
    definition: A system that can exchange both matter and energy with its surroundings.
  - term: closed system
    definition: A system that can exchange energy, but not matter, with its surroundings.
  - term: reversible reaction
    definition: A reaction that can happen in both directions, so that the products can turn back into the reactants.
  - term: forward reaction
    definition: The reaction read from left to right in an equation with a double arrow.
  - term: reverse reaction
    definition: The reaction read from right to left in an equation with a double arrow.
  - term: dynamic equilibrium
    definition: The state of a closed system in which the forward and reverse reactions continue at equal rates, so that all concentrations stay constant.
  - term: macroscopic property
    definition: A property of a whole sample that can be observed or measured, such as color, pressure, concentration or temperature.
---
## Key ideas

**Open and closed systems.** The [system](/chemistry/learn/chem.reactions.enthalpy) is the part we are studying, such as the contents of a flask. The surroundings are everything else.

- An **open system** can exchange both matter and energy with its surroundings. In a beaker without a lid, gases can escape and air can enter.
- A **closed system** can exchange energy but not matter. A sealed flask can be warmed or cooled, but nothing gets in or out.

A solution in an open beaker acts as a closed system if no gas takes part in its reaction, because none of the reacting particles leave.

**Changes that go both ways.** Most physical changes are reversible. Water evaporates, and water vapor condenses again. Salt dissolves, and crystals form again.

Many chemical reactions are reversible too. In a **reversible reaction**, the products can react to form the reactants again. We write it with a double arrow:

$$\ce{N2O4(g) <=> 2NO2(g)}$$

The **forward reaction** is read from left to right. Here, colorless $\ce{N2O4}$ forms brown $\ce{NO2}$. The **reverse reaction** is read from right to left.

**Why some reactions can't be reversed.** Look at the [energy profile](/chemistry/learn/chem.rates.activation-energy) from the products' side. The reverse reaction has its own activation energy.

- If it isn't much larger than that of the forward reaction, both reactions can happen at the same temperature. The reaction is reversible.
- If a reaction is very exothermic, the products are far below the reactants. The reverse reaction then has a very large activation energy. Almost no particles have this much energy, so in practice the reaction goes one way only. Combustion is an example.

**Reaching equilibrium.** Put some $\ce{N2O4}$ in a sealed flask.

1. At first there is only $\ce{N2O4}$. The forward rate is at its highest, and the reverse rate is zero.
2. As $\ce{N2O4}$ is used up, its molecules react less often in each second, so the forward rate falls. As $\ce{NO2}$ builds up, its molecules collide with each other more often, so the reverse rate rises.
3. After some time, the two rates are equal. From then on, $\ce{N2O4}$ is formed exactly as fast as it is used up.

```diagram
view: [-1, 10.6, -1, 8]
width: 420
alt: A graph of rate against time. The forward rate starts high and falls. The reverse rate starts at zero and rises. The two curves meet and continue as one horizontal line.
axes: { x: '\text{time}', y: '\text{rate}' }
draw:
  - { type: function, fn: '3 + 4e^(-0.8x)', domain: [0, 10], color: accent }
  - { type: function, fn: '3 - 3e^(-0.8x)', domain: [0, 10], color: good }
  - { type: text, at: [2.2, 5.2], text: '\text{forward}' }
  - { type: text, at: [2.3, 1.4], text: '\text{reverse}' }
  - { type: text, at: [8, 3.6], text: '\text{equal rates}' }
```

This state is a **dynamic equilibrium**. *Equilibrium* means that nothing changes overall. *Dynamic* means that both reactions are still happening.

**Equal rates, constant concentrations.** At equilibrium, the rates are *equal*. The concentrations are *constant*, but usually not equal to each other.

```diagram
view: [-1, 10.6, -1, 8]
width: 420
alt: A graph of concentration against time. The concentration of N2O4 starts at 5 units, falls and becomes constant at 2. The concentration of NO2 starts at zero, rises and becomes constant at 6.
axes: { x: '\text{time}', y: '\text{concentration}' }
draw:
  - { type: function, fn: '2 + 3e^(-0.8x)', domain: [0, 10], color: accent }
  - { type: function, fn: '6 - 6e^(-0.8x)', domain: [0, 10], color: good }
  - { type: text, at: [8, 2.6], text: '\ce{N2O4}' }
  - { type: text, at: [8, 6.6], text: '\ce{NO2}' }
```

While the concentrations change, they follow the mole ratio. Here, every 1 mol of $\ce{N2O4}$ used up forms 2 mol of $\ce{NO2}$.

**The same equilibrium from either side.** An equilibrium can also be reached by starting with only products. Take two identical flasks at the same temperature. Put 1 mol of $\ce{N2O4}$ in one, and 2 mol of $\ce{NO2}$ in the other. They contain the same atoms, so they reach the same final mixture.

**Recognizing equilibrium.** A **macroscopic property** is one we can observe or measure for the whole sample, such as color, pressure or temperature. A system is at equilibrium when

- it is closed,
- its macroscopic properties are constant, and
- both the forward and the reverse reaction are happening.

Constant properties alone aren't proof. A reaction that has finished, or one that is too slow to notice, looks the same.

**Equilibrium of a physical change.** Bromine in a stoppered flask evaporates until the space above it is brown. After that, the color stays the same. Molecules leave the liquid and return to it at equal rates.

In a saturated solution with solid at the bottom, the solid dissolves as fast as it crystallizes:

$$\ce{NaCl(s) <=> Na+(aq) + Cl-(aq)}$$

## Method

To explain an observation in terms of dynamic equilibrium:

1. Say whether the system is closed for the substances that react.
2. Name the forward and reverse processes, and say how each rate changes at the start.
3. Say that the rates become *equal*, and that both processes continue.
4. Link this to what is observed: the concentrations are constant, so the color, pressure or amount of solid doesn't change.

## Worked examples

### Example 1
Water is placed in a jar, and the lid is screwed on. After a day, the water level no longer changes. Explain why.

1. The jar is a closed system, so no water vapor can escape.
2. At first, water evaporates faster than vapor condenses. As the amount of vapor increases, the rate of condensation rises.
3. The two rates become equal. Both processes continue, but the amounts of water and vapor are constant, so the level doesn't change.

### Example 2
A sealed 1.00 L flask contains 0.600 mol of $\ce{SO3}$ and no other gas. At equilibrium, it contains 0.180 mol of $\ce{O2}$:

$$\ce{2SO3(g) <=> 2SO2(g) + O2(g)}$$

Find the amounts of the other two gases.

1. $n(\ce{SO2}) = 2 \times n(\ce{O2}) = 0.360$ mol
2. $n(\ce{SO3}\ \text{reacted}) = 2 \times n(\ce{O2}) = 0.360$ mol
3. $n(\ce{SO3}\ \text{left}) = 0.600 - 0.360 = 0.240$ mol

### Example 3
Calcium carbonate decomposes when it is heated: $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$. In an open crucible, all of it decomposes. In a sealed container at the same temperature, only some of it does. Explain the difference.

1. The open crucible is an open system. The carbon dioxide escapes, so the reverse reaction hardly happens, and the forward reaction continues until no calcium carbonate is left.
2. The sealed container is a closed system. The carbon dioxide stays in it, so the rate of the reverse reaction rises as the gas builds up.
3. When the two rates are equal, the system is at equilibrium. Calcium carbonate is formed as fast as it decomposes, so some of it remains.

## Watch out
- At equilibrium, the rates are equal, not the concentrations.
- The reactions don't stop at equilibrium. Say that both continue, at equal rates.
- A constant color or pressure isn't enough to show equilibrium. The system must be closed, and both reactions must be happening.
