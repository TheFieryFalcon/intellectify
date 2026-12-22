---
skill: chem.reactions.enthalpy
status: draft
terms:
  - term: system
    definition: The substances that are reacting or changing state, which are being studied.
  - term: surroundings
    definition: Everything outside the system, such as the container, the air, the thermometer and the water that a solid dissolves in.
  - term: enthalpy
    definition: The energy stored in a substance, which can be taken in or given out as heat. Its symbol is H.
  - term: enthalpy change
    definition: The enthalpy of the products minus the enthalpy of the reactants. Its symbol is ΔH.
  - term: exothermic
    definition: Describes a change that releases heat to the surroundings. Its enthalpy change is negative.
  - term: endothermic
    definition: Describes a change that absorbs heat from the surroundings. Its enthalpy change is positive.
  - term: thermochemical equation
    definition: A balanced equation with state symbols that also shows how much heat is released or absorbed.
---
## Key ideas

**System and surroundings.** The **system** is the set of particles that react or change state. The **surroundings** are everything else: the container, the air, a thermometer, your hand. If a solid dissolves or reacts in water, the water that stays unchanged is part of the surroundings too.

**Energy is conserved.** Energy can't be created or destroyed. It can only move from one place to another or change its form. So if the system loses energy, the surroundings gain exactly the same amount.

**Two directions.** Heat can flow either way between the system and the surroundings.

- An **exothermic** change *releases* heat to the surroundings, so they get hotter. Combustion is exothermic. So are freezing and condensing.
- An **endothermic** change *absorbs* heat from the surroundings, so they get colder. Melting and boiling are endothermic. So is the decomposition of calcium carbonate, which has to be heated all the time.

A thermometer measures the surroundings. If its reading falls, the system is taking in heat, so the change is endothermic.

**Enthalpy change.** The energy stored in a substance is its **enthalpy**, $H$. It can't be measured directly, but the change can. The **enthalpy change** is

$$\Delta H = H(\text{products}) - H(\text{reactants})$$

In an exothermic change, the products have less enthalpy than the reactants, because some energy has left as heat. So $\Delta H$ is negative. In an endothermic change, the products have more enthalpy, so $\Delta H$ is positive.

```diagram
view: [0, 10, -0.6, 5]
width: 420
alt: Two energy diagrams. On the left, the reactants are higher than the products and an arrow points down, for an exothermic change. On the right, the reactants are lower than the products and an arrow points up, for an endothermic change.
draw:
  - { type: segment, from: [0.4, 3.6], to: [2, 3.6] }
  - { type: text, at: [1.2, 4], text: '\text{reactants}' }
  - { type: segment, from: [2.8, 1.2], to: [4.4, 1.2] }
  - { type: text, at: [3.6, 0.8], text: '\text{products}' }
  - { type: vector, from: [2.4, 3.6], to: [2.4, 1.2], color: accent }
  - { type: text, at: [3.3, 2.6], text: '\Delta H < 0' }
  - { type: text, at: [2.4, -0.2], text: '\text{exothermic}' }
  - { type: segment, from: [5.6, 1.2], to: [7.2, 1.2] }
  - { type: text, at: [6.4, 0.8], text: '\text{reactants}' }
  - { type: segment, from: [8, 3.6], to: [9.6, 3.6] }
  - { type: text, at: [8.8, 4], text: '\text{products}' }
  - { type: vector, from: [7.6, 1.2], to: [7.6, 3.6], color: accent }
  - { type: text, at: [6.7, 2.6], text: '\Delta H > 0' }
  - { type: text, at: [7.6, -0.2], text: '\text{endothermic}' }
```

**Breaking bonds costs energy.** The atoms in a bond attract each other. Pulling them apart takes energy, so breaking a bond *always absorbs* energy. When a bond forms, the same energy comes back, so forming a bond *always releases* energy.

A reaction does both. Old bonds break in the reactants, and new bonds form in the products.

