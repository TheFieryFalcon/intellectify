---
skill: chem.equilibrium.le-chatelier
status: draft
terms:
  - term: Le Châtelier's principle
    definition: If a change is made to a system at equilibrium, the system shifts in the direction that partly undoes the change.
  - term: compromise conditions
    definition: Conditions chosen for an industrial process to give an acceptable yield at an acceptable rate and cost.
---
## Key ideas

**The principle.** **Le Châtelier's principle** says that if a change is made to a system at [equilibrium](/chemistry/learn/chem.equilibrium.dynamic-equilibrium), the system shifts in the direction that *partly undoes the change*.

It is a quick way to *predict* a [shift](/chemistry/learn/chem.equilibrium.rates-at-equilibrium). It doesn't say *why* the shift happens. For that, compare the forward and reverse rates.

**Changing a concentration.** The system uses up some of what was added, or replaces some of what was removed.

$$\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$$

- *Hydrogen is added:* the system shifts right and uses up some of it. There is more ammonia and less nitrogen than before.
- *Ammonia is removed:* the system shifts right and forms more.

The change is only *partly* undone. After hydrogen is added, some of the extra hydrogen remains, so $[\ce{H2}]$ is still higher than it was at first.

A solid or a pure liquid is different. Its concentration can't change, so adding or removing some of it causes no shift, as long as some is present.

**Changing the volume.** Decreasing the volume of a gas mixture raises its pressure. The system partly undoes this by shifting to the side with *fewer gas molecules*, which lowers the pressure. Increasing the volume causes a shift to the side with *more* gas molecules.

- Count only the gases. In $\ce{C(s) + CO2(g) <=> 2CO(g)}$, there is 1 gas molecule on the left and 2 on the right.
- If both sides have the same number of gas molecules, there is no shift.
- Adding a gas that doesn't react, at a constant volume, causes no shift.

For ions in solution, adding water works in the same way: the system shifts to the side with more dissolved particles.

**Changing the temperature.** Treat heat as part of the equation. In an exothermic reaction it is a product:

$$\ce{N2(g) + 3H2(g) <=> 2NH3(g)} + \text{heat}$$

- *Heating* shifts the system in the *endothermic* direction, which absorbs some of the added heat.
- *Cooling* shifts it in the *exothermic* direction, which releases heat.

Temperature is the only change that alters the [equilibrium constant](/chemistry/learn/chem.equilibrium.equilibrium-constant). After any other change, the system settles at new concentrations that give the same $K$.

**Adding a catalyst.** There is no shift. A catalyst speeds up both directions equally, so equilibrium is reached sooner, but the mixture is the same.

| Change | Shift | $K$ |
|---|---|---|
| substance added | away from the side it is on | same |
| substance removed | toward the side it is on | same |
| volume decreased | to the side with fewer gas molecules | same |
| heated | endothermic direction | changes |
| catalyst | none | same |

**Concentration-time graphs.** Look at what happens at the *moment* of the change.

- *One curve jumps:* that substance was added or removed. The others then change gradually.
- *All curves jump by the same factor:* the volume was changed. Halving the volume doubles every concentration.
- *No curve jumps, but all change gradually:* the temperature was changed.
- *Nothing changes:* a catalyst was added, or a gas that doesn't react.

After the change, the curves follow the mole ratio until they are horizontal again. Here, $\ce{H2}$ is added to $\ce{H2(g) + I2(g) <=> 2HI(g)}$:

```diagram
view: [-1, 11, -1, 7.6]
width: 420
alt: A concentration-time graph. Hydrogen jumps from 2 to 4 at the moment of the change and then falls to 3.6. Iodine falls gradually from 1.5 to 1.1. Hydrogen iodide rises gradually from 5 to 5.8.
axes: { x: '\text{time}', y: '\text{concentration}' }
draw:
  - { type: segment, from: [0, 5], to: [3, 5], color: accent }
  - { type: function, fn: '5.8 - 0.8e^(-1.1(x - 3))', domain: [3, 10], color: accent }
  - { type: segment, from: [0, 2], to: [3, 2], color: good }
  - { type: segment, from: [3, 2], to: [3, 4], color: good }
  - { type: function, fn: '3.6 + 0.4e^(-1.1(x - 3))', domain: [3, 10], color: good }
  - { type: segment, from: [0, 1.5], to: [3, 1.5], color: muted }
  - { type: function, fn: '1.1 + 0.4e^(-1.1(x - 3))', domain: [3, 10], color: muted }
  - { type: text, at: [9, 6.3], text: '\ce{HI}' }
  - { type: text, at: [9, 4.1], text: '\ce{H2}' }
  - { type: text, at: [9, 0.6], text: '\ce{I2}' }
```

**Choosing conditions.** A chemical plant needs a high proportion of product *and* a high rate, at a reasonable cost. These can conflict. For ammonia:

- *Temperature:* the reaction is exothermic, so a low temperature gives more ammonia at equilibrium. But the rate would be very low. About 450°C is used. This is a compromise.
- *Pressure:* a high pressure gives more ammonia (4 gas molecules become 2) and a higher rate. But strong pipes and pumps are expensive, so about 20 MPa is used.
- *Catalyst:* iron raises the rate, so a lower temperature can be used.
- *Removing the product:* the gases are cooled, and the ammonia is taken out as a liquid. The nitrogen and hydrogen that are left go back into the reactor.

Conditions like these are called **compromise conditions**.

## Method

To predict the effect of a change:

1. Write the equation with its state symbols and the sign of $\Delta H$. Count the gas molecules on each side.
2. Name the change: a concentration, the volume, the temperature or a catalyst.
3. State the direction that partly undoes it.
4. Say what this does to the quantity in the question: the amount, the concentration, the color or $K$.

## Worked examples

### Example 1
State the effect of decreasing the volume on $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$.

1. The left side has 3 gas molecules and the right side has 2.
2. A smaller volume raises the pressure, so the system shifts to the side with fewer gas molecules: to the right.
3. The amount of $\ce{SO3}$ increases. $K$ doesn't change.

### Example 2
$\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$ has $\Delta H = -41$ kJ. Predict the effect on the amount of hydrogen of heating, of adding steam and of increasing the volume.

1. *Heating:* the system shifts in the endothermic direction, to the left. There is less hydrogen.
2. *Adding steam:* the system shifts right to use up some of the steam. There is more hydrogen.
3. *Increasing the volume:* both sides have 2 gas molecules, so there is no shift. The amount of hydrogen is the same.

### Example 3
Hydrogen can be made from methane: $\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}$, $\Delta H = +206$ kJ. Which temperature and pressure give the most hydrogen at equilibrium?

1. The forward reaction is endothermic, so a high temperature shifts the system to the right.
2. There are 2 gas molecules on the left and 4 on the right, so a low pressure shifts the system to the right.
3. The most hydrogen is obtained at a high temperature and a low pressure.

## Watch out
- The system usually only *partly* undoes the change. When several concentrations can vary, an added substance never falls back to its old concentration.
- Say what is opposed. "Shifts right to use up some of the added hydrogen" is an answer. "Shifts right to restore equilibrium" isn't.
- A shift to the right doesn't mean a larger $K$. Only a change in temperature alters $K$.
