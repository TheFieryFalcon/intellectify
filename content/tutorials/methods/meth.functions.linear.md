---
skill: meth.functions.linear
status: draft
terms:
  - term: gradient
    definition: How steep a line is, that is, how far it goes up for each 1 unit it goes right. A line that falls to the right has a negative gradient.
  - term: y-intercept
    definition: The point where a graph crosses the y-axis, or the y-value there.
  - term: x-intercept
    definition: The point where a graph crosses the x-axis, or the x-value there.
  - term: parallel lines
    definition: Lines with the same gradient that never meet.
  - term: perpendicular lines
    definition: Lines that meet at a right angle.
---
## Key ideas

**Gradient.** The **gradient** of a line says how steep it is: how far the line goes up for each 1 unit it goes right. Take any two points $(x_1, y_1)$ and $(x_2, y_2)$ on the line. The rise between them is $y_2 - y_1$ and the run is $x_2 - x_1$, so the gradient is

$$m = \frac{y_2 - y_1}{x_2 - x_1}.$$

It doesn't matter which two points you choose. A straight line is equally steep everywhere.

- If $m > 0$, the line rises to the right.
- If $m < 0$, it falls to the right.
- If $m = 0$, it is horizontal.
- A vertical line has no gradient, because its run is 0 and you can't divide by 0.

**The equation $y = mx + c$.** Start at the point $(0, c)$ on the $y$-axis. Going $x$ units to the right raises the line by $m$ for each unit, so by $mx$ in total. The height is then

$$y = mx + c.$$

So $m$ is the gradient, and $c$ is the height at which the line crosses the $y$-axis, called the **$y$-intercept**. For example, $y = 2x - 1$ has gradient 2 and crosses the $y$-axis at $(0, -1)$.

```diagram
view: [-2.4, 4, -2.6, 5]
width: 280
axes: { x: x, y: y, ticks: 1 }
alt: "The line y = 2x - 1 through (0, -1) and (2, 3), with a run of 2 and a rise of 4 marked"
points: { A: [0, -1], B: [2, 3], C: [2, -1] }
draw:
  - { type: line, through: [A, B], color: accent }
  - { type: segment, from: A, to: C, dashed: true }
  - { type: segment, from: C, to: B, dashed: true }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: text, at: [1, -1.45], text: '\text{run } 2', pos: c }
  - { type: text, at: [2.9, 1], text: '\text{rise } 4', pos: c }
```

**Intercepts.** On the $y$-axis, $x$ is 0. On the $x$-axis, $y$ is 0. So:

- to find the $y$-intercept, put $x = 0$
- to find the **$x$-intercept**, put $y = 0$ and solve for $x$.

This works for any form of the equation. For $3x + 4y = 24$, putting $x = 0$ gives $y = 6$, and putting $y = 0$ gives $x = 8$.

**Equation from the gradient and a point.** Suppose a line has gradient $m$ and passes through $(x_1, y_1)$. The gradient from that point to any other point $(x, y)$ on the line must also be $m$, so $\dfrac{y - y_1}{x - x_1} = m$. Multiplying out gives

$$y - y_1 = m(x - x_1).$$

If you know two points, find the gradient first and then use either point.

**Horizontal and vertical lines.** Every point on a horizontal line has the same $y$-value, so its equation is $y = k$. Every point on a vertical line has the same $x$-value, so its equation is $x = k$.

**Parallel lines.** **Parallel lines** are equally steep, so they have the same gradient. The line $y = 2x + 5$ is parallel to $y = 2x - 1$.

**Perpendicular lines.** **Perpendicular lines** meet at a right angle. Take a line with gradient $m$. From a point on it, go 1 right and $m$ up. Now turn this step through $90°$ anticlockwise: "1 right and $m$ up" becomes "1 up and $m$ left".

