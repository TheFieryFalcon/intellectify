---
skill: meth.differentiation.motion
status: draft
terms:
  - term: displacement
    definition: Where an object is compared with a fixed point O, with a sign for the side of O it is on.
  - term: velocity
    definition: The rate of change of displacement with respect to time. Its sign gives the direction of motion.
  - term: speed
    definition: How fast an object is moving, without a direction. It is the size of the velocity, so it is never negative.
  - term: position-time graph
    definition: A graph with time on the horizontal axis and displacement on the vertical axis.
---
## Key ideas

**Displacement.** A particle moves along a straight line. To say where it is, choose a fixed point $O$ on the line, called the origin, and a positive direction. The **displacement** $x$ is its distance from $O$, with a sign: $x = 3$ is 3 m from $O$ on the positive side, and $x = -3$ is 3 m from $O$ on the negative side. (In this topic, "particle" means an object small enough to treat as a point.)

As the particle moves, $x$ depends on the time $t$. For example, $x = 4t - t^2$ gives its position after $t$ seconds.

**Position-time graphs.** A **position-time graph** has $t$ across and $x$ up. It isn't a picture of the path, because the particle only moves back and forth along a line. The *height* of the graph tells you where the particle is.

```diagram
view: [-0.7, 5.4, -1.8, 5]
width: 270
axes: { x: t, y: x, ticks: 1 }
alt: "The position-time graph x = 4t − t squared, which rises from 0 to a highest point at (2, 4) and falls to 0 at t = 4. The tangents at t = 1 and t = 2 are shown"
points: { P: [1, 3], Q: [2, 4] }
draw:
  - { type: function, fn: '4x - x^2', color: accent, domain: [0, 5.2] }
  - { type: function, fn: '2x + 1', color: good, domain: [0.2, 1.9] }
  - { type: function, fn: '4', color: good, domain: [1.2, 2.8] }
  - { type: point, at: P }
  - { type: point, at: Q }
```

**Velocity.** The average velocity over a time interval is
$$\frac{\text{change in displacement}}{\text{time taken}},$$
which is the gradient of a chord of the position-time graph. Over shorter and shorter intervals, the chord approaches a tangent. So the **velocity** at one moment is the gradient of the tangent, which is the derivative:
$$v = \frac{dx}{dt}.$$

It is the [instantaneous rate of change](/methods/learn/meth.differentiation.derivative-meaning) of displacement. If $x$ is in meters and $t$ in seconds, $v$ is in m/s.

For $x = 4t - t^2$, $v = 4 - 2t$. At $t = 1$ the velocity is 2 m/s. At $t = 3$ it is $-2$ m/s.

**The sign of the velocity is the direction.**

| Velocity | Position-time graph | Motion |
|---|---|---|
| $v > 0$ | going up | in the positive direction |
| $v = 0$ | flat | at rest at that moment |
| $v < 0$ | going down | in the negative direction |

The **speed** is the size of the velocity. Velocities of 2 m/s and $-2$ m/s have the same speed, 2 m/s, in opposite directions.

**Position and direction are different questions.** The sign of $x$ says which side of $O$ the particle is on. The sign of $v$ says which way it is going. At $t = 3$, $x = 3$ and $v = -2$: the particle is on the positive side, and it is moving back toward $O$.

**At rest and changing direction.** "At rest" means $v = 0$. To change direction, the velocity must change sign, so the particle must be at rest for a moment. But being at rest isn't enough. For $x = t^3$, $v = 3t^2$ is 0 at $t = 0$ and positive on both sides, so the particle stops for a moment and carries on in the same direction. Check the sign of $v$ on each side.

**Distance traveled.** If a particle goes 4 m out and 4 m back, its change in displacement is 0, but it has traveled 8 m. To find the distance traveled:

1. find the times when it changes direction;
2. find the position at the start, at each of these times, and at the end;
3. add the lengths of the separate pieces.

The average *speed* is the distance traveled divided by the time. The average *velocity* uses the change in displacement.

**Vertical motion.** For a ball thrown straight up, the height $h$ is the displacement, and up is positive. The ball is at its greatest height when $\dfrac{dh}{dt} = 0$, where it changes from going up to going down.

## Method

1. Differentiate $x$ to get $v$.
2. **Velocity at a time:** substitute $t$ into $v$.
3. **At rest:** solve $v = 0$, and keep the solutions in the given time interval (usually $t \ge 0$).
4. **Direction:** find the sign of $v$ in each interval between those times.
5. **Distance traveled:** find the positions at the start, the turning times and the end, and add the pieces.

## Worked examples

### Example 1
A particle has displacement $x = t^3 - 5t + 2$ meters after $t$ seconds. Find its position and velocity when $t = 1$, and say which way it is moving.

1. $x = 1 - 5 + 2 = -2$, so it is 2 m from $O$ on the negative side.
2. $v = 3t^2 - 5$. When $t = 1$, $v = -2$ m/s.
3. The velocity is negative, so it is moving in the negative direction. It is moving away from $O$.

### Example 2
A ball is thrown up from a balcony. Its height above the ground is $h = 15 + 10t - 5t^2$ meters after $t$ seconds. Find its greatest height, and its speed when it hits the ground.

1. $\dfrac{dh}{dt} = 10 - 10t$. This is 0 when $t = 1$, and it changes from positive to negative there.
2. The greatest height is $15 + 10 - 5 = 20$ m.
3. It hits the ground when $15 + 10t - 5t^2 = 0$. Dividing by $-5$, $t^2 - 2t - 3 = 0$, so $(t - 3)(t + 1) = 0$ and $t = 3$.
4. Its velocity then is $10 - 30 = -20$ m/s, so its speed is 20 m/s.

### Example 3
A particle has $x = t^3 - 12t + 1$ meters for $t \ge 0$. Find the distance it travels in the first 3 seconds.

1. $v = 3t^2 - 12 = 3(t - 2)(t + 2)$. For $t \ge 0$ this is 0 only at $t = 2$. It is negative before that and positive after, so the particle turns around at $t = 2$.
2. The positions are $x = 1$ at $t = 0$, $x = -15$ at $t = 2$ and $x = -8$ at $t = 3$.
3. It travels 16 m, then 7 m. The total is 23 m.

## Watch out
- "At the origin" means $x = 0$. "At rest" means $v = 0$.
- The change in displacement isn't the distance traveled if the particle turns around on the way.
- Give a velocity with its sign, and a speed without one.
