---
skill: meth.further-differentiation.concavity
status: draft
terms:
  - term: concave up
    definition: Bending upward, like a cup. The gradient is increasing, so f″(x) > 0.
  - term: concave down
    definition: Bending downward, like a cap. The gradient is decreasing, so f″(x) < 0.
  - term: point of inflection
    definition: A point on a curve where the concavity changes, from up to down or from down to up.
  - term: second derivative test
    definition: At a stationary point, f″ > 0 means a local minimum and f″ < 0 means a local maximum. If f″ = 0, the test doesn't decide.
---
## Key ideas

**Which way a curve bends.** The [second derivative](/methods/learn/meth.further-differentiation.second-derivative) tells you whether the gradient is increasing or decreasing. On a graph, this is the way that the curve bends.

- If $f''(x) > 0$ on an interval, the gradient is increasing. The curve is **concave up** there. It bends upward, like a cup.
- If $f''(x) < 0$ on an interval, the gradient is decreasing. The curve is **concave down** there. It bends downward, like a cap.

A concave up curve lies above its tangents. A concave down curve lies below its tangents.

Concavity is a separate question from rising and falling. The left half of a cup is falling and the right half is rising, but both are concave up. So there are four possible shapes.

| | $f'' > 0$ (concave up) | $f'' < 0$ (concave down) |
|---|---|---|
| $f' > 0$ (rising) | rising faster and faster | rising, but leveling off |
| $f' < 0$ (falling) | falling, but leveling off | falling faster and faster |

**Points of inflection.** A **point of inflection** is a point on the curve where the concavity changes. The curve crosses its own tangent there.

Take $f(x) = x^3 - 3x^2 + 3$. Then $f'(x) = 3x^2 - 6x$ and $f''(x) = 6x - 6$. The second derivative is negative for $x < 1$ and positive for $x > 1$. So the curve changes from concave down to concave up at $x = 1$, and $(1, 1)$ is a point of inflection.

```diagram
view: [-1.7, 3.7, -2, 4]
width: 300
axes: { x: x, y: y }
alt: "The curve y = x cubed − 3x squared + 3. It is concave down up to the point of inflection (1, 1) and concave up after it. The tangent at that point crosses the curve"
points: { I: [1, 1] }
draw:
  - { type: function, fn: 'x^3 - 3x^2 + 3', domain: [-1.2, 1], color: bad }
  - { type: function, fn: 'x^3 - 3x^2 + 3', domain: [1, 3.2], color: good }
  - { type: line, slope: -3, intercept: 4, color: muted, dashed: true }
  - { type: point, at: I, label: '(1, 1)', pos: ne }
  - { type: text, at: [-1.05, 3.3], text: 'f'''' < 0' }
  - { type: text, at: [2.35, 2.6], text: 'f'''' > 0' }
```

To find points of inflection, solve $f''(x) = 0$ and then check that $f''$ **changes sign**. The check matters. For $f(x) = x^4$, $f''(x) = 12x^2$ is 0 at $x = 0$, but it is positive on both sides. The curve is concave up on both sides, so $(0, 0)$ isn't a point of inflection.

The gradient at a point of inflection can be anything. If it is 0, the point is a [horizontal point of inflection](/methods/learn/meth.differentiation.curve-sketching), such as $(0, 0)$ on $y = x^3$. In the picture above, the gradient at $(1, 1)$ is $-3$.

**The gradient is greatest or least there.** At a point of inflection $f'$ changes from decreasing to increasing, or the other way round. So $f'$ has a turning point: the gradient there is greater, or less, than at all the points close to it. In the picture, $-3$ is the least gradient anywhere on the curve, so the curve falls most steeply at $(1, 1)$. But a curve can also be least steep at a point of inflection. On $y = x^3 + x$ the gradient is $3x^2 + 1$, and its least value, 1, is at the point of inflection $(0, 0)$.

