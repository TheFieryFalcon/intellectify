---
skill: phys.electromagnetism.electric-fields
status: draft
terms:
  - term: electric field
    definition: The region around a charge in which another charge feels an electrostatic force.
  - term: electric field strength
    definition: The force on each coulomb of positive charge at a point, E = F/q, in N C⁻¹ or V m⁻¹. It is a vector in the direction of the force on a positive charge.
  - term: parallel plates
    definition: Two flat metal plates that face each other, one with positive and one with negative charge. The electric field between them is uniform.
---
## Key ideas

**Electric fields.** A charge affects the space around it. Any other charge that is placed there feels a force. We say that there is an **electric field** around the first charge, just as there is a [gravitational field](/physics/learn/phys.gravity.gravitational-field) around a mass.

**Field strength.** Put a small charge $q$ at a point and measure the electrostatic force $F$ on it. The **electric field strength** $E$ is the force on *each coulomb*:

$$E = \frac{F}{q}$$

It is a vector, and its unit is N C⁻¹. Its direction is that of the force on a **positive** charge.

Once you know the field at a point, you can find the force on any charge there: $F = qE$.

- A positive charge is pushed in the direction of the field.
- A negative charge, such as an electron, is pushed *opposite* to the field.

**Field lines.** Field lines show the direction of the force on a positive charge, so

- they start on positive charges and end on negative ones
- they are closer together where the field is stronger
- they never cross, because the force at a point has only one direction.

```diagram
view: [-6.4, 6.4, -3.2, 3.2]
width: 440
alt: On the left, a positive charge with field lines pointing straight away from it in eight directions. On the right, a negative charge with field lines pointing straight toward it from eight directions.
draw:
  - { type: circle, center: [-3.2, 0], radius: 0.45 }
  - { type: text, at: [-3.2, 0], text: '+' }
  - { type: vector, from: [-2.7, 0], to: [-0.5, 0], color: accent }
  - { type: vector, from: [-3.7, 0], to: [-5.9, 0], color: accent }
  - { type: vector, from: [-3.2, 0.5], to: [-3.2, 2.7], color: accent }
  - { type: vector, from: [-3.2, -0.5], to: [-3.2, -2.7], color: accent }
  - { type: vector, from: [-2.85, 0.35], to: [-1.29, 1.91], color: accent }
  - { type: vector, from: [-3.55, 0.35], to: [-5.11, 1.91], color: accent }
  - { type: vector, from: [-2.85, -0.35], to: [-1.29, -1.91], color: accent }
  - { type: vector, from: [-3.55, -0.35], to: [-5.11, -1.91], color: accent }
  - { type: circle, center: [3.2, 0], radius: 0.45 }
  - { type: text, at: [3.2, 0], text: '-' }
  - { type: vector, from: [5.9, 0], to: [3.7, 0], color: accent }
  - { type: vector, from: [0.5, 0], to: [2.7, 0], color: accent }
  - { type: vector, from: [3.2, 2.7], to: [3.2, 0.5], color: accent }
  - { type: vector, from: [3.2, -2.7], to: [3.2, -0.5], color: accent }
  - { type: vector, from: [5.11, 1.91], to: [3.55, 0.35], color: accent }
  - { type: vector, from: [1.29, 1.91], to: [2.85, 0.35], color: accent }
  - { type: vector, from: [5.11, -1.91], to: [3.55, -0.35], color: accent }
  - { type: vector, from: [1.29, -1.91], to: [2.85, -0.35], color: accent }
```

**The field of a point charge.** By [Coulomb's law](/physics/learn/phys.electromagnetism.coulombs-law), the force of a charge $Q$ on a small charge $q$ is $\dfrac{1}{4\pi\varepsilon_0}\dfrac{Qq}{r^2}$. Divide by $q$:

$$E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}$$

The field depends only on the charge $Q$ that makes it and on the distance $r$ from this charge. It points away from a positive charge and toward a negative one. It gets weaker with distance, as an inverse square.

