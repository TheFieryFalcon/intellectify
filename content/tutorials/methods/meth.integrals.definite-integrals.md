---
skill: meth.integrals.definite-integrals
status: draft
terms:
  - term: signed area
    definition: Area counted as positive above the x-axis and negative below it. A definite integral adds up signed areas.
---
## Key ideas

**Area above the axis.** The [definite integral](/methods/learn/meth.integrals.area-sums) $\int_a^b f(x)\,dx$ is the limit of sums of thin rectangles, each with area $f(x_i)\,\delta x$. If $f(x) > 0$ from $a$ to $b$, it is the area between the curve and the $x$-axis.

So if the region is a shape we know, we can find the integral from its area. For $\int_0^3 (2x + 1)\,dx$, the region under the line is a trapezium. Its parallel sides are the heights at $x = 0$ and $x = 3$, which are 1 and 7. So
$$\int_0^3 (2x + 1)\,dx = \frac{1 + 7}{2} \times 3 = 12.$$

**Below the axis.** Where the curve is below the $x$-axis, $f(x_i)$ is negative. The width $\delta x$ is still positive, so each term $f(x_i)\,\delta x$ is negative. So this part of the integral is *minus* the area.

A definite integral adds up **signed areas**: areas above the axis count as positive, and areas below it count as negative.

```diagram
view: [-0.8, 7, -2.8, 3.8]
width: 340
axes: { x: x, y: y, ticks: 1 }
alt: "The line y = 3 − x from x = 0 to x = 5. The triangle above the x-axis from 0 to 3 is marked plus, and the triangle below it from 3 to 5 is marked minus"
points: { O: [0, 0], A: [0, 3], B: [3, 0], C: [5, 0], D: [5, -2] }
draw:
  - { type: polygon, points: [O, A, B], fill: true, color: good }
  - { type: polygon, points: [B, C, D], fill: true, color: bad }
  - { type: function, fn: '3 - x', domain: [-0.5, 5.6], color: accent, label: 'y = 3 - x', labelAt: 0.9 }
  - { type: text, at: [0.9, 0.8], text: '+' }
  - { type: text, at: [4.4, -0.6], text: '-' }
```

In the picture, the upper triangle has area $\dfrac{1}{2} \times 3 \times 3 = 4.5$ and the lower one has area $\dfrac{1}{2} \times 2 \times 2 = 2$. So
$$\int_0^5 (3 - x)\,dx = 4.5 - 2 = 2.5.$$

The *total area* of the two triangles is a different question. It is $4.5 + 2 = 6.5$. To find a total area, make every part positive before adding.

An integral can be 0 although the regions aren't empty. For $\int_0^{2\pi} \sin x\,dx$, the arch above the axis and the arch below it have equal areas, so they cancel.

**Additivity.** We can cut the interval from $a$ to $c$ in two at any point $b$ and add the parts:
$$\int_a^b f(x)\,dx + \int_b^c f(x)\,dx = \int_a^c f(x)\,dx.$$

If $\int_1^4 f(x)\,dx = 10$ and $\int_1^3 f(x)\,dx = 7$, then the part from 3 to 4 must be $10 - 7 = 3$.

Two agreements make this rule work for limits in any order. An interval of no width has no area, so $\int_a^a f(x)\,dx = 0$. And swapping the limits changes the sign:
$$\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx.$$

**Linearity.** If every height is multiplied by $k$, every rectangle is too, and so is the total. If two functions are added, their rectangles are added. So
$$\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx, \qquad \int_a^b \left(f(x) + g(x)\right)dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx.$$

A constant on its own also has an integral. The graph of $y = k$ is a horizontal line, so the region is a rectangle:
$$\int_a^b k\,dx = k(b - a).$$

For example, suppose $\int_2^5 f(x)\,dx = 4$. Then
$$\int_2^5 \left(3f(x) + 2\right)dx = 3 \times 4 + 2 \times (5 - 2) = 18.$$

**Symmetry.** Areas often cancel or repeat. Cubes and sines have graphs with half-turn symmetry about the origin, so $\int_{-a}^a x^3\,dx = 0$. The graph of $x^2$ is symmetrical about the $y$-axis, so $\int_{-a}^a x^2\,dx = 2\int_0^a x^2\,dx$.

## Method

**From a graph or a formula with straight lines or circles**

1. Sketch the graph and find where it crosses the $x$-axis.
2. Split the region into triangles, rectangles, trapeziums and parts of circles.
3. Find each area. Give a minus sign to each region below the axis.
4. Add them. (For a total area, leave out the minus signs.)

**From given integrals**

1. Use linearity to split the integrand. Integrate any constant as $k(b - a)$.
2. Use additivity to match the limits.

## Worked examples

### Example 1
Given that $\int_0^2 f(x)\,dx = 5$ and $\int_2^6 f(x)\,dx = -3$, find $\int_0^6 4f(x)\,dx$.

1. By additivity, $\int_0^6 f(x)\,dx = 5 + (-3) = 2$.
2. By linearity, $\int_0^6 4f(x)\,dx = 4 \times 2 = 8$.

### Example 2
Find $\int_{-1}^4 (2x - 4)\,dx$, and the total area between the line and the $x$-axis.

1. The line crosses the axis at $x = 2$. Its heights are $-6$ at $x = -1$ and $4$ at $x = 4$.
2. Below the axis there is a triangle with base 3 and height 6, of area 9. Above it there is a triangle with base 2 and height 4, of area 4.
3. The integral is $-9 + 4 = -5$. The total area is $9 + 4 = 13$.

### Example 3
Find $\int_{-2}^2 \left(3\sqrt{4 - x^2} + x^3\right)dx$.

1. Split it: $3\int_{-2}^2 \sqrt{4 - x^2}\,dx + \int_{-2}^2 x^3\,dx$.
2. The graph of $y = \sqrt{4 - x^2}$ is a semicircle of radius 2, because $x^2 + y^2 = 4$ and $y \ge 0$. Its area is $\dfrac{1}{2}\pi \times 2^2 = 2\pi$.
3. The second integral is 0, because the parts of $y = x^3$ on the two sides of 0 cancel.
4. The integral is $3 \times 2\pi + 0 = 6\pi$.

## Watch out
- An integral isn't always an area. Areas below the axis count as negative.
- $\int_a^b (f(x) + 2)\,dx$ isn't $\int_a^b f(x)\,dx + 2$. The 2 gives $2(b - a)$.
- There is no rule for the integral of a product.
