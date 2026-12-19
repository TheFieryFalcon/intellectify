---
skill: spec.integration.areas
status: draft
terms:
  - term: numerical integration
    definition: Finding the value of a definite integral by calculation on a calculator or computer, without an antiderivative.
---
## Key ideas

**Area between two curves.** Suppose $f(x) \ge g(x)$ for $a \le x \le b$. Cut the region between the graphs into thin vertical strips of width $\delta x$. A strip at $x$ has height $f(x) - g(x)$, the top curve minus the bottom one, so its area is about $\big(f(x) - g(x)\big)\,\delta x$. Adding the strips and letting their width shrink gives
$$\text{Area} = \int_a^b \big(f(x) - g(x)\big)\,dx.$$
This works wherever the curves are, above or below the $x$-axis, because only the difference in height matters.

For example, $y = \sqrt{x}$ and $y = x^2$ meet where $\sqrt{x} = x^2$, at $x = 0$ and $x = 1$. Between them $\sqrt{x}$ is on top, so the area is
$$\begin{aligned}\int_0^1 \left(\sqrt{x} - x^2\right)dx &= \Big[\tfrac{2}{3}x^{3/2} - \tfrac{1}{3}x^3\Big]_0^1 \\ &= \frac{2}{3} - \frac{1}{3} = \frac{1}{3}.\end{aligned}$$

```diagram
view: [-0.3, 1.5, -0.3, 1.45]
width: 240
axes: { ticks: 1 }
alt: "The region between y = square root of x (on top) and y = x squared, from x = 0 to x = 1, shaded"
draw:
  - { type: region, fn: 'sqrt(x)', fn2: 'x^2', from: 0, to: 1 }
  - { type: function, fn: 'sqrt(x)', domain: [0, 1.45] }
  - { type: function, fn: 'x^2', domain: [0, 1.18] }
  - { type: text, at: [1.38, 0.86], text: 'y = \sqrt{x}', pos: c }
  - { type: text, at: [0.88, 1.32], text: 'y = x^2', pos: c }
```

**Curves that cross.** If the curves cross inside the interval, the top curve changes. Find the crossing points, split the interval there, and integrate top minus bottom on each piece. Adding the pieces gives the total area. Integrating $f - g$ across a crossing in one go would subtract one piece from the other.

**Areas against the y-axis.** Some regions are easier to cut into horizontal strips. If a region lies between the curves $x = p(y)$ on the right and $x = q(y)$ on the left, for $c \le y \le d$, a strip at height $y$ has length $p(y) - q(y)$ and thickness $\delta y$. So
$$\text{Area} = \int_c^d \big(p(y) - q(y)\big)\,dy.$$
Right minus left plays the part of top minus bottom.

This helps when the curve is given as $x$ in terms of $y$, or when the region's left and right edges stay the same curves all the way up while its top and bottom change. For example, the region between $x = y^2$ and the line $x = 4$ runs from $y = -2$ to $y = 2$, and
$$\int_{-2}^{2} \left(4 - y^2\right)dy = 16 - \frac{16}{3} = \frac{32}{3}.$$

It also helps with an [inverse function](/specialist/learn/spec.functions.inverses). The curve $y = \ln x$ is the curve $x = e^y$, so an area measured against the $y$-axis needs $\displaystyle\int e^y\,dy$ instead of an antiderivative of $\ln x$. For example, the region between $y = \ln x$ and the $y$-axis, from $y = 0$ to $y = 2$, has right edge $x = e^y$ and left edge $x = 0$, so its area is $\displaystyle\int_0^2 e^y\,dy = e^2 - 1$.

**Numerical integration.** Many integrals have no antiderivative you can write down, such as $\displaystyle\int_0^1 e^{-x^2}\,dx$. A definite integral is still a number: the area. **Numerical integration** finds it by calculation on a CAS calculator, which in effect adds up very thin strips. Enter the definite integral and give the answer to the accuracy asked for, usually 2 decimal places. A calculator also finds crossing points that can't be solved exactly.

## Method

1. Sketch the curves and find where they meet (exactly, or with a calculator).
2. Decide on vertical strips (integrate in $x$) or horizontal strips (integrate in $y$): pick the one where the two bounding curves don't change.
3. On each piece, integrate top minus bottom, or right minus left.
4. Add the pieces.

## Worked examples

### Example 1
Find the area enclosed by $y = x$ and $y = x^2 - 2x$.

1. They meet where $x^2 - 2x = x$, so $x(x - 3) = 0$: $x = 0$ and $x = 3$.
2. At $x = 1$, the line is at $1$ and the parabola at $-1$, so the line is on top.
3. $$\begin{aligned} \int_0^3 \big(x - (x^2 - 2x)\big)\,dx &= \int_0^3 (3x - x^2)\,dx \\ &= \frac{27}{2} - 9 = \frac{9}{2}. \end{aligned}$$

### Example 2
Find the total area between $y = x^3 - x$ and the $x$-axis for $-1 \le x \le 2$.

1. $x^3 - x = x(x - 1)(x + 1)$ is zero at $x = -1, 0, 1$. It is positive on $(-1, 0)$, negative on $(0, 1)$ and positive on $(1, 2]$.
2. An antiderivative is $F(x) = \dfrac{x^4}{4} - \dfrac{x^2}{2}$, with $F(-1) = F(1) = -\tfrac{1}{4}$, $F(0) = 0$ and $F(2) = 2$.
3. On $[-1, 0]$ the integral is $F(0) - F(-1) = \tfrac{1}{4}$. On $[0, 1]$ it is $F(1) - F(0) = -\tfrac{1}{4}$, negative because the curve is below the axis, so that area is $\tfrac{1}{4}$. On $[1, 2]$ it is $F(2) - F(1) = \tfrac{9}{4}$.
4. Total: $\tfrac{1}{4} + \tfrac{1}{4} + \tfrac{9}{4} = \tfrac{11}{4}$.

### Example 3
Find the area enclosed by $x = y^2$ and $x = 2 - y^2$.

1. The curves meet where $y^2 = 2 - y^2$: $y = \pm 1$.
2. Use horizontal strips. At $y = 0$ the curves are at $x = 0$ and $x = 2$, so $x = 2 - y^2$ is on the right.

```diagram
view: [-1.3, 3.3, -1.5, 1.5]
width: 240
axes: { ticks: [1, 4] }
alt: "The region between x = y squared (left) and x = 2 - y squared (right), from y = -1 to y = 1, with one horizontal strip at y = 0.5"
draw:
  - { type: parametric, x: 't^2', y: 't', t: [-1.3, 1.3] }
  - { type: parametric, x: '2 - t^2', y: 't', t: [-1.3, 1.3] }
  - { type: polygon, points: [[0.25, 0.45], [1.75, 0.45], [1.75, 0.55], [0.25, 0.55]], fill: true, color: muted }
  - { type: text, at: [1.78, 1.3], text: 'x = y^2', pos: e }
  - { type: text, at: [-0.12, -1.25], text: 'x = 2 - y^2', pos: w }
```

3. $$\int_{-1}^{1} \big((2 - y^2) - y^2\big)\,dy = \Big[2y - \tfrac{2}{3}y^3\Big]_{-1}^{1} = \frac{8}{3}.$$

## Watch out
- Split at every crossing point; never let a negative piece cancel a positive one.
- In $y$, the limits are $y$-values and the integrand is right minus left.
- Round only at the end, to the accuracy asked for.
