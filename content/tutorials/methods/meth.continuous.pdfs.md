---
skill: meth.continuous.pdfs
status: draft
terms:
  - term: continuous random variable
    definition: A random variable that can take any value in an interval, such as an exact time or length.
  - term: histogram
    definition: A graph of measured data grouped into intervals, with a column over each interval and no gaps between the columns.
  - term: probability density function
    definition: A function f(x) that is never negative, with a total area of 1 under its graph. Areas under it give the probabilities of a continuous random variable.
  - term: cumulative distribution function
    definition: The function F(x) = P(X ≤ x), which gives the probability that a random variable is at most x.
---
## Key ideas

**Values that can't be listed.** A [discrete random variable](/methods/learn/meth.discrete.random-variables) has values that can be listed, such as 0, 1, 2, 3. A waiting time is different. It could be 2 minutes, or $2.31$ minutes, or any other number in an interval. A random variable like this is a **continuous random variable**. Most measurements are continuous: times, lengths, masses, temperatures.

We can't make a table with a probability for every value, because there are too many values. So we need another way to describe the distribution.

**Start with data.** A help line records 200 waiting times, in minutes. The [relative frequency](/methods/learn/meth.probability.probability-rules) of an interval is the fraction of the times that are in it.

| Time | 0 to 1 | 1 to 2 | 2 to 3 | 3 to 4 | 4 to 5 |
|---|---|---|---|---|---|
| Frequency | 72 | 56 | 40 | 24 | 8 |
| Relative frequency | $0.36$ | $0.28$ | $0.20$ | $0.12$ | $0.04$ |

Each relative frequency is an estimate of a probability. For example, $P(1 \le X \le 3)$ is about $0.28 + 0.20 = 0.48$.

**Let area show probability.** Draw a **histogram**: a column over each interval, with no gaps. Choose the heights so that the *area* of each column is its relative frequency. Here every column is 1 wide, so the heights are $0.36$, $0.28$ and so on. For wider or narrower columns, use
$$\text{height} = \frac{\text{relative frequency}}{\text{width}}.$$

The relative frequencies add to 1, so the total area is 1.

```diagram
view: [-0.5, 5.9, -0.6, 4.5]
width: 340
axes: { x: x, y: ' ' }
alt: "A histogram with five columns of falling height over the intervals from 0 to 5, and a straight line that falls from the top left to 5 on the x-axis and passes through the middle of the top of each column"
points: { A0: [0, 0], A1: [1, 0], A2: [2, 0], A3: [3, 0], A4: [4, 0], A5: [5, 0], T0: [0, 3.6], U1: [1, 3.6], T1: [1, 2.8], U2: [2, 2.8], T2: [2, 2], U3: [3, 2], T3: [3, 1.2], U4: [4, 1.2], T4: [4, 0.4], U5: [5, 0.4] }
draw:
  - { type: polygon, points: [A0, A1, U1, T0], fill: true, color: muted }
  - { type: polygon, points: [A1, A2, U2, T1], fill: true, color: muted }
  - { type: polygon, points: [A2, A3, U3, T2], fill: true, color: muted }
  - { type: polygon, points: [A3, A4, U4, T3], fill: true, color: muted }
  - { type: polygon, points: [A4, A5, U5, T4], fill: true, color: muted }
  - { type: function, fn: '4 - 0.8x', domain: [0, 5], color: accent, label: 'y = f(x)', labelAt: 2.7 }
  - { type: text, at: [1, -0.3], text: '1' }
  - { type: text, at: [2, -0.3], text: '2' }
  - { type: text, at: [3, -0.3], text: '3' }
  - { type: text, at: [4, -0.3], text: '4' }
  - { type: text, at: [5, -0.3], text: '5' }
```

With more and more data, the columns can be made narrower. Their tops then get closer to a smooth graph. Here the graph is the line $f(x) = \dfrac{2(5 - x)}{25}$.

**Probability density functions.** This function $f$ is a **probability density function** (pdf). It has two properties:
$$f(x) \ge 0 \text{ for every } x, \qquad \text{the total area under its graph is 1.}$$

Outside the possible values of $X$, $f(x) = 0$. Here $f(x) = 0$ for $x < 0$ and for $x > 5$.

**Probabilities are areas.** The probability that $X$ is between $a$ and $b$ is the area under the graph between them, which is a [definite integral](/methods/learn/meth.integrals.definite-integrals):
$$P(a \le X \le b) = \int_a^b f(x)\,dx.$$

