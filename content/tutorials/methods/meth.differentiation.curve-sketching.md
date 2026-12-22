---
skill: meth.differentiation.curve-sketching
status: draft
terms:
  - term: stationary point
    definition: A point on a graph where the gradient is 0, so the tangent is horizontal.
  - term: local maximum
    definition: A point that is higher than all the points of the graph close to it.
  - term: local minimum
    definition: A point that is lower than all the points of the graph close to it.
  - term: horizontal point of inflection
    definition: A stationary point where the graph levels off and then carries on in the same direction, up or down.
  - term: global maximum
    definition: The greatest value of a function on its whole domain.
  - term: global minimum
    definition: The least value of a function on its whole domain.
  - term: end behavior
    definition: What a graph does far to the left and far to the right, as x approaches −∞ and ∞.
---
## Key ideas

**Stationary points.** A **stationary point** is a point where $f'(x) = 0$. The tangent is horizontal there, so for a moment the graph is neither rising nor falling. To find these points, solve $f'(x) = 0$, then find each height from $f(x)$.

**Three kinds of stationary point.** What happens there depends on the gradient on each side.

| Before | At the point | After | Kind |
|---|---|---|---|
| $f' > 0$, rising | $f' = 0$ | $f' < 0$, falling | local maximum |
| $f' < 0$, falling | $f' = 0$ | $f' > 0$, rising | local minimum |
| the same sign | $f' = 0$ | on both sides | horizontal point of inflection |

A **local maximum** is a peak: it is higher than the points near it. A **local minimum** is the bottom of a dip. These two kinds are also called turning points, because the graph turns there. At a **horizontal point of inflection**, the graph levels off and then carries on the same way, as $y = x^3$ does at the origin.

**The sign test.** To decide the kind, substitute a value of $x$ on each side into $f'(x)$. You only need the sign. Choose values that don't jump past another stationary point.

For $f(x) = x^3 - 3x^2$, $f'(x) = 3x^2 - 6x = 3x(x - 2)$. This is 0 at $x = 0$ and $x = 2$.

| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|
| $f'(x)$ | $9$ | $0$ | $-3$ | $0$ | $9$ |
| Shape | rising | flat | falling | flat | rising |

So there is a local maximum at $(0, 0)$ and a local minimum at $(2, -4)$.

**How many can there be?** If $f$ has degree $n$, then $f'$ has degree $n - 1$. So $f'(x) = 0$ has at most $n - 1$ solutions, and the graph has at most $n - 1$ stationary points. A cubic has 0, 1 or 2.

**End behavior.** Far from the origin, the term with the highest power is much larger than all the others together. So it decides what the graph does at its ends. We write $x \to \infty$ for "$x$ increases without limit", and $x \to -\infty$ for the other direction.

| Highest power | Leading coefficient positive | Leading coefficient negative |
|---|---|---|
| even ($x^2$, $x^4$) | both ends go up | both ends go down |
| odd ($x^3$, $x^5$) | down on the left, up on the right | up on the left, down on the right |

**Sketching a polynomial.** Put these together: the intercepts, the stationary points and the ends. Here is $y = x^3 - 3x^2 = x^2(x - 3)$. It meets the $x$-axis at 0 and 3.

```diagram
view: [-1.9, 4.1, -4.9, 2.6]
width: 260
axes: { x: x, y: y, ticks: 1 }
alt: "The cubic y = x cubed − 3x squared, with a local maximum at (0, 0), a local minimum at (2, −4) and an x-intercept at 3"
points: { M: [0, 0], N: [2, -4], X: [3, 0] }
draw:
  - { type: function, fn: 'x^3 - 3x^2', color: accent }
  - { type: point, at: M, label: '(0, 0)', pos: nw }
  - { type: point, at: N, label: '(2, -4)', pos: s }
  - { type: point, at: X }
```

**Local and global.** "Local" compares a point only with its neighbors. The **global maximum** is the greatest value on the *whole* domain, and the **global minimum** is the least. The graph above has a local maximum of 0, but there is no global maximum, because the right end goes up forever.

When the domain is an interval such as $-2 \le x \le 5$, its two end values matter as well. A graph can be highest at an end of its domain, where the gradient isn't 0. So the global maximum and minimum are always at a stationary point or at an end.

**Finding constants.** A stationary point at $(p, q)$ gives *two* facts: the curve passes through the point, so $f(p) = q$, and the gradient is 0, so $f'(p) = 0$.

## Method

**To find and classify stationary points:**

1. Differentiate, and solve $f'(x) = 0$. Factorize if you can.
2. Find the height of each point from $f(x)$.
3. Make a sign table for $f'(x)$, and read off the kind.

**To sketch a polynomial:** find the intercepts, the stationary points and the end behavior. Plot them, and join them with a smooth curve.

**To find the global maximum and minimum for $a \le x \le b$:** find $f(x)$ at every stationary point inside the interval, and at $x = a$ and $x = b$. The greatest and least of these numbers are the answers.

## Worked examples

### Example 1
Find the stationary points of $y = 2x^3 - 6x + 1$ and state their kind.

1. $\dfrac{dy}{dx} = 6x^2 - 6 = 6(x - 1)(x + 1)$, which is 0 at $x = -1$ and $x = 1$.
2. At $x = -1$, $y = -2 + 6 + 1 = 5$. At $x = 1$, $y = 2 - 6 + 1 = -3$.
3. The gradient is 18 at $x = -2$, $-6$ at $x = 0$, and 18 at $x = 2$.
4. So $(-1, 5)$ is a local maximum and $(1, -3)$ is a local minimum.

### Example 2
Find the global maximum and minimum of $f(x) = x^3 - 12x$ for $-3 \le x \le 5$.

1. $f'(x) = 3x^2 - 12 = 0$ gives $x = \pm 2$. Both are in the interval.
2. $f(-2) = 16$ and $f(2) = -16$.
3. At the ends, $f(-3) = 9$ and $f(5) = 65$.
4. The global maximum is 65, at the end $x = 5$. The global minimum is $-16$, at $x = 2$.

### Example 3
The curve $y = x^3 + ax^2 + b$ has a stationary point at $(4, -20)$. Find $a$ and $b$, and the other stationary point.

1. $\dfrac{dy}{dx} = 3x^2 + 2ax$. At $x = 4$ this is $48 + 8a = 0$, so $a = -6$.
2. The curve passes through $(4, -20)$: $64 - 96 + b = -20$, so $b = 12$.
3. $\dfrac{dy}{dx} = 3x^2 - 12x = 3x(x - 4)$, so the other stationary point is at $x = 0$. It is $(0, 12)$.

## Watch out
- $f'(x) = 0$ doesn't guarantee a maximum or a minimum. Check the sign on both sides.
- On an interval, always check the ends as well as the stationary points.
- A local minimum can be higher than a local maximum somewhere else on the same graph.