**Several charges.** The field strengths of several charges add as vectors. Halfway between two equal *positive* charges, the two fields are equal and opposite, so $E = 0$. Halfway between equal *opposite* charges, both fields point toward the negative one, and they add.

**Between parallel plates.** Connect two **parallel plates** to a battery. One becomes positive and the other negative. Between them, the field is **uniform**: it has the same strength and direction everywhere, except close to the edges.

```diagram
view: [-1.2, 7.4, -1.1, 4.1]
width: 340
alt: Two horizontal plates, the top one positive and the bottom one negative. Five parallel field lines at equal distances point straight down from the top plate to the bottom plate.
draw:
  - { type: segment, from: [0, 3], to: [6, 3] }
  - { type: segment, from: [0, 0], to: [6, 0] }
  - { type: text, at: [3, 3.55], text: '+\quad +\quad +\quad +\quad +' }
  - { type: text, at: [3, -0.55], text: '-\quad -\quad -\quad -\quad -' }
  - { type: vector, from: [0.6, 2.95], to: [0.6, 0.08], color: accent }
  - { type: vector, from: [1.8, 2.95], to: [1.8, 0.08], color: accent }
  - { type: vector, from: [3, 2.95], to: [3, 0.08], color: accent }
  - { type: vector, from: [4.2, 2.95], to: [4.2, 0.08], color: accent }
  - { type: vector, from: [5.4, 2.95], to: [5.4, 0.08], color: accent }
  - { type: text, at: [6.7, 1.5], text: 'd' }
```

If the [potential difference](/physics/learn/phys.electricity.potential-difference) between the plates is $V$ and they are $d$ apart, then

$$E = \frac{V}{d}.$$

This gives the field strength in V m⁻¹, which is the same unit as N C⁻¹. A larger voltage or a smaller gap makes a stronger field.

A charge between the plates feels the same force $qE$ wherever it is. So it has a constant acceleration $a = \dfrac{qE}{m}$. For electrons and protons, this is so large that their weight can be ignored.

## Method

1. Decide what makes the field: a point charge ($E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{r^2}$) or parallel plates ($E = \dfrac{V}{d}$).
2. Work with the *size* of the charge, and find the direction from the signs.
3. For the force on a charge in the field, use $F = qE$. For a negative charge, reverse the direction.
4. If there are other forces, such as weight, draw them all and use Newton's laws.
5. For several charges, add the field strengths as vectors.

## Worked examples

### Example 1
Find the electric field strength 0.200 m from a small ball with a charge of $-4.00$ nC.

1. $E = \dfrac{8.99 \times 10^9 \times 4.00 \times 10^{-9} }{0.200^2} = 899\ \text{N C}^{-1}$
2. The charge is negative, so the field points toward the ball.

### Example 2
Two parallel plates are 5.00 mm apart, with a potential difference of 200 V. Find the force on an electron between them.

1. $E = \dfrac{V}{d} = \dfrac{200}{5.00 \times 10^{-3} } = 4.00 \times 10^4\ \text{V m}^{-1}$
2. $F = qE = 1.60 \times 10^{-19} \times 4.00 \times 10^4 = 6.40 \times 10^{-15}$ N
3. An electron is negative, so the force is opposite to the field, toward the positive plate.

### Example 3
A dust particle with a mass of $3.00 \times 10^{-10}$ kg stays at rest between two horizontal plates, where the field is $6.00 \times 10^4\ \text{N C}^{-1}$, straight down. Find its charge.

1. The particle is at rest, so the electrostatic force points up and balances the weight: $qE = mg$.
2. $q = \dfrac{3.00 \times 10^{-10} \times 9.80}{6.00 \times 10^4} = 4.90 \times 10^{-14}$ C
3. The force is opposite to the field, so the charge is negative: $-4.90 \times 10^{-14}$ C.

## Watch out
- The field points in the direction of the force on a *positive* charge. An electron goes the other way.
- Between plates, the field is the same everywhere. It isn't stronger close to a plate.
- In $E = \dfrac{V}{d}$, use $d$ in meters.
