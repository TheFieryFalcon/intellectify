---
skill: meth.functions.quadratic-graphs
status: draft
terms:
  - term: quadratic
    definition: An expression or relationship of the form ax² + bx + c, where a isn't 0. The highest power of x is 2.
  - term: parabola
    definition: The U-shaped graph of a quadratic, either upright or upside down.
  - term: turning point
    definition: The point where a graph changes from falling to rising, or from rising to falling.
  - term: axis of symmetry
    definition: The line that divides a graph into two mirror images. For a parabola y = ax² + bx + c it is a vertical line through the turning point.
---
## Key ideas

**Quadratic relationships.** A **quadratic** is an expression of the form $ax^2 + bx + c$, where $a \ne 0$. Quadratics appear when two changing lengths are multiplied. For example, a rectangle with a perimeter of 20 m and a width of $x$ m has length $10 - x$, so its area is $x(10 - x) = 10x - x^2$.

You can spot a quadratic in a table with equally spaced $x$-values. For $y = x^2$:

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $y$ | 0 | 1 | 4 | 9 | 16 |

The steps between the $y$-values are 1, 3, 5, 7. They aren't equal, so this isn't a straight line. But the steps go up by the same amount, 2, each time. Every quadratic has this property: its **second differences** (the changes in the steps) are constant. To see why, let $y = ax^2 + bx + c$ and go from $x$ to $x + 1$. The step is

$$a(x + 1)^2 + b(x + 1) + c - (ax^2 + bx + c) = 2ax + a + b.$$

When $x$ goes up by 1, this step goes up by $2a$. So the second differences all equal $2a$.

**The basic parabola.** The graph of $y = x^2$ is a **parabola**. It has a lowest point at $(0, 0)$, where it stops falling and starts to rise. This is its **turning point**. Since $(-x)^2 = x^2$, the left side is a mirror image of the right side, and the mirror line $x = 0$ is the **axis of symmetry**.

**Turning point form: $y = a(x - b)^2 + c$.** A square is never negative, so $(x - b)^2$ is smallest when $x = b$, where it is 0. At that point $y = c$. So the turning point is $(b, c)$ and the axis of symmetry is $x = b$.

- If $a > 0$, everything added to $c$ is positive or 0, so $c$ is the **minimum** value of $y$. The parabola opens upward.
- If $a < 0$, $c$ is the **maximum** value and the parabola opens downward.
- The larger the size of $a$, the narrower the parabola. Going 1 unit sideways from the turning point changes $y$ by $a$, and going 2 units changes it by $4a$.

```diagram
view: [-1.6, 5.6, -4, 5.4]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The parabola y = (x - 2)^2 - 3 with turning point (2, -3) and its axis of symmetry x = 2 dashed"
points: { T: [2, -3] }
draw:
  - { type: function, fn: '(x-2)^2 - 3', color: accent }
  - { type: line, x: 2, dashed: true, color: muted }
  - { type: point, at: T, label: '(2, -3)', pos: se }
```

This is $y = (x - 2)^2 - 3$. Watch the sign: the bracket is $x - b$, so $(x - 2)^2$ gives $b = 2$, and $(x + 2)^2$ would give $b = -2$.

**Factored form: $y = a(x - p)(x - q)$.** A product is 0 when one of its factors is 0. So $y = 0$ when $x = p$ or $x = q$, and these are the $x$-intercepts. The parabola is symmetrical, so its axis is halfway between them:

$$x = \frac{p + q}{2}.$$

Substitute this $x$-value to find the height of the turning point. If the two factors are the same, as in $y = a(x - p)^2$, the parabola just touches the $x$-axis at its turning point.

**General form: $y = ax^2 + bx + c$.** Putting $x = 0$ gives $y = c$, so $c$ is the $y$-intercept.

To find the axis of symmetry, look for two points at the same height. The $y$-intercept has height $c$. The graph is at that height again when

$$ax^2 + bx + c = c, \qquad \text{so} \qquad x(ax + b) = 0, \qquad \text{so} \qquad x = 0 \text{ or } x = -\frac{b}{a}.$$

The axis is halfway between these two points:

$$x = -\frac{b}{2a}.$$

For $y = 2x^2 - 12x + 7$, the axis is $x = -\dfrac{-12}{4} = 3$. The turning point has $y = 2 \times 9 - 36 + 7 = -11$, so it is $(3, -11)$.

**All three forms describe the same curve.** Each shows different features, and in all of them $a$ is the same number.

| Form | Shows at once |
|---|---|
| $y = a(x - b)^2 + c$ | turning point $(b, c)$ |
| $y = a(x - p)(x - q)$ | $x$-intercepts $p$ and $q$ |
| $y = ax^2 + bx + c$ | $y$-intercept $c$ |

A parabola that doesn't reach the $x$-axis has no factored form, because it has no $x$-intercepts.

## Method

To sketch a parabola:

1. Decide whether it opens upward ($a > 0$) or downward ($a < 0$).
2. Find the turning point.
3. Find the $y$-intercept (put $x = 0$), and the $x$-intercepts if there are any.
4. Draw a smooth curve that is symmetrical about the axis, and label these points.

To find the equation from given features, choose the form that uses them:

1. Turning point known: start with $y = a(x - b)^2 + c$.
2. Both $x$-intercepts known: start with $y = a(x - p)(x - q)$.
3. Otherwise, start with $y = ax^2 + bx + c$ and substitute three points.
4. Substitute one more point to find $a$. Don't assume that $a = 1$.

## Worked examples

### Example 1
State the turning point of $y = -2(x + 1)^2 + 8$, say whether it is a maximum or a minimum, and find the $y$-intercept.

1. Write the bracket as $x - (-1)$. The turning point is $(-1, 8)$.
2. Here $a = -2$, which is negative, so the parabola opens downward and the turning point is a maximum.
3. At $x = 0$, $y = -2 \times 1 + 8 = 6$, so the $y$-intercept is 6.

### Example 2
Find the turning point of $y = (x - 1)(x - 7)$.

1. The $x$-intercepts are 1 and 7.
2. The axis is halfway between them: $x = \dfrac{1 + 7}{2} = 4$.
3. At $x = 4$, $y = 3 \times (-3) = -9$. The turning point is $(4, -9)$.

### Example 3
A parabola has $x$-intercepts $-2$ and $4$, and passes through $(1, 18)$. Find its equation in general form and its greatest height.

1. The intercepts are known, so use factored form: $y = a(x + 2)(x - 4)$.
2. Substitute $(1, 18)$: $18 = a \times 3 \times (-3)$, so $a = -2$.
3. Expand: $y = -2(x^2 - 2x - 8) = -2x^2 + 4x + 16$.
4. The axis is $x = \dfrac{-2 + 4}{2} = 1$, so the turning point is $(1, 18)$ itself. Since $a$ is negative, the greatest height is 18.

## Watch out
- $y = (x + 3)^2$ has its turning point at $x = -3$, not $x = 3$.
- $y = x^2 - 4$ and $y = -x^2 + 4$ have the same $x$-intercepts. The intercepts alone don't fix the equation.
- $x = -\frac{b}{2a}$ gives only the $x$-value of the turning point. Substitute it to find $y$.
