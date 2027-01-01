---
skill: phys.electricity.electrical-power
status: draft
terms:
  - term: power rating
    definition: The power that an appliance transforms when it is connected to the potential difference it was made for.
  - term: kilowatt hour
    definition: The energy that a power of 1 kW transfers in one hour, 3.6 × 10⁶ J. Its symbol is kW h.
---
## Key ideas

**Power in a circuit.** [Power](/physics/learn/phys.energy.power) is the rate at which energy is transformed, in watts. One watt is one joule every second. In a circuit, two things decide the power of a component:

- the energy that each coulomb gives up, which is the potential difference $V$
- the number of coulombs that pass every second, which is the current $I$.

Multiply them:

$$\frac{\text{joules}}{\text{coulomb}} \times \frac{\text{coulombs}}{\text{second}} = \frac{\text{joules}}{\text{second}}$$

$$P = VI$$

A lamp with 12 V across it and a current of 2 A has a power of 24 W.

**Power and resistance.** For a component with resistance $R$, replace one of the quantities using $V = IR$:

$$P = VI = (IR)I = I^2R$$

$$P = VI = V \times \frac{V}{R} = \frac{V^2}{R}$$

All three formulas give the same answer. Choose the one that uses what you know.

- If the *current* is fixed, use $P = I^2R$. This is the best one for heat in connecting wires. Twice the current gives four times the heat.
- If the *potential difference* is fixed, use $P = \dfrac{V^2}{R}$. This is the best one for appliances, which all have the same potential difference across them, about 240 V in Australia. A lower resistance then gives a *higher* power.

**Energy over time.** At a constant power,

$$E = Pt = VIt.$$

With watts and seconds, the energy is in joules.

**Kilowatt hours.** Homes use so many joules that energy is sold in a larger unit. One **kilowatt hour** (kW h) is the energy that 1 kW transfers in 1 hour:

$$1\ \text{kW h} = 1000\ \text{W} \times 3600\ \text{s} = 3.6 \times 10^6\ \text{J}$$

To find an energy in kW h, multiply the power in *kilowatts* by the time in *hours*. A 2 kW heater that runs for 3 hours uses 6 kW h.

**Reading the label.** The label of an appliance gives its **power rating** and the potential difference it needs, such as "240 V, 1200 W". From these two numbers you can find:

- its current, $I = \dfrac{P}{V} = \dfrac{1200}{240} = 5$ A
- its resistance while it works, $R = \dfrac{V}{I} = \dfrac{240}{5} = 48\ \Omega$.

The rating holds only at the potential difference on the label. At a lower one, the current is smaller too, so the power falls quickly. If the resistance stays the same, half of the potential difference gives a quarter of the power.

**Not all of the power is useful.** An electric motor transforms part of its power into heat. If 80% of the energy does useful work, the useful power is $0.80 \times VI$.

## Method

1. Write down which of $P$, $V$, $I$ and $R$ you know for *this* component.
2. Choose $P = VI$, $P = I^2R$ or $P = \dfrac{V^2}{R}$.
3. If the potential difference changes, find what stays the same. For a heater, it is usually the resistance.
4. For energy, use $E = Pt$ with watts and seconds for joules, or kilowatts and hours for kW h.

## Worked examples

### Example 1
The current in a 240 V fan heater is 7.50 A. Calculate its power.

1. $P = VI = 240 \times 7.50 = 1.80 \times 10^3$ W

### Example 2
A 1.50 kW oven runs for 40.0 minutes. Calculate the energy it uses, in kW h and in joules.

1. $t = \dfrac{40.0}{60} = 0.6667$ h
2. $E = Pt = 1.50 \times 0.6667 = 1.00$ kW h
3. $1.00 \times 3.6 \times 10^6 = 3.60 \times 10^6$ J

### Example 3
A 240 V supply drives a current of 8.00 A through a cable and a heater in a single loop. The resistance of the cable is 0.500 Ω. Calculate the power of the heater.

1. The supply gives $P = VI = 240 \times 8.00 = 1920$ W to the whole loop.
2. In the cable, $P = I^2R = 8.00^2 \times 0.500 = 32.0$ W becomes heat.
3. Energy is conserved, so the heater gets the rest: $1920 - 32.0 = 1.89 \times 10^3$ W.

## Watch out
- In $P = \dfrac{V^2}{R}$, $V$ is the potential difference across the component itself, not across the whole circuit.
- A kilowatt hour is an amount of energy, not a power.
