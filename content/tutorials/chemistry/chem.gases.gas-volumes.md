---
skill: chem.gases.gas-volumes
status: draft
terms:
  - term: standard temperature and pressure
    definition: "Agreed conditions for comparing gases: 0°C (273 K) and 100 kPa. It is shortened to STP."
  - term: molar volume
    definition: The volume of one mole of a gas. At STP, it is 22.71 L mol⁻¹ for any gas that is close to ideal.
---
## Key ideas

**The same volume for every gas.** In a gas, the particles are far apart, and their own size hardly matters. So the volume depends on *how many* particles there are, and not on what they are. This follows from the [kinetic theory](/chemistry/learn/chem.gases.kinetic-theory): at the same temperature and pressure, equal volumes of any two gases contain equal numbers of particles.

So one mole of any gas takes up the same volume, called the **molar volume**, under the same conditions.

**Standard conditions.** The volume of a gas changes with temperature and pressure, so both must be stated. **Standard temperature and pressure**, or STP, is 0°C and 100 kPa. At STP, the molar volume is 22.71 L mol⁻¹. So

$$n = \frac{V}{22.71} \qquad \text{and} \qquad V = n \times 22.71,$$

where $V$ is the volume in liters at STP. For example, 0.500 mol of any gas has a volume of $0.500 \times 22.71 = 11.4$ L at STP.

These formulas work only for *gases*, and only at STP. At STP, water is a solid or a liquid, so the formulas can't be used for it.

**Volume and mass.** [Moles](/chemistry/learn/chem.reactions.mole) connect the two:

$$\text{mass} \;\xrightarrow{\ \div M\ }\; \text{moles} \;\xrightarrow{\ \times 22.71\ }\; \text{volume at STP}$$

This also gives the molar mass of an unknown gas. Find the moles from the volume, and then use $M = \dfrac{m}{n}$.

**Gases in reactions.** A gas in a reaction is handled like any other substance. The steps are the ones for [stoichiometry with masses](/chemistry/learn/chem.reactions.mass-stoichiometry), but the moles of a gas come from its volume.

$$\text{known mass or volume} \;\longrightarrow\; \text{moles of known} \;\xrightarrow{\ \text{mole ratio}\ }\; \text{moles of unknown} \;\longrightarrow\; \text{mass or volume}$$

**A shortcut when both are gases.** Equal volumes contain equal numbers of moles. So for two gases at the same temperature and pressure, the volumes are in the same ratio as the coefficients in the equation. For

$$\ce{N2(g) + 3H2(g) -> 2NH3(g)},$$

2.0 L of nitrogen reacts with 6.0 L of hydrogen to form 4.0 L of ammonia. The conditions don't have to be STP, but they must be the same for each gas.

The total volume doesn't have to stay the same. Here 8.0 L of gas becomes 4.0 L, because 4 mol of gas becomes 2 mol. The mass *does* stay the same.

## Method

To calculate a quantity in a reaction with a gas:

1. Write the balanced equation.
2. Find the moles of the known substance: $n = \dfrac{m}{M}$ for a mass, or $n = \dfrac{V}{22.71}$ for a gas at STP.
3. Use the mole ratio to find the moles of the unknown substance.
4. Change to a mass with $m = nM$, or to a volume with $V = n \times 22.71$.

Write the substance in brackets on every line: $n(\ce{CO2}) = \ldots$

## Worked examples

### Example 1
Calculate the volume of 0.120 mol of nitrogen gas at STP.

1. $V(\ce{N2}) = n \times 22.71 = 0.120 \times 22.71$
2. $V(\ce{N2}) = 2.73$ L

### Example 2
Calculate the mass of 5.00 L of ammonia gas at STP.

1. $n(\ce{NH3}) = \dfrac{V}{22.71} = \dfrac{5.00}{22.71} = 0.2202$ mol
2. $m(\ce{NH3}) = nM = 0.2202 \times 17.034 = 3.75$ g

### Example 3
Potassium chlorate decomposes when it is heated: $\ce{2KClO3(s) -> 2KCl(s) + 3O2(g)}$. Calculate the volume of oxygen, measured at STP, that is produced from 10.0 g of potassium chlorate.

1. $n(\ce{KClO3}) = \dfrac{m}{M} = \dfrac{10.0}{122.55} = 0.08160$ mol
2. $n(\ce{O2}) = \dfrac{3}{2} \times n(\ce{KClO3}) = 0.1224$ mol
3. $V(\ce{O2}) = n \times 22.71 = 0.1224 \times 22.71 = 2.78$ L

## Watch out
- Don't use 22.71 for a solid, a liquid or a solution.
- Change milliliters to liters first.
- The volume ratio is the *mole* ratio, never the mass ratio.
