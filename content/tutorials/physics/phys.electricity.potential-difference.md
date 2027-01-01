---
skill: phys.electricity.potential-difference
status: draft
terms:
  - term: potential difference
    definition: The change in the potential energy of each coulomb of charge that moves between two points. Its symbol is V and its unit is the volt (V).
  - term: volt
    definition: The unit of potential difference. One volt is one joule for each coulomb.
  - term: ammeter
    definition: A device that measures current. The current flows through it.
  - term: voltmeter
    definition: A device that measures the potential difference between two points. It is connected across a component, with one wire on each side.
---
## Key ideas

**Charges carry energy.** Lift a book, and it gains potential energy, because work was done against gravity. In the same way, a charge gains potential energy when work is done to move it against an electrostatic force. In a circuit, a battery does this work. The charge then gives up the energy in the lamps, motors and heaters that it passes through.

**Potential difference.** The **potential difference** between two points is the energy that each coulomb gains or loses when it moves from one to the other:

$$V = \frac{W}{q}$$

$W$ is the change in potential energy in joules, and $q$ is the charge in coulombs. The unit is the **volt**, V. One volt is one joule per coulomb.

- In a 9 V battery, each coulomb *gains* 9 J.
- In a lamp with 9 V across it, each coulomb *gives up* 9 J.

A potential difference is always between *two points*. Current flows through a lamp, but a potential difference is *across* it.

**Energy from a current.** Rearrange the formula to find the energy: $W = Vq$. With a steady current, the charge that passes is $q = It$, so

$$W = VIt.$$

A lamp with 6 V across it and a [current](/physics/learn/phys.electricity.charge-current) of 0.5 A transforms $6 \times 0.5 \times 10 = 30$ J in 10 s.

**Separating charge takes energy.** Positive and negative charges attract. To pull them apart, something has to do work, and the separated charges then have potential energy. So there is a potential difference wherever charge has been separated.

- *Rubbing.* Your hand does the work when you pull a charged balloon away from a sweater.
- *A cell.* Chemical reactions move electrons to the negative terminal and leave the positive terminal short of them. Chemical energy becomes electrical potential energy.
- *A thundercloud.* Rising air does the work. It carries ice crystals with one charge away from hail with the other.

**A potential difference drives a current.** When a conductor joins two points with a potential difference, charge moves between them and gives up its energy. If nothing separates the charge again, the potential difference soon falls to zero. A spark is over in an instant. A battery keeps the current going, because its reactions go on separating charge.

**Energy is conserved around a loop.** Follow one coulomb around this circuit. It gains 12 J in the battery. When it is back at its starting point, its energy is the same as before. So it has given up exactly 12 J on the way.

```diagram
view: [-2.2, 8.4, -1.2, 5.2]
width: 380
alt: A 12 volt battery, a lamp and a motor in one loop. The potential difference is 5 volts across the lamp and 7 volts across the motor.
draw:
  - { type: segment, from: [0, 0], to: [0, 1.87] }
  - { type: segment, from: [-0.5, 2.13], to: [0.5, 2.13] }
  - { type: segment, from: [-0.26, 1.87], to: [0.26, 1.87] }
  - { type: text, at: [-0.42, 2.42], text: '+' }
  - { type: text, at: [-0.6, 2], text: '12\ \text{V}', pos: w }
  - { type: segment, from: [0, 2.13], to: [0, 4] }
  - { type: segment, from: [0, 4], to: [2.78, 4] }
  - { type: circle, center: [3.2, 4], radius: 0.42 }
  - { type: segment, from: [2.903, 4.297], to: [3.497, 3.703] }
  - { type: segment, from: [2.903, 3.703], to: [3.497, 4.297] }
  - { type: text, at: [3.2, 4.42], text: '\text{lamp: } 5\ \text{V}', pos: n }
  - { type: segment, from: [3.62, 4], to: [6.4, 4] }
  - { type: segment, from: [6.4, 4], to: [6.4, 2.42] }
  - { type: circle, center: [6.4, 2], radius: 0.42 }
  - { type: segment, from: [6.4, 1.58], to: [6.4, 0] }
  - { type: segment, from: [6.4, 0], to: [0, 0] }
  - { type: text, at: [6.4, 2], text: '\text{M}' }
  - { type: text, at: [5.95, 2], text: '\text{motor: } 7\ \text{V}', pos: w }
```

$$12 = 5 + 7$$

For any single loop,

$$V_\text{battery} = V_1 + V_2 + V_3 + \dots$$

The connecting wires take almost no energy, so the potential difference along a wire is close to zero.

**Where the energy goes.** Energy changes form, but none is lost. A lamp transforms electrical potential energy into light and heat, and a motor into kinetic energy and heat. A battery that is being charged transforms it back into chemical energy.

**Charges that speed up freely.** If a charge crosses a potential difference in a vacuum, nothing takes its energy away. All of it becomes kinetic energy:

$$Vq = \tfrac{1}{2}mv^2$$

**Meters.** An **ammeter** measures current, so it is placed *in* the loop. A **voltmeter** compares two points, so its wires go on either side of a component.

## Method

1. Decide which two points the potential difference is between, and whether the charge gains or gives up energy there.
2. Find the charge, from $q = It$ if a current is given.
3. Use $W = Vq$.
4. Around a loop, set the energy gained by each coulomb equal to the energy given up.
5. For a particle in a vacuum, set $Vq$ equal to the change in kinetic energy.

## Worked examples

### Example 1
A charge of 25.0 C passes through a heater and transforms 6.00 kJ of energy. Calculate the potential difference across the heater.

1. $V = \dfrac{W}{q} = \dfrac{6.00 \times 10^3}{25.0} = 240$ V

### Example 2
A 12.0 V battery drives a current of 1.50 A through a lamp and a fan in one loop. The potential difference across the lamp is 4.60 V. Calculate the energy that the fan transforms in 5.00 minutes.

1. Around the loop, $12.0 = 4.60 + V_\text{fan}$, so $V_\text{fan} = 7.40$ V.
2. $q = It = 1.50 \times 5.00 \times 60 = 450$ C
3. $W = Vq = 7.40 \times 450 = 3.33 \times 10^3$ J

### Example 3
A proton starts from rest and crosses a potential difference of 850 V in a vacuum. Calculate its final speed.

1. The potential energy it loses is $W = Vq = 850 \times 1.60 \times 10^{-19} = 1.36 \times 10^{-16}$ J.
2. This becomes kinetic energy: $\frac{1}{2}mv^2 = 1.36 \times 10^{-16}$.
3. $v = \sqrt{\dfrac{2 \times 1.36 \times 10^{-16}}{1.67 \times 10^{-27}}} = 4.04 \times 10^5\ \text{m s}^{-1}$

## Watch out
- Potential difference doesn't flow. It is *across* a component, and the current is *through* it.
- A battery doesn't supply charge. It gives energy to charge that is already in the circuit.
