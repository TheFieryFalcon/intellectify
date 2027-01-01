---
skill: phys.energy.thermal-equilibrium
status: draft
terms:
  - term: thermal equilibrium
    definition: The state of two objects in contact when they have the same temperature and no net heat passes between them.
---
## Key ideas

**Reaching one temperature.** Drop a hot stone into cool water. Heat passes from the stone to the water, so the stone cools and the water warms. The transfer gets slower as their temperatures get closer. It stops when they are equal.

Two objects in contact are in **thermal equilibrium** when they have the same temperature and no net heat passes between them. Particles still collide and exchange energy, but as much passes one way as the other.

**Energy lost equals energy gained.** Put the objects in a container that is *insulated*, so that no heat gets in or out. Then all of the energy that the hot object loses goes to the cool one:

$$\text{energy lost by the hot object} = \text{energy gained by the cool object}$$

If neither object changes state, each side is $mc\Delta T$, from [heat capacity](/physics/learn/phys.energy.heat-capacity). Let the final temperature be $T$. The hot object cools from $T_h$ to $T$, and the cool one warms from $T_c$ to $T$:

$$m_hc_h(T_h - T) = m_cc_c(T - T_c)$$

Write both changes in temperature so that they are positive. This is the easiest way to avoid mistakes with signs.

**A small example.** Mix 1 kg of water at 80°C with 3 kg of water at 20°C. Both are water, so $c$ cancels:

$$1 \times (80 - T) = 3 \times (T - 20), \qquad 140 = 4T, \qquad T = 35$$

The final temperature is 35°C. It is between the two, and closer to that of the larger mass. Always check that your answer lies between the initial temperatures.

**Why water wins.** The object with the larger $mc$ has the smaller change in temperature. Water has a very large $c$, so a hot piece of metal in the same mass of water warms it by only a few degrees.

**Finding an unknown.** The same equation gives any quantity that is missing: a specific heat capacity, a mass, or an initial temperature. This is how the specific heat capacity of a metal is measured in the lab. A hot sample is dropped into cool water, and only a thermometer and a balance are needed.

If a cup or a second object warms up as well, add its energy to the side that gains.

**When something melts or condenses.** Include the [latent heat](/physics/learn/phys.energy.latent-heat). When ice at 0°C is added to a warm drink, the drink has to melt the ice, and then warm the melted ice up to $T$:

$$m_\text{drink}c(T_h - T) = m_\text{ice}L_f + m_\text{ice}c_\text{water}(T - 0)$$

Ice from a freezer needs one more term, $m_\text{ice}c_\text{ice}\Delta T$, to bring it up to 0°C first.

When steam is passed into cool water, it *gives out* energy in two stages. It condenses, then the hot water that it forms cools to $T$.

**Does it all melt?** With a lot of ice and little water, there may not be enough energy to melt all of the ice. Then the mixture ends at 0°C with some ice left. To test this, compare

- the energy that the water gives out if it cools all the way to 0°C
- the energy needed to melt all of the ice.

If the first is smaller, some ice is left, and the final temperature is 0°C.

**Heat lost to the surroundings.** A real container isn't perfect, and some energy goes to the air:

$$\text{energy lost by the hot object} = \text{energy gained by the cool object} + \text{energy lost to the surroundings}$$

So the final temperature is lower than the calculation says. In an experiment, this loss can be made smaller with insulation and a lid, and by moving the hot object quickly.

## Method

1. List the objects that lose energy and the objects that gain energy.
2. Write the stages for each: $mc\Delta T$ for a change in temperature and $mL$ for a change of state.
3. If there is ice, check whether all of it can melt.
4. Set energy lost equal to energy gained, with every change in temperature written as larger minus smaller.
5. Solve, and check that the final temperature is sensible.

## Worked examples

### Example 1
In an insulated cup, 0.200 kg of water at 70.0°C is mixed with 0.300 kg of water at 15.0°C. Find the final temperature.

1. The energy lost equals the energy gained, and $c$ cancels: $0.200(70.0 - T) = 0.300(T - 15.0)$.
2. $14.0 + 4.50 = 0.500T$.
3. $T = 37.0$°C.

### Example 2
A 0.150 kg metal block at 95.0°C is put into 0.200 kg of water at 18.0°C in an insulated cup. The final temperature is 24.0°C. Find the specific heat capacity of the metal.

1. The water gains $0.200 \times 4180 \times 6.0 = 5016$ J.
2. The block loses this energy as it cools by $95.0 - 24.0 = 71.0$ K.
3. $c = \dfrac{5016}{0.150 \times 71.0} = 471\ \text{J kg}^{-1}\ \text{K}^{-1}$.

### Example 3
In an insulated jug, 0.100 kg of ice at 0°C is added to 0.500 kg of water at 40.0°C. Find the final temperature.

1. If the water cooled to 0°C, it would give out $0.500 \times 4180 \times 40.0 = 83\,600$ J. Melting all of the ice takes $0.100 \times 3.34 \times 10^5 = 33\,400$ J, so all of it melts.
2. Energy gained = energy lost: $33\,400 + 0.100 \times 4180T = 0.500 \times 4180(40.0 - T)$.
3. Collect the terms: $0.600 \times 4180T = 83\,600 - 33\,400 = 50\,200$.
4. $T = 20.0$°C.

## Watch out
- After ice melts, it is water at 0°C and still has to be warmed. Don't leave out this stage.
- The final temperature isn't halfway between the two unless $mc$ is the same for both.
- If your answer is below 0°C with water in the mixture, not all of the ice melted.
