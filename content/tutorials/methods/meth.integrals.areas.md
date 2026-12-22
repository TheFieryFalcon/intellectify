---
skill: meth.integrals.areas
status: draft
terms:
  - term: enclosed region
    definition: A region with curves or lines all the way around its edge, so that it has no open side.
---
## Key ideas

**Area above the axis.** If a curve $y = f(x)$ is above the $x$-axis from $x = a$ to $x = b$, the area between the curve and the axis is
$$\int_a^b f(x)\,dx.$$

The [fundamental theorem](/methods/learn/meth.integrals.fundamental-theorem) lets us find this from an antiderivative.

Often the limits aren't given. "The region enclosed by $y = 6x - x^2$ and the $x$-axis" is an **enclosed region**: its edge is made up completely of the curve and the axis. So its ends are where the curve meets the axis. Solving $6x - x^2 = 0$ gives $x = 0$ and $x = 6$, and these are the limits.

**Area below the axis.** Below the axis, the integral is negative. It counts [signed area](/methods/learn/meth.integrals.definite-integrals). An area can't be negative, so change the sign:
$$\text{area} = -\int_a^b f(x)\,dx \qquad \text{if the curve is below the axis}.$$

**A curve that crosses the axis.** If part of the curve is above the axis and part is below, one integral isn't enough, because the two parts would cancel. Split the interval where the curve crosses the axis. Find each area as a positive number, then add.

For $y = x^2 - 1$ from $x = 0$ to $x = 2$, the curve crosses the axis at $x = 1$.

- From 0 to 1 the integral is $\left[\dfrac{x^3}{3} - x\right]_0^1 = -\dfrac{2}{3}$, so the area is $\dfrac{2}{3}$.
- From 1 to 2 the integral is $\left[\dfrac{x^3}{3} - x\right]_1^2 = \dfrac{2}{3} - \left(-\dfrac{2}{3}\right) = \dfrac{4}{3}$.

The total area is $\dfrac{2}{3} + \dfrac{4}{3} = 2$. The single integral from 0 to 2 gives only $\dfrac{2}{3}$.

**Area between two curves.** Now take a region with one curve along the top and another along the bottom. Cut it into thin vertical strips of width $\delta x$.

```diagram
view: [-0.9, 4.6, -0.8, 4.7]
width: 320
axes: { x: x, y: y }
alt: "The region between an upper curve y = f(x) and a lower curve y = g(x) from x = a to x = b is shaded, with one thin vertical strip marked"
points: { A: [0.5, 0], B: [3.7, 0], P: [2, '4 - 0.3*(2 - 2)^2'], Q: [2, '1 + 0.2*(2 - 1.6)^2'], P2: [2.25, '4 - 0.3*(2 - 2)^2'], Q2: [2.25, '1 + 0.2*(2 - 1.6)^2'] }
draw:
  - { type: region, fn: '4 - 0.3*(x - 2)^2', fn2: '1 + 0.2*(x - 1.6)^2', from: 0.5, to: 3.7, color: good }
  - { type: polygon, points: [P, P2, Q2, Q], fill: true, color: accent }
  - { type: function, fn: '4 - 0.3*(x - 2)^2', domain: [0.1, 4.1], color: accent, label: 'y = f(x)', labelAt: 0.9 }
  - { type: function, fn: '1 + 0.2*(x - 1.6)^2', domain: [0.1, 4.1], color: accent, label: 'y = g(x)', labelAt: 1.2 }
  - { type: text, at: [0.5, -0.35], text: 'a' }
  - { type: text, at: [3.7, -0.35], text: 'b' }
```

The strip at $x$ goes from height $g(x)$ up to height $f(x)$. Its length is the difference, $f(x) - g(x)$, so its area is about $\left(f(x) - g(x)\right)\delta x$. Adding the strips and letting $\delta x$ approach 0 gives
$$\text{area} = \int_a^b \left(f(x) - g(x)\right)dx = \int_a^b (\text{top} - \text{bottom})\,dx.$$

**The $x$-axis doesn't matter here.** The length of a strip is top minus bottom wherever the strip is. Raise both curves by 10 and the length stays the same. So this formula works when part of the region, or all of it, is below the $x$-axis. You don't need to split the interval where a curve crosses the axis. You only need to split it where the two curves cross *each other*.

