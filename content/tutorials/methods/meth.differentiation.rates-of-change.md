---
skill: meth.differentiation.rates-of-change
status: draft
terms:
  - term: average rate of change
    definition: The change in y divided by the change in x over an interval. It is the gradient of the chord joining the two ends.
  - term: difference quotient
    definition: The expression (f(x + h) − f(x)) ÷ h, which gives the average rate of change of f from x to x + h.
  - term: chord of a curve
    definition: The straight line segment joining two points on a curve.
---
## Key ideas

**How fast is something changing?** A car travels 150 km in 2 hours. It may have sped up, slowed down and stopped on the way, but *on average* it went $150 \div 2 = 75$ km/h. This compares the change in one quantity with the change in another, and it works for any function.

The **average rate of change** of $y = f(x)$ from $x = a$ to $x = b$ is
$$\frac{\text{change in } y}{\text{change in } x} = \frac{f(b) - f(a)}{b - a}.$$

For $f(x) = x^2$ from $x = 1$ to $x = 4$ it is $\dfrac{16 - 1}{4 - 1} = 5$. On average, $y$ goes up by 5 for each 1 that $x$ goes up.

A positive rate means that $y$ is larger at the end than at the start. A negative rate means that it is smaller. The units are the units of $y$ per unit of $x$, such as km/h or dollars per year.

**It only uses the two ends.** The average rate ignores what happens in between. For $f(x) = x^2$ from $x = -3$ to $x = 3$ the average rate is $\dfrac{9 - 9}{6} = 0$, even though $y$ changes the whole way.

**The gradient of a chord.** The formula looks like the one for the gradient of a [straight line](/methods/learn/meth.functions.linear), and it is the same thing. A **chord of a curve** joins two points on it. For the points $(a, f(a))$ and $(b, f(b))$, the rise is $f(b) - f(a)$ and the run is $b - a$. So
$$\text{average rate of change from } a \text{ to } b = \text{gradient of the chord}.$$

```diagram
view: [-0.6, 5.2, -1, 9.5]
width: 280
axes: { x: x, y: y, ticks: [1, 2] }
alt: "The curve y = x²/2 with the chord from (1, 0.5) to (4, 8). A dashed horizontal line shows the run δx and a dashed vertical line shows the rise δy"
points: { P: [1, 0.5], Q: [4, 8], R: [4, 0.5] }
draw:
  - { type: function, fn: 'x^2/2', color: accent, domain: [-0.5, 4.3] }
  - { type: segment, from: P, to: Q, color: good }
  - { type: segment, from: P, to: R, dashed: true, color: muted }
  - { type: segment, from: R, to: Q, dashed: true, color: muted }
  - { type: point, at: P }
  - { type: point, at: Q }
  - { type: text, at: [2.6, -0.1], text: '\delta x', pos: c }
  - { type: text, at: [4.5, 4.2], text: '\delta y', pos: c }
```

**Increments.** A change in $x$ is also called an *increment*. We write it as $\delta x$, using the Greek letter delta. It is one symbol that means "the change in $x$", not $\delta$ multiplied by $x$. The matching change in $y$ is $\delta y$. If $x$ changes to $x + \delta x$, then
$$\delta y = f(x + \delta x) - f(x), \qquad \text{and the average rate of change is} \qquad \frac{\delta y}{\delta x}.$$

For $y = x^2$, let $x$ go from 3 to 3.1. Then $\delta x = 0.1$ and $\delta y = 3.1^2 - 3^2 = 0.61$. So $\dfrac{\delta y}{\delta x} = 6.1$.

**The difference quotient.** We often call the change in $x$ simply $h$. Then the interval goes from $x$ to $x + h$, and the average rate of change is
$$\frac{f(x + h) - f(x)}{h}.$$

This is the **difference quotient**. The bottom is $h$ because $(x + h) - x = h$. Its advantage is that you can simplify it once, and then use it for every $x$ and $h$.

For $f(x) = x^2$:
$$\frac{(x + h)^2 - x^2}{h} = \frac{x^2 + 2xh + h^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \quad (h \ne 0).$$

Check it against the last example. With $x = 3$ and $h = 0.1$ it gives $6 + 0.1 = 6.1$, as before.

Everything without an $h$ on the top cancels. This always happens, and it is why the $h$ on the bottom can be divided out.

**Rates from tables and graphs.** From a table, choose two rows and divide the change in $y$ by the change in $x$. If the rows aren't equally spaced, comparing only the changes in $y$ is misleading, so divide each by its own change in $x$. From a graph, read the coordinates at the two ends and find the gradient of the chord. A steeper chord means a faster average rate.

## Method

1. **Average rate from $a$ to $b$:** find $f(a)$ and $f(b)$, then divide $f(b) - f(a)$ by $b - a$. Include units in a context.
2. **Difference quotient:** write $f(x + h)$ by replacing every $x$ with $(x + h)$. Expand, subtract $f(x)$, factorize $h$ out of the top, and cancel it.
3. **Equation of a chord:** find its gradient, then use either end point in $y - y_1 = m(x - x_1)$.

## Worked examples

### Example 1
The depth of water in a tank is 1.2 m at 9:00 am and 3.0 m at 1:00 pm. Find the average rate of change of the depth.

1. The change in depth is $3.0 - 1.2 = 1.8$ m.
2. The change in time is 4 hours.
3. The average rate is $1.8 \div 4 = 0.45$ meters per hour.

### Example 2
Find the equation of the chord joining the points on $y = x^2 - 3x$ where $x = 1$ and $x = 6$.

1. At $x = 1$, $y = 1 - 3 = -2$. At $x = 6$, $y = 36 - 18 = 18$.
2. The gradient is $\dfrac{18 - (-2)}{6 - 1} = 4$.
3. Using $(1, -2)$, $y + 2 = 4(x - 1)$, so $y = 4x - 6$. As a check, $x = 6$ gives $y = 18$.

### Example 3
For $f(x) = 2x^2 - 5x$, simplify the difference quotient from $x$ to $x + h$. Use it to find the average rate of change from $x = 4$ to $x = 4.5$.

1. $f(x + h) = 2(x + h)^2 - 5(x + h) = 2x^2 + 4xh + 2h^2 - 5x - 5h$.
2. Subtract $f(x) = 2x^2 - 5x$. This leaves $4xh + 2h^2 - 5h$.
3. Divide by $h$: the difference quotient is $4x + 2h - 5$, for $h \ne 0$.
4. With $x = 4$ and $h = 0.5$, the average rate is $16 + 1 - 5 = 12$.

## Watch out
- Subtract in the same order on the top and the bottom.
- $f(x + h)$ isn't $f(x) + h$. For $f(x) = x^2$ it is $(x + h)^2$.
- $\delta x$ is a single symbol. Don't cancel the $\delta$ in $\dfrac{\delta y}{\delta x}$.