For the waiting times,
$$P(1 \le X \le 3) = \int_1^3 \frac{2(5 - x)}{25}\,dx = \frac{1}{25}\Big[10x - x^2\Big]_1^3 = \frac{21 - 9}{25} = 0.48.$$

**One exact value has probability 0.** The area above a single point has no width. So $P(X = 2) = 0$. This doesn't mean that 2 is impossible, only that no one exact value has any share of the total. So the ends of an interval don't matter: $P(1 \le X \le 3) = P(1 < X < 3)$.

**The height isn't a probability.** $f(x)$ says how closely packed the probability is near $x$. It can even be more than 1. If $X$ is equally likely to be anywhere from 0 to $0.5$, then $f(x) = 2$ there, and the area is $0.5 \times 2 = 1$.

This is a *uniform* distribution. Its graph is a horizontal line. From $a$ to $b$ the height must be $\dfrac{1}{b - a}$, and probabilities are areas of rectangles.

**Cumulative distribution functions.** It is often useful to have a formula for the probability *so far*. The **cumulative distribution function** (cdf) of $X$ is
$$F(x) = P(X \le x).$$

It is the area to the left of $x$. If the possible values start at $a$, then
$$F(x) = \int_a^x f(t)\,dt.$$

For the waiting times, $F(x) = \dfrac{10x - x^2}{25}$ for $0 \le x \le 5$. A cdf rises from 0 to 1, because it collects more and more of the area. Here $F(0) = 0$ and $F(5) = 1$. Before the first possible value it is 0, and after the last one it is 1.

Once you have $F$, no more integrals are needed:
$$P(a \le X \le b) = F(b) - F(a), \qquad P(X > a) = 1 - F(a).$$

By the [fundamental theorem](/methods/learn/meth.integrals.fundamental-theorem), differentiating undoes the integral. So to go from the cdf back to the pdf, differentiate: $f(x) = F'(x)$.

## Method

1. **Unknown constant:** set the total area equal to 1 and solve. Check that $f(x)$ is never negative.
2. **A probability:** integrate $f$ over the interval, or use $F(b) - F(a)$. If the graph is made of straight lines, use areas of rectangles, triangles and trapeziums.
3. **A pdf in pieces:** split the integral where the rule changes.
4. **A condition:** use $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ as usual, with an area on the top and on the bottom.

## Worked examples

### Example 1
$X$ is equally likely to be anywhere from 2 to 10. Find its probability density function and $P(X > 7)$.

1. The interval is 8 wide and the area is 1, so the height is $\dfrac{1}{8}$. So $f(x) = \dfrac{1}{8}$ for $2 \le x \le 10$, and 0 elsewhere.
2. $P(X > 7)$ is the area of a rectangle from 7 to 10: $3 \times \dfrac{1}{8} = \dfrac{3}{8}$.

### Example 2
$f(x) = k(6x - x^2)$ for $0 \le x \le 6$, and 0 elsewhere. Find $k$, and $P(X < 2)$.

1. The total area is 1: $\displaystyle k\int_0^6 (6x - x^2)\,dx = k\left[3x^2 - \frac{x^3}{3}\right]_0^6 = k(108 - 72) = 36k$.
2. So $k = \dfrac{1}{36}$. The function is never negative between 0 and 6.
3. $P(X < 2) = \dfrac{1}{36}\left[3x^2 - \dfrac{x^3}{3}\right]_0^2 = \dfrac{1}{36}\left(12 - \dfrac{8}{3}\right) = \dfrac{7}{27}$.

### Example 3
The lifetime of a bulb, in thousands of hours, has cdf $F(x) = 1 - \dfrac{1}{x^2}$ for $x \ge 1$, and 0 for $x < 1$. Find $P(2 \le X \le 4)$, $P(X > 4 \mid X > 2)$ and the pdf.

1. $P(2 \le X \le 4) = F(4) - F(2) = \dfrac{15}{16} - \dfrac{3}{4} = \dfrac{3}{16}$.
2. $P(X > 4) = 1 - F(4) = \dfrac{1}{16}$ and $P(X > 2) = \dfrac{1}{4}$. If $X > 4$ then $X > 2$ too, so $P(X > 4 \mid X > 2) = \dfrac{1}{16} \div \dfrac{1}{4} = \dfrac{1}{4}$.
3. Differentiate: $f(x) = \dfrac{2}{x^3}$ for $x \ge 1$, and 0 elsewhere.

## Watch out
- $f(3)$ is not $P(X = 3)$. Only areas under the graph are probabilities.
- When $f$ is given in pieces, $F(x)$ on a later piece includes all the area from the earlier pieces.
- In a histogram with columns of different widths, compare areas, not heights.
