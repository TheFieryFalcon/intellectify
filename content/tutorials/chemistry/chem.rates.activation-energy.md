---
skill: chem.rates.activation-energy
status: draft
terms:
  - term: activation energy
    definition: The minimum energy that colliding particles need for a reaction to happen. Its symbol is Eₐ.
  - term: energy profile
    definition: A graph of the enthalpy of a reacting mixture as the reaction goes from reactants to products.
  - term: transition state
    definition: The arrangement of atoms with the highest energy on the way from reactants to products, with old bonds partly broken and new bonds partly formed.
---
## Key ideas

**An energy barrier.** Before new bonds can form, some bonds in the reactants have to be stretched and weakened. This takes energy, which comes from the energy of the collision. The minimum energy that the colliding particles need is the **activation energy**, $E_a$.

- If the energy of a collision is less than $E_a$, the particles bounce apart unchanged.
- If it is at least $E_a$, and the orientation is suitable, the particles react.

This is why hydrogen and oxygen can be mixed at room temperature without reacting. Almost none of their collisions have enough energy. A spark gives a few molecules the energy they need. The heat they release does the same for their neighbors, and the reaction spreads.

**Activation energy and rate.** At the same temperature, a reaction with a *lower* activation energy is faster. A larger fraction of the collisions have enough energy, so there are more [successful collisions](/chemistry/learn/chem.rates.collision-theory) in each second.

**Energy profiles.** An **energy profile** shows how the enthalpy changes as the reactants turn into products.

```diagram
view: [-1, 10.4, -1.1, 9.4]
width: 420
alt: An energy profile of an exothermic reaction. The curve starts at the level of the reactants, rises to a peak labeled transition state, and falls to the level of the products, which is lower than the reactants. An arrow labeled E a goes from the level of the reactants up to the peak. An arrow labeled Delta H goes from the level of the reactants down to the products.
axes: { x: '\text{progress of reaction}', y: '\text{enthalpy}' }
draw:
  - { type: segment, from: [0.4, 4], to: [2.4, 4], color: accent }
  - { type: function, fn: '4 + 2(1 - cos(1.2083(x - 2.4)))', domain: [2.4, 5], color: accent }
  - { type: function, fn: '2 + 3(1 + cos(1.2083(x - 5)))', domain: [5, 7.6], color: accent }
  - { type: segment, from: [7.6, 2], to: [9.6, 2], color: accent }
  - { type: text, at: [1.4, 4.5], text: '\text{reactants}' }
  - { type: text, at: [8.6, 1.4], text: '\text{products}' }
  - { type: text, at: [5, 8.6], text: '\text{transition state}' }
  - { type: segment, from: [2.4, 4], to: [9.4, 4], dashed: true, color: muted }
  - { type: vector, from: [5, 4], to: [5, 7.9] }
  - { type: text, at: [5.5, 5.4], text: 'E_a' }
  - { type: vector, from: [8.4, 4], to: [8.4, 2.1], color: good }
  - { type: text, at: [9.1, 3], text: '\Delta H' }
```

Read these from the graph:

- $E_a$ goes from the *reactants* up to the highest point.
- $\Delta H$ goes from the *reactants* to the *products*. It is negative if the products are lower ([exothermic](/chemistry/learn/chem.reactions.enthalpy)) and positive if they are higher (endothermic).

The two are separate. $\Delta H$ says how much heat is released or absorbed. $E_a$ affects how fast the reaction is. A reaction can release a lot of heat and still be very slow.

**The transition state.** At the highest point, the atoms are in an arrangement called the **transition state**. The old bonds are partly broken, and the new bonds are partly formed. It isn't a substance that can be put in a bottle. It exists only for an instant, and then it falls apart, into products or back into reactants.

Bonds break and form at the same time. The new bonds release some energy while the old ones are still breaking, so $E_a$ is usually smaller than the energy needed to break the old bonds completely.

