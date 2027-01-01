---
skill: meth.continuous.normal
status: draft
terms:
  - term: normal distribution
    definition: A continuous distribution with a symmetrical, bell-shaped density function. Its mean μ fixes the center and its standard deviation σ fixes the spread. It is written N(μ, σ²).
  - term: normal curve
    definition: The bell-shaped graph of the density function of a normal distribution.
  - term: standard score
    definition: The number of standard deviations that a value is above the mean, z = (x − μ)/σ. It is negative for a value below the mean.
  - term: standard normal distribution
    definition: The normal distribution with mean 0 and standard deviation 1. A random variable with this distribution is written Z.
---
## Key ideas

**A shape that keeps turning up.** Measure the heights of thousands of adults of the same sex, or the masses of loaves from one machine. Draw a [histogram](/methods/learn/meth.continuous.pdfs). In both cases most values are close to the mean, fewer are farther away, and very few are far away. The histogram is nearly symmetrical, and looks like a bell.

The smooth curve that fits this shape is the **normal curve**. A random variable with this density function has a **normal distribution**. If its mean is $\mu$ and its standard deviation is $\sigma$, we write
$$X \sim N(\mu, \sigma^2).$$

The second number is the *variance*. So $X \sim N(50, 9)$ has a standard deviation of 3.

The density function is
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}.$$

You don't need to learn this formula, and it has no antiderivative that we can write down. A calculator finds the areas. But the formula explains the shape.

**Features of the normal curve.**

- It is symmetrical about $x = \mu$, because the formula depends only on the *squared* distance from $\mu$. So the mean and the median are both $\mu$.
- It is highest at $x = \mu$, where the index is 0.
- It has [points of inflection](/methods/learn/meth.further-differentiation.concavity) at $x = \mu - \sigma$ and $x = \mu + \sigma$. Between them it is concave down. Outside them it is concave up.
- It approaches the $x$-axis on both sides but never reaches it.
- The total area under it is 1.

**What μ and σ do.** Changing $\mu$ slides the curve left or right without changing its shape. Changing $\sigma$ changes its width. A larger $\sigma$ gives a wider curve, and because the area must stay 1, it is also lower. If $\sigma$ is doubled, the curve is twice as wide and half as high.

**The 68–95–99.7 rule.** For *every* normal distribution, whatever $\mu$ and $\sigma$ are:

- about 68% of values are within 1 standard deviation of the mean;
- about 95% are within 2 standard deviations;
- about 99.7% are within 3 standard deviations.

```diagram
view: [-3.9, 4.1, -1.1, 3]
width: 420
alt: "A normal curve with its horizontal axis marked at the mean and at 1, 2 and 3 standard deviations on each side. The region within 1 standard deviation is shaded strongly and the regions from 1 to 2 are shaded lightly"
points: { L: [-3.8, 0], R: [3.8, 0], A: [-1, 0], B: [1, 0], C: [0, 0], AA: [-1, '2.6e^(-0.5)'], BB: [1, '2.6e^(-0.5)'], CC: [0, 2.6], D: [-2, 0], E: [2, 0], DD: [-2, '2.6e^(-2)'], EE: [2, '2.6e^(-2)'] }
draw:
  - { type: region, fn: '2.6e^(-x^2/2)', from: -1, to: 1, color: accent }
  - { type: region, fn: '2.6e^(-x^2/2)', from: -2, to: -1, color: muted }
  - { type: region, fn: '2.6e^(-x^2/2)', from: 1, to: 2, color: muted }
  - { type: function, fn: '2.6e^(-x^2/2)', domain: [-3.6, 3.6], color: accent }
  - { type: segment, from: L, to: R }
  - { type: segment, from: C, to: CC, dashed: true }
  - { type: segment, from: A, to: AA }
  - { type: segment, from: B, to: BB }
  - { type: segment, from: D, to: DD }
  - { type: segment, from: E, to: EE }
  - { type: text, at: [0, -0.35], text: '\mu' }
  - { type: text, at: [-1, -0.35], text: '\mu - \sigma' }
  - { type: text, at: [1, -0.35], text: '\mu + \sigma' }
  - { type: text, at: [-2.1, -0.35], text: '\mu - 2\sigma' }
  - { type: text, at: [2.1, -0.35], text: '\mu + 2\sigma' }
  - { type: text, at: [-0.5, 0.8], text: '34\%' }
  - { type: text, at: [0.5, 0.8], text: '34\%' }
  - { type: text, at: [-1.45, 0.25], text: '13.5\%' }
  - { type: text, at: [1.45, 0.25], text: '13.5\%' }
  - { type: text, at: [-2.95, 0.4], text: '2.5\%' }
  - { type: text, at: [2.95, 0.4], text: '2.5\%' }
```

