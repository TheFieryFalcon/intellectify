---
skill: phys.gravity.gravitational-field
status: draft
terms:
  - term: gravitational field
    definition: The region around a mass in which another mass feels a gravitational force.
  - term: field line
    definition: A line with an arrow that shows the direction of a field at each point. Lines are closer together where the field is stronger.
  - term: uniform field
    definition: A field with the same strength and direction everywhere, shown by parallel field lines at equal distances.
---
## Key ideas

**Gravitational fields.** The Earth pulls on the Moon without touching it. To describe this, we say that every mass has a **gravitational field** around it. Any other mass that is in this field feels a force. The field is there even at places where there is nothing to feel it.

**Field strength.** Put a small mass $m$ at a point and measure the gravitational force $F$ on it. The [gravitational field strength](/physics/learn/phys.motion.weight-friction) at that point is the force on *each kilogram*:

$$g = \frac{F}{m}$$

It is a vector, in the direction of the force, and its unit is N kg⁻¹. This is the same as m s⁻², because $g$ is also the acceleration of an object in free fall there.

**A formula for $g$.** By [Newton's law of universal gravitation](/physics/learn/phys.gravity.gravitation), a planet of mass $M$ pulls on a mass $m$ with $F = \dfrac{GMm}{r^2}$. Divide by $m$:

$$g = \frac{GM}{r^2}$$

The small mass has canceled. So $g$ depends only on the mass of the planet and on the distance $r$ from its *center*. This is why a heavy stone and a light stone fall with the same acceleration.

For the surface of the Earth, $r$ is its radius:

$$g = \frac{6.67 \times 10^{-11} \times 5.97 \times 10^{24} }{(6.38 \times 10^6)^2} = 9.78\ \text{N kg}^{-1}$$

This is close to the measured average of 9.80. The Earth isn't a perfect ball, and it spins, so the value changes a little from place to place.

**Field lines.** A field is drawn with **field lines**.

- The arrows show the direction of the force on a mass. Gravity only attracts, so they always point *toward* the mass.
- The lines are closer together where the field is stronger.
- Lines never cross. At a crossing there would be two directions for one force.

```diagram
view: [-6.4, 8.6, -3.4, 3.4]
width: 460
alt: On the left, a planet with field lines pointing straight toward its center from all sides, closer together near the planet. On the right, parallel vertical field lines at equal distances, pointing down to flat ground.
draw:
  - { type: circle, center: [-3, 0], radius: 0.8, fill: true }
  - { type: vector, from: [0.1, 0], to: [-2.1, 0], color: accent }
  - { type: vector, from: [-6.1, 0], to: [-3.9, 0], color: accent }
  - { type: vector, from: [-3, 3.1], to: [-3, 0.9], color: accent }
  - { type: vector, from: [-3, -3.1], to: [-3, -0.9], color: accent }
  - { type: vector, from: [-0.81, 2.19], to: [-2.36, 0.64], color: accent }
  - { type: vector, from: [-5.19, 2.19], to: [-3.64, 0.64], color: accent }
  - { type: vector, from: [-0.81, -2.19], to: [-2.36, -0.64], color: accent }
  - { type: vector, from: [-5.19, -2.19], to: [-3.64, -0.64], color: accent }
  - { type: segment, from: [2.4, -1.6], to: [8.2, -1.6] }
  - { type: vector, from: [3, 2], to: [3, -1.5], color: accent }
  - { type: vector, from: [4.15, 2], to: [4.15, -1.5], color: accent }
  - { type: vector, from: [5.3, 2], to: [5.3, -1.5], color: accent }
  - { type: vector, from: [6.45, 2], to: [6.45, -1.5], color: accent }
  - { type: vector, from: [7.6, 2], to: [7.6, -1.5], color: accent }
  - { type: text, at: [5.3, -2.3], text: '\text{close to the ground}' }
```

Around a whole planet, the lines point to its center from every side, and they spread out with distance. The field gets weaker.

Near the ground, over a distance much smaller than the Earth, the lines are almost parallel and at equal distances. This is a **uniform field**: $g$ has the same size and direction everywhere. It is why we can use 9.80 N kg⁻¹ in a room, on a mountain or for a thrown ball.

**Above the surface.** At a height $h$, the distance from the center is $r = R + h$, so

$$g = \frac{GM}{(R + h)^2}.$$

At the height of the International Space Station, about 400 km, $g$ is still about 8.7 N kg⁻¹. The astronauts aren't weightless because gravity has gone. They and their station are falling around the Earth together, so nothing pushes on their feet. Their *apparent* weight is zero, but their weight isn't.

**Comparing planets.** To compare two planets, use a ratio, so that $G$ cancels:

$$\frac{g_2}{g_1} = \frac{M_2}{M_1} \times \left(\frac{R_1}{R_2}\right)^2$$

A planet with more mass doesn't always have a stronger field at its surface. If it is also much larger, its surface is further from its center.

**Several masses.** The field at a point is the vector sum of the fields of all the masses.

## Method

1. Find $r$ from the center of the planet. Add its radius to any height.
2. Use $g = \dfrac{GM}{r^2}$. To find the mass or the distance instead, rearrange first.
3. For a comparison with a planet whose $g$ you know, use the ratio.
4. For the force on an object, multiply: $F = mg$, with the $g$ of that place.

## Worked examples

### Example 1
Mars has a mass of $6.42 \times 10^{23}$ kg and a radius of $3.39 \times 10^6$ m. Find the gravitational field strength at its surface.

1. $g = \dfrac{GM}{r^2} = \dfrac{6.67 \times 10^{-11} \times 6.42 \times 10^{23} }{(3.39 \times 10^6)^2}$
2. $g = 3.73\ \text{N kg}^{-1}$ toward the center of Mars

### Example 2
A weather satellite is 850 km above the surface of the Earth. Find the gravitational field strength there.

1. $r = 6.38 \times 10^6 + 0.850 \times 10^6 = 7.23 \times 10^6$ m
2. $g = \dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24} }{(7.23 \times 10^6)^2} = 7.62\ \text{N kg}^{-1}$

### Example 3
A planet has 3.00 times the mass of the Earth and 1.50 times its radius. Find $g$ at its surface.

1. $\dfrac{g_2}{g_1} = \dfrac{3.00}{1.50^2} = 1.333$
2. $g_2 = 1.333 \times 9.80 = 13.1\ \text{N kg}^{-1}$

## Watch out
- Don't use the height above the surface as $r$.
- $G$ is a constant of the universe. $g$ depends on the place.
