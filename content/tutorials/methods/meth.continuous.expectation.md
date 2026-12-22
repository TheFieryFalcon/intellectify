---
skill: meth.continuous.expectation
status: draft
terms:
  - term: median
    definition: The value that a random variable is below with probability one half, so that half of the area under the density function is on each side of it.
  - term: percentile
    definition: The value with a given percentage of a distribution below it. A random variable is below its 90th percentile with probability 0.9.
---
## Key ideas

**From sums to integrals.** For a discrete random variable, the [expected value](/methods/learn/meth.discrete.expectation) is a sum. Multiply each value by its probability, and add.

A continuous random variable has too many values to list. So cut its interval into thin strips, each $\delta x$ wide. The probability that $X$ is in the strip at $x$ is the area of the strip, which is about $f(x) \times \delta x$. Multiply by the value $x$, and add over all the strips:
$$\sum x \times f(x)\,\delta x.$$

As the strips get thinner, this sum becomes an integral. So if $X$ takes values from $a$ to $b$ and has [density function](/methods/learn/meth.continuous.pdfs) $f$, its **mean** or expected value is
$$\mu = E(X) = \int_a^b x f(x)\,dx.$$

For example, let $f(x) = \dfrac{x}{8}$ for $0 \le x \le 4$. Then
$$E(X) = \int_0^4 x \times \frac{x}{8}\,dx = \left[\frac{x^3}{24}\right]_0^4 = \frac{8}{3}.$$

The mean is again the point where the graph would balance. This graph is higher on the right, so the mean is to the right of the middle. If a graph is symmetrical, the mean is on the line of symmetry, and no integral is needed.

**Functions of X.** For the mean of $X^2$, or of any other function of $X$, replace the $x$ in front of $f(x)$ with that function:
$$E(X^2) = \int_a^b x^2 f(x)\,dx.$$

**Variance and standard deviation.** These also work as before. The variance is the average squared distance from the mean:
$$\text{Var}(X) = \int_a^b (x - \mu)^2 f(x)\,dx = E(X^2) - \mu^2, \qquad \sigma = \sqrt{\text{Var}(X)}.$$

The second form is quicker by hand. In the example,
$$E(X^2) = \int_0^4 \frac{x^3}{8}\,dx = \left[\frac{x^4}{32}\right]_0^4 = 8, \qquad \text{Var}(X) = 8 - \left(\frac{8}{3}\right)^2 = \frac{8}{9}.$$

So $\sigma = \dfrac{2\sqrt{2}}{3} \approx 0.94$.

**Uniform distributions.** Suppose $X$ is equally likely to be anywhere from 0 to $w$. Then $f(x) = \dfrac{1}{w}$. By symmetry the mean is $\dfrac{w}{2}$. For the variance,
$$E(X^2) = \int_0^w \frac{x^2}{w}\,dx = \frac{w^2}{3}, \qquad \text{Var}(X) = \frac{w^2}{3} - \frac{w^2}{4} = \frac{w^2}{12}.$$

Moving the interval along doesn't change the spread. So for any uniform distribution from $a$ to $b$, the mean is $\dfrac{a + b}{2}$ and the variance is $\dfrac{(b - a)^2}{12}$.

**Medians and percentiles.** The **median** $m$ cuts the area in half:
$$P(X \le m) = F(m) = 0.5.$$

In the example, $F(x) = \dfrac{x^2}{16}$. So $m^2 = 8$ and $m = 2\sqrt{2} \approx 2.83$.

A **percentile** works in the same way with a different area. The 90th percentile is the value $p$ with $F(p) = 0.9$. Here $p^2 = 14.4$, so $p \approx 3.79$.

