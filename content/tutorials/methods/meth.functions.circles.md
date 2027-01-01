---
skill: meth.functions.circles
status: draft
terms:
  - term: radius
    definition: The distance from the center of a circle to any point on it.
  - term: sideways parabola
    definition: A parabola that opens to the right or left, such as the graph of y² = x.
---
## Key ideas

**A circle centered at the origin.** A circle is all the points at a fixed distance, the **radius** $r$, from its center. Take a point $(x, y)$ on a circle with center $(0, 0)$. The point is $x$ across and $y$ up from the center, so Pythagoras gives

$$x^2 + y^2 = r^2.$$

Every point on the circle satisfies this equation, and no other point does. For example, $x^2 + y^2 = 25$ is the circle with center $(0, 0)$ and radius 5. The point $(3, 4)$ is on it, because $9 + 16 = 25$. The point $(1, 4)$ is inside it, because $1 + 16 = 17$ is less than 25.

**A circle with any center.** Now let the center be $(a, b)$. The point $(x, y)$ is $x - a$ across and $y - b$ up from the center. Pythagoras gives

$$(x - a)^2 + (y - b)^2 = r^2.$$

```diagram
view: [-1, 7, -1, 6]
width: 300
axes: { x: x, y: y }
alt: "A circle with center (a, b). A right-angled triangle has the radius as its hypotenuse, with sides x minus a across and y minus b up"
points: { C: [3, 2.5], P: [4.6, 4.633], F: [4.6, 2.5] }
draw:
  - { type: circle, center: C, radius: 2.6667 }
  - { type: segment, from: C, to: P, label: r }
  - { type: segment, from: C, to: F, dashed: true }
  - { type: segment, from: F, to: P, dashed: true }
  - { type: angle, at: F, from: C, to: P, right: true, radius: 9 }
  - { type: point, at: C, label: '(a, b)', pos: sw }
  - { type: point, at: P, label: '(x, y)', pos: ne }
```

This is the same circle, moved $a$ units right and $b$ units up. To read a center from an equation, reverse the signs in the brackets. The circle $(x - 2)^2 + (y + 3)^2 = 16$ has center $(2, -3)$, because $y + 3$ is $y - (-3)$. Its radius is $\sqrt{16} = 4$.

**Finding the center after expanding.** Expanding $(x - 2)^2 + (y + 3)^2 = 16$ gives

$$x^2 + y^2 - 4x + 6y - 3 = 0.$$

The center is no longer visible. To get it back, [complete the square](/methods/learn/meth.functions.quadratic-equations) twice, once for the $x$ terms and once for the $y$ terms:

$$\begin{aligned} (x^2 - 4x) + (y^2 + 6y) - 3 &= 0 \\ (x - 2)^2 - 4 + (y + 3)^2 - 9 - 3 &= 0 \\ (x - 2)^2 + (y + 3)^2 &= 16. \end{aligned}$$

The number on the right must be positive for this to be a circle. If it is 0, only the center satisfies the equation. If it is negative, no point does, because a sum of squares is never negative.

**Circles and functions.** Most vertical lines through a circle meet it twice. So one value of $x$ usually has two values of $y$. Solving $x^2 + y^2 = r^2$ for $y$ gives both:

$$y = \sqrt{r^2 - x^2} \quad \text{(the top half)}, \qquad y = -\sqrt{r^2 - x^2} \quad \text{(the bottom half)}.$$

**The graph of $y^2 = x$.** Swap $x$ and $y$ in $y = x^2$ and you get $x = y^2$. Swapping the coordinates of every point turns the parabola on its side. This **sideways parabola** has its tip at the origin and opens to the right.

```diagram
view: [-1, 7, -3, 3]
width: 320
axes: { x: x, y: y, ticks: 1 }
alt: "The graph of y squared equals x: a parabola on its side with its tip at the origin, passing through (4, 2) and (4, -2)"
points: { A: [4, 2], B: [4, -2] }
draw:
  - { type: parametric, x: 't^2', y: t, t: [-2.6, 2.6], color: accent }
  - { type: point, at: A, label: '(4, 2)', pos: n }
  - { type: point, at: B, label: '(4, -2)', pos: s }
```

- It exists only for $x \ge 0$, because $y^2$ is never negative.
- It is symmetrical about the $x$-axis: if $(x, y)$ is on it, so is $(x, -y)$.
- For each positive $x$ there are two values of $y$, $\sqrt{x}$ and $-\sqrt{x}$. The top half is the graph of $y = \sqrt{x}$. The bottom half is the graph of $y = -\sqrt{x}$.

## Method

To find the center and radius of a circle from its expanded equation:

1. Group the $x$ terms and the $y$ terms.
2. Complete the square for each group.
3. Move every number to the right side.
4. Read the center by reversing the signs. Take the square root of the right side for the radius.

To find the equation of a circle, you need its center and its radius. The distance between two points $(x_1, y_1)$ and $(x_2, y_2)$ is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, and the point halfway between them is $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$.

To find where a line meets a circle, substitute the line into the equation of the circle. This gives a quadratic. Its discriminant tells you whether there are two meeting points, one (the line touches the circle) or none.

## Worked examples

### Example 1
Find the center and radius of the circle $x^2 + y^2 + 8x - 2y + 8 = 0$.

1. Group the terms: $(x^2 + 8x) + (y^2 - 2y) + 8 = 0$.
2. Complete each square: $(x + 4)^2 - 16 + (y - 1)^2 - 1 + 8 = 0$.
3. Move the numbers: $(x + 4)^2 + (y - 1)^2 = 9$.
4. The center is $(-4, 1)$ and the radius is 3.

### Example 2
A circle has center $(2, -1)$ and passes through $(5, 1)$. Find its equation.

1. The square of the radius is the squared distance between the points: $r^2 = (5 - 2)^2 + (1 + 1)^2 = 9 + 4 = 13$.
2. The equation is $(x - 2)^2 + (y + 1)^2 = 13$.

### Example 3
Find the points where the line $y = x + 1$ meets the circle $x^2 + y^2 = 13$.

1. Substitute the line into the circle: $x^2 + (x + 1)^2 = 13$.
2. Expand and collect terms: $2x^2 + 2x - 12 = 0$, so $x^2 + x - 6 = 0$.
3. Factorize: $(x + 3)(x - 2) = 0$, so $x = -3$ or $x = 2$.
4. Use the line for $y$. The points are $(-3, -2)$ and $(2, 3)$.

## Watch out
- The right side is $r^2$, not $r$. The radius of $x^2 + y^2 = 10$ is $\sqrt{10}$.
- When you complete the square, take away the extra number: $x^2 - 4x = (x - 2)^2 - 4$.
- $y^2 = x$ and $y = \sqrt{x}$ are different graphs. The second is only the top half of the first.
