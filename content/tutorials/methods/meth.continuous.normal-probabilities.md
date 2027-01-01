---
skill: meth.continuous.normal-probabilities
status: draft
terms:
  - term: quantile
    definition: The value that a random variable is below with a given probability. The 0.9 quantile is the same as the 90th percentile.
---
## Key ideas

**Areas from a calculator.** A [normal density function](/methods/learn/meth.continuous.normal) has no antiderivative that we can write down. So its areas are found with technology. On a CAS calculator this is the *normal cdf* command. It needs four things: the lower boundary, the upper boundary, $\sigma$ and $\mu$.

Suppose that the mass $X$ of a loaf of bread, in grams, is $N(700, 12^2)$. Then
$$P(690 \le X \le 715) \approx 0.6920.$$

If the region has only one boundary, use $-\infty$ or $\infty$ for the other, or a number many standard deviations away. So $P(X > 715)$ has lower boundary 715 and upper boundary $\infty$, which gives $0.1056$.

**Sketch before you calculate.** Draw the curve, mark the mean and shade the region. Then you can see whether the answer should be more or less than a half. Here 715 is above the mean, so $P(X > 715)$ must be less than $0.5$.

As for any continuous random variable, $P(X > 715)$ and $P(X \ge 715)$ are equal.

**Quantiles: from an area back to a value.** Sometimes the probability is known and the value isn't. What mass do only 10% of loaves fall below? The value $k$ with $P(X < k) = 0.1$ is the **quantile** for $0.1$. The *inverse normal* command finds it: $k \approx 684.62$ g.

Most calculators want the area to the *left* of the value. So for the heaviest 5% of loaves, use an area of $0.95$: $k \approx 719.74$ g.

For the middle 80% of loaves, 20% is left over, with 10% on each side. So the boundaries are the quantiles for $0.1$ and $0.9$, which are $684.62$ g and $715.38$ g. They are the same distance from the mean.

**An unknown mean or standard deviation.** The calculator commands need $\mu$ and $\sigma$. If one of them is unknown, use the *standard* normal distribution, where both are known.

Suppose $\mu = 50$ and $P(X < 44) = 0.2$. What is $\sigma$?

First find the standard score with an area of $0.2$ to its left. The inverse normal command with mean 0 and standard deviation 1 gives $z = -0.8416$. Then use the formula for a standard score:
$$z = \frac{x - \mu}{\sigma}, \qquad -0.8416 = \frac{44 - 50}{\sigma}, \qquad \sigma = \frac{-6}{-0.8416} \approx 7.13.$$

The standard score is negative because 44 is below the mean.

If both $\mu$ and $\sigma$ are unknown, you need two facts. Each one gives an equation $\mu + z\sigma = x$. Solve the pair.

**Conditional probabilities.** The [usual formula](/methods/learn/meth.probability.conditional) works, with an area on the top and an area on the bottom. For loaves,
$$P(X > 715 \mid X > 700) = \frac{P(X > 715)}{P(X > 700)} = \frac{0.1056}{0.5} \approx 0.2113.$$

The top is $P(X > 715 \text{ and } X > 700)$. A loaf over 715 g is automatically over 700 g, so this is just $P(X > 715)$.

**A normal probability inside a larger problem.** Often the normal distribution gives the probability for *one* item, and the question is about many. If a sample of 8 loaves is taken at random, the number over 715 g is [binomial](/methods/learn/meth.discrete.binomial) with $n = 8$ and $p = P(X > 715) = 0.1056$. The probability that exactly 2 are over 715 g is
$$\binom{8}{2} \times 0.1056^2 \times 0.8944^6 \approx 0.1599.$$

There are two random variables here. The mass is continuous and normal. The *number* of heavy loaves is discrete and binomial. Name both of them.

## Method

1. Define the random variable and write down its distribution.
2. Sketch the curve and shade the region.
3. **Value to probability:** normal cdf.
4. **Probability to value:** inverse normal, with the area to the left.
5. **Unknown $\mu$ or $\sigma$:** find $z$ with the inverse normal for $N(0, 1)$, then use $z = \dfrac{x - \mu}{\sigma}$.
6. **Many items:** find $p$ for one item, then use the binomial distribution.
7. Keep full accuracy in the calculator until the end. Give probabilities to 4 decimal places.

## Worked examples

### Example 1
The time $T$ minutes that a train takes is $N(42, 9)$. Find the probability that it takes between 40 and 47 minutes, and the time that it beats on 99% of days.

1. The standard deviation is $\sqrt{9} = 3$.
2. $P(40 < T < 47) \approx 0.6997$.
3. The train takes *less* than the time $k$ on 99% of days, so $P(T < k) = 0.99$. The inverse normal gives $k \approx 48.98$ minutes.

### Example 2
The diameters of bolts are normally distributed. 4% are less than $9.8$ mm and 10% are more than $10.3$ mm. Find the mean and standard deviation.

1. The area to the left of $9.8$ is $0.04$, so $z = -1.7507$. This gives $\mu - 1.7507\sigma = 9.8$.
2. The area to the left of $10.3$ is $0.9$, so $z = 1.2816$. This gives $\mu + 1.2816\sigma = 10.3$.
3. Subtract: $3.0322\sigma = 0.5$, so $\sigma \approx 0.16$ mm.
4. Then $\mu = 9.8 + 1.7507 \times 0.1649 \approx 10.09$ mm.

### Example 3
The mass of a peach is $N(160, 20^2)$, in grams. Peaches under 140 g are sold for juice. A box is packed with 10 of the *other* peaches, chosen at random. Find the probability that at least one in the box is over 200 g.

1. One peach in the box is known to be at least 140 g. So $p = P(X > 200 \mid X > 140) = \dfrac{0.02275}{0.84134} \approx 0.02704$.
2. The number in the box over 200 g is binomial with $n = 10$ and this $p$.
3. $P(\text{at least one}) = 1 - (1 - p)^{10} \approx 0.2398$.

## Watch out
- In $N(42, 9)$, give the calculator a standard deviation of 3, not 9.
- For "the top 5%", the area to the left is $0.95$.
- A value below the mean has a negative standard score. If $\sigma$ comes out negative, check the sign of $z$.