```diagram
view: [-0.6, 5, -0.7, 3]
width: 320
axes: { x: x, y: 'f(x)' }
alt: "A line that rises from the origin to x = 4, with the region under it shaded. A dashed line at the mean, 2.67, is a little to the left of a solid line at the median, 2.83, which cuts the area in half"
points: { A: ['8/3', 0], B: ['8/3', '5/3'], C: ['2sqrt(2)', 0], D: ['2sqrt(2)', '1.25sqrt(2)'], E: [4, 0], G: [4, 2.5] }
draw:
  - { type: region, fn: '0.625x', from: 0, to: '2sqrt(2)', color: accent }
  - { type: region, fn: '0.625x', from: '2sqrt(2)', to: 4, color: muted }
  - { type: function, fn: '0.625x', domain: [0, 4], color: accent }
  - { type: segment, from: E, to: G, color: accent }
  - { type: segment, from: A, to: B, dashed: true }
  - { type: segment, from: C, to: D }
  - { type: text, at: [2.45, -0.35], text: '\mu' }
  - { type: text, at: [3.05, -0.35], text: 'm' }
  - { type: text, at: [4, -0.35], text: '4' }
```

The mean and the median are usually different. Here there is a long, thin part on the left, and it pulls the mean to the left of the median. In a symmetrical distribution they are equal.

**Linear changes.** The rules for $Y = aX + b$ are the same as for [discrete random variables](/methods/learn/meth.discrete.linear-changes):
$$E(aX + b) = aE(X) + b, \qquad \text{Var}(aX + b) = a^2\,\text{Var}(X), \qquad \sigma_{aX + b} = |a|\,\sigma_X.$$

They are true for the same reason. For the mean, the integral splits up just as the sum did:
$$\int (ax + b)f(x)\,dx = a\int x f(x)\,dx + b\int f(x)\,dx = a\mu + b,$$
because the total area under $f$ is 1.

## Method

1. If the density has an unknown constant, find it first from the total area.
2. **Mean:** look for symmetry. If there is none, integrate $x f(x)$.
3. **Variance:** integrate $x^2 f(x)$, then subtract $\mu^2$. Take the square root for the standard deviation.
4. **Median or percentile:** find $F(x)$, set it equal to the probability, and solve. Reject any solution outside the interval.
5. **A linear change:** find the mean and standard deviation of $X$ first. Then use the rules.

## Worked examples

### Example 1
$X$ is equally likely to be anywhere from 3 to 15. Find its mean and standard deviation.

1. The mean is the middle of the interval: $\dfrac{3 + 15}{2} = 9$.
2. The variance is $\dfrac{(15 - 3)^2}{12} = 12$, so the standard deviation is $\sqrt{12} = 2\sqrt{3} \approx 3.46$.

### Example 2
$f(x) = \dfrac{3(1 - x^2)}{2}$ for $0 \le x \le 1$, and 0 elsewhere. Find the mean and variance of $X$.

1. $E(X) = \displaystyle\int_0^1 \frac{3(x - x^3)}{2}\,dx = \frac{3}{2}\left(\frac{1}{2} - \frac{1}{4}\right) = \frac{3}{8}$.
2. $E(X^2) = \displaystyle\int_0^1 \frac{3(x^2 - x^4)}{2}\,dx = \frac{3}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{5}$.
3. $\text{Var}(X) = \dfrac{1}{5} - \dfrac{9}{64} = \dfrac{19}{320}$.

### Example 3
The time $X$ hours that a repair takes has density function $f(x) = \dfrac{2(3 - x)}{9}$ for $0 \le x \le 3$, and 0 elsewhere. The mean is 1 hour. The cost is $C = 80X + 50$ dollars. Find the mean cost and the median time.

1. The mean cost is $80 \times 1 + 50 = 130$, so it is \$130.
2. For the median, $F(m) = \displaystyle\int_0^m \frac{2(3 - x)}{9}\,dx = \frac{6m - m^2}{9}$.
3. Set this equal to $\dfrac{1}{2}$: $m^2 - 6m + 4.5 = 0$, so $m = 3 \pm \dfrac{3\sqrt{2}}{2}$.
4. Only $m = 3 - \dfrac{3\sqrt{2}}{2} \approx 0.88$ is between 0 and 3. So half of the repairs take less than about $0.88$ hours.

## Watch out
- The mean is $\int x f(x)\,dx$. The integral of $f(x)$ alone is always 1.
- The median isn't always the middle of the interval, and it isn't always equal to the mean.
- $E(X^2)$ isn't the variance. Subtract $\mu^2$.
