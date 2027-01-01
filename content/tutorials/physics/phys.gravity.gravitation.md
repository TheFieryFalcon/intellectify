---
skill: phys.gravity.gravitation
status: draft
terms:
  - term: Newton's law of universal gravitation
    definition: Any two masses attract each other with a force F = Gm₁m₂/r², where r is the distance between their centers.
  - term: gravitational constant
    definition: The constant G in Newton's law of universal gravitation, 6.67 × 10⁻¹¹ N m² kg⁻².
  - term: inverse square law
    definition: A rule in which a quantity is proportional to 1/r², so at twice the distance it is one quarter as large.
---
## Key ideas

**Everything attracts everything.** Gravity isn't only a pull of the Earth on the things near it. Newton realized that *any* two masses attract each other: the Earth and an apple, the Earth and the Moon, even two people. The force

- is proportional to each of the masses
- gets weaker with distance, in proportion to $\dfrac{1}{r^2}$.

**Newton's law of universal gravitation** puts these together:

$$F = \frac{Gm_1m_2}{r^2}$$

Here $m_1$ and $m_2$ are the two masses in kilograms, $r$ is the distance between their **centers** in meters, and $G = 6.67 \times 10^{-11}\ \text{N m}^2\ \text{kg}^{-2}$ is the **gravitational constant**. It is the same everywhere in the universe. Don't mix it up with $g$, which depends on where you are.

$G$ is tiny. Two people of 70 kg, 1 m apart, attract each other with only about $3 \times 10^{-7}$ N. The force is noticeable only when at least one of the masses is huge, like a planet.

**Measure from the centers.** A ball-shaped object pulls on things outside it as if all of its mass were at its center. So $r$ isn't the distance between the surfaces. For a satellite at a height $h$ above a planet of radius $R$,

$$r = R + h.$$

On the ground, $r$ is the radius of the planet, not zero.

**Equal and opposite.** The two objects pull on each other with forces of the *same* size, in opposite directions. This is [Newton's third law](/physics/learn/phys.motion.newtons-laws). An apple pulls the Earth up just as hard as the Earth pulls the apple down. The Earth hardly moves, because its mass is so large that its acceleration is tiny.

**The inverse square law.** The force depends on $\dfrac{1}{r^2}$. This is an **inverse square law**: when the distance is multiplied by a number, the force is divided by the *square* of that number.

| Distance | Force |
|---|---|
| $r$ | $F$ |
| $2r$ | $\frac{1}{4}F$ |
| $3r$ | $\frac{1}{9}F$ |
| $\frac{1}{2}r$ | $4F$ |

The force never becomes exactly zero, however far apart the objects are.

**Changing the values.** To see how a change affects the force, use a ratio. The constant $G$ and everything that stays the same cancel:

$$\frac{F_2}{F_1} = \frac{\text{factor of } m_1 \times \text{factor of } m_2}{(\text{factor of } r)^2}$$

**Several masses.** When more than one mass pulls on an object, find each force by itself. Then add them as [vectors](/physics/learn/phys.motion.vectors). Forces along the same line add or subtract. For forces at right angles, use Pythagoras.

**Where two forces balance.** Between the Earth and the Moon, the Earth pulls a spacecraft one way and the Moon pulls it the other. At one point, the two forces are equal and opposite, so the net force is zero. Let this point be $x$ from the first body and $y$ from the second. The mass of the spacecraft and $G$ cancel:

$$\frac{M_1}{x^2} = \frac{M_2}{y^2}, \qquad \frac{x}{y} = \sqrt{\frac{M_1}{M_2} }$$

The point is closer to the smaller mass.

## Method

1. Find $r$, the distance between the centers, in meters. Add the radius to a height above a surface.
2. Substitute into $F = \dfrac{Gm_1m_2}{r^2}$. Enter the powers of ten with care, and square the whole of $r$.
3. If the question asks how a force changes, use a ratio. You don't need the actual values.
4. For several masses, draw each force on the object, then add them as vectors.

## Worked examples

### Example 1
Two ships, each with a mass of $4.00 \times 10^7$ kg, are side by side with their centers 120 m apart. Find the gravitational force between them. Treat each as if its mass were at its center.

1. $F = \dfrac{Gm_1m_2}{r^2} = \dfrac{6.67 \times 10^{-11} \times (4.00 \times 10^7)^2}{120^2}$
2. $F = 7.41$ N. This is less than the weight of a 1 kg object.

### Example 2
A space probe is pulled with a force of 900 N when it is $2.00 \times 10^7$ m from the center of a planet. Find the force when it is $6.00 \times 10^7$ m from the center.

1. The distance is multiplied by 3, and the masses stay the same.
2. The force is divided by $3^2 = 9$: $F = \dfrac{900}{9} = 100$ N.

### Example 3
Two stars have masses of $9.00 \times 10^{30}$ kg and $4.00 \times 10^{30}$ kg, and their centers are $5.00 \times 10^{11}$ m apart. Find where a small object between them has no net force on it.

1. Let the point be $x$ from the heavier star and $y$ from the lighter one.
2. The forces are equal: $\dfrac{x}{y} = \sqrt{\dfrac{9.00}{4.00} } = 1.50$, so $x = 1.50y$.
3. The distances add to $5.00 \times 10^{11}$ m: $2.50y = 5.00 \times 10^{11}$, so $y = 2.00 \times 10^{11}$ m and $x = 3.00 \times 10^{11}$ m.

## Watch out
- Use the distance between the centers, and don't forget to square it.
- Half the distance means *four* times the force, not twice.
- The larger object doesn't pull harder than the smaller one. The forces are equal.
