---
skill: meth.differentiation.tangents
status: draft
terms:
  - term: point of contact
    definition: The point where a tangent touches the curve. The curve and the tangent share this point, and have the same gradient there.
---
## Key ideas

**What a tangent needs.** A tangent is a straight line, and to write the equation of a line you need two things: a point on it and its gradient. A curve $y = f(x)$ gives you both. For the tangent at $x = a$:

- the **point of contact** is $(a, f(a))$, because the tangent touches the curve there;
- the gradient is $f'(a)$, because the tangent and the curve have the [same gradient](/methods/learn/meth.differentiation.derivative-meaning) at that point.

So the original function gives the height, and the derivative gives the steepness.

**The equation.** A line with gradient $m$ through $(x_1, y_1)$ has the equation $y - y_1 = m(x - x_1)$. With the point and gradient above, the tangent is
$$y - f(a) = f'(a)(x - a).$$

For example, take $f(x) = x^2$ at $x = 3$. The point is $(3, 9)$. Since $f'(x) = 2x$, the gradient is 6. So the tangent is
$$y - 9 = 6(x - 3), \qquad \text{which is} \qquad y = 6x - 9.$$

```diagram
view: [-2.2, 4.8, -2.4, 6.4]
width: 280
axes: { x: x, y: y, ticks: 1 }
alt: "The curve y = x squared over 2, and its tangent at the point (2, 2), which crosses the x-axis at 1 and the y-axis at −2"
points: { P: [2, 2], A: [1, 0], B: [0, -2] }
draw:
  - { type: function, fn: 'x^2/2', color: accent }
  - { type: line, slope: 2, intercept: -2, color: good }
  - { type: point, at: P, label: '(2, 2)', pos: se }
  - { type: point, at: A }
  - { type: point, at: B }
```

**The number $a$ and the variable $x$.** In the equation of a tangent, $a$ is fixed. It is the $x$-coordinate of the point of contact. The letter $x$ stands for any position along the line. So the gradient must be the *number* $f'(a)$, not the expression $f'(x)$. If your "tangent" has an $x^2$ in it, you have forgotten to substitute.

**Where a tangent meets the axes.** Once you have the equation, a tangent is like any other line. Put $x = 0$ for the $y$-intercept, and $y = 0$ for the $x$-intercept. In the diagram, the curve is $y = \dfrac{x^2}{2}$ and the tangent at $(2, 2)$ is $y = 2x - 2$. It meets the axes at $(0, -2)$ and $(1, 0)$.

**Tangents with a given gradient.** Sometimes you know the gradient but not the point. Solve $f'(x) = m$ to find each point of contact. There may be several, and each one gives its own tangent. All of these tangents are parallel.

Two facts about [lines](/methods/learn/meth.functions.linear) are often used here:

- Parallel lines have the same gradient. A tangent parallel to $y = 4x + 1$ has gradient 4.
- Perpendicular lines have gradients that multiply to $-1$. A tangent perpendicular to $y = 4x + 1$ has gradient $-\dfrac{1}{4}$.

A horizontal tangent has gradient 0, so its equation is $y = f(a)$.

**A tangent can cross or meet the curve somewhere else.** "Touching" describes what happens *near* the point of contact. Further away, the tangent may meet the curve again. For $y = x^3$, the tangent at $(1, 1)$ is $y = 3x - 2$. It also passes through $(-2, -8)$, which is on the curve.

**Checking whether a line is a tangent.** A line is a tangent to $y = f(x)$ at $x = a$ when *both* of these are true:

1. the heights agree at $x = a$, so that the line and the curve meet there;
2. the gradients agree at $x = a$.

One of them isn't enough. A line can cross a curve at an angle, or be parallel to the tangent without touching the curve.

## Method

**To find the tangent at $x = a$:**

1. Find $f(a)$ for the point.
2. Differentiate, and find $f'(a)$ for the gradient.
3. Use $y - f(a) = f'(a)(x - a)$ and simplify.

**To find tangents with gradient $m$:** solve $f'(x) = m$, find the point for each solution, then write each equation.

**To find unknown constants from a tangent:** use both conditions. The heights give one equation, and the gradients give another.

## Worked examples

### Example 1
Find the equation of the tangent to $y = x^3 - 4x + 1$ at $x = 2$.

1. The height is $8 - 8 + 1 = 1$, so the point is $(2, 1)$.
2. $\dfrac{dy}{dx} = 3x^2 - 4$. At $x = 2$ the gradient is 8.
3. The tangent is $y - 1 = 8(x - 2)$, so $y = 8x - 15$.

### Example 2
The tangent to $y = 6x - x^2$ at a point $P$ is parallel to $y = 2x$. Find its equation, and where it meets the $x$-axis.

1. The gradient must be 2. Since $\dfrac{dy}{dx} = 6 - 2x$, we need $6 - 2x = 2$, so $x = 2$.
2. On the curve, $y = 12 - 4 = 8$. So $P$ is $(2, 8)$.
3. The tangent is $y - 8 = 2(x - 2)$, so $y = 2x + 4$.
4. Put $y = 0$: $2x + 4 = 0$, so $x = -2$. It meets the $x$-axis at $(-2, 0)$.

### Example 3
The line $y = 5x - 7$ is a tangent to $y = ax^2 + bx + 1$ at $x = 2$. Find $a$ and $b$.

1. The heights agree at $x = 2$. The line has height $5 \times 2 - 7 = 3$, so $4a + 2b + 1 = 3$, which gives $2a + b = 1$.
2. The gradients agree at $x = 2$. Since $\dfrac{dy}{dx} = 2ax + b$, we need $4a + b = 5$.
3. Subtract: $2a = 4$, so $a = 2$ and $b = -3$.

## Watch out
- Find the height of the point from $f(x)$, not from $f'(x)$.
- Substitute $x = a$ into the derivative before you write the equation of the line.
- A question may ask for the equation, the point or only the gradient. Read it again before you stop.
