---
skill: meth.integrals.kinematics
status: draft
terms:
  - term: velocity-time graph
    definition: A graph with time on the horizontal axis and velocity on the vertical axis. The signed area under it is the change in displacement.
---
## Key ideas

**Going backward.** Differentiating [displacement](/methods/learn/meth.differentiation.motion) $x$ gives velocity $v$, and differentiating velocity gives [acceleration](/methods/learn/meth.further-differentiation.second-derivative) $a$. Integrating goes the other way:
$$a \;\longrightarrow\; v = \int a\,dt \;\longrightarrow\; x = \int v\,dt.$$

Each integration brings in a constant. To find it, you need to know the velocity at some time for the first step, and the position at some time for the second.

**Change in displacement.** Velocity is the rate of change of displacement. So integrating the velocity over a time interval gives the [total change](/methods/learn/meth.integrals.total-change) in displacement:
$$\int_{t_1}^{t_2} v\,dt = x(t_2) - x(t_1).$$

For example, if $v = 2t + 3$ m/s, then from $t = 1$ to $t = 4$ the displacement changes by
$$\int_1^4 (2t + 3)\,dt = \Big[t^2 + 3t\Big]_1^4 = 28 - 4 = 24 \text{ m}.$$

This says how far the particle ends up from where it was at $t = 1$. It doesn't say where the particle *is*. For the position, you also need to know the position at one time. If $x = 5$ at $t = 1$, then $x = 5 + 24 = 29$ at $t = 4$.

**Velocity-time graphs.** On a **velocity-time graph**, the integral is the signed area between the graph and the $t$-axis. Area above the axis is movement in the positive direction. Area below it is movement in the negative direction.

```diagram
view: [-0.6, 6.6, -2.7, 3.9]
width: 340
axes: { x: t, y: v, ticks: 1 }
alt: "The velocity-time graph v = 3 − t from t = 0 to t = 5. The triangle above the axis has area 4.5 and is labeled forward. The triangle below the axis from 3 to 5 has area 2 and is labeled back"
points: { O: [0, 0], A: [0, 3], B: [3, 0], C: [5, 0], D: [5, -2] }
draw:
  - { type: polygon, points: [O, A, B], fill: true, color: good }
  - { type: polygon, points: [B, C, D], fill: true, color: bad }
  - { type: function, fn: '3 - x', domain: [0, 5.5], color: accent }
  - { type: text, at: [1.05, 0.75], text: '4.5' }
  - { type: text, at: [4.45, -0.6], text: '2' }
```

Here the particle goes 4.5 m forward, stops for a moment at $t = 3$, and then goes 2 m back. Its displacement changes by $4.5 - 2 = 2.5$ m.

**Distance traveled.** The *distance* counts every part of the trip as positive, whichever way the particle was going. In the picture it is $4.5 + 2 = 6.5$ m. So:

- if $v$ doesn't change sign, the distance is the size of $\int v\,dt$;
- if $v$ changes sign, split the time interval where $v = 0$, find each part separately, make each one positive, and add.

This is the same as finding a total area between a curve and the axis. With a calculator, you can do it in one step, because the speed is $|v|$:
$$\text{distance} = \int_{t_1}^{t_2} |v|\,dt.$$

**Velocity from acceleration.** In the same way, the integral of the acceleration is the change in velocity:
$$\int_{t_1}^{t_2} a\,dt = v(t_2) - v(t_1).$$

So the signed area under an acceleration-time graph is a change in *velocity*.

**Position from acceleration.** Integrate twice, and find each constant as soon as it appears. Suppose $a = 6t$, and the particle starts from $x = 4$ with velocity $-2$.

- $v = 3t^2 + c$. When $t = 0$, $v = -2$, so $c = -2$ and $v = 3t^2 - 2$.
- $x = t^3 - 2t + d$. When $t = 0$, $x = 4$, so $d = 4$ and $x = t^3 - 2t + 4$.

**Constant acceleration.** If $a$ is a constant, the same two steps give general formulas. With starting velocity $u$ and starting position $x_0$,
$$v = u + at, \qquad x = x_0 + ut + \frac{1}{2}at^2.$$

These are true *only* when $a$ is constant. If $a$ depends on $t$, integrate.

An object moving freely up or down near the ground has a constant acceleration of $9.8$ m/s² downward. With up as the positive direction, $a = -9.8$.

**Reading the words.**

| Words | Meaning |
|---|---|
| initially | $t = 0$ |
| at rest, comes to rest | $v = 0$ |
| at the origin, returns to $O$ | $x = 0$ |
| changes direction | $v = 0$ and $v$ changes sign |
| greatest velocity | $a = 0$, or an end of the time interval |

## Method

1. Write down what you know: which of $x$, $v$ and $a$ is given, and its value at which time.
2. Integrate, and use a known value to find the constant straight away.
3. Repeat if you need $x$ from $a$.
4. For a distance, first find when $v = 0$. Split the integral at any time when $v$ changes sign.
5. Give units: m for displacement and distance, m/s for velocity, m/s² for acceleration.

## Worked examples

### Example 1
A particle has velocity $v = 4t - 7$ m/s and is at $x = 10$ when $t = 2$. Find its position when $t = 5$.

1. The change in displacement is $\displaystyle\int_2^5 (4t - 7)\,dt = \Big[2t^2 - 7t\Big]_2^5 = 15 - (-6) = 21$.
2. The position is $10 + 21 = 31$, so the particle is 31 m from $O$ on the positive side.

### Example 2
A particle moves with velocity $v = 6t - 3t^2$ m/s. Find the distance it travels from $t = 0$ to $t = 3$.

1. $v = 3t(2 - t)$, which is 0 at $t = 0$ and $t = 2$. It is positive for $0 < t < 2$ and negative for $2 < t < 3$. So the particle turns at $t = 2$.
2. From 0 to 2: $\Big[3t^2 - t^3\Big]_0^2 = 12 - 8 = 4$, which is 4 m forward.
3. From 2 to 3: $\Big[3t^2 - t^3\Big]_2^3 = 0 - 4 = -4$, which is 4 m back.
4. The distance is $4 + 4 = 8$ m. (The change in displacement is 0, so it is back where it started.)

### Example 3
A particle has acceleration $a = 12t - 8$ m/s². When $t = 1$ it is at rest at the origin. Find its position when $t = 3$.

1. $v = 6t^2 - 8t + c$. When $t = 1$, $v = 0$, so $6 - 8 + c = 0$ and $c = 2$.
2. So $v = 6t^2 - 8t + 2$, and $x = 2t^3 - 4t^2 + 2t + d$.
3. When $t = 1$, $x = 0$, so $2 - 4 + 2 + d = 0$ and $d = 0$.
4. When $t = 3$, $x = 54 - 36 + 6 = 24$ m.

## Watch out
- "Distance traveled" and "change in displacement" are different if the particle turns. Check where $v = 0$ first.
- The constant isn't always the starting value. If you know the velocity when $t = 2$, substitute $t = 2$.
- $\int a\,dt$ is a change in velocity, not a distance.
