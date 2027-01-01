---
skill: phys.equilibrium-circular.circular-motion
status: draft
terms:
  - term: uniform circular motion
    definition: Motion in a circle at a constant speed.
  - term: centripetal acceleration
    definition: The acceleration of an object moving in a circle, v²/r, toward the center of the circle.
  - term: centripetal force
    definition: The net force toward the center that keeps an object moving in a circle, mv²/r. It is supplied by real forces such as tension, friction or gravity.
  - term: banked track
    definition: A curved track that slopes down toward the center of the curve.
---
## Key ideas

**Speed in a circle.** An object in **uniform circular motion** moves around a circle at a constant speed. In one period $T$ it travels the whole circumference, so

$$v = \frac{2\pi r}{T}.$$

At each moment its velocity points along the tangent, at right angles to the radius. If a ball on a string is let go, it leaves along this tangent, not straight outward.

**It accelerates.** The speed is constant, but the *direction* of the velocity keeps changing. So the velocity changes, and the object accelerates. Between two close points, the change in velocity points toward the center of the circle. This is the **centripetal acceleration**:

$$a_c = \frac{v^2}{r}, \qquad \text{toward the center.}$$

It is larger for a faster object, and for a tighter circle.

**The net force.** By [Newton's second law](/physics/learn/phys.motion.newtons-laws), an acceleration needs a net force in the same direction:

$$F_c = \frac{mv^2}{r}, \qquad \text{toward the center.}$$

This is called the **centripetal force**. It isn't an extra kind of force, and it never appears on a free body diagram as an arrow of its own. It is the *name for the net force*, and something real has to supply it: the tension in a string, friction on tires, gravity or a normal force.

There is no outward force on the object. A passenger in a turning car feels pushed outward only because the body tends to keep going straight while the car turns.

The net force is at right angles to the velocity, so it does no work. This is why the speed doesn't change.

**Horizontal circles.** The object doesn't move up or down, so the vertical forces balance. The horizontal forces add to $\dfrac{mv^2}{r}$.

- *A car on a flat road:* friction supplies the whole force. The car skids if it needs more than $\mu_s N$.
- *A ball on a string,* moving in a horizontal circle with the string at an angle $\theta$ to the vertical: $T\cos\theta = mg$ and $T\sin\theta = \dfrac{mv^2}{r}$. Divide the second equation by the first:

$$\tan\theta = \frac{v^2}{rg}$$

**Banked tracks.** A **banked track** slopes down toward the center of the curve. The normal force then has a horizontal component toward the center, so the car depends less on friction.

```diagram
view: [-4.4, 5, -0.8, 5.2]
width: 360
alt: A car on a track that slopes up to the right, away from the center of the curve at the left. The weight points straight down. The normal force is at right angles to the track, up and to the left, toward the center.
draw:
  - { type: segment, from: [-3.2, 0], to: [4, 0], dashed: true }
  - { type: segment, from: [-3.2, 0], to: [4, 3.36] }
  - { type: polygon, points: [[-0.1, 1.45], [1.35, 2.13], [1.06, 2.76], [-0.39, 2.08]], fill: true }
  - { type: vector, from: [0.48, 2.1], to: [0.48, 0.2], label: 'mg' }
  - { type: vector, from: [0.48, 2.1], to: [-0.5, 4.2], color: accent, label: 'N' }
  - { type: text, at: [-1.9, 0.27], text: '\theta' }
  - { type: text, at: [-3, 4.6], text: '\leftarrow\ \text{center}' }
```

At one particular speed, no friction is needed at all. Then $N\cos\theta = mg$ and $N\sin\theta = \dfrac{mv^2}{r}$, which gives $\tan\theta = \dfrac{v^2}{rg}$ again. Below this speed, the car tends to slide down the slope. Above it, the car tends to slide up.

**Turning in flight.** An airplane has no road to push on it. The air pushes on its wings with a force called lift, at right angles to the wings. To turn, the pilot tilts the airplane. The horizontal component of the lift supplies the centripetal force, and the vertical component balances the weight. The equations are the same, with the lift in place of $N$.

**Vertical circles.** The weight is always down, but "toward the center" changes. At the top and bottom, all the forces are vertical. With an object *inside* the circle (on a string, or inside a loop):

- **bottom:** the center is up, so $N - mg = \dfrac{mv^2}{r}$
- **top:** the center is down, so $N + mg = \dfrac{mv^2}{r}$.

For a string, replace $N$ with $T$. At the top, the slowest possible speed is when $N = 0$. Then the weight alone is the centripetal force, and $v = \sqrt{gr}$.

**Apparent weight.** What you feel is the normal force on you. At the bottom of a dip, $N$ is larger than $mg$, and you feel heavy. *Over a hill*, you are outside the circle and the center is below you:

$$mg - N = \frac{mv^2}{r}$$

So $N$ is smaller than $mg$, and you feel light. If $\dfrac{v^2}{r} = g$, then $N = 0$. Any faster, and you leave the ground.

## Method

1. Find the center of the circle, and the direction toward it at this moment.
2. Draw the free body diagram with real forces only.
3. Add the forces toward the center, minus those away from it. Set this equal to $\dfrac{mv^2}{r}$.
4. For a horizontal circle, also balance the vertical forces.

## Worked examples

### Example 1
A 1200 kg car takes a flat curve of radius 45.0 m at $13.0\ \text{m s}^{-1}$. Find the friction on its tires.

1. Friction is the only horizontal force, so it is the centripetal force.
2. $F = \dfrac{mv^2}{r} = \dfrac{1200 \times 13.0^2}{45.0} = 4.51 \times 10^3$ N, toward the center.

### Example 2
A curve with a radius of 80.0 m is banked at 12.0°. Find the speed at which a car needs no friction.

1. Vertically, $N\cos\theta = mg$. Horizontally, $N\sin\theta = \dfrac{mv^2}{r}$.
2. Divide: $\tan\theta = \dfrac{v^2}{rg}$.
3. $v = \sqrt{80.0 \times 9.80 \times \tan 12.0°} = 12.9\ \text{m s}^{-1}$.

### Example 3
A 60.0 kg skateboarder moves at $6.00\ \text{m s}^{-1}$ through the lowest point of a circular dip with a radius of 5.00 m. Find the apparent weight.

1. The center is above, so $N - mg = \dfrac{mv^2}{r}$.
2. $N = 60.0 \times 9.80 + \dfrac{60.0 \times 6.00^2}{5.00} = 588 + 432 = 1.02 \times 10^3$ N.

## Watch out
- Don't add "centripetal force" to a free body diagram. It is the total of the forces that are there.
- In $\dfrac{v^2}{r}$, use the radius of the circle that the object moves in, not the length of the string.
