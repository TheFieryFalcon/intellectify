---
skill: spec.inference.sample-means
status: draft
terms:
  - term: sample mean
    definition: The mean of the values in a random sample, written x̄; as a random variable that changes from sample to sample, X̄.
  - term: Central Limit Theorem
    definition: For large samples, the sample mean is approximately normally distributed, whatever the distribution of the population.
---
## Key ideas

**The sample mean as a random variable.** Let $X$ be a random variable with mean $\mu$ and standard deviation $\sigma$, for example the mass of a randomly chosen apple. Take a random sample of $n$ independent observations $X_1, X_2, \dots, X_n$. Their mean,
$$\bar{X} = \frac{X_1 + X_2 + \dots + X_n}{n},$$
is the **sample mean**. A different sample gives a different value, so $\bar{X}$ is itself a random variable. A particular sample's value is written $\bar{x}$.

**Its mean and standard deviation.** Two facts about independent random variables are needed: expected values add, $E(X_1 + X_2) = E(X_1) + E(X_2)$, and so do variances, $\text{Var}(X_1 + X_2) = \text{Var}(X_1) + \text{Var}(X_2)$. So the sum of the $n$ observations has mean $n\mu$ and variance $n\sigma^2$. Dividing by $n$ divides the mean by $n$ and the variance by $n^2$:
$$E(\bar{X}) = \mu$$
$$\text{Var}(\bar{X}) = \frac{\sigma^2}{n}, \qquad \text{SD}(\bar{X}) = \frac{\sigma}{\sqrt{n}}.$$
On average the sample mean is right, and its spread shrinks as the sample grows. For example, if $\mu = 50$, $\sigma = 12$ and $n = 36$, then $\bar{X}$ has mean 50 and standard deviation $\dfrac{12}{6} = 2$.

Because of the square root, halving the standard deviation needs four times as many observations.

**The Central Limit Theorem.** Simulation shows something more: take many samples of size $n$ from almost any population, even a very skewed one, and draw a histogram of their means. As $n$ grows, the histogram looks more and more like a normal curve, centered at $\mu$ with standard deviation $\dfrac{\sigma}{\sqrt{n}}$. This is the **Central Limit Theorem**. A common rule of thumb is that $n \ge 30$ is large enough. If $X$ itself is normal, $\bar{X}$ is exactly normal for every $n$.

```diagram
view: [18, 82, -2, 23]
width: 300
axes: { x: 'x', y: ' ', ticks: [10, 20] }
alt: "Two normal curves centered at 50: a wide, low one for single observations with standard deviation 10, and a tall, narrow one for sample means of 25 observations, with standard deviation 2"
draw:
  - { type: function, fn: '100e^(-(x - 50)^2/200)/(10sqrt(2pi))', domain: [20, 80], color: muted }
  - { type: function, fn: '100e^(-(x - 50)^2/8)/(2sqrt(2pi))', domain: [40, 60] }
  - { type: text, at: [62, 15], text: '\bar{X},\ n = 25', pos: c }
  - { type: text, at: [65, 4.6], text: 'X', pos: c }
```

**Probabilities for sample means.** Standardize as for any normal variable, using the standard deviation of $\bar{X}$:
$$Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}}.$$
For the example above, $P(\bar{X} > 52) = P(Z > 1) \approx 0.1587$.

**Using s in place of σ.** Usually $\sigma$ is unknown. For a large sample ($n \ge 30$), replace it with the sample's standard deviation $s$: the standardized statistic $\dfrac{\bar{X} - \mu}{s/\sqrt{n}}$ is still approximately standard normal.

## Method

1. Identify $\mu$, $\sigma$ (or $s$) and $n$.
2. The sample mean has mean $\mu$ and standard deviation $\dfrac{\sigma}{\sqrt{n}}$, and is approximately normal if $n \ge 30$ (exactly normal if $X$ is).
3. Standardize, or use the normal distribution on a calculator with these parameters.
4. For a total of $n$ observations, use mean $n\mu$ and standard deviation $\sigma\sqrt{n}$ instead.

## Worked examples

### Example 1
Bags of rice have masses with mean 1.02 kg and standard deviation 0.04 kg. A sample of 64 bags is taken. Find the mean and standard deviation of the sample mean.

1. $E(\bar{X}) = 1.02$ kg.
2. $\text{SD}(\bar{X}) = \dfrac{0.04}{\sqrt{64}} = 0.005$ kg.

### Example 2
For the bags in Example 1, find the probability that the sample mean is less than 1.01 kg.

1. $n = 64$ is large, so $\bar{X}$ is approximately normal with mean 1.02 and standard deviation 0.005.
2. $P(\bar{X} < 1.01) = P\left(Z < \dfrac{1.01 - 1.02}{0.005}\right) = P(Z < -2) \approx 0.0228$.

### Example 3
A population has standard deviation 9. How large a sample is needed for the standard deviation of the sample mean to be at most 1.5?

1. Need $\dfrac{9}{\sqrt{n}} \le 1.5$, so $\sqrt{n} \ge 6$.
2. So $n \ge 36$: a sample of at least 36.

## Watch out
- The spread of $\bar{X}$ is $\dfrac{\sigma}{\sqrt{n}}$, not $\sigma$ and not $\dfrac{\sigma}{n}$.
- The Central Limit Theorem is about the sample mean, not about the individual values.
- Give probabilities to 4 decimal places.
