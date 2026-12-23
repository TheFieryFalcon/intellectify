---
skill: phys.particles.charged-particles
status: draft
terms:
  - term: velocity selector
    definition: A region with an electric field and a magnetic field at right angles, where only charges with the speed E/B pass straight through.
  - term: mass spectrometer
    definition: An instrument that finds the masses of ions from the radius of their paths in a magnetic field.
  - term: particle accelerator
    definition: A machine that uses electric fields to give charged particles a large kinetic energy, and often magnetic fields to steer them.
  - term: linear accelerator
    definition: A particle accelerator in which the particles move in a straight line through many gaps, each with an electric field.
  - term: cyclotron
    definition: A particle accelerator in which particles spiral outward in a constant magnetic field and cross the same accelerating gap again and again.
  - term: synchrotron
    definition: A particle accelerator in which particles stay on a ring with a fixed radius while the magnetic field is increased to match their momentum.
---
## Key ideas

**Two fields, two jobs.** An [electric field](/physics/learn/phys.electromagnetism.electric-fields) can do work on a charge, so it can change its speed. A [magnetic force](/physics/learn/phys.electromagnetism.magnetic-force) is always at right angles to the velocity, so it can only turn the charge. Machines that control particles use both: electric fields to speed them up, and magnetic fields to steer them.

The weight of such a particle is tiny compared with these forces, so leave it out.

**Speeding up.** A charge $q$ that starts from rest and moves through a [potential difference](/physics/learn/phys.electromagnetism.electric-work) $V$ gains the kinetic energy

$$qV = \frac{1}{2}mv^2.$$

A pair of plates that does this, with a hole for the particles to leave through, is often called a particle gun.

**Deflection between plates.** Now let a charge enter the field between two plates *at right angles* to the field lines. The force $qE$ is constant in size and direction, like the weight of a ball. So the charge moves like a [projectile](/physics/learn/phys.gravity.projectiles), and its path is a parabola.

```diagram
view: [-3.2, 7.4, -2.3, 2.3]
width: 400
alt: An electron enters the gap between two horizontal plates from the left. The upper plate is positive. The path of the electron curves up toward the upper plate, and is a straight line after the plates.
draw:
  - { type: segment, from: [0, 1.6], to: [4.4, 1.6] }
  - { type: segment, from: [0, -1.6], to: [4.4, -1.6] }
  - { type: text, at: [2.2, 1.98], text: '+\quad +\quad +\quad +' }
  - { type: text, at: [2.2, -1.98], text: '-\quad -\quad -\quad -' }
  - { type: vector, from: [-2.8, 0], to: [-1, 0], label: 'v' }
  - { type: segment, from: [-1, 0], to: [0, 0], dashed: true }
  - { type: function, fn: '0.05x^2', domain: [0, 4.4] }
  - { type: function, fn: '0.968 + 0.44*(x - 4.4)', domain: [4.4, 6.8] }
```

- *Along the plates* there is no force. The velocity $v$ is constant, so the time between plates of length $L$ is $t = \dfrac{L}{v}$.
- *Across the plates* the acceleration is constant, $a = \dfrac{qE}{m} = \dfrac{qV}{md}$. It starts with no velocity in this direction, so the deflection is $y = \frac{1}{2}at^2$.

After the plates there is no force, and the charge moves in a straight line.

**Circular paths.** A charge that enters a uniform magnetic field at right angles feels the force $qvB$. It is always at right angles to the velocity and constant in size. This is exactly what [uniform circular motion](/physics/learn/phys.equilibrium-circular.circular-motion) needs. The magnetic force is the centripetal force:

$$qvB = \frac{mv^2}{r} \qquad\text{so}\qquad r = \frac{mv}{qB}$$

A larger momentum $mv$ gives a wider circle. A stronger field or a larger charge gives a tighter one. Use the right-hand palm rule to find on which side the center is.

The time for one circle is

$$T = \frac{2\pi r}{v} = \frac{2\pi m}{qB}.$$

The speed has canceled. A faster particle has a longer way to go, and takes the *same time*.

**Both fields together.** Let an electric field and a magnetic field be at right angles to each other and to the beam, so that the two forces are opposite. A charge goes straight through if they balance:

$$qE = qvB \qquad\text{so}\qquad v = \frac{E}{B}$$

This is a **velocity selector**. For a faster charge, the magnetic force is larger than the electrostatic force. For a slower one, it is smaller. Both are pushed aside, and only the speed $\dfrac{E}{B}$ passes. The charge and the mass don't matter.

