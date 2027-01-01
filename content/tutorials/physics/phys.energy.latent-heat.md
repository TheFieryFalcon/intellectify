---
skill: phys.energy.latent-heat
status: draft
terms:
  - term: latent heat
    definition: The energy absorbed or released when a substance changes state at a constant temperature.
  - term: latent heat of fusion
    definition: The energy needed to melt 1 kg of a solid at its melting point. The same energy is released when 1 kg of the liquid freezes.
  - term: latent heat of vaporization
    definition: The energy needed to change 1 kg of a liquid to gas at its boiling point. The same energy is released when 1 kg of the gas condenses.
---
## Key ideas

**Heating without getting hotter.** Heat some ice from the freezer. Its temperature rises to 0°C and then stops, although the heater is still on. Only when the last of the ice has melted does the water start to warm up. The same thing happens at 100°C, when the water boils.

So where does the energy go?

**Separating the particles.** The particles of a solid are held in place by attractive forces. To melt it, these forces have to be partly overcome. To boil a liquid, the particles have to be pulled far apart. This takes energy, and it increases the *potential* energy of the particles.

Their average translational *kinetic* energy doesn't change. [Temperature](/physics/learn/phys.energy.kinetic-theory) measures this average, so the temperature stays constant during a change of state.

The internal energy still increases, because it includes the potential energy.

**Latent heat.** The energy absorbed or released in a change of state is called **latent heat**. "Latent" means hidden: the thermometer doesn't show it. It is proportional to the mass:

$$Q = mL$$

Here $L$ is the energy for each kilogram, in $\text{J kg}^{-1}$. Every substance has two values:

- the **latent heat of fusion** $L_f$, for melting
- the **latent heat of vaporization** $L_v$, for boiling.

For water, $L_f = 3.34 \times 10^5$ and $L_v = 2.26 \times 10^6\ \text{J kg}^{-1}$. The second is much larger. Melting only loosens the particles, but boiling separates them completely.

**The other way around.** When a gas condenses or a liquid freezes, the attractive forces hold the particles together again. Their potential energy falls, and the same amount of energy is *released*:

| Absorbs energy | Releases energy | Formula |
|---|---|---|
| Melting | Freezing | $Q = mL_f$ |
| Boiling, evaporation | Condensing | $Q = mL_v$ |

This is why steam causes worse burns than boiling water, and why sweating cools you. The sweat takes its latent heat from your skin as it evaporates.

**Heating through a change of state.** To take ice at $-10$°C to water at 30°C, go through the stages one at a time:

1. warm the ice to 0°C: $Q = mc_\text{ice}\Delta T$
2. melt it at 0°C: $Q = mL_f$
3. warm the water to 30°C: $Q = mc_\text{water}\Delta T$

Then add the energies. The specific heat capacity of ice is $2100\ \text{J kg}^{-1}\ \text{K}^{-1}$, which is not the same as that of water.

```diagram
view: [-0.9, 10.6, -1.7, 6]
width: 400
axes: { x: 't', y: 'T' }
alt: A heating curve. The temperature rises, stays constant while the solid melts, rises again, then stays constant while the liquid boils.
draw:
  - { type: segment, from: [0, -1], to: [1, 0.8], color: accent }
  - { type: segment, from: [1, 0.8], to: [3.4, 0.8], color: accent }
  - { type: segment, from: [3.4, 0.8], to: [6, 4.4], color: accent }
  - { type: segment, from: [6, 4.4], to: [10, 4.4], color: accent }
  - { type: text, at: [2.2, 1.4], text: '\text{melting}' }
  - { type: text, at: [8, 5], text: '\text{boiling}' }
```

**Reading a heating curve.** The sloping parts show one state getting hotter. The flat parts show a change of state. The height of a flat part gives the melting or boiling point. Its length, with the power of the heater, gives the latent heat: $Pt = mL$.

## Method

1. List the stages from the start to the end. A new stage begins at every melting or boiling point.
2. Use $Q = mc\Delta T$ when the temperature changes, with the value of $c$ for that state.
3. Use $Q = mL$ when the state changes.
4. Add the energies of all the stages.
5. If the *energy* is given and the final state isn't, take the energy away stage by stage until there isn't enough for the next one.

## Worked examples

### Example 1
Find the energy released when 0.150 kg of water at 0°C freezes.

1. $Q = mL_f = 0.150 \times 3.34 \times 10^5 = 5.01 \times 10^4$ J.

### Example 2
Find the energy needed to change 0.600 kg of water at 25.0°C to steam at 100°C.

1. Warm the water: $0.600 \times 4180 \times 75.0 = 1.881 \times 10^5$ J.
2. Boil the water: $0.600 \times 2.26 \times 10^6 = 1.356 \times 10^6$ J.
3. The total is $1.54 \times 10^6$ J, or 1.54 MJ.

### Example 3
A 500 W heater warms 0.200 kg of ice at −15.0°C in an insulated cup. Find the time until all of the ice has melted.

1. Warm the ice to 0°C: $0.200 \times 2100 \times 15.0 = 6300$ J.
2. Melt the ice: $0.200 \times 3.34 \times 10^5 = 66\,800$ J.
3. The total is $73\,100$ J.
4. $t = \dfrac{Q}{P} = \dfrac{73\,100}{500} = 146$ s.

## Watch out
- Don't use the specific heat capacity of water for ice or steam.
- A substance that is changing state isn't always being heated. When it freezes or condenses, it gives energy out.
- Steam that condenses at 100°C becomes *hot water*. It then gives out more energy as it cools.
