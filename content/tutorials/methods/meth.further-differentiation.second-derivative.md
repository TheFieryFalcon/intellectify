---
skill: meth.further-differentiation.second-derivative
status: draft
terms:
  - term: second derivative
    definition: The derivative of the derivative, written f″(x) or d²y/dx². It measures how fast the gradient is changing.
  - term: acceleration
    definition: The rate of change of velocity with respect to time. It is the second derivative of displacement.
---
## Key ideas

**Differentiating twice.** The derivative of a function is itself a function, so we can differentiate it again. The result is the **second derivative**.

For $y = x^4 - 5x^2$:
$$\frac{dy}{dx} = 4x^3 - 10x, \qquad \frac{d^2y}{dx^2} = 12x^2 - 10.$$

There are two notations. If $y = f(x)$, the second derivative is written $f''(x)$ or $\dfrac{d^2y}{dx^2}$. Read them as "f double dash of x" and "d two y by d x squared". The 2s aren't powers. They say that we have differentiated twice.

**What it measures.** The first derivative is the rate of change of $y$. The second derivative is the rate of change of the first derivative. So it tells you how the gradient is changing:

- $f''(x) > 0$: the gradient is increasing.
- $f''(x) < 0$: the gradient is decreasing.

For $y = x^2$ the gradient is $2x$, and the second derivative is 2. Each time $x$ goes up by 1, the gradient goes up by 2.

An increasing gradient doesn't mean that the curve is going up. On $y = x^2$ at $x = -3$ the gradient is $-6$, so the curve is falling. But the gradient is on its way up, from $-6$ through $-4$ and $-2$ to 0.

**Acceleration.** For a particle moving along a line with [displacement](/methods/learn/meth.differentiation.motion) $x$ at time $t$, the velocity is $v = \dfrac{dx}{dt}$. The **acceleration** is the rate of change of velocity:
$$a = \frac{dv}{dt} = \frac{d^2x}{dt^2}.$$

So the acceleration is the second derivative of the position. Its unit is m/s², because it says how many m/s the velocity gains in each second. An acceleration of 3 m/s² adds 3 m/s to the velocity every second.

For $x = t^3 - 6t^2$, the velocity is $v = 3t^2 - 12t$ and the acceleration is $a = 6t - 12$. When $t = 1$, $v = -9$ m/s and $a = -6$ m/s².

On a graph of $v$ against $t$, the acceleration is the gradient.

**Speeding up and slowing down.** A negative acceleration doesn't always mean slowing down. The acceleration says how the *velocity* changes, and velocity has a sign. The speed is the size of the velocity.

Suppose $v = -9$ and $a = -6$. A moment later the velocity is a little less than $-9$, such as $-9.6$. The speed has gone from 9 to 9.6, so the particle is speeding up.

The rule is to compare the two signs.

| | $a > 0$ | $a < 0$ |
|---|---|---|
| $v > 0$ | speeding up | slowing down |
| $v < 0$ | slowing down | speeding up |

- Same signs: the acceleration is in the direction of motion, so the particle speeds up.
- Opposite signs: the acceleration is against the motion, so the particle slows down.

The graph shows this for $v = 3t^2 - 12t + 9$. The particle speeds up wherever the graph is moving away from the $t$-axis.

```diagram
view: [-0.5, 4.6, -4.5, 10.5]
width: 320
axes: { x: t, y: v }
alt: "The velocity-time graph v = 3t squared − 12t + 9. It falls from 9 to 0 at t = 1, reaches its lowest point −3 at t = 2, rises to 0 at t = 3 and goes on rising"
points: { A: [1, 0], B: [2, -3], C: [3, 0] }
draw:
  - { type: function, fn: '3x^2 - 12x + 9', domain: [0, 1], color: bad }
  - { type: function, fn: '3x^2 - 12x + 9', domain: [1, 2], color: good }
  - { type: function, fn: '3x^2 - 12x + 9', domain: [2, 3], color: bad }
  - { type: function, fn: '3x^2 - 12x + 9', domain: [3, 4.1], color: good }
  - { type: point, at: A, label: '1', pos: ne }
  - { type: point, at: B, label: '(2, -3)', pos: s }
  - { type: point, at: C, label: '3', pos: nw }
```

It slows down for $0 < t < 1$, speeds up for $1 < t < 2$, slows down for $2 < t < 3$ and speeds up after $t = 3$.

**Zero acceleration.** When $a = 0$, the velocity isn't changing at that moment. The particle doesn't have to be at rest. In the graph above, $a = 0$ at $t = 2$, where the velocity has its least value, $-3$ m/s.

## Method

1. **Second derivative:** differentiate, simplify, then differentiate again.
2. **Acceleration at a time:** differentiate $x$ twice, or $v$ once, then substitute $t$.
3. **Acceleration at an event** (at rest, at the origin): find the time of the event first, from $v = 0$ or $x = 0$.
4. **Speeding up or slowing down:** find where $v = 0$ and where $a = 0$. These times split the motion into intervals. In each one, compare the signs of $v$ and $a$.

## Worked examples

### Example 1
Find $f''(2)$ for $f(x) = x^5 - 3x^2 + 7x$.

1. $f'(x) = 5x^4 - 6x + 7$.
2. $f''(x) = 20x^3 - 6$.
3. $f''(2) = 160 - 6 = 154$.

### Example 2
A particle has displacement $x = 2t^3 - 15t^2 + 24t$ meters after $t$ seconds. Find its acceleration each time it is at rest.

1. $v = 6t^2 - 30t + 24 = 6(t - 1)(t - 4)$, so it is at rest when $t = 1$ and $t = 4$.
2. $a = 12t - 30$.
3. When $t = 1$, $a = -18$ m/s². When $t = 4$, $a = 18$ m/s².

### Example 3
For the particle in Example 2, find when it is speeding up.

1. $v = 6(t - 1)(t - 4)$ is positive for $0 \le t < 1$, negative for $1 < t < 4$ and positive for $t > 4$.
2. $a = 12t - 30$ is negative for $t < 2.5$ and positive for $t > 2.5$.
3. The signs are the same when both are negative, $1 < t < 2.5$, and when both are positive, $t > 4$.
4. So it is speeding up for $1 < t < 2.5$ and for $t > 4$.

## Watch out
- $\dfrac{d^2y}{dx^2}$ is not $\left(\dfrac{dy}{dx}\right)^2$.
- A negative acceleration means slowing down only when the velocity is positive.
- At rest means $v = 0$, not $a = 0$. A ball at its highest point is at rest for a moment, but it still has an acceleration.
