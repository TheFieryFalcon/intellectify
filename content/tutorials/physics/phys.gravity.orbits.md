---
skill: phys.gravity.orbits
status: draft
terms:
  - term: satellite
    definition: An object that moves around a much larger one, held by its gravity. Moons are natural satellites, and spacecraft are artificial ones.
  - term: orbit
    definition: The path of a satellite around a planet, or of a planet around a star.
  - term: Kepler's third law
    definition: For everything in orbit around the same body, T²/r³ has the same value, 4π²/(GM), where M is the mass of the body in the center.
  - term: geostationary satellite
    definition: A satellite that stays above one point on the Earth's equator, because it goes around once in 24 hours in the direction in which the Earth spins.
---
## Key ideas

**Falling all the way around.** A **satellite** is an object that moves around a much larger one, held by gravity. Its path is called an **orbit**. The Moon is a satellite of the Earth, and the Earth is a satellite of the Sun.

A satellite in a circular orbit needs no engine. Only one force acts on it: the [gravitational force](/physics/learn/phys.gravity.gravitation), toward the center of the Earth. The satellite is falling freely, but it also moves sideways so fast that the ground curves away beneath it. It never gets any closer.

There is no second force that "balances" gravity. If the forces were balanced, the satellite would move in a straight line.

**The central equation.** For a [circle](/physics/learn/phys.equilibrium-circular.circular-motion), the net force must be $\dfrac{mv^2}{r}$, toward the center. Gravity supplies all of it. For a satellite of mass $m$ around a body of mass $M$,

$$\frac{GMm}{r^2} = \frac{mv^2}{r}.$$

Almost everything about orbits comes from this line. Here $r$ is the distance from the *center* of the large body. For a satellite at a height $h$ above a planet of radius $R$, $r = R + h$.

**Orbital speed.** Divide both sides by $m$ and multiply by $r$:

$$v^2 = \frac{GM}{r}, \qquad v = \sqrt{\frac{GM}{r} }$$

- The mass of the satellite has canceled. A heavy satellite and a light one in the same orbit have the same speed.
- A larger orbit means a *lower* speed. Gravity is weaker there, so it can only bend the path of a slower object into a circle.

**Orbital period.** In one period $T$, the satellite travels once around the circumference:

$$v = \frac{2\pi r}{T}, \qquad T = \frac{2\pi r}{v}$$

A satellite in a larger orbit has a longer way to go, and it is slower too. For both reasons, its period is longer.

```diagram
view: [-4.6, 5.4, -3.6, 3.6]
width: 400
alt: A planet in the center with two circular orbits around it. The satellite in the small orbit has a long velocity arrow. The satellite in the large orbit has a short one. Each velocity is at right angles to the force, which points toward the planet.
draw:
  - { type: circle, center: [0, 0], radius: 0.7, fill: true }
  - { type: circle, center: [0, 0], radius: 1.5, color: muted }
  - { type: circle, center: [0, 0], radius: 3.2, color: muted }
  - { type: point, at: [1.5, 0] }
  - { type: vector, from: [1.5, 0], to: [1.5, 2.1], color: accent, label: 'v' }
  - { type: point, at: [-3.2, 0] }
  - { type: vector, from: [-3.2, 0], to: [-3.2, -1.44], color: accent, label: 'v' }
  - { type: vector, from: [-3.2, 0], to: [-2.2, 0], label: 'F' }
```

**Deriving Kepler's third law.** Now put the two together. Substitute $v = \dfrac{2\pi r}{T}$ into $v^2 = \dfrac{GM}{r}$:

$$\frac{4\pi^2r^2}{T^2} = \frac{GM}{r}$$

Multiply both sides by $rT^2$, and then divide by $GM$:

$$T^2 = \frac{4\pi^2}{GM}r^3$$

This is **Kepler's third law**. It is often written with both variables on one side:

$$\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$$