```diagram
view: [-2.6, 2, -0.6, 2.4]
width: 280
alt: "Two lines at right angles from one point. One goes 1 right and m up. The other goes m left and 1 up"
points: { O: [0, 0], P: [1, 1.8], Q: [-1.8, 1], X: [1, 0], Y: [-1.8, 0] }
draw:
  - { type: vector, from: O, to: P, color: accent }
  - { type: vector, from: O, to: Q, color: good }
  - { type: segment, from: O, to: X, dashed: true }
  - { type: segment, from: X, to: P, dashed: true }
  - { type: segment, from: O, to: Y, dashed: true }
  - { type: segment, from: Y, to: Q, dashed: true }
  - { type: angle, at: O, from: P, to: Q, right: true }
  - { type: text, at: [0.5, -0.25], text: '1', pos: c }
  - { type: text, at: [1.25, 0.9], text: 'm', pos: c }
  - { type: text, at: [-0.9, -0.25], text: 'm', pos: c }
  - { type: text, at: [-2.05, 0.5], text: '1', pos: c }
```

The new direction has a rise of 1 and a run of $-m$, so its gradient is $-\dfrac{1}{m}$. So if two perpendicular lines have gradients $m_1$ and $m_2$ (and neither is vertical), then

$$m_1 m_2 = -1, \qquad \text{or} \qquad m_2 = -\frac{1}{m_1}.$$

A line perpendicular to one with gradient $\frac{2}{3}$ has gradient $-\frac{3}{2}$: turn the fraction upside down and change the sign.

**Where two lines meet.** The point where two lines cross is on both of them, so its coordinates satisfy both equations. Solve the equations together. Two lines with different gradients always meet exactly once. Parallel lines never meet, unless they are the same line.

## Method

To find the equation of a line:

1. Find the gradient, from two points or from a parallel or perpendicular line.
2. Substitute the gradient and one point into $y - y_1 = m(x - x_1)$, then rearrange to $y = mx + c$.
3. Check that the points you were given fit the equation.

To read the gradient from an equation such as $3x + 4y = 24$, rearrange it to $y = mx + c$ first: $y = -\frac{3}{4}x + 6$, so the gradient is $-\frac{3}{4}$.

To find where two lines meet, set the two expressions for $y$ equal, or add or subtract multiples of the equations so that one letter disappears.

## Worked examples

### Example 1
Find the equation of the line through $(2, 7)$ and $(5, 1)$.

1. The gradient is $m = \dfrac{1 - 7}{5 - 2} = \dfrac{-6}{3} = -2$.
2. Use the point $(2, 7)$: $y - 7 = -2(x - 2)$.
3. Expand and rearrange: $y = -2x + 11$.
4. Check with $(5, 1)$: $-2 \times 5 + 11 = 1$, as it should be.

### Example 2
Find the equation of the line through $(6, 1)$ that is perpendicular to $3x + y = 10$.

1. Rearrange: $y = -3x + 10$, so the given line has gradient $-3$.
2. The perpendicular gradient is $-\dfrac{1}{-3} = \dfrac{1}{3}$.
3. Use the point: $y - 1 = \dfrac{1}{3}(x - 6)$, which gives $y = \dfrac{1}{3}x - 1$.

### Example 3
Lines $\ell_1$ and $\ell_2$ have equations $y = 2x - 5$ and $x + 2y = 10$. Show that they are perpendicular and find where they meet.

1. The gradient of $\ell_1$ is 2. Rearranging $\ell_2$ gives $y = -\dfrac{1}{2}x + 5$, so its gradient is $-\dfrac{1}{2}$.
2. The product is $2 \times \left(-\dfrac{1}{2}\right) = -1$, so the lines are perpendicular.
3. Substitute $y = 2x - 5$ into $\ell_2$: $x + 2(2x - 5) = 10$, so $5x = 20$ and $x = 4$.
4. Then $y = 2 \times 4 - 5 = 3$. They meet at $(4, 3)$.

## Watch out
- In $3x + 4y = 24$ the gradient isn't 3. Rearrange to $y = mx + c$ before reading it.
- Subtract in the same order on the top and the bottom of the gradient formula.
- The perpendicular gradient needs both changes: turned upside down *and* the opposite sign.
