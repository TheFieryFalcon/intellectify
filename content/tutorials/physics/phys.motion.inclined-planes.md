---
skill: phys.motion.inclined-planes
status: draft
terms:
  - term: inclined plane
    definition: A flat surface at an angle to the horizontal, such as a ramp or a straight slope.
---
## Key ideas

**Turn your axes.** An object on an **inclined plane** can move only along the slope. So choose directions *along* the slope and *at right angles* to it, not horizontal and vertical. Then the normal force is along one direction, friction is along the other, and only the weight has to be split into components.

**Components of the weight.** Let the slope be at an angle $\theta$ to the horizontal.

```diagram
view: [-0.8, 7.4, -1.9, 4.6]
width: 380
points: { P: [3, 2.17], D: [3, -1.23], E: [1.54, 1.32] }
alt: A block on a slope at angle theta. Its weight mg points straight down. The weight is split into mg sin theta down the slope and mg cos theta into the slope. The angle between mg and mg cos theta is theta.
draw:
  - { type: segment, from: [0, 0], to: [6.6, 0] }
  - { type: segment, from: [0, 0], to: [6.6, 3.81] }
  - { type: angle, at: [0, 0], from: [6.6, 0], to: [6.6, 3.81], label: '\theta', radius: 34 }
  - { type: point, at: P }
  - { type: vector, from: P, to: D, label: 'mg' }
  - { type: vector, from: P, to: E, label: 'mg\sin\theta', side: right, color: good, dashed: true }
  - { type: vector, from: E, to: D, label: 'mg\cos\theta', side: right, color: good, dashed: true }
  - { type: vector, from: P, to: [2.25, 3.47], label: 'N', color: ink }
```

The weight is vertical. The line at right angles to the slope is tilted away from the vertical by the same angle $\theta$ that the slope is tilted away from the horizontal. So in the triangle, $\theta$ is the angle between $mg$ and the component into the slope:

- **down the slope:** $mg\sin\theta$
- **into the slope:** $mg\cos\theta$

Check this with a slope that is nearly flat. Then $\theta$ is close to 0, so $\sin\theta$ is close to 0 and nothing pulls the object along. That is right.

**The normal force.** The object doesn't move into the slope or off it, so the forces at right angles to the slope balance. If nothing else pushes into the slope,

$$N = mg\cos\theta.$$

This is less than the weight, and it gets smaller as the slope gets steeper.

**Smooth slopes.** With no friction, the only force along the slope is $mg\sin\theta$:

$$ma = mg\sin\theta, \qquad a = g\sin\theta.$$

The mass cancels, so on a smooth slope a heavy sled and a light one have the same acceleration. This is also true while an object slides *up* the slope: the acceleration is still $g\sin\theta$ **down** the slope.

**Slopes with friction.** [Friction](/physics/learn/phys.motion.weight-friction) acts along the slope, opposite to the sliding. Its size is $\mu_k N = \mu_k mg\cos\theta$.

- **Sliding down:** friction acts up the slope, so $a = g(\sin\theta - \mu_k\cos\theta)$ down the slope.
- **Sliding up:** friction acts down the slope, *with* the component of the weight. The object slows down at $g(\sin\theta + \mu_k\cos\theta)$.

There is no need to learn these. Draw the forces each time.

**When will it start to slide?** Tilt a board slowly with a block on it. While the block stays at rest, static friction balances $mg\sin\theta$. The block is about to slide when this reaches the maximum:

$$mg\sin\theta = \mu_s mg\cos\theta, \qquad \text{so} \qquad \mu_s = \tan\theta.$$

The angle at which a block just begins to slide gives $\mu_s$ directly, whatever the mass.

**Pulled up a slope.** To pull an object up a slope at a constant velocity, the pull along the slope has to balance both the component of the weight and friction. To accelerate it, the pull has to be larger:

$$P - mg\sin\theta - F_f = ma.$$

## Method

1. Draw the weight (vertical), the normal force (at right angles to the slope), friction and any pull.
2. Split the weight into $mg\sin\theta$ down the slope and $mg\cos\theta$ into it.
3. Find $N$ from the forces at right angles to the slope, then friction.
4. Choose the direction of motion as positive, and use $F_\text{net} = ma$ along the slope.
5. Use the equations of motion with distances measured *along* the slope.

## Worked examples

### Example 1
A 40.0 kg barrel rests on a ramp at 15.0° to the horizontal. Find the component of its weight down the ramp.

1. $mg\sin\theta = 40.0 \times 9.80 \times \sin 15.0^\circ = 101$ N.

### Example 2
A sled starts from rest at the top of a smooth slope 20.0 m long, at 10.0° to the horizontal. Find its speed at the bottom.

1. The only force along the slope is $mg\sin\theta$, so $a = g\sin\theta = 9.80\sin 10.0^\circ = 1.70\ \text{m s}^{-2}$.
2. $v^2 = u^2 + 2as = 0 + 2 \times 1.702 \times 20.0 = 68.1$.
3. $v = 8.25\ \text{m s}^{-1}$.

### Example 3
A 20.0 kg box is pulled up a ramp at 25.0° to the horizontal by a rope parallel to the ramp, with a tension of 150 N. The coefficient of kinetic friction is 0.250. Find the acceleration of the box.

1. Down the ramp: $mg\sin\theta = 196\sin 25.0^\circ = 82.8$ N.
2. Into the ramp: $N = 196\cos 25.0^\circ = 177.6$ N, so friction is $0.250 \times 177.6 = 44.4$ N. The box moves up, so friction acts down the ramp.
3. Along the ramp: $150 - 82.8 - 44.4 = 20.0a$.
4. $a = 1.14\ \text{m s}^{-2}$ up the ramp.

## Watch out
- Friction changes direction when the object does. Work out the way up and the way down separately.
- If the pull isn't parallel to the slope, it changes the normal force too.