**The second derivative test.** This is a quick way to find out what kind of stationary point you have. Suppose $f'(a) = 0$.

- If $f''(a) > 0$, the curve is concave up there. A cup with a horizontal tangent has its lowest point there, so it is a **local minimum**.
- If $f''(a) < 0$, the curve is concave down there, so it is a **local maximum**.
- If $f''(a) = 0$, the test doesn't decide. The point could be a maximum, a minimum or a horizontal point of inflection. Look at the sign of $f'$ on each side instead.

For $f(x) = x^3 - 3x^2 + 3$, the stationary points are at $x = 0$ and $x = 2$. Since $f''(0) = -6$ and $f''(2) = 6$, there is a local maximum at $x = 0$ and a local minimum at $x = 2$.

**Reading the three graphs.** Each graph is the gradient of the one before it. So features of one graph match features of the next.

| Graph of $f$ | Graph of $f'$ | Graph of $f''$ |
|---|---|---|
| rising | above the $x$-axis | |
| local maximum or minimum | crosses the $x$-axis | not on the axis, usually |
| concave up | rising | above the $x$-axis |
| point of inflection | turning point | crosses the $x$-axis |

If a graph of $f''$ only *touches* the $x$-axis, its sign doesn't change, so $f$ has no point of inflection there.

## Method

**To sketch $y = f(x)$ from its derivatives**

1. Find the intercepts, if they are easy, and what happens as $x \to \pm\infty$.
2. Solve $f'(x) = 0$. Use the second derivative test on each solution.
3. Solve $f''(x) = 0$. Check for a change of sign to find the points of inflection.
4. Find the $y$-coordinate of each point from $f(x)$, not from a derivative.
5. Plot the points and join them, bending the curve the right way in each interval.

## Worked examples

### Example 1
Find where the curve $y = 2x^3 + 9x^2 - 4x$ is concave down.

1. $\dfrac{dy}{dx} = 6x^2 + 18x - 4$ and $\dfrac{d^2y}{dx^2} = 12x + 18$.
2. The curve is concave down where $12x + 18 < 0$.
3. So it is concave down for $x < -\dfrac{3}{2}$.

### Example 2
Find the points of inflection of $y = x^4 - 8x^3 + 18x^2$.

1. $\dfrac{dy}{dx} = 4x^3 - 24x^2 + 36x$ and $\dfrac{d^2y}{dx^2} = 12x^2 - 48x + 36 = 12(x - 1)(x - 3)$.
2. This is 0 at $x = 1$ and $x = 3$. It is positive for $x < 1$, negative for $1 < x < 3$ and positive for $x > 3$. The sign changes at both.
3. When $x = 1$, $y = 1 - 8 + 18 = 11$. When $x = 3$, $y = 81 - 216 + 162 = 27$.
4. The points of inflection are $(1, 11)$ and $(3, 27)$.

### Example 3
Find and classify the stationary points of $y = (x^2 - 3)e^x$.

1. By the product rule, $\dfrac{dy}{dx} = 2xe^x + (x^2 - 3)e^x = (x^2 + 2x - 3)e^x = (x + 3)(x - 1)e^x$.
2. $e^x$ is never 0, so the stationary points are at $x = -3$ and $x = 1$.
3. Differentiate again: $\dfrac{d^2y}{dx^2} = (2x + 2)e^x + (x^2 + 2x - 3)e^x = (x^2 + 4x - 1)e^x$.
4. At $x = -3$ this is $-4e^{-3} < 0$, so $(-3, 6e^{-3})$ is a local maximum.
5. At $x = 1$ this is $4e > 0$, so $(1, -2e)$ is a local minimum.

## Watch out
- $f''(a) = 0$ alone doesn't prove that there is a point of inflection. Check that the sign changes.
- $f''(a) > 0$ goes with a *minimum*.
- Find the heights from $f(x)$, not from $f'(x)$ or $f''(x)$.