**Weighing ions.** In a **mass spectrometer**, ions with a known speed or a known energy enter a magnetic field. They move through half a circle and hit a detector. Heavier ions of the same charge and speed have a larger radius, so the detector separates them. From $r = \dfrac{mv}{qB}$,

$$m = \frac{qBr}{v}.$$

**Particle accelerators.** One pair of plates can't have a very high voltage, because a spark would jump across. A **particle accelerator** uses a smaller voltage many times.

| Machine | Path | How it works |
|---|---|---|
| **Linear accelerator** | straight line | The particles pass through a row of tubes. An alternating voltage pushes them forward in every gap. |
| **Cyclotron** | spiral | A constant magnetic field bends them in half circles, back to the same gap. They cross it twice in each turn, and the radius grows with the speed. |
| **Synchrotron** | ring of fixed radius | The magnetic field is increased as the momentum grows, so that $r = \dfrac{mv}{qB}$ stays the same. |

In a cyclotron, each turn takes the same time $T = \dfrac{2\pi m}{qB}$. So an alternating voltage with the constant frequency $f = \dfrac{1}{T}$ always pushes the particles in the right direction.

This works only for speeds well below the speed of light. The formulas above are for such speeds too. Close to $c$, momentum is larger than $mv$, and a synchrotron is needed.

## Method

1. Decide which field acts in each region, and draw the force. For a negative charge, turn it around.
2. *Speeding up along an electric field:* use $qV = \frac{1}{2}mv^2$.
3. *Entering at right angles to an electric field:* treat it as a projectile. Find the time from the constant velocity, and then the deflection.
4. *Entering at right angles to a magnetic field:* set $qvB = \dfrac{mv^2}{r}$.
5. *Going straight through both fields:* set $qE = qvB$.
6. If the regions follow each other, the speed at the end of one is the speed at the start of the next.

## Worked examples

### Example 1
A proton moves at $3.00 \times 10^6\ \text{m s}^{-1}$ at right angles to a magnetic field of 0.500 T. Find the radius of its path.

1. The magnetic force is the centripetal force: $qvB = \dfrac{mv^2}{r}$.
2. $r = \dfrac{mv}{qB} = \dfrac{1.67 \times 10^{-27} \times 3.00 \times 10^6}{1.60 \times 10^{-19} \times 0.500} = 0.0626$ m

### Example 2
An electron enters the middle of the gap between two horizontal plates at $2.00 \times 10^7\ \text{m s}^{-1}$, parallel to them. The plates are 5.00 cm long, and the field between them is $6.00 \times 10^3\ \text{V m}^{-1}$. Find how far it is deflected when it leaves the plates.

1. Along the plates: $t = \dfrac{L}{v} = \dfrac{0.0500}{2.00 \times 10^7} = 2.50 \times 10^{-9}$ s
2. Across the plates: $a = \dfrac{qE}{m} = \dfrac{1.60 \times 10^{-19} \times 6.00 \times 10^3}{9.11 \times 10^{-31} } = 1.054 \times 10^{15}\ \text{m s}^{-2}$
3. $y = \frac{1}{2}at^2 = \frac{1}{2} \times 1.054 \times 10^{15} \times (2.50 \times 10^{-9})^2 = 3.29 \times 10^{-3}$ m, toward the positive plate

### Example 3
Ions with the charge $+e$ pass straight through a velocity selector with $E = 4.00 \times 10^4\ \text{V m}^{-1}$ and $B = 0.200$ T. Then they enter a second magnetic field of 0.350 T, and move in a circle with a radius of 0.142 m. Find the mass of an ion.

1. In the selector, the forces balance: $v = \dfrac{E}{B} = \dfrac{4.00 \times 10^4}{0.200} = 2.00 \times 10^5\ \text{m s}^{-1}$.
2. In the second field, $qvB = \dfrac{mv^2}{r}$, so $m = \dfrac{qBr}{v}$.
3. $m = \dfrac{1.60 \times 10^{-19} \times 0.350 \times 0.142}{2.00 \times 10^5} = 3.98 \times 10^{-26}$ kg

## Watch out
- A magnetic field never changes the speed. Only an electric field speeds a particle up or slows it down.
- The path is a parabola between plates, and a circle in a magnetic field.
- The mass of an ion isn't its mass number in kilograms. Use the mass in kg.
