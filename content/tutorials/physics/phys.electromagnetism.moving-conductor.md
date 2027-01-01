---
skill: phys.electromagnetism.moving-conductor
status: draft
terms:
  - term: emf
    definition: The energy that a source, such as a battery or a moving conductor, gives to each coulomb of charge. It is measured in volts. The letters stand for the old name electromotive force, but it isn't a force.
  - term: induced emf
    definition: An emf that appears because a conductor moves through a magnetic field or because the field through a circuit changes.
---
## Key ideas

**A moving rod becomes a battery.** Move a metal rod through a [magnetic field](/physics/learn/phys.electromagnetism.magnetic-fields), so that it cuts across the field lines. The rod contains charges that can move, and they are carried along with it. So each of them feels a [magnetic force](/physics/learn/phys.electromagnetism.magnetic-force) $qvB$, which points along the rod. It pushes electrons to one end. This end becomes negative, and the other end, which has lost electrons, becomes positive.

So there is a potential difference between the ends, as between the terminals of a battery. It is called an **induced emf**, with the symbol $\varepsilon$ and the unit volt.

```diagram
view: [-3.6, 3.8, -2.4, 2.6]
width: 330
alt: A vertical rod moves to the right through a field into the page, drawn as crosses. The top end of the rod is positive and the bottom end is negative.
draw:
  - { type: text, at: [-2.6, 1.4], text: '\times' }
  - { type: text, at: [-1.2, 1.4], text: '\times' }
  - { type: text, at: [1.2, 1.4], text: '\times' }
  - { type: text, at: [2.6, 1.4], text: '\times' }
  - { type: text, at: [-2.6, -1.4], text: '\times' }
  - { type: text, at: [-1.2, -1.4], text: '\times' }
  - { type: text, at: [1.2, -1.4], text: '\times' }
  - { type: text, at: [2.6, -1.4], text: '\times' }
  - { type: segment, from: [0, -1.8], to: [0, 1.8] }
  - { type: vector, from: [0, 0], to: [2, 0], label: 'v' }
  - { type: text, at: [0, 2.2], text: '+' }
  - { type: text, at: [0, -2.1], text: '-' }
```

**How large is it?** Suppose that the rod, its velocity and the field are all at right angles to each other. The magnetic force does the work $qvB \times \ell$ on a charge $q$ that moves from one end of the rod to the other. The emf is this work for each coulomb:

$$\varepsilon = \frac{qvB\ell}{q} = \ell vB$$

A longer rod, a higher speed or a stronger field gives a larger emf.

**Which end is positive?** Use the right-hand palm rule for a *positive* charge that moves with the rod: fingers along the field, thumb along the **velocity of the rod**. The palm faces the **positive end**. In the picture, the fingers point into the page and the thumb to the right, so the top end is positive.

**With a circuit.** A single rod only separates charge, and then the current stops. If the rod slides on two rails that are connected to each other, the circuit is complete and a current flows. The rod is the source, like a battery. Inside the rod, the conventional current flows toward the positive end. If the resistance of the circuit is $R$,

$$I = \frac{\varepsilon}{R} = \frac{\ell vB}{R}.$$

Now the rod has a current in a magnetic field, so there is a force $BI\ell$ on it. The palm rule shows that it always points *against* the motion. To keep the rod moving, something must push it, and the work of this push becomes the electrical energy.

**At an angle.** Only motion *across* the field lines counts. If the velocity makes an angle $\theta$ with the field, the component of the velocity at right angles to the field is $v\sin\theta$, and

$$\varepsilon = \ell vB\sin\theta.$$

You can also use the component of the *field* at right angles to the velocity and the rod, which gives the same result. There is no emf between the ends if the rod moves

- along the field lines
- along its own length.

## Method

1. Find the directions of the rod, the velocity and the field.
2. If they aren't at right angles to each other, use only the components that are.
3. Calculate $\varepsilon = \ell vB$, with $\ell$ in meters and $v$ in $\text{m s}^{-1}$.
4. Find the positive end: fingers along the field, thumb along the velocity, palm toward the positive end.
5. If there is a circuit, use $I = \dfrac{\varepsilon}{R}$, and then $F = BI\ell$ for the force on the rod.

## Worked examples

### Example 1
A rod with a length of 0.400 m moves at $3.00\ \text{m s}^{-1}$ through a field of 0.250 T. All three directions are at right angles. Find the emf between the ends of the rod.

1. $\varepsilon = \ell vB = 0.400 \times 3.00 \times 0.250 = 0.300$ V

### Example 2
The same rod now slides on two rails that are connected by a resistor of 1.50 Ω. Find the current, and the force that keeps the rod moving at a constant speed. Ignore friction and all other resistance.

1. $I = \dfrac{\varepsilon}{R} = \dfrac{0.300}{1.50} = 0.200$ A
2. The magnetic force on the rod is $BI\ell = 0.250 \times 0.200 \times 0.400 = 0.0200$ N, against the motion.
3. At a constant speed the net force is zero, so the push is **0.0200 N in the direction of the motion**.

### Example 3
A horizontal rod that points from east to west falls to the ground. It is 1.20 m long. The Earth's field is $5.80 \times 10^{-5}$ T, at 66.0° to the horizontal. Find the emf when its speed is $5.00\ \text{m s}^{-1}$.

1. The velocity is vertical. The field makes an angle of $90.0° - 66.0° = 24.0°$ with the vertical.
2. $\varepsilon = \ell vB\sin\theta = 1.20 \times 5.00 \times 5.80 \times 10^{-5} \times \sin 24.0° = 1.42 \times 10^{-4}$ V

## Watch out
- For the positive end, the thumb points along the *motion of the rod*. For the force on a rod with a current, it points along the *current*.
- The rod is the source. Inside it, the conventional current flows from the negative end to the positive end, as inside a battery.
- A speed in $\text{km h}^{-1}$ has to be divided by 3.6.