- If forming the new bonds releases *more* energy than breaking the old ones absorbs, the extra energy leaves as heat. The reaction is exothermic.
- If it releases *less*, the difference has to be taken from the surroundings. The reaction is endothermic.

$$\Delta H = \text{energy absorbed to break bonds} - \text{energy released when bonds form}$$

**Changes of state.** When a molecular substance melts or boils, no covalent bonds break. The energy absorbed overcomes the forces *between* the molecules. When it condenses or freezes, these attractions form again, and the same energy is released.

**Thermochemical equations.** A **thermochemical equation** is a balanced equation that shows the heat as well. There are two ways to write it. For the combustion of methane:

$$\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)} \qquad \Delta H = -890\ \text{kJ}$$

$$\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)} + 890\ \text{kJ}$$

In the second way, heat is written like a product because it is released. In an endothermic reaction it goes on the left, like a reactant. It is always a positive number there, with no $\Delta H$.

State symbols are needed, because a change of state absorbs or releases heat too.

**What amounts is it for?** Chemists count particles in *moles*. One mole (1 mol) is a fixed and very large number of particles. The value of $\Delta H$ is for the number of moles shown by the coefficients: here, 1 mol of methane and 2 mol of oxygen.

The heat is proportional to the amount that reacts.

- Double every coefficient, and $\Delta H$ doubles.
- Reverse the equation, and $\Delta H$ keeps its size but changes its sign. By conservation of energy, the heat released one way must be put back to go the other way.

## Method

To find the heat for a given amount:

1. Read $\Delta H$ and the coefficient of the substance you know about.
2. Divide the size of $\Delta H$ by the coefficient. This is the heat for 1 mol of the substance.
3. Multiply by the number of moles that react.
4. Say whether the heat is released or absorbed, from the sign of $\Delta H$.

To explain why a reaction is exothermic or endothermic:

1. Name the bonds that break, and say that this absorbs energy.
2. Name the bonds that form, and say that this releases energy.
3. Compare the two amounts, and link the difference to heat released or absorbed.

## Worked examples

### Example 1
Ammonium chloride is stirred into water in a beaker, and the temperature falls from 21°C to 16°C. Is dissolving ammonium chloride exothermic or endothermic?

1. The water and the beaker are the surroundings, and they became colder.
2. So they lost heat, and the system absorbed it.
3. The change is endothermic, and $\Delta H$ is positive.

### Example 2
The table gives the energy needed to break 1 mol of each bond. Find $\Delta H$ for $\ce{H2(g) + F2(g) -> 2HF(g)}$.

| Bond | $\ce{H-H}$ | $\ce{F-F}$ | $\ce{H-F}$ |
|---|---|---|---|
| Energy (kJ) | 436 | 158 | 567 |

1. Bonds broken: 1 mol of $\ce{H-H}$ and 1 mol of $\ce{F-F}$ absorb $436 + 158 = 594$ kJ.
2. Bonds formed: 2 mol of $\ce{H-F}$ release $2 \times 567 = 1134$ kJ.
3. $\Delta H = 594 - 1134 = -540$ kJ
4. More energy is released than absorbed, so the reaction is exothermic.

### Example 3
Sulfur dioxide reacts with oxygen: $\ce{2SO2(g) + O2(g) -> 2SO3(g)}$, $\Delta H = -198$ kJ. Find the heat released when 0.500 mol of sulfur dioxide reacts.

1. $\Delta H$ is for 2 mol of $\ce{SO2}$.
2. For 1 mol, the heat released is $198 \div 2 = 99.0$ kJ.
3. For 0.500 mol, it is $0.500 \times 99.0 = 49.5$ kJ.

## Watch out
- Bonds don't release energy when they break. Energy is released only when bonds *form*.
- "The temperature rises" describes the surroundings. The enthalpy of the system falls at the same time.
- Check the coefficient before using $\Delta H$. It is often for 2 mol or more.
