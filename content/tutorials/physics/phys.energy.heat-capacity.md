---
skill: phys.energy.heat-capacity
status: draft
terms:
  - term: specific heat capacity
    definition: The energy needed to raise the temperature of 1 kg of a substance by 1 K.
  - term: heating curve
    definition: A graph of the temperature of a substance against time while it is heated.
---
## Key ideas

**What decides the change in temperature?** Put a spoonful of water in a pan on a stove, and it gets hot in seconds. A full pan takes minutes. When a substance is heated and its state doesn't change, the energy needed depends on three things:

- the **mass** $m$: twice the mass has twice as many particles to speed up
- the **change in temperature** $\Delta T$: twice the rise needs twice the energy
- the **substance**.

**Specific heat capacity.** The **specific heat capacity** $c$ of a substance is the energy needed to raise the temperature of 1 kg of it by 1 K. Its unit is $\text{J kg}^{-1}\ \text{K}^{-1}$. For a mass $m$ and a change $\Delta T$,

$$Q = mc\Delta T.$$

Here $Q$ is the energy transferred in joules. It is added when the temperature rises and removed when it falls.

Take 2 kg of water, with $c = 4180\ \text{J kg}^{-1}\ \text{K}^{-1}$. To warm it by 10 K takes $2 \times 4180 \times 10 = 83\,600$ J.

**Changes in kelvin and in °C.** One kelvin is the same size as one degree Celsius. So a *change* from 20°C to 50°C is 30°C, or 30 K. There is no need to add 273 to find $\Delta T$.

**Large and small capacities.**

| Substance | $c$ ($\text{J kg}^{-1}\ \text{K}^{-1}$) |
|---|---|
| Water | 4180 |
| Ice | 2100 |
| Aluminum | 897 |
| Copper | 385 |

Water has a very large specific heat capacity. It takes a lot of energy to warm it, and it gives out a lot when it cools. This is why water is used to cool engines, and why the sea keeps the coast mild.

With the same energy and the same mass, the substance with the *smaller* capacity has the *larger* change in temperature.

**Heating with a known power.** A heater of [power](/physics/learn/phys.energy.power) $P$ transfers an energy $Pt$ in a time $t$. If the substance gains all of it,

$$Pt = mc\Delta T.$$

**Heating curves.** A **heating curve** is a graph of temperature against time while a substance is heated. At a constant power it is a straight line. Rearrange the formula to find its gradient:

$$\frac{\Delta T}{t} = \frac{P}{mc}$$

So a larger mass or a larger heat capacity gives a line that is less steep.

```diagram
view: [-0.7, 7.6, -0.7, 6]
width: 330
axes: { x: 't', y: 'T' }
alt: Two straight lines start at the same temperature. The line for a small heat capacity is steep, and the line for a large heat capacity is less steep.
draw:
  - { type: segment, from: [0, 1], to: [4, 5.4], color: accent }
  - { type: segment, from: [0, 1], to: [6.6, 3.4], color: good }
  - { type: text, at: [2, 4.5], text: '\text{small } c' }
  - { type: text, at: [5.6, 2.2], text: '\text{large } c' }
```

**Energy lost to the surroundings.** A hot object gives energy to the cooler air around it. So the substance gains less than the heater supplies, and its temperature rises more slowly. The hotter it gets, the more quickly it loses energy, so a real heating curve bends over.

If this loss is ignored in an experiment, the calculated value of $c$ comes out too large.

**More than one object.** If a pot and the water in it are heated together, both change temperature by the same amount. Add the energies:

$$Q = m_1c_1\Delta T + m_2c_2\Delta T$$

## Method

1. Find $\Delta T$, the difference between the final and the initial temperature.
2. Write down the energy: $Q = mc\Delta T$ for each object that is heated.
3. If a heater is used, set the useful energy equal to $Pt$. Change minutes to seconds and kilowatts to watts.
4. If some energy is lost, first find the part that is useful.
5. Solve for the unknown. For a final temperature, add $\Delta T$ to the initial one.

## Worked examples

### Example 1
Find the energy needed to warm 0.500 kg of copper, with $c = 385\ \text{J kg}^{-1}\ \text{K}^{-1}$, from 20.0°C to 65.0°C.

1. $\Delta T = 65.0 - 20.0 = 45.0$ K.
2. $Q = mc\Delta T = 0.500 \times 385 \times 45.0 = 8.66 \times 10^3$ J.

### Example 2
A 1.20 kW heater warms 0.900 kg of oil from 25.0°C to 90.0°C in 98.0 s. No energy is lost. Find the specific heat capacity of the oil.

1. The energy from the heater is $Pt = 1200 \times 98.0 = 1.176 \times 10^5$ J.
2. $\Delta T = 90.0 - 25.0 = 65.0$ K.
3. $c = \dfrac{Q}{m\Delta T} = \dfrac{1.176 \times 10^5}{0.900 \times 65.0} = 2.01 \times 10^3\ \text{J kg}^{-1}\ \text{K}^{-1}$.

### Example 3
An 1800 W kettle heats 1.10 kg of water at 21.0°C for 150 s. The water gains 90.0% of the energy. Find its final temperature.

1. The useful energy is $0.900 \times 1800 \times 150 = 2.43 \times 10^5$ J.
2. $\Delta T = \dfrac{Q}{mc} = \dfrac{2.43 \times 10^5}{1.10 \times 4180} = 52.8$ K.
3. The final temperature is $21.0 + 52.8 = 73.8$°C.

## Watch out
- $Q = mc\Delta T$ works only while the state stays the same. Melting and boiling need another formula.
- $\Delta T$ is a change, not a temperature. Don't add 273 to it.
