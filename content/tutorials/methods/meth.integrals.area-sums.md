---
skill: meth.integrals.area-sums
status: draft
terms:
  - term: definite integral
    definition: The number that sums of thin rectangles approach as the rectangles get thinner. For a curve above the x-axis it is the area under the curve.
  - term: limits of integration
    definition: The numbers a and b at the bottom and top of a definite integral. They are the ends of the interval.
---
## Key ideas

**Area with curved edges.** We have formulas for the areas of rectangles, triangles and circles. There is no such formula for the area under most curves. But we can get as close as we like to the area by using rectangles.

**Rectangles under a curve.** Take $y = x^2 + 1$ from $x = 0$ to $x = 4$. Split the interval into 4 strips, each 1 wide. On each strip draw a rectangle, and choose its height from the curve.

If the height is taken at the *left* end of each strip, the heights are the values at $x = 0$, 1, 2 and 3, which are 1, 2, 5 and 10. The total area is
$$1 \times 1 + 2 \times 1 + 5 \times 1 + 10 \times 1 = 18.$$

If the height is taken at the *right* end, the heights are the values at $x = 1$, 2, 3 and 4. The total is $2 + 5 + 10 + 17 = 34$.

```diagram
view: [-0.6, 4.8, -0.9, 9.2]
width: 260
axes: { x: x, y: 'y/2' }
alt: "The curve from x = 0 to x = 4 with four rectangles under it. Each rectangle's top left corner is on the curve, so all four are below the curve"
points: { A0: [0, 0], A1: [1, 0], A2: [2, 0], A3: [3, 0], A4: [4, 0], B0: [0, 0.5], B1: [1, 0.5], C1: [1, 1], C2: [2, 1], D2: [2, 2.5], D3: [3, 2.5], E3: [3, 5], E4: [4, 5] }
draw:
  - { type: polygon, points: [A0, A1, B1, B0], fill: true, color: good }
  - { type: polygon, points: [A1, A2, C2, C1], fill: true, color: good }
  - { type: polygon, points: [A2, A3, D3, D2], fill: true, color: good }
  - { type: polygon, points: [A3, A4, E4, E3], fill: true, color: good }
  - { type: function, fn: '(x^2 + 1)/2', domain: [0, 4.05], color: accent }
```

(The heights are drawn at half size to fit.)

**Underestimates and overestimates.** This curve is rising. So in each strip the left end is the lowest point, and the left rectangles are completely under the curve. Their total, 18, is less than the area: it is an *underestimate*. The right rectangles stick out above the curve, so 34 is an *overestimate*.

So the area is between 18 and 34. For a curve that is falling, it is the other way round: right ends give the underestimate.

If a curve rises and falls, neither end works in every strip. To be sure of an underestimate, use the lowest value in each strip. For an overestimate, use the highest.

**Improving the estimate.** There are two ways.

- *Use more strips.* Thinner rectangles leave smaller gaps. With 8 strips of width 0.5, the two estimates for the curve above are 21.5 and 29.5. They are closer together, and the area is still between them.
- *Take the average* of the underestimate and the overestimate. With 4 strips it is $\dfrac{18 + 34}{2} = 26$. The true area is about 25.33.

**Sum notation.** Let the strips have width $\delta x$, and let $x_i$ be the point where strip number $i$ gets its height. That rectangle has area $f(x_i)\,\delta x$. The total is written with $\Sigma$, the Greek capital S, which means "add up all of these":
$$\sum_i f(x_i)\,\delta x.$$

For the left rectangles above, $f(x) = x^2 + 1$, $\delta x = 1$, and the $x_i$ are 0, 1, 2 and 3.

**The definite integral as a limit.** As the strips get thinner, there are more of them, and $\delta x \to 0$. The underestimates go up and the overestimates come down, and both approach the same number. This limit is called the **definite integral** of $f(x)$ from $a$ to $b$:
$$\int_a^b f(x)\,dx = \lim_{\delta x \to 0}\sum_i f(x_i)\,\delta x.$$

The numbers $a$ and $b$ are the **limits of integration**. The sign $\int$ is a stretched S for "sum", and $dx$ takes the place of the width $\delta x$. For a curve above the $x$-axis, the definite integral is exactly the area under the curve from $x = a$ to $x = b$.

A definite integral is a *number*. An [indefinite integral](/methods/learn/meth.integrals.antidifferentiation) is a set of functions. Why they share a sign is the subject of a later tutorial.

**A limit worked out exactly.** For $y = x$ from 0 to 1, use $n$ strips of width $\dfrac{1}{n}$ and right ends. The heights are $\dfrac{1}{n}, \dfrac{2}{n}, \ldots, \dfrac{n}{n}$, so the total area is
$$\frac{1}{n}\left(\frac{1}{n} + \frac{2}{n} + \cdots + \frac{n}{n}\right) = \frac{1 + 2 + \cdots + n}{n^2} = \frac{n(n + 1)}{2n^2} = \frac{1}{2} + \frac{1}{2n}.$$

As $n$ grows, this approaches $\dfrac{1}{2}$. That is right: the region is a triangle with base 1 and height 1.

## Method

1. Find the width of each strip: $\delta x = \dfrac{b - a}{n}$ for $n$ strips.
2. List the $x$-values where the heights are taken. Left ends start at $a$. Right ends start one strip later and finish at $b$.
3. Find the heights, add them, and multiply by the width.
4. Decide whether it is an underestimate or an overestimate from whether the curve is rising or falling.

## Worked examples

### Example 1
Use 3 strips and right ends to estimate the area under $y = \dfrac{12}{x}$ from $x = 1$ to $x = 4$. Is it an underestimate?

1. The width is $\dfrac{4 - 1}{3} = 1$, and the right ends are 2, 3 and 4.
2. The heights are 6, 4 and 3. The estimate is $(6 + 4 + 3) \times 1 = 13$.
3. The curve is falling, so each right end is the lowest point of its strip. So 13 is an underestimate.

### Example 2
A runner's speed increases throughout a sprint. It is 0, 5, 8 and 9 m/s at $t = 0$, 2, 4 and 6 seconds. Between what two values is the distance run?

1. In each 2-second interval, the distance is at least the starting speed times 2, and at most the final speed times 2.
2. The least possible distance is $(0 + 5 + 8) \times 2 = 26$ m.
3. The greatest is $(5 + 8 + 9) \times 2 = 44$ m. So the distance is between 26 m and 44 m.

### Example 3
Using $n$ strips, an estimate of the area under a curve is $A_n = 6 + \dfrac{9}{n} + \dfrac{3}{n^2}$. Find the area, and the error when $n = 10$.

1. As $n$ grows, $\dfrac{9}{n}$ and $\dfrac{3}{n^2}$ approach 0. So the area is 6.
2. $A_{10} = 6 + 0.9 + 0.03 = 6.93$, so the error is 0.93.

## Watch out
- With $n$ strips there are $n + 1$ dividing points, but only $n$ of them are used.
- Multiply by the width. It is easy to forget when it isn't 1.
- "Left ends give an underestimate" is true only while the curve is rising.
