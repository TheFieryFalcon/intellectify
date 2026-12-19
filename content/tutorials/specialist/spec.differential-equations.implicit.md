---
skill: spec.differential-equations.implicit
status: draft
terms:
  - term: implicit differentiation
    definition: Differentiating both sides of an equation in x and y with respect to x, treating y as a function of x.
---
## Key ideas

**Curves given by an equation.** The circle $x^2 + y^2 = 25$ is a curve, but it isn't written as $y = f(x)$. Solving for $y$ gives two functions, $y = \sqrt{25 - x^2}$ for the top half and $y = -\sqrt{25 - x^2}$ for the bottom. For many curves, such as $x^3 + y^3 = 9$, solving for $y$ is awkward or impossible. We still want the gradient at each point.

**Differentiating both sides.** Near any point where the curve has a gradient, $y$ behaves like a function of $x$, even if we can't write the formula. So differentiate both sides of the equation with respect to $x$, treating $y$ as a function of $x$. This is **implicit differentiation**.

The key step is the chain rule. $y^2$ is the square of a function of $x$, just as $(3x + 1)^2$ is: differentiate the outside (the square), then multiply by the derivative of the inside. For $(3x + 1)^2$ that gives $2(3x + 1) \times 3$; for $y^2$ it gives
$$\frac{d}{dx}\left(y^2\right) = 2y\frac{dy}{dx}.$$
Every term with $y$ in it picks up a factor $\dfrac{dy}{dx}$. Terms in $x$ alone are differentiated as usual.

For the circle: differentiating $x^2 + y^2 = 25$ gives
$$2x + 2y\frac{dy}{dx} = 0, \quad\text{so}\quad \frac{dy}{dx} = -\frac{x}{y}.$$
At $(3, 4)$ the gradient is $-\dfrac{3}{4}$. This agrees with geometry: the radius to $(3, 4)$ has gradient $\dfrac{4}{3}$, and a tangent to a circle is perpendicular to the radius.

```diagram
view: [-6.5, 7, -6, 6.5]
width: 260
axes: { ticks: [2, 4] }
alt: "The circle x squared plus y squared equals 25, with the radius to (3, 4) and the tangent there, which is perpendicular to the radius"
draw:
  - { type: circle, center: [0, 0], radius: 5 }
  - { type: segment, from: [0, 0], to: [3, 4], color: muted }
  - { type: line, through: [[3, 4], [7, 1]], color: accent }
  - { type: angle, at: [3, 4], from: [0, 0], to: [7, 1], right: true }
  - { type: point, at: [3, 4], label: '(3, 4)', pos: ne }
```

**Products and other functions of y.** Use the product rule on a product of $x$ and $y$:
$$\frac{d}{dx}(xy) = 1\cdot y + x\frac{dy}{dx}.$$
The chain rule handles any function of $y$: $\dfrac{d}{dx}e^y = e^y\dfrac{dy}{dx}$ and $\dfrac{d}{dx}\sin y = \cos y\dfrac{dy}{dx}$. After differentiating, collect the terms containing $\dfrac{dy}{dx}$ on one side and factor it out.

For example, differentiating $xy + y^2 = 6$ term by term gives
$$y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0.$$
Move $y$ to the other side and factor out $\dfrac{dy}{dx}$: $(x + 2y)\dfrac{dy}{dx} = -y$, so $\dfrac{dy}{dx} = -\dfrac{y}{x + 2y}$.

**Tangents and normals.** The answer for $\dfrac{dy}{dx}$ usually contains both $x$ and $y$, so substitute both coordinates of the point. The tangent at $(a, b)$ with gradient $m$ is $y - b = m(x - a)$. The normal is the line through the same point perpendicular to the tangent, with gradient $-\dfrac{1}{m}$.

**Horizontal and vertical tangents.** Write $\dfrac{dy}{dx}$ as a single fraction.
- The tangent is horizontal where the numerator is 0 (and the denominator isn't).
- It is vertical where the denominator is 0 (and the numerator isn't).

Each condition is one equation; solve it together with the curve's equation to find the points.

## Method

1. Differentiate every term with respect to $x$. Each term containing $y$ gets a factor $\dfrac{dy}{dx}$; use the product rule on products such as $xy$.
2. Collect the $\dfrac{dy}{dx}$ terms on one side, factor, and divide.
3. For a gradient at a point, substitute both coordinates.
4. For horizontal or vertical tangents, set the numerator or denominator to 0 and solve with the curve's equation.

## Worked examples

### Example 1
Find the gradient of $x^3 + y^3 = 9$ at $(1, 2)$.

1. Differentiate: $3x^2 + 3y^2\dfrac{dy}{dx} = 0$.
2. Collect: $3y^2\dfrac{dy}{dx} = -3x^2$, so $\dfrac{dy}{dx} = -\dfrac{x^2}{y^2}$.
3. At $(1, 2)$: $\dfrac{dy}{dx} = -\dfrac{1}{4}$.

### Example 2
Find the equation of the tangent to $x^2 + xy + y^2 = 7$ at $(1, 2)$.

1. Differentiate, with the product rule on $xy$: $2x + y + x\dfrac{dy}{dx} + 2y\dfrac{dy}{dx} = 0$.
2. Collect: $(x + 2y)\dfrac{dy}{dx} = -(2x + y)$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y}$, which is $-\dfrac{4}{5}$ at $(1, 2)$.
3. Tangent: $y - 2 = -\dfrac{4}{5}(x - 1)$, that is $y = -\dfrac{4}{5}x + \dfrac{14}{5}$.

### Example 3
Find the points on $x^2 - xy + y^2 = 3$ where the tangent is horizontal.

1. Differentiate: $2x - y - x\dfrac{dy}{dx} + 2y\dfrac{dy}{dx} = 0$. Collect: $(2y - x)\dfrac{dy}{dx} = y - 2x$, so $\dfrac{dy}{dx} = \dfrac{y - 2x}{2y - x}$.
2. Horizontal where $y - 2x = 0$, so $y = 2x$.
3. Substitute into the curve: $x^2 - 2x^2 + 4x^2 = 3$, so $x^2 = 1$.
4. The points are $(1, 2)$ and $(-1, -2)$. At both, the denominator $2y - x \ne 0$.

## Watch out
- Every $y$ term needs its $\dfrac{dy}{dx}$: $\dfrac{d}{dx}(y^3) = 3y^2\dfrac{dy}{dx}$, not $3y^2$.
- $xy$ is a product: its derivative is $y + x\dfrac{dy}{dx}$.
- A point found from a gradient condition must also satisfy the curve's equation.
