---
skill: phys.electromagnetism.transformers
status: draft
terms:
  - term: transformer
    definition: A device with two coils on one iron core that changes an alternating voltage into a larger or smaller one.
  - term: primary coil
    definition: The coil of a transformer that is connected to the supply.
  - term: secondary coil
    definition: The coil of a transformer in which an emf is induced, and which supplies the output.
  - term: step-up transformer
    definition: A transformer whose output voltage is larger than its input voltage. A step-down transformer does the opposite.
  - term: ideal transformer
    definition: A transformer that loses no energy, so its output power is equal to its input power.
---
## Key ideas

**Two coils, one core.** A **transformer** has two coils on the same iron core. They aren't connected to each other. The **primary coil** is connected to an alternating supply. Its [alternating current](/physics/learn/phys.electromagnetism.induction) makes a magnetic flux in the core that changes all the time. The iron leads this flux through the **secondary coil**, so an emf is induced there.

With a direct current, the flux would be constant, and there would be no emf in the secondary coil. So a transformer works only with AC.

**The turns ratio.** The same changing flux passes through every turn of both coils, so the emf *per turn* is the same in both. The voltage is therefore proportional to the number of turns:

$$\frac{V_p}{V_s} = \frac{N_p}{N_s}$$

The letters p and s stand for primary and secondary.

- In a **step-up transformer**, $N_s > N_p$, and the voltage grows.
- In a **step-down transformer**, $N_s < N_p$, and the voltage falls.

**Current.** A transformer can't create energy. An **ideal transformer** loses none, so the power that goes in comes out:

$$V_pI_p = V_sI_s$$

If the voltage becomes 10 times as large, the current becomes one tenth. Real transformers lose a few percent as heat, for two main reasons:

- The coils have a resistance.
- The changing flux induces [eddy currents](/physics/learn/phys.electromagnetism.lenzs-law) in the iron. So the core is made of thin sheets with insulation between them, which keeps these currents small.

**Power lost in lines.** A power station is often far from the city. The cables have a resistance $R$, and the current $I$ in them heats them. The power lost is

$$P_\text{loss} = I^2R.$$

There is also a voltage drop $IR$ along the line. Don't mix this up with the voltage *of* the line, which is between the cables and is far larger.

**Why high voltage?** The power that is sent is $P = VI$. The same power can be sent with a low voltage and a large current, or with a high voltage and a small current. The loss depends on the *square* of the current. At 10 times the voltage, the current is one tenth, and the loss is only one hundredth.

So the network works like this:

1. At the power station, a step-up transformer raises the voltage, for example from 22 kV to 330 kV.
2. The power travels along the line with a small current and little loss.
3. Near the city, step-down transformers lower the voltage in several stages, down to a safer 230 V in homes.

Transformers need AC, and this is the main reason why the supply is AC.

## Method

1. For voltages and turns, use $\dfrac{V_p}{V_s} = \dfrac{N_p}{N_s}$.
2. For currents, use the power: $V_pI_p = V_sI_s$ if the transformer is ideal. If a percentage is lost, multiply.
3. For a line, first find its current, $I = \dfrac{P}{V}$, with the power and the voltage *at the same place*.
4. Then find the loss, $I^2R$, and the voltage drop, $IR$.

## Worked examples

### Example 1
An ideal transformer has 1200 turns on its primary coil and 60 turns on its secondary coil. It is connected to 230 V. A lamp on the secondary side has a current of 3.00 A. Find the voltage of the lamp and the current in the primary coil.

1. $V_s = V_p \times \dfrac{N_s}{N_p} = 230 \times \dfrac{60}{1200} = 11.5$ V
2. $I_p = \dfrac{V_sI_s}{V_p} = \dfrac{11.5 \times 3.00}{230} = 0.150$ A

### Example 2
A small power station sends 500 kW along a line with a resistance of 4.00 Ω. Find the power lost at 10.0 kV and at 50.0 kV.

1. At 10.0 kV: $I = \dfrac{P}{V} = \dfrac{500 \times 10^3}{10.0 \times 10^3} = 50.0$ A, and $P_\text{loss} = 50.0^2 \times 4.00 = 1.00 \times 10^4$ W
2. At 50.0 kV: $I = 10.0$ A, and $P_\text{loss} = 10.0^2 \times 4.00 = 400$ W
3. At 5 times the voltage, the loss is 25 times smaller.

### Example 3
Find the voltage at the far end of the line in Example 2 when the power is sent at 10.0 kV.

1. The voltage drop along the line is $IR = 50.0 \times 4.00 = 200$ V.
2. The voltage at the far end is $1.00 \times 10^4 - 200 = 9.80 \times 10^3$ V.

## Watch out
- A step-up transformer raises the voltage, not the power. The current falls.
- For the loss, use $I^2R$ with the current in the line. The formula $\dfrac{V^2}{R}$ would need the voltage *drop* along the line, not the voltage of the line.
- A transformer doesn't work with a constant direct current.
