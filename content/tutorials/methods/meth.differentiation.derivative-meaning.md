---
skill: meth.differentiation.derivative-meaning
status: draft
terms:
  - term: instantaneous rate of change
    definition: How fast a quantity is changing at one moment. It is the value of the derivative there.
  - term: tangent to a curve
    definition: The straight line through a point of a curve that has the same gradient as the curve at that point.
  - term: gradient function
    definition: Another name for the derivative f′, the function that gives the gradient of f at each x.
---
## Key ideas

**A rate at one moment.** A car's average speed over an hour and the reading on its speedometer are different things. The [average rate of change](/methods/learn/meth.differentiation.rates-of-change) describes a whole interval. The speedometer describes one moment.

To get from one to the other, take the average rate over a shorter and shorter interval starting at $x$. The limit is the derivative. So the **instantaneous rate of change** of $f$ at $x$ is
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}.$$

Suppose $V(t)$ is the number of liters in a tank after $t$ minutes, and $V'(5) = -3$. This means that at the moment when $t = 5$, the volume is changing at $-3$ liters per minute. The minus sign says that it is falling, so water is leaving at 3 liters per minute.

- The units of $f'$ are the units of $f$ per unit of $x$.
- $f'(x) > 0$ means that $f$ is increasing at that moment, and $f'(x) < 0$ means that it is decreasing.
- $V(5)$ and $V'(5)$ answer different questions: how much there is, and how fast it is changing.

**The gradient of a tangent.** On a graph, the average rate is the gradient of a chord. As $h \to 0$, the second point slides along the curve toward the first, and the chord turns toward one particular line. This line is the **tangent to a curve** at that point. So
$$f'(a) = \text{gradient of the tangent to } y = f(x) \text{ at } x = a.$$

Close to the point, the curve and its tangent are almost the same, so we also call $f'(a)$ the gradient of the *curve* at that point.

```diagram
view: [-0.7, 5.6, -1.2, 5.6]
width: 280
axes: { x: x, y: y, ticks: 1 }
grid: true
alt: "A curve and its tangent at (2, 3). The tangent also passes through (0, 1) and (4, 5)"
points: { P: [2, 3], A: [0, 1], B: [4, 5] }
draw:
  - { type: function, fn: '4 - (x - 4)^2/4 - (x - 2)^2/4', color: accent, domain: [-0.7, 5.6] }
  - { type: line, slope: 1, intercept: 1, color: good }
  - { type: point, at: P }
```

To read an instantaneous rate from a graph, draw the tangent and find *its* gradient, using two points on the line that are far apart and easy to read. Here the tangent at $x = 2$ goes through $(0, 1)$ and $(4, 5)$, so $f'(2) = \dfrac{5 - 1}{4 - 0} = 1$. Those two points don't need to be on the curve.

**Constant and variable rates.** A straight line has the same gradient everywhere, so its rate of change is constant. On a curve the gradient differs from point to point, so the rate is variable. If a graph is getting steeper as it rises, the quantity is increasing at an increasing rate. If it is rising but flattening out, the quantity is increasing at a decreasing rate.

**The derivative as a function.** At each $x$, the graph has a gradient. So $f'$ is itself a function, sometimes called the **gradient function**. Its *height* at $x$ is the *gradient* of $f$ at $x$. To sketch $y = f'(x)$ from the graph of $f$, move from left to right and look only at the gradient:

| On the graph of $f$ | On the graph of $f'$ |
|---|---|
| going up | above the $x$-axis |
| flat for a moment, as at a turning point | on the $x$-axis |
| going down | below the $x$-axis |
| steeper | further from the $x$-axis |
| straight | horizontal |

In the diagram, $f$ is the solid curve and $f'$ is dashed. The curve $f$ has turning points at $x = -1$ and $x = 1$, and these are exactly where $f'$ crosses the $x$-axis. Between them $f$ falls, so $f'$ is negative.

```diagram
view: [-2.8, 2.8, -3.6, 4.4]
width: 280
axes: { x: x, y: y, ticks: 1 }
alt: "A cubic f with turning points at x = −1 and x = 1, and its gradient function, a parabola that crosses the x-axis at −1 and 1"
draw:
  - { type: function, fn: 'x^3 - 3x', color: accent, label: 'f', labelAt: 1.9 }
  - { type: function, fn: '3x^2 - 3', color: good, dashed: true, label: "f'", labelAt: -1.4 }
```

The height of $f$ makes no difference to $f'$. Moving the whole graph of $f$ up by 10 leaves every gradient the same, so it has the same gradient function.

## Method

1. **Interpreting $f'(a) = m$:** say "when $x = a$, the quantity is increasing (or decreasing) at a rate of $m$", with units and the meaning of the variables.
2. **Reading a rate from a graph:** draw or find the tangent, choose two points on it, and work out rise over run. Check the scales on both axes.
3. **Sketching $f'$ from $f$:** mark the $x$-values where $f$ is flat. These are the zeros of $f'$. Then decide the sign of $f'$ in each section between them, and where $f$ is steepest.
4. **Reading $f$ from $f'$:** $f$ increases where $f'$ is above the $x$-axis and decreases where it is below.

## Worked examples

### Example 1
The temperature of an oven $t$ minutes after it is turned on is $T(t)$°C. Explain what $T(8) = 150$ and $T'(8) = 6$ mean.

1. $T(8) = 150$ means that after 8 minutes the temperature is 150°C.
2. $T'(8) = 6$ means that at that moment the temperature is rising at 6°C per minute.

### Example 2
The tangent to $y = f(x)$ at the point where $x = 3$ passes through $(1, 9)$ and $(5, 1)$. Find $f(3)$ and $f'(3)$.

1. The gradient of the tangent is $\dfrac{1 - 9}{5 - 1} = -2$, so $f'(3) = -2$.
2. The tangent touches the curve at $x = 3$, so $f(3)$ is the height of the tangent there.
3. From $(1, 9)$, moving 2 to the right changes the height by $2 \times (-2) = -4$. So $f(3) = 5$.

### Example 3
A function $f$ increases for $x < -2$, decreases for $-2 < x < 1$ and increases for $x > 1$. Its turning points are at $x = -2$ and $x = 1$. Describe the graph of $y = f'(x)$.

1. $f$ is flat at its turning points, so $f'(-2) = 0$ and $f'(1) = 0$. The graph of $f'$ meets the $x$-axis at $-2$ and 1.
2. $f$ is increasing for $x < -2$ and for $x > 1$, so $f'$ is above the axis there.
3. $f$ is decreasing between them, so $f'$ is below the axis for $-2 < x < 1$. If $f$ is a cubic, $f'$ is a parabola that opens upward.

## Watch out
- A high point on the graph of $f$ doesn't mean a large $f'$. The height of $f'$ comes from the steepness of $f$.
- Use two points on the *tangent*, not two points on the curve.
- A rate of $-3$ means decreasing at 3 per unit, not "decreasing at $-3$".
