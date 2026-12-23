---
skill: phys.electromagnetism.coulombs-law
status: draft
terms:
  - term: electrostatic force
    definition: The force that electric charges at rest exert on each other. Like charges repel, and opposite charges attract.
  - term: point charge
    definition: A charged object that is so small that all of its charge can be treated as being at one point.
  - term: Coulomb's law
    definition: Two point charges exert a force F = q₁q₂/(4πε₀r²) on each other, where r is the distance between them.
  - term: permittivity of free space
    definition: The constant ε₀ in Coulomb's law, 8.85 × 10⁻¹² F m⁻¹. Free space means a vacuum.
---
## Key ideas

**Charges push and pull.** Two objects with [electric charge](/physics/learn/phys.electricity.charge-current) exert an **electrostatic force** on each other, even if they don't touch.

- Like charges (both positive or both negative) repel.
- Opposite charges attract.

The force acts along the line between the two charges.

**Coulomb's law.** A **point charge** is a charged object that is very small compared with the distances around it. For two point charges $q_1$ and $q_2$ at a distance $r$ from each other, **Coulomb's law** gives the size of the force:

$$F = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}$$

The charges are in coulombs and $r$ is in meters. The constant $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{F m}^{-1}$ is the **permittivity of free space**. The first fraction is always the same number in a vacuum, and almost the same in air:

$$\frac{1}{4\pi\varepsilon_0} = 8.99 \times 10^9\ \text{N m}^2\ \text{C}^{-2}$$

Use the *sizes* of the charges in the formula, without their signs. The signs tell you the direction: attract or repel.

The formula also works for charged balls whose charge is spread evenly over the surface. Then $r$ is the distance between the **centers**.

**Small charges, large forces.** One coulomb is a huge charge. Charges in the laboratory are usually given in smaller units:

| Unit | Name | Value |
|---|---|---|
| µC | microcoulomb | $10^{-6}$ C |
| nC | nanocoulomb | $10^{-9}$ C |
| pC | picocoulomb | $10^{-12}$ C |

**Compare it with gravity.** Coulomb's law looks like [Newton's law of universal gravitation](/physics/learn/phys.gravity.gravitation). Both are inverse square laws, and both forces are proportional to a property of each object. But there are two differences.

- Gravity only attracts. Electrostatic forces attract *or* repel.
- Between small particles, the electrostatic force is far stronger. For two protons, it is about $10^{36}$ times as large.

Ordinary objects are neutral, so their electrostatic forces cancel almost completely. That is why gravity is the force that we notice between planets.

**Equal and opposite.** The two charges exert forces of the same size on each other, in opposite directions, by [Newton's third law](/physics/learn/phys.motion.newtons-laws). This is true even if one charge is much larger.

**Changing a charge or the distance.** Use a ratio, so that the constant cancels:

$$\frac{F_2}{F_1} = \frac{\text{factor of } q_1 \times \text{factor of } q_2}{(\text{factor of } r)^2}$$

If one charge doubles, the force doubles. If the distance doubles, the force becomes one quarter as large.

**Charged balls that touch.** If two identical metal balls touch, charge flows until both have the *same* charge. The total doesn't change, because charge is conserved. For $+8$ nC and $-2$ nC, the total is $+6$ nC, so each ball ends up with $+3$ nC.

**Several charges.** Find the force of each charge by itself. Then add the forces as [vectors](/physics/learn/phys.motion.vectors), using a diagram for the directions.

```diagram
view: [-4.6, 5.2, -1.5, 1.7]
width: 420
alt: Three charges in a line. A positive charge on the left, a positive charge q in the middle and a negative charge on the right. Both forces on q point to the right.
draw:
  - { type: circle, center: [-3.6, 0], radius: 0.4 }
  - { type: text, at: [-3.6, 0], text: '+' }
  - { type: circle, center: [0, 0], radius: 0.4 }
  - { type: text, at: [0, 0], text: '+' }
  - { type: text, at: [0, 0.9], text: 'q' }
  - { type: circle, center: [4, 0], radius: 0.4 }
  - { type: text, at: [4, 0], text: '-' }
  - { type: vector, from: [0.45, 0.2], to: [2.2, 0.2] }
  - { type: vector, from: [0.45, -0.2], to: [1.5, -0.2] }
```

Here the left charge repels $q$ and the right one attracts it. Both forces point to the right, so they add.

**Where the net force is zero.** A third charge feels no net force where the two forces on it are equal and opposite.

- Between two *like* charges, the forces point in opposite directions, so there is such a point between them. It is closer to the smaller charge.
- Between two *opposite* charges, both forces point the same way and can't cancel. The point is on the line *outside* the two, on the side of the smaller charge.

## Method

1. Change all charges to coulombs and all distances to meters.
2. Find the size of each force from Coulomb's law, without the signs.
3. Find its direction from the signs: like charges repel, opposite charges attract.
4. For several charges, draw the forces on *one* charge and add them as vectors.
5. If the question asks how a force changes, use a ratio.

## Worked examples

### Example 1
Two small balls with charges of $+3.00\ \mu\text{C}$ and $-5.00\ \mu\text{C}$ are 0.400 m apart. Find the force between them.

1. $F = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2} = \dfrac{8.99 \times 10^9 \times 3.00 \times 10^{-6} \times 5.00 \times 10^{-6} }{0.400^2} = 0.843$ N
2. The charges are opposite, so each ball is attracted toward the other.

### Example 2
Two charged balls repel each other with a force of 0.0900 N. One charge is halved, and the distance is divided by 3. Find the new force.

1. The charge multiplies the force by $\frac{1}{2}$. The distance multiplies it by $\dfrac{1}{(1/3)^2} = 9$.
2. $F = 0.0900 \times \frac{1}{2} \times 9 = 0.405$ N

### Example 3
Three small charges lie on a line. A ($+4.00$ nC) is 0.200 m to the left of B ($+2.00$ nC), and C ($-6.00$ nC) is 0.300 m to the right of B. Find the net force on B.

1. *Force of A:* $\dfrac{8.99 \times 10^9 \times 4.00 \times 10^{-9} \times 2.00 \times 10^{-9} }{0.200^2} = 1.80 \times 10^{-6}$ N. A repels B, so it points to the right.
2. *Force of C:* $\dfrac{8.99 \times 10^9 \times 6.00 \times 10^{-9} \times 2.00 \times 10^{-9} }{0.300^2} = 1.20 \times 10^{-6}$ N. C attracts B, so it also points to the right.
3. The net force is $3.00 \times 10^{-6}$ N to the right.

## Watch out
- Don't put the signs of the charges into the formula. Use them for the direction.
- $r$ is the distance between the *centers* of charged balls, and it is squared.
- The larger charge doesn't feel a smaller force. The two forces are equal.
