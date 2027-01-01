---
skill: phys.relativity.time-length-velocity
status: draft
terms:
  - term: proper time
    definition: The time between two events, measured by a clock that is present at both. Its symbol is t₀.
  - term: time dilation
    definition: The effect that a moving clock runs slow. The time between two of its ticks is longer in a frame in which it moves than in its own frame.
  - term: proper length
    definition: The length of an object measured in the frame in which it is at rest. Its symbol is l₀.
  - term: length contraction
    definition: The effect that a moving object is shorter, in the direction of its motion, than when it is at rest.
---
## Key ideas

**A clock made of light.** Two mirrors face each other, a distance $L$ apart. A flash of light goes up and down between them. Each round trip is one tick. For an observer who is at rest beside this clock, one tick takes

$$t_0 = \frac{2L}{c}.$$

Now let the clock fly past at a speed $v$, at right angles to the light. For an observer on the ground, the light still goes up and down, but it also moves sideways with the clock. Its path is a zigzag, which is *longer*. By the [second postulate](/physics/learn/phys.relativity.postulates), its speed is still $c$. So one tick takes a **longer time** $t$.

```diagram
view: [-0.9, 7.2, -1.1, 3.7]
width: 400
alt: The path of light in a moving light clock. It goes up at an angle from the bottom mirror to the top mirror and down again. Half of the path is the hypotenuse of a right-angled triangle with the height L and the base vt over 2.
draw:
  - { type: segment, from: [-0.6, 0], to: [6.8, 0], color: muted }
  - { type: segment, from: [-0.6, 3], to: [6.8, 3], color: muted }
  - { type: vector, from: [0, 0], to: [3, 3], label: '\frac{ct}{2}' }
  - { type: vector, from: [3, 3], to: [6, 0] }
  - { type: segment, from: [3, 3], to: [3, 0], dashed: true, label: 'L' }
  - { type: text, at: [1.6, -0.55], text: '\frac{vt}{2}' }
```

In half a tick, the light travels $\dfrac{ct}{2}$ while the clock moves $\dfrac{vt}{2}$. By Pythagoras,

$$\left(\frac{ct}{2}\right)^2 = L^2 + \left(\frac{vt}{2}\right)^2.$$

From the first observer, $L = \dfrac{ct_0}{2}$. Substitute this and multiply by 4: $c^2t^2 = c^2t_0^2 + v^2t^2$. Then solve for $t$:

$$t = \frac{t_0}{\sqrt{1 - \dfrac{v^2}{c^2} } }$$

**Time dilation.** This is **time dilation**: a moving clock runs slow. It is true for every clock, and also for heartbeats and for particles that decay. If it weren't, you could compare another clock with the light clock and find out that you are moving, which the first postulate doesn't allow.

The **proper time** $t_0$ is the time between two events measured by a clock that is *present at both*. It is always the shortest. In every other frame, the time $t$ is longer.

| $v$ | $\dfrac{t}{t_0}$ |
|---|---|
| $0.10c$ | 1.005 |
| $0.60c$ | 1.25 |
| $0.80c$ | 1.67 |
| $0.99c$ | 7.09 |

The effect works both ways. For the crew of a spacecraft, their own clocks are normal, and it is the clocks on the Earth that run slow.

**Length contraction.** A spacecraft flies from the Earth to a star at the speed $v$. On the Earth, the distance is $l_0$ and the trip takes $t = \dfrac{l_0}{v}$. The crew is present at the start and at the end, so its clock shows the proper time $t_0$, which is shorter. The crew agrees about the relative speed $v$. So for the crew, the distance must be shorter too, $l = vt_0$:

$$l = l_0\sqrt{1 - \frac{v^2}{c^2} }$$

This is **length contraction**. The **proper length** $l_0$ is measured in the frame in which the object, or the pair of places, is at rest. It is always the longest. The contraction is only in the direction of motion. Widths and heights don't change.

**Fast muons.** Both ideas explain why [muons](/physics/learn/phys.relativity.postulates) reach the ground.

- *In the frame of the ground,* the muon's clock runs slow, so its half-life is much longer.
- *In the frame of the muon,* its half-life is normal, but the atmosphere is moving and is much thinner.

The number of muons that arrive is the same in both.

**Adding velocities.** A spacecraft moves at a velocity $v$ past the Earth, and fires a probe at a velocity $u'$ measured by its crew. In Newtonian physics, an observer on the Earth would find $u = v + u'$. This can't be right close to the speed of light, because clocks and rulers differ. The relativistic formula is

$$u = \frac{v + u'}{1 + \dfrac{vu'}{c^2} }.$$

The other way around, if $u$ is the velocity of an object measured on the Earth, then the crew measures

$$u' = \frac{u - v}{1 - \dfrac{uv}{c^2} }.$$

Choose a positive direction, and give every velocity its sign. At low speeds the fraction $\dfrac{vu'}{c^2}$ is almost 0, and you get the ordinary sum. The result never passes $c$.

If speeds are given as multiples of $c$, the calculation is easy: for $v = 0.5c$ and $u' = 0.5c$, $u = \dfrac{0.5 + 0.5}{1 + 0.25}c = 0.8c$.

## Method

1. *Times:* find the clock that is present at both events. It shows $t_0$.
2. *Lengths:* find the frame in which the object or the distance is at rest. It gives $l_0$.
3. *Trips:* in one frame, use only the time and the distance of that frame: distance = speed × time.
4. *Velocities:* choose $v$ as the velocity of the moving frame, and give signs.
5. Check: $t > t_0$, $l < l_0$, and no speed is above $c$.

## Worked examples

### Example 1
A particle at rest exists for $2.60 \times 10^{-8}$ s before it decays. Find how long it exists in the frame of a laboratory through which it moves at $0.950c$.

1. The particle is present when it is made and when it decays, so $t_0 = 2.60 \times 10^{-8}$ s.
2. $t = \dfrac{t_0}{\sqrt{1 - 0.950^2} } = \dfrac{2.60 \times 10^{-8} }{0.3122} = 8.33 \times 10^{-8}$ s

### Example 2
A star is 9.00 light-years from the Earth (light takes 9.00 years to get there). A spacecraft flies there at $0.900c$. Find how long the trip takes for people on the Earth and for the crew, and the distance measured by the crew.

1. *On the Earth:* $t = \dfrac{9.00}{0.900} = 10.0$ years.
2. *Crew:* its clock is present at both the start and the end, so it shows the proper time: $t_0 = 10.0 \times \sqrt{1 - 0.900^2} = 4.36$ years.
3. The distance for the crew is contracted: $l = 9.00 \times \sqrt{1 - 0.900^2} = 3.92$ light-years. Check: $0.900 \times 4.36 = 3.92$.

### Example 3
Two spacecraft approach a station from opposite sides, A at $0.700c$ and B at $0.600c$, measured by the station. Find the speed of B measured by the crew of A.

1. Let the direction of A be positive: $v = 0.700c$ and $u = -0.600c$.
2. $u' = \dfrac{u - v}{1 - \dfrac{uv}{c^2} } = \dfrac{-0.600 - 0.700}{1 + 0.420}c = -0.915c$
3. The speed is $0.915c$, less than $c$. The minus sign shows that B comes toward A.

## Watch out
- Moving clocks run *slow*, so the time measured from outside is *longer*.
- The contracted length belongs to the frame in which the object moves.
- Don't mix the time of one frame with the distance of another.
