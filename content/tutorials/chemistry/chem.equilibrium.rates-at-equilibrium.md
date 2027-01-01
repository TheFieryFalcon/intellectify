---
skill: chem.equilibrium.rates-at-equilibrium
status: draft
terms:
  - term: partial pressure
    definition: The pressure that one gas in a mixture would have if it were alone in the container.
  - term: shift
    definition: The change toward more products (to the right) or more reactants (to the left) that a system makes until the forward and reverse rates are equal again.
---
## Key ideas

**A change upsets the balance.** At [equilibrium](/chemistry/learn/chem.equilibrium.dynamic-equilibrium), the forward and reverse rates are equal. Suppose that something is changed, such as a concentration or the temperature. Then one or both of the rates change *at once*.

- If the two rates are still equal, nothing else happens.
- If the forward rate is now higher, more products form than are used up. The system **shifts** to the right.
- If the reverse rate is now higher, the system shifts to the left.

As the concentrations change, the higher rate falls and the lower rate rises. When they are equal, there is a new equilibrium.

**Adding a reactant.** Hydrogen is added to this system in a container of fixed volume:

$$\ce{H2(g) + I2(g) <=> 2HI(g)}$$

1. The concentration of $\ce{H2}$ is higher, so $\ce{H2}$ and $\ce{I2}$ molecules [collide more frequently](/chemistry/learn/chem.rates.collision-theory). The *forward rate rises at once*.
2. At that moment, the concentration of $\ce{HI}$ hasn't changed, so neither has the reverse rate. The forward rate is higher.
3. Overall, $\ce{HI}$ is formed. The reactants are used up, so the forward rate falls. $\ce{HI}$ builds up, so the reverse rate rises.
4. The rates become equal. The new equilibrium has more $\ce{HI}$ and less $\ce{I2}$ than before.

```diagram
view: [-1, 11, -1, 7.6]
width: 420
alt: A rate-time graph. Both rates are equal at 3 until a reactant is added. The forward rate jumps up to 6 and then falls to 4. The reverse rate rises smoothly from 3 to 4, and the two meet.
axes: { x: '\text{time}', y: '\text{rate}' }
draw:
  - { type: segment, from: [0, 3], to: [3, 3], color: accent }
  - { type: segment, from: [3, 3], to: [3, 6], color: accent }
  - { type: function, fn: '4 + 2e^(-1.1(x - 3))', domain: [3, 10], color: accent }
  - { type: function, fn: '4 - e^(-1.1(x - 3))', domain: [3, 10], color: good }
  - { type: text, at: [5.2, 5.3], text: '\text{forward}' }
  - { type: text, at: [5, 3.1], text: '\text{reverse}' }
  - { type: text, at: [3, 6.6], text: '\ce{H2}\ \text{added}' }
```

**Removing a substance.** Taking away a product makes the *reverse rate fall at once*. The forward rate hasn't changed yet, so it is now the higher one, and the system shifts to the right. Removing a reactant makes the forward rate fall, and the system shifts to the left.

**Partial pressure.** In a mixture of gases, each gas has its own **partial pressure**: the pressure it would have if it were alone in the container. The partial pressures add up to the total pressure. In a container at a fixed temperature, the partial pressure of a gas is proportional to its concentration. For example, if 3 mol out of 4 mol of gas are hydrogen, its partial pressure is $\frac{3}{4}$ of the total.

A higher partial pressure has the same effect as a higher concentration: the molecules of that gas collide more frequently.

**Changing the volume.** Halving the volume doubles every partial pressure, so *both* rates rise at once. But they don't rise equally. Look at

$$\ce{2NO2(g) <=> N2O4(g)}$$

- The forward reaction needs two $\ce{NO2}$ molecules to meet. There are twice as many in each unit of volume, and each one meets twice as many others. The forward rate becomes about 4 times as high.
- The reverse reaction needs only one $\ce{N2O4}$ molecule to break apart. The reverse rate only doubles.

So the forward rate is higher, and the system shifts to the right. In general, *the direction that starts from more gas molecules speeds up more*. If both sides have the same number of gas molecules, both rates rise equally, and nothing shifts.

When the volume increases, both rates fall. The direction that starts from more gas molecules slows down more.

**Adding a gas that doesn't react.** If argon is added to a container of fixed volume, the total pressure rises. But the partial pressures of the reacting gases stay the same, so they collide with each other as often as before. Neither rate changes.

**Changing the temperature.** Heating raises both rates at once, because a larger fraction of collisions have at least the [activation energy](/chemistry/learn/chem.rates.activation-energy). The endothermic direction always has the higher activation energy. Few of its collisions had enough energy before, so heating makes a bigger difference to it.

- *Heating:* both rates rise, and the endothermic rate rises more. The system shifts in the endothermic direction.
- *Cooling:* both rates fall, and the endothermic rate falls more. The system shifts in the exothermic direction.

**A catalyst.** It lowers both activation energies by the same amount, so both rates rise by the same factor. They stay equal, and nothing shifts.

| Change | At once |
|---|---|
| reactant added | forward rate rises, reverse rate unchanged |
| product removed | reverse rate falls, forward rate unchanged |
| volume decreased | both rise; more for the side with more gas molecules |
| heated | both rise; more for the endothermic direction |
| catalyst added | both rise equally |

## Method

To write a full explanation:

1. Say what the change does to the particles: their concentration, their partial pressure, or their average kinetic energy.
2. Use collision theory to say what happens to the forward rate and to the reverse rate *at once*. Mention both.
3. Say which rate is now higher, and so in which direction the system shifts.
4. Say how the rates change afterwards, until they are equal again.
5. Compare the new equilibrium with the old one, if the question asks for it.

## Worked examples

### Example 1
Nitrogen, hydrogen and ammonia are at equilibrium: $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$. Some ammonia is removed. State what happens to each rate at once.

1. The concentration of ammonia is lower, so its molecules collide less frequently. The reverse rate falls.
2. The concentrations of nitrogen and hydrogen haven't changed yet, so the forward rate is unchanged.

### Example 2
The system $\ce{CO(g) + Cl2(g) <=> COCl2(g)}$ is at equilibrium. The volume is halved at a constant temperature. Explain what happens, in terms of rates.

1. All the partial pressures double, so the molecules collide more frequently, and both rates rise.
2. The forward reaction starts from two gas molecules that must meet, and the reverse reaction from one. The forward rate rises more.
3. The forward rate is higher, so the system shifts to the right and forms more $\ce{COCl2}$.
4. The forward rate then falls and the reverse rate rises until they are equal.

### Example 3
For $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, $\Delta H$ is negative. Explain why heating lowers the proportion of $\ce{SO3}$ at equilibrium.

1. At a higher temperature, the molecules have a higher average kinetic energy. A larger fraction of collisions have at least the activation energy, so both rates rise.
2. The reverse reaction is endothermic, so it has the higher activation energy, and its rate rises more.
3. The reverse rate is now higher than the forward rate, so $\ce{SO3}$ is used up faster than it forms.
4. The rates become equal again when there is less $\ce{SO3}$ and more $\ce{SO2}$ and $\ce{O2}$.

## Watch out
- Heating raises *both* rates. Don't write that it makes one direction faster and the other slower.
- Adding a reactant doesn't lower the reverse rate. The reverse rate is unchanged at first, and then rises.
- A higher total pressure isn't enough. Only the partial pressures of the reacting gases matter.