Symmetry splits these up. About 5% of values are more than 2 standard deviations from the mean, so about 2.5% are above $\mu + 2\sigma$ and about 2.5% are below $\mu - 2\sigma$.

**Standard scores.** The rule works because only one thing matters for a normal distribution: how many standard deviations a value is from the mean. This number is the **standard score**, or $z$-score:
$$z = \frac{x - \mu}{\sigma}.$$

Suppose test scores have mean 60 and standard deviation 8. A score of 72 has $z = \dfrac{72 - 60}{8} = 1.5$, so it is 1.5 standard deviations above the mean. A score of 56 has $z = -0.5$, so it is half a standard deviation *below* the mean.

Standard scores let you compare values from different distributions. A score of 72 here is better, compared with the other students, than a score of 80 on a test with mean 70 and standard deviation 10, where $z = 1$.

To go back from a standard score to a value, rearrange: $x = \mu + z\sigma$.

**The standard normal distribution.** Change every value of $X$ to its standard score:
$$Z = \frac{X - \mu}{\sigma}.$$

This is a [linear change](/methods/learn/meth.continuous.expectation). Subtracting $\mu$ moves the mean to 0. Dividing by $\sigma$ makes the standard deviation 1. If $X$ is normal, then so is $Z$. So $Z \sim N(0, 1)$, which is the **standard normal distribution**.

This turns any normal probability into one about $Z$. If $X \sim N(60, 8^2)$, then $P(X < 72) = P(Z < 1.5)$.

By symmetry about 0, for any number $a$:
$$P(Z < -a) = P(Z > a) = 1 - P(Z < a).$$

**When does a normal model fit?** It suits measurements that are the result of many small, independent effects, such as heights, masses of manufactured items or errors in measurement. Before using one, check that

- the variable is continuous (or takes so many values that it is nearly so);
- its histogram is roughly symmetrical, with one peak in the middle;
- about 68% of the data are within one standard deviation of the mean, and about 95% within two.

A distribution with a long part on one side, such as incomes or waiting times, isn't normal. Here is a quick test for something that can't be negative. If 0 is only one standard deviation below the mean, a normal model would say that about 16% of the values are negative. So it can't be right.

## Method

1. Write down $\mu$ and $\sigma$. If you are given $N(\mu, \sigma^2)$, take the square root of the second number.
2. Sketch the curve, mark $\mu$, and shade the region you want.
3. Find the standard score of each boundary.
4. If the standard scores are whole numbers from $-3$ to $3$, use the 68–95–99.7 rule. Use symmetry to split the areas.

## Worked examples

### Example 1
$X \sim N(20, 25)$. Find the standard score of 12, and the value with standard score $1.8$.

1. The standard deviation is $\sqrt{25} = 5$.
2. For 12, $z = \dfrac{12 - 20}{5} = -1.6$.
3. The value with $z = 1.8$ is $x = 20 + 1.8 \times 5 = 29$.

### Example 2
The volume of juice in a carton is normal with mean 1010 mL and standard deviation 5 mL. Use the 68–95–99.7 rule to estimate the percentage of cartons with between 1000 mL and 1015 mL.

1. The standard scores are $\dfrac{1000 - 1010}{5} = -2$ and $\dfrac{1015 - 1010}{5} = 1$.
2. From $z = -2$ to the mean is half of 95%, which is 47.5%.
3. From the mean to $z = 1$ is half of 68%, which is 34%.
4. The total is about 81.5%.

### Example 3
$P(Z < 0.7) = p$. Write $P(-0.7 < Z < 0.7)$ in terms of $p$.

1. By symmetry, $P(Z < -0.7) = P(Z > 0.7) = 1 - p$.
2. So $P(-0.7 < Z < 0.7) = p - (1 - p) = 2p - 1$.

## Watch out
- In $N(100, 16)$ the standard deviation is 4, not 16.
- The 68–95–99.7 rule is only for normal distributions, and its percentages are rounded.
- A larger standard deviation makes the curve lower, not higher.
