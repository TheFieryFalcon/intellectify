---
skill: phys.equilibrium-circular.circular-energy
status: draft
terms: []
---
## Key ideas

**The speed changes.** Swing a ball on a string in a vertical circle, and let it go around by itself. It slows down as it rises and speeds up as it falls. So this isn't uniform circular motion: the speed is different at each height.

**Why energy helps.** Two forces act on the ball: its weight and the tension. The tension points along the string, always at right angles to the velocity, so it does no [work](/physics/learn/phys.energy.work). The same is true of the normal force of a smooth track. Only gravity does work, so the total of the kinetic energy and the gravitational potential energy stays the same:

$$\frac{1}{2}mv_1^2 + mgh_1 = \frac{1}{2}mv_2^2 + mgh_2$$

This is [conservation of energy](/physics/learn/phys.energy.conservation-energy). The mass cancels. If the ball rises by a height $h$ from a point where its speed is $u$, its new speed $v$ is given by

$$v^2 = u^2 - 2gh.$$

From the bottom of a circle to the top, the height is the *diameter*, $h = 2r$. From the bottom to a point level with the center, it is $r$.

**Height of a swing.** A string of length $L$ hangs at an angle $\theta$ to the vertical. Its end is $L\cos\theta$ below the point where it is fixed. At the lowest point it is $L$ below. So the end of the string is higher than its lowest point by

$$h = L - L\cos\theta = L(1 - \cos\theta).$$

```diagram
view: [-1.4, 5.2, -5.7, 0.9]
width: 300
alt: A string of length L hangs from a fixed point at an angle theta to the vertical. The vertical distance from the fixed point to the level of the ball is L cos theta. The ball is a height h above its lowest point.
draw:
  - { type: segment, from: [-1, 0], to: [1, 0], color: muted }
  - { type: segment, from: [0, 0], to: [3.2, -3.84], color: accent }
  - { type: segment, from: [0, 0], to: [0, -5], dashed: true }
  - { type: segment, from: [0, -3.84], to: [3.2, -3.84], dashed: true }
  - { type: point, at: [3.2, -3.84] }
  - { type: point, at: [0, -5] }
  - { type: text, at: [0.4, -1.1], text: '\theta' }
  - { type: text, at: [2.1, -1.8], text: 'L' }
  - { type: text, at: [-0.8, -2], text: 'L\cos\theta' }
  - { type: text, at: [-0.4, -4.45], text: 'h' }
```

**Then find the force.** Energy gives the speed at a point. With this speed, use the net force toward the center, as in [circular motion](/physics/learn/phys.equilibrium-circular.circular-motion):

- at the lowest point: $T - mg = \dfrac{mv^2}{r}$
- at the highest point: $T + mg = \dfrac{mv^2}{r}$.

Always use the speed *at that point*. The tension is largest at the bottom for two reasons: the speed is greatest there, and the string also has to hold up the weight.

**The smallest speed.** Suppose that the ball has to go all the way around. The string can only pull, so the ball must still be moving fast enough at the *top*. The slowest speed there is when $T = 0$, and the weight alone is the centripetal force:

$$v_\text{top} = \sqrt{gr}$$

Now use energy to find the speed that this needs at the bottom:

$$v_\text{bottom}^2 = gr + 2g(2r) = 5gr$$

The ball needs more than enough energy to reach the top. If it had only enough to get there, it would arrive with no speed, and it would have fallen away from the circle before that.

**A rod is different.** A stiff rod can push as well as pull. It can hold the ball up at the top, so the ball can pass the top with almost no speed.

**With friction.** If friction or air resistance acts, some of the energy becomes heat. Subtract the energy lost:

$$\frac{1}{2}mv_2^2 + mgh_2 = \frac{1}{2}mv_1^2 + mgh_1 - E_\text{lost}$$

## Method

1. Choose two points: one where you know the speed, and one where you want it. For the smallest speed, the top is the point where you know it: $v^2 = gr$.
2. Find the difference in height between them.
3. Use conservation of energy to find the speed.
4. For a force, draw the free body diagram at that point, and set the net force toward the center equal to $\dfrac{mv^2}{r}$.

## Worked examples

### Example 1
A ball on a light string 0.900 m long has a speed of $7.00\ \text{m s}^{-1}$ at the bottom of a vertical circle. Find its speed at the top.

1. The top is $2 \times 0.900 = 1.80$ m higher.
2. $v^2 = u^2 - 2gh = 7.00^2 - 2 \times 9.80 \times 1.80 = 13.72$
3. $v = 3.70\ \text{m s}^{-1}$

### Example 2
A 3.00 kg load on a rope 5.00 m long is released from rest with the rope at 50.0° to the vertical. Find the tension at the lowest point.

1. The load falls $h = 5.00(1 - \cos 50.0°) = 1.786$ m.
2. $v^2 = 2gh = 2 \times 9.80 \times 1.786 = 35.01\ \text{m}^2\ \text{s}^{-2}$
3. At the lowest point, the center is above: $T = mg + \dfrac{mv^2}{r} = 29.4 + \dfrac{3.00 \times 35.01}{5.00} = 50.4$ N.

### Example 3
A toy car runs down a smooth track into a vertical loop with a radius of 0.250 m. Find the smallest speed at the bottom of the loop for which the car stays on the track.

1. At the top, the slowest speed is when $N = 0$: $v^2 = gr = 9.80 \times 0.250 = 2.45\ \text{m}^2\ \text{s}^{-2}$.
2. The bottom is 0.500 m lower: $u^2 = 2.45 + 2 \times 9.80 \times 0.500 = 12.25\ \text{m}^2\ \text{s}^{-2}$.
3. $u = 3.50\ \text{m s}^{-1}$

## Watch out
- The height from the bottom to the top is $2r$, not $r$.
- Reaching the top isn't enough. The speed there must be at least $\sqrt{gr}$.
- Don't use the speed at one point to find the force at another.
