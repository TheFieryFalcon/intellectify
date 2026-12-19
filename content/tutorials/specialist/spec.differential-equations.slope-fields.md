---
skill: spec.differential-equations.slope-fields
status: draft
terms:
  - term: differential equation
    definition: An equation that involves a derivative, such as dy/dx = x − y.
  - term: slope field
    definition: A grid of short segments, each with the gradient a differential equation gives at that point.
  - term: solution curve
    definition: The graph of a function that satisfies a differential equation.
  - term: constant solution
    definition: A solution of a differential equation that never changes; its graph is a horizontal line.
---
## Key ideas

**Differential equations.** A **differential equation** is an equation that involves a derivative. A first-order one gives the gradient $\dfrac{dy}{dx}$ in terms of $x$ and $y$, for example
$$\frac{dy}{dx} = x - y.$$
A **solution curve** is the graph of a function $y(x)$ that satisfies the equation: at every point on it, its gradient is the value the equation gives there.

**The slope field.** The equation tells us the gradient at every point $(x, y)$, even before we know any solutions. At $(1, 0)$, $x - y = 1$, so any solution curve through $(1, 0)$ has gradient 1 there. At $(0, 1)$ the gradient is $-1$, and at $(2, 2)$ it is $0$.

Draw a short segment with that gradient at each point of a grid. The result is the **slope field**. A solution curve runs along the segments, like a stream following the current. Below is the slope field of $\dfrac{dy}{dx} = x - y$, with the solution curve through $(0, 1)$.

```diagram
view: [-3.2, 3.2, -3.2, 3.2]
width: 280
axes: { ticks: 1 }
alt: "Slope field of dy/dx = x - y on a grid from -3 to 3, with the solution curve through (0, 1), which dips to a minimum and then runs alongside the line y = x - 1"
draw:
  - { type: slopefield, dydx: 'x - y', step: 0.5 }
  - { type: function, fn: 'x - 1 + 2e^(-x)', domain: [-0.75, 3.2] }
  - { type: point, at: [0, 1] }
```

**Reading a field.** Along any line $y = x - k$, the gradient is $x - y = x - (x - k) = k$, a constant, so all the segments on that line are parallel. On the line $y = x$ itself they are horizontal: any solution curve crossing it has a stationary point there. Above $y = x$ the gradient is negative, so solution curves fall; below it they rise.

**Equations in x alone.** If $\dfrac{dy}{dx} = f(x)$, the gradient depends only on $x$. Every segment in a vertical column is the same, so solution curves are vertical translations of each other: $y = F(x) + c$, where $F$ is an antiderivative of $f$.

**Equations in y alone.** If $\dfrac{dy}{dx} = g(y)$, every segment in a horizontal row is the same. Where $g(c) = 0$, the whole row is horizontal, and the line $y = c$ is itself a solution curve, a **constant solution**. For example, $\dfrac{dy}{dx} = y(2 - y)$ has constant solutions $y = 0$ and $y = 2$.

**One solution through each point.** For the equations in this course, exactly one solution curve passes through each point. So two solution curves never cross, and a solution curve that starts between two constant solutions stays between them.

**Long-term behavior.** For $\dfrac{dy}{dx} = y(2 - y)$: between $y = 0$ and $y = 2$, $g(y) > 0$, so solutions rise; they can't cross $y = 2$, so they level off toward it. Above $y = 2$, $g(y) < 0$, so solutions fall toward $y = 2$. So every solution that starts above $0$ approaches $2$ as $x$ grows.

```diagram
view: [-0.5, 4.2, -1.2, 3.4]
width: 280
axes: { ticks: 1 }
alt: "Slope field of dy/dx = y(2 - y), with the constant solutions y = 0 and y = 2 dashed, and two solution curves approaching y = 2, one rising from below and one falling from above"
draw:
  - { type: slopefield, dydx: 'y(2 - y)', step: 0.5 }
  - { type: line, y: 2, dashed: true, color: muted }
  - { type: line, y: 0, dashed: true, color: muted }
  - { type: function, fn: '2/(1 + 7e^(-2x))', domain: [0, 4.2] }
  - { type: function, fn: '2/(1 - 0.4e^(-2x))', domain: [0, 4.2] }
```

## Method

To sketch a solution curve from a slope field:
1. Start at the given point.
2. Move a little in the direction of the segments, then follow the nearby segments, never crossing another solution curve.
3. Mark where the gradient is 0 (stationary points) and any constant solutions it approaches.

To match an equation to a field, test a few points: compute the gradient there and compare with the segments.

## Worked examples

### Example 1
For $\dfrac{dy}{dx} = xy$, find the gradient of the solution curves at $(2, -1)$ and at $(-1, 3)$, and say where the segments are horizontal.

1. At $(2, -1)$: $\dfrac{dy}{dx} = 2 \times (-1) = -2$.
2. At $(-1, 3)$: $\dfrac{dy}{dx} = -1 \times 3 = -3$.
3. The gradient is 0 where $xy = 0$: along both axes.

### Example 2
A slope field has horizontal segments all along the lines $y = 1$ and $y = -1$, and segments in each row parallel. Its segments slope upward for $-1 < y < 1$ and downward elsewhere. Which is its equation: $\dfrac{dy}{dx} = 1 - y^2$ or $\dfrac{dy}{dx} = y^2 - 1$?

1. Parallel segments in each row mean $\dfrac{dy}{dx}$ depends on $y$ alone, and both options do.
2. Test $y = 0$, where the segments slope up: $1 - 0 = 1 > 0$, but $0 - 1 < 0$.
3. So the equation is $\dfrac{dy}{dx} = 1 - y^2$.

### Example 3
$\dfrac{dy}{dx} = y(3 - y)$ and $y = 1$ when $x = 0$. Describe the solution as $x$ increases.

1. The constant solutions are $y = 0$ and $y = 3$.
2. At $y = 1$, $\dfrac{dy}{dx} = 2 > 0$, so the solution rises. It stays between $0$ and $3$, where the gradient is positive.
3. So it increases, leveling off toward $y = 3$.

## Watch out
- A segment shows a gradient, not a direction of time: read the gradient from the equation at that point.
- Solution curves never cross each other or a constant solution.
- In a field for $\dfrac{dy}{dx} = g(y)$, constant solutions come from $g(y) = 0$, not $y = 0$.
