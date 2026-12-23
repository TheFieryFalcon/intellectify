---
skill: phys.electricity.circuits
status: draft
terms:
  - term: series circuit
    definition: A circuit in which the components are connected one after another, so there is only one path for the current.
  - term: parallel circuit
    definition: A circuit in which the components are connected between the same two points, each on its own branch.
  - term: branch
    definition: One of the separate paths that a current can take between two points of a circuit.
  - term: compound circuit
    definition: A circuit in which some components are in series and others are in parallel.
  - term: equivalent resistance
    definition: The resistance of the single resistor that could replace a group of components without changing the current.
  - term: short circuit
    definition: A path of almost no resistance between two points. The current takes this path and avoids the components beside it.
---
## Key ideas

**Two rules for every circuit.** Everything in this tutorial follows from two conservation laws.

- *Charge is conserved.* The total [current](/physics/learn/phys.electricity.charge-current) into a point equals the total current out of it.
- *Energy is conserved.* Along every path from one terminal of the battery to the other, the [potential differences](/physics/learn/phys.electricity.potential-difference) add up to that of the battery.

**Series circuits.** In a **series circuit**, the components are one after another, so there is only one path.

```diagram
view: [-1.6, 8.2, -0.8, 4.6]
width: 330
alt: A battery and two resistors, R1 and R2, one after the other in a single loop.
draw:
  - { type: segment, from: [0, 0], to: [0, 1.37] }
  - { type: segment, from: [-0.5, 1.63], to: [0.5, 1.63] }
  - { type: segment, from: [-0.26, 1.37], to: [0.26, 1.37] }
  - { type: text, at: [-0.42, 1.92], text: '+' }
  - { type: text, at: [-0.6, 1.5], text: 'V', pos: w }
  - { type: segment, from: [0, 1.63], to: [0, 3] }
  - { type: segment, from: [0, 3], to: [1.4, 3] }
  - { type: polygon, points: [[1.4, 3.24], [2.6, 3.24], [2.6, 2.76], [1.4, 2.76]] }
  - { type: text, at: [2, 3.42], text: 'R_1', pos: n }
  - { type: segment, from: [2.6, 3], to: [4.4, 3] }
  - { type: polygon, points: [[4.4, 3.24], [5.6, 3.24], [5.6, 2.76], [4.4, 2.76]] }
  - { type: text, at: [5, 3.42], text: 'R_2', pos: n }
  - { type: segment, from: [5.6, 3], to: [7, 3] }
  - { type: segment, from: [7, 3], to: [7, 0] }
  - { type: segment, from: [7, 0], to: [0, 0] }
```

- The *current* is the same in every component.
- The *potential differences* add up: $V = V_1 + V_2 + \dots$

Divide the second rule by the current, $\dfrac{V}{I} = \dfrac{V_1}{I} + \dfrac{V_2}{I}$. Each of these ratios is a [resistance](/physics/learn/phys.electricity.resistance), so

$$R = R_1 + R_2 + \dots$$

This $R$ is the **equivalent resistance**: one resistor of this size would draw the same current. By $V = IR$, the largest resistance has the largest share of the potential difference.

**Parallel circuits.** In a **parallel circuit**, the components are connected between the same two points. Each one is on its own **branch**.

```diagram
view: [-1.6, 7.6, -0.8, 4]
width: 330
alt: A battery with two resistors, R1 and R2, on two separate branches between the same two wires.
draw:
  - { type: segment, from: [0, 0], to: [0, 1.37] }
  - { type: segment, from: [-0.5, 1.63], to: [0.5, 1.63] }
  - { type: segment, from: [-0.26, 1.37], to: [0.26, 1.37] }
  - { type: text, at: [-0.42, 1.92], text: '+' }
  - { type: text, at: [-0.6, 1.5], text: 'V', pos: w }
  - { type: segment, from: [0, 1.63], to: [0, 3] }
  - { type: point, at: [3.4, 3] }
  - { type: segment, from: [0, 3], to: [6, 3] }
  - { type: segment, from: [6, 3], to: [6, 2.1] }
  - { type: polygon, points: [[6.24, 2.1], [6.24, 0.9], [5.76, 0.9], [5.76, 2.1]] }
  - { type: text, at: [6.42, 1.5], text: 'R_2', pos: e }
  - { type: segment, from: [6, 0.9], to: [6, 0] }
  - { type: point, at: [3.4, 0] }
  - { type: segment, from: [6, 0], to: [0, 0] }
  - { type: segment, from: [3.4, 3], to: [3.4, 2.1] }
  - { type: polygon, points: [[3.64, 2.1], [3.64, 0.9], [3.16, 0.9], [3.16, 2.1]] }
  - { type: text, at: [3.82, 1.5], text: 'R_1', pos: e }
  - { type: segment, from: [3.4, 0.9], to: [3.4, 0] }
```