**The reverse reaction.** Read the profile from right to left to see the reaction going backward. It passes through the same transition state. Its activation energy goes from the *products* up to the same peak, and its $\Delta H$ has the opposite sign.

$$E_a(\text{reverse}) = E_a(\text{forward}) - \Delta H$$

For example, if $E_a = 50$ kJ and $\Delta H = -30$ kJ, the reverse reaction has $E_a = 50 - (-30) = 80$ kJ.

**With a catalyst.** A catalyst gives the reaction a different pathway, with a lower activation energy. On an energy profile, the peak is lower. The reactants and products are the same substances, so their levels don't change, and neither does $\Delta H$.

```diagram
view: [-1, 10.4, -1.1, 9]
width: 420
alt: Two energy profiles between the same reactants and the same products. The curve with a catalyst, which is dashed, has a lower peak than the curve without a catalyst.
axes: { x: '\text{progress of reaction}', y: '\text{enthalpy}' }
draw:
  - { type: segment, from: [0.4, 4], to: [2.4, 4], color: accent }
  - { type: function, fn: '4 + 2(1 - cos(1.2083(x - 2.4)))', domain: [2.4, 5], color: accent }
  - { type: function, fn: '2 + 3(1 + cos(1.2083(x - 5)))', domain: [5, 7.6], color: accent }
  - { type: segment, from: [7.6, 2], to: [9.6, 2], color: accent }
  - { type: segment, from: [0.4, 4], to: [2.4, 4], color: good, dashed: true }
  - { type: function, fn: '4 + 0.8(1 - cos(1.2083(x - 2.4)))', domain: [2.4, 5], color: good, dashed: true }
  - { type: function, fn: '2 + 1.8(1 + cos(1.2083(x - 5)))', domain: [5, 7.6], color: good, dashed: true }
  - { type: segment, from: [7.6, 2], to: [9.6, 2], color: good, dashed: true }
  - { type: text, at: [1.4, 4.5], text: '\text{reactants}' }
  - { type: text, at: [8.6, 1.4], text: '\text{products}' }
  - { type: text, at: [7.4, 7.6], text: '\text{no catalyst}' }
  - { type: text, at: [5, 4.9], text: '\text{catalyst}' }
```

## Method

To draw an energy profile:

1. Label the vertical axis "enthalpy" (or "energy") and the horizontal axis "progress of reaction".
2. Draw a level for the reactants. Draw the products lower if the reaction is exothermic, and higher if it is endothermic.
3. Join them with a curve that rises to a peak above both levels. Label the transition state.
4. Draw an arrow for $E_a$ from the reactants to the peak, and one for $\Delta H$ from the reactants to the products.
5. For a catalyst, add a second curve with a lower peak and the same start and end.

## Worked examples

### Example 1
The reactants of a reaction are at 90 kJ, the transition state is at 230 kJ and the products are at 130 kJ. Find $E_a$ and $\Delta H$.

1. $E_a = 230 - 90 = 140$ kJ
2. $\Delta H = 130 - 90 = +40$ kJ, so the reaction is endothermic.

### Example 2
A reaction has $E_a = 85$ kJ and $\Delta H = -110$ kJ. Find the activation energy of the reverse reaction.

1. The products are 110 kJ below the reactants, and the transition state is 85 kJ above them.
2. From the products to the transition state is $110 + 85 = 195$ kJ.

### Example 3
Charcoal doesn't burn in air at room temperature, although its combustion releases a lot of heat. Explain why it burns once it has been lit.

1. The combustion has a high activation energy. At room temperature, almost no collisions between oxygen molecules and carbon atoms have this much energy.
2. Lighting the charcoal heats part of it, so more collisions there have at least the activation energy, and it reacts.
3. The reaction is exothermic. The heat it releases keeps the charcoal hot, so the reaction continues.

## Watch out
- $E_a$ starts at the level of the reactants, not at zero on the axis.
- A large negative $\Delta H$ doesn't mean a fast reaction.
- A catalyst lowers the peak, not the level of the products.