On the right there are only constants and the mass $M$ of the body *in the center*. So for all satellites of the same body, $\dfrac{T^2}{r^3}$ has the same value. All planets of the Sun share one value. All satellites of the Earth, the Moon included, share a different one.

**Comparing two orbits.** For two satellites of the same body, you don't need $G$ or $M$:

$$\frac{T_1^2}{r_1^3} = \frac{T_2^2}{r_2^3}, \qquad \frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2}$$

Any unit is fine here, as long as both periods have the same one, and both distances too. If the orbit is 4 times as large, the period is $4^{3/2} = 8$ times as long.

**Weighing a planet or a star.** Measure $T$ and $r$ for anything in orbit around it, then solve for $M$:

$$M = \frac{4\pi^2r^3}{GT^2}$$

This is how we know the mass of the Sun, and of planets that have moons. The method gives the mass of the body in the center, never the mass of the satellite, because that has canceled.

With several satellites, plot $T^2$ against $r^3$. The points lie on a straight line through the origin, and its gradient is $\dfrac{4\pi^2}{GM}$.

**Geostationary satellites.** A **geostationary satellite** stays above the same point on the ground, so a dish can point at it without ever moving. This needs three things:

- a period of 24 hours, the time in which the Earth turns once
- motion from west to east, in the direction in which the Earth spins
- an orbit above the equator.

The last one is needed because gravity pulls toward the center of the Earth. So the center of every orbit is the center of the Earth. If the orbit were tilted, the satellite would move north and south of the equator each day.

There is only one distance with a period of 24 hours, so all geostationary satellites are at the same height, about 36 000 km. They are used for television and to watch the weather. Low orbits, a few hundred kilometers up, give sharper images of the ground and pass over different places.

## Method

1. Find $r$ from the center of the large body, in meters. Add its radius to a height.
2. If a satellite is compared with another one of the *same* body, use a ratio of $T^2$ and $r^3$.
3. Otherwise, start with $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$, and put $v = \dfrac{2\pi r}{T}$ if the question is about time. Use $T$ in seconds.
4. If the question asks for a height, subtract the radius at the end.

## Worked examples

### Example 1
A satellite is in a circular orbit $9.00 \times 10^6$ m from the center of the Earth. Find its speed.

1. Gravity is the net force toward the center: $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$, so $v = \sqrt{\dfrac{GM}{r} }$.
2. $v = \sqrt{\dfrac{6.67 \times 10^{-11} \times 5.97 \times 10^{24} }{9.00 \times 10^6} } = 6.65 \times 10^3\ \text{m s}^{-1}$

### Example 2
A planet has two moons. The inner one is $2.00 \times 10^8$ m from the center of the planet and goes around in 1.50 days. The outer one is $5.00 \times 10^8$ m from the center. Find the period of the outer moon.

1. Both orbit the same planet: $\dfrac{T_2}{T_1} = \left(\dfrac{r_2}{r_1}\right)^{3/2} = 2.50^{3/2} = 3.953$.
2. $T_2 = 3.953 \times 1.50 = 5.93$ days

### Example 3
A spacecraft orbits Mars every 2.00 hours. The mass of Mars is $6.42 \times 10^{23}$ kg and its radius is $3.39 \times 10^6$ m. Find the height of the orbit.

1. In seconds, $T = 2.00 \times 3600 = 7200$ s.
2. From Kepler's third law, $r^3 = \dfrac{GMT^2}{4\pi^2} = \dfrac{6.67 \times 10^{-11} \times 6.42 \times 10^{23} \times 7200^2}{4\pi^2} = 5.623 \times 10^{19}\ \text{m}^3$.
3. $r = 3.831 \times 10^6$ m
4. Subtract the radius of Mars: $h = 3.831 \times 10^6 - 3.39 \times 10^6 = 4.41 \times 10^5$ m.

## Watch out
- $r$ is the distance from the center, not the height. Twice the height isn't twice $r$.
- $M$ is the mass of the body in the center.
- Kepler's ratio compares only satellites of the *same* body.