- The *potential difference* is the same across every branch.
- The *currents* add up: $I = I_1 + I_2 + \dots$

Divide the second rule by the potential difference:

$$\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$

Try it with 30 Ω and 60 Ω: $\dfrac{1}{R} = \dfrac{1}{30} + \dfrac{1}{60} = \dfrac{3}{60}$, so $R = 20\ \Omega$. This is less than either resistance. Another branch is another path for the charge, so the total current goes up and the equivalent resistance goes *down*.

For $n$ equal resistors in parallel, $R = \dfrac{R_1}{n}$.

**Compound circuits.** A **compound circuit** has both kinds of connection. Simplify it in steps: replace a group that is purely in series or purely in parallel by its equivalent resistance, and repeat until one resistor is left. This gives the current from the battery. Then go back step by step to find the current and the potential difference of each component.

**Power in a component.** Use $P = VI = I^2R = \dfrac{V^2}{R}$ with the values for *that component*.

- In series, the current is the same, so by $P = I^2R$ the *largest* resistance has the most [power](/physics/learn/phys.electricity.electrical-power).
- In parallel, the potential difference is the same, so by $P = \dfrac{V^2}{R}$ the *smallest* resistance has the most power.

The powers of all the components add up to the power of the battery, $P = VI$. A lamp is brighter when its power is larger.

**Changing a circuit.** Suppose that a component is added, removed or changed. Work in this order:

1. How does the equivalent resistance change?
2. So how does the current from the battery change?
3. How does this change the potential difference across each part?

Here are three important cases.

- *A break in a series circuit* stops the current everywhere.
- *A break in one branch* of a parallel circuit leaves the other branches as they were. They still have the full potential difference across them.
- *A short circuit* is a wire of almost no resistance across a component. All of the current takes the wire, so the component has no potential difference across it and stops working. If the wire goes straight across the battery, the current is huge, and the wires can start a fire.

**Meters.** An ammeter is in series with the component, so its resistance has to be very small. A voltmeter is in parallel with it, so its resistance has to be very large. Then the meters hardly change the circuit. Unless a question says otherwise, ignore the resistance of the meters, the wires and the battery.

## Method

1. Find the groups that are in series and in parallel.
2. Reduce them, step by step, to one equivalent resistance.
3. Use $I = \dfrac{V}{R}$ to find the current from the battery.
4. Go back through the steps. In series, use the same current. In parallel, use the same potential difference.
5. Check that the currents add up at each point where wires meet and the potential differences add up along each path.

## Worked examples

### Example 1
A 9.00 V battery is connected to resistors of 10.0 Ω and 35.0 Ω in series. Calculate the potential difference across the 35.0 Ω resistor.

1. $R = 10.0 + 35.0 = 45.0\ \Omega$
2. $I = \dfrac{V}{R} = \dfrac{9.00}{45.0} = 0.200$ A, the same in both resistors
3. $V_2 = IR_2 = 0.200 \times 35.0 = 7.00$ V

### Example 2
Resistors of 20.0 Ω and 80.0 Ω are connected in parallel to a 12.0 V battery. Calculate the equivalent resistance and the current from the battery.

1. $\dfrac{1}{R} = \dfrac{1}{20.0} + \dfrac{1}{80.0} = \dfrac{5}{80.0}$, so $R = 16.0\ \Omega$
2. $I = \dfrac{V}{R} = \dfrac{12.0}{16.0} = 0.750$ A
3. Check: the branches carry $\dfrac{12.0}{20.0} = 0.600$ A and $\dfrac{12.0}{80.0} = 0.150$ A, which add up to 0.750 A.

### Example 3
A 6.00 Ω resistor is in series with a pair of resistors, 15.0 Ω and 10.0 Ω, which are in parallel with each other. The battery supplies 18.0 V. Calculate the power of the 10.0 Ω resistor.

1. The pair: $\dfrac{1}{R} = \dfrac{1}{15.0} + \dfrac{1}{10.0} = \dfrac{5}{30.0}$, so $R = 6.00\ \Omega$
2. The whole circuit: $R = 6.00 + 6.00 = 12.0\ \Omega$, so $I = \dfrac{18.0}{12.0} = 1.50$ A
3. Across the pair: $V = 1.50 \times 6.00 = 9.00$ V, the same for both resistors
4. $P = \dfrac{V^2}{R} = \dfrac{9.00^2}{10.0} = 8.10$ W

## Watch out
- After adding $\dfrac{1}{R_1} + \dfrac{1}{R_2}$, turn the result over to get $R$.
- A battery doesn't supply the same current to every circuit. The current depends on the resistance that is connected to it.
