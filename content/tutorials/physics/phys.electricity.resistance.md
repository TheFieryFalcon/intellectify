---
skill: phys.electricity.resistance
status: draft
terms:
  - term: resistance
    definition: The potential difference across a component divided by the current in it. Its symbol is R and its unit is the ohm (Ω).
  - term: ohm
    definition: The unit of resistance. A component has a resistance of one ohm if a potential difference of one volt drives a current of one ampere through it.
  - term: resistor
    definition: A component made to have a particular resistance.
  - term: ohmic conductor
    definition: A conductor whose resistance stays the same when the potential difference changes, so the current is proportional to the potential difference.
  - term: non-ohmic conductor
    definition: A conductor whose resistance changes when the potential difference or the current changes, such as a lamp filament.
---
## Key ideas

**What resists the current?** In a metal, free electrons move between ions that vibrate in fixed places. A [potential difference](/physics/learn/phys.electricity.potential-difference) speeds the electrons up. But they keep colliding with the ions and pass energy to them, so the metal warms up. The more often they collide, the harder it is to drive a current.

**Resistance.** The **resistance** of a component is the potential difference across it for each ampere of current in it:

$$R = \frac{V}{I}$$

$V$ is the potential difference across the component in volts, and $I$ is the current in it in amperes. The unit is the **ohm**, Ω. If 12 V drives a current of 2 A through a heater, its resistance is 6 Ω.

Rearranged, this gives $V = IR$ and $I = \dfrac{V}{R}$. For a given potential difference, a larger resistance means a smaller current.

**What does resistance depend on?**

- *The material.* Two wires of the same size can have very different resistances. In copper, the electrons collide with the ions less often than in most metals, so its resistance is low.
- *The length.* In a longer wire, the electrons have more collisions on the way.
- *The thickness.* A thicker wire has more electrons side by side to carry the current, so its resistance is lower.
- *The temperature.* In a hot metal, the ions vibrate more, so the electrons collide with them more often. The resistance goes up.

A **resistor** is a component made to have a particular resistance.

**Ohmic conductors.** Double the potential difference across a metal wire at a constant temperature, and the current doubles too. The ratio $\dfrac{V}{I}$ stays the same. A conductor like this is an **ohmic conductor**. The graph of current against potential difference is a *straight line through the origin*.

**Non-ohmic conductors.** For many components, the ratio $\dfrac{V}{I}$ changes when the current changes. They are **non-ohmic conductors**.

```diagram
view: [-0.6, 7, -0.6, 5.2]
width: 380
axes: { x: 'V', y: 'I' }
alt: Three graphs of current against potential difference. The wire gives a straight line through the origin. The lamp gives a curve that gets less steep. The diode gives almost no current at first and then rises steeply.
draw:
  - { type: function, fn: '0.48x', domain: [0, 6.4], color: accent }
  - { type: function, fn: '1.55sqrt(x)', domain: [0, 6.4], color: ink }
  - { type: function, fn: '0.02(e^(3.2(x - 0.4)) - e^(-1.28))', domain: [0, 2.08], color: bad }
  - { type: text, at: [6.0, 2.35], text: '\text{wire}' }
  - { type: text, at: [5.2, 4.0], text: '\text{lamp}' }
  - { type: text, at: [1.1, 4.4], text: '\text{diode}' }
```

- *Lamp filament.* A larger current makes the thin wire much hotter, so its resistance goes up. The current rises more and more slowly.
- *Diode.* This component lets current flow in one direction only. Even in this direction, there is almost no current until the potential difference reaches a certain value. A light-emitting diode (LED) is a diode that shines.
- *Thermistor.* Heating it sets more electrons free, so its resistance goes *down* as it warms up. This makes it useful as a thermometer.

**Reading resistance from a graph.** The formula $R = \dfrac{V}{I}$ holds for *every* component, ohmic or not. For a point on the graph, read $V$ and $I$, and divide.

- For an ohmic conductor, every point gives the same answer. On a graph of $V$ (vertical) against $I$, the resistance is the gradient of the line.
- For a non-ohmic conductor, the resistance is different at each point. It is the ratio of the two values at that point, *not* the gradient of the curve there.

**Testing whether a conductor is ohmic.** Change the potential difference in steps, and measure it and the current each time. Keep the temperature constant: use small currents, and switch off between readings. If the graph is a straight line through the origin, the conductor is ohmic.

## Method

1. Find the potential difference *across* the component and the current *in* it. In a loop, use the energy of each coulomb to find the potential difference that is left for this component.
2. Change mA to A, and kΩ to Ω.
3. Use $R = \dfrac{V}{I}$.
4. If the component is ohmic, use the same $R$ for other values of $V$ and $I$. If not, go back to the graph or the data.

## Worked examples

### Example 1
The potential difference across a resistor is 6.00 V, and the current in it is 15.0 mA. Calculate its resistance.

1. $I = 15.0\ \text{mA} = 0.0150$ A
2. $R = \dfrac{V}{I} = \dfrac{6.00}{0.0150} = 400\ \Omega$

### Example 2
The current in an ohmic wire is 0.450 A when the potential difference across it is 1.80 V. Calculate the current when the potential difference is 3.00 V.

1. $R = \dfrac{1.80}{0.450} = 4.00\ \Omega$
2. The wire is ohmic, so the resistance is the same: $I = \dfrac{V}{R} = \dfrac{3.00}{4.00} = 0.750$ A.

### Example 3
A 6.00 V battery, a lamp and a 5.00 Ω resistor are in a single loop. The current is 0.400 A. Calculate the resistance of the lamp.

1. Across the resistor: $V = IR = 0.400 \times 5.00 = 2.00$ V
2. Around the loop, $6.00 = 2.00 + V_\text{lamp}$, so $V_\text{lamp} = 4.00$ V.
3. $R = \dfrac{V}{I} = \dfrac{4.00}{0.400} = 10.0\ \Omega$. This is its resistance at *this* current. With a smaller current, the filament is cooler and the resistance is lower.

## Watch out
- Use the potential difference across the component itself, not the one across the battery, unless they are the same.
- A straight line that misses the origin doesn't show an ohmic conductor.