**Curves that cross.** If the curves cross at $x = c$, the top curve becomes the bottom one there. Top minus bottom has to be worked out separately on each side:
$$\text{area} = \int_a^c \left(f(x) - g(x)\right)dx + \int_c^b \left(g(x) - f(x)\right)dx.$$

To find where they cross, solve $f(x) = g(x)$. To see which is on top in an interval, substitute one value of $x$ from that interval into both.

**Boundaries that change.** Sometimes the top edge of a region is one curve for a while and then another. Split the region where the edge changes, and find each piece separately.

**Working backwards.** If the area is known and a limit or a constant isn't, find the area in terms of the unknown letter. Set it equal to the given area and solve. Then check each solution against the question.

## Method

1. Sketch the curves, even roughly, and shade the region.
2. Find where the edges meet by solving equations. These give the limits.
3. Decide which curve is on top. If this changes, split the region there.
4. Write the area as an integral of top minus bottom for each piece. The $x$-axis is the curve $y = 0$.
5. Simplify the integrand before integrating.
6. Evaluate. Every piece should be positive. A negative piece means that top and bottom are the wrong way round.

With a calculator, you can find the whole area at once from $\displaystyle\int_a^b |f(x) - g(x)|\,dx$. The absolute value makes every strip count as positive.

## Worked examples

### Example 1
Find the area of the region enclosed by $y = x^2 - 5x + 4$ and the $x$-axis.

1. The curve meets the axis when $(x - 1)(x - 4) = 0$, so at $x = 1$ and $x = 4$.
2. Between them the curve is below the axis. For example, at $x = 2$, $y = -2$.
3. So the area is $-\displaystyle\int_1^4 (x^2 - 5x + 4)\,dx = -\left[\dfrac{x^3}{3} - \dfrac{5x^2}{2} + 4x\right]_1^4$.
4. This is $-\left(-\dfrac{8}{3} - \dfrac{11}{6}\right) = \dfrac{9}{2}$.

### Example 2
Find the area of the region enclosed by $y = 5 - x^2$ and $y = x - 1$.

1. The curves meet when $5 - x^2 = x - 1$. This is $x^2 + x - 6 = 0$, or $(x + 3)(x - 2) = 0$. So $x = -3$ and $x = 2$.
2. At $x = 0$ the parabola is at 5 and the line is at $-1$, so the parabola is on top.
3. Top minus bottom is $(5 - x^2) - (x - 1) = 6 - x - x^2$.
4. The area is $\displaystyle\int_{-3}^2 (6 - x - x^2)\,dx = \left[6x - \frac{x^2}{2} - \frac{x^3}{3}\right]_{-3}^2 = \frac{22}{3} - \left(-\frac{27}{2}\right) = \frac{125}{6}$.

### Example 3
Find the total area between $y = x^3 - 2x$ and $y = 2x^2 + x$ from where they first meet to where they last meet.

1. They meet when $x^3 - 2x^2 - 3x = 0$. This is $x(x + 1)(x - 3) = 0$, so $x = -1$, $0$ and $3$. There are two regions.
2. The difference is $d(x) = (x^3 - 2x) - (2x^2 + x) = x^3 - 2x^2 - 3x$, with antiderivative $D(x) = \dfrac{x^4}{4} - \dfrac{2x^3}{3} - \dfrac{3x^2}{2}$.
3. From $-1$ to 0, $\Big[D(x)\Big]_{-1}^0 = 0 - \left(\dfrac{1}{4} + \dfrac{2}{3} - \dfrac{3}{2}\right) = \dfrac{7}{12}$. It is positive, so the cubic is on top.
4. From 0 to 3, $\Big[D(x)\Big]_0^3 = \dfrac{81}{4} - 18 - \dfrac{27}{2} = -\dfrac{45}{4}$. Here the parabola is on top, and the area is $\dfrac{45}{4}$.
5. The total area is $\dfrac{7}{12} + \dfrac{45}{4} = \dfrac{71}{6}$.

## Watch out
- "Find the integral" and "find the area" are different questions when a curve goes below the axis.
- Put the bottom curve in brackets when you subtract it, so that every sign changes.
- Between two curves, split where the curves meet each other, not where they meet the $x$-axis.
