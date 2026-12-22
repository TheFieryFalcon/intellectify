---
skill: meth.proportions.sample-proportions
status: draft
terms:
  - term: population proportion
    definition: The fraction of a whole population that has some property. It is written p, and is usually unknown.
  - term: sample proportion
    definition: The fraction of a sample that has some property. It is written p̂, and changes from sample to sample.
---
## Key ideas

**Two different proportions.** Suppose that 40% of the adults in a city own a bicycle. This is the **population proportion**, $p = 0.4$. It is a fixed number, although in real life we usually don't know it.

Now take a [random sample](/methods/learn/meth.proportions.sampling) of 150 adults, and find that 66 of them own a bicycle. The **sample proportion** is
$$\hat{p} = \frac{66}{150} = 0.44.$$

The symbol $\hat{p}$ is read "p hat". Another sample would have a different number of owners, so it would give a different $\hat{p}$. Before the sample is taken, $\hat{p}$ is a random variable.

**Where the distribution comes from.** Let $X$ be the number of owners in a sample of size $n$. Each person chosen is an owner with probability $p$. So $X$ is [binomial](/methods/learn/meth.discrete.binomial), with mean $np$ and variance $np(1 - p)$. (The population must be much larger than the sample, so that taking people out hardly changes $p$.)

The sample proportion is $X$ divided by $n$:
$$\hat{p} = \frac{X}{n}.$$

So $\hat{p}$ can only be $0, \dfrac{1}{n}, \dfrac{2}{n}, \dots, 1$, and $P\left(\hat{p} = \dfrac{x}{n}\right) = P(X = x)$. For a small sample, use the binomial distribution directly.

**The mean and standard deviation of p̂.** Dividing by $n$ is a [linear change](/methods/learn/meth.discrete.linear-changes). It divides the mean by $n$ and the variance by $n^2$:
$$E(\hat{p}) = \frac{np}{n} = p, \qquad \text{Var}(\hat{p}) = \frac{np(1 - p)}{n^2} = \frac{p(1 - p)}{n}.$$

So the standard deviation is
$$\sigma_{\hat{p}} = \sqrt{\frac{p(1 - p)}{n}}.$$

The mean says that $\hat{p}$ is centered on the true value $p$. It isn't biased. The standard deviation says how far from $p$ a typical sample is. For the bicycles, it is $\sqrt{\dfrac{0.4 \times 0.6}{150}} = 0.04$. So values such as $0.44$ and $0.36$ are not unusual.

There is an $n$ on the bottom, inside the square root. So larger samples have a smaller spread. To *halve* the standard deviation, you need *four* times as many people.

**The shape.** Imagine taking thousands of samples of size $n$ and drawing a histogram of all the values of $\hat{p}$. A [simulation](/methods/learn/meth.proportions.sampling) on a computer does this quickly. The histogram of $\hat{p}$ is centered at $p$. For larger $n$ it gets narrower, and its shape gets closer and closer to a normal curve. Here it is for $n = 50$ and $p = 0.4$, with the curve drawn over it.

```diagram
view: [-9.6, 10.6, -1.9, 6.4]
width: 420
alt: "A histogram of sample proportions with a normal curve over it. The columns rise to a peak at 0.4 and fall away on both sides, close to the curve"
points: { L: [-9.4, 0], R: [10, 0] }
draw:
  - { type: region, fn: '0.363', from: -8.5, to: -7.5, color: muted }
  - { type: region, fn: '0.707', from: -7.5, to: -6.5, color: muted }
  - { type: region, fn: '1.246', from: -6.5, to: -5.5, color: muted }
  - { type: region, fn: '1.994', from: -5.5, to: -4.5, color: muted }
  - { type: region, fn: '2.908', from: -4.5, to: -3.5, color: muted }
  - { type: region, fn: '3.878', from: -3.5, to: -2.5, color: muted }
  - { type: region, fn: '4.739', from: -2.5, to: -1.5, color: muted }
  - { type: region, fn: '5.321', from: -1.5, to: -0.5, color: muted }
  - { type: region, fn: '5.499', from: -0.5, to: 0.5, color: muted }
  - { type: region, fn: '5.237', from: 0.5, to: 1.5, color: muted }
  - { type: region, fn: '4.602', from: 1.5, to: 2.5, color: muted }
  - { type: region, fn: '3.735', from: 2.5, to: 3.5, color: muted }
  - { type: region, fn: '2.801', from: 3.5, to: 4.5, color: muted }
  - { type: region, fn: '1.942', from: 4.5, to: 5.5, color: muted }
  - { type: region, fn: '1.245', from: 5.5, to: 6.5, color: muted }
  - { type: region, fn: '0.738', from: 6.5, to: 7.5, color: muted }
  - { type: region, fn: '0.404', from: 7.5, to: 8.5, color: muted }
  - { type: function, fn: '5.5279e^(-x^2/24)', domain: [-9.3, 9.3], color: accent }
  - { type: segment, from: L, to: R }
  - { type: text, at: [-7.5, -0.6], text: '0.25' }
  - { type: text, at: [-5, -0.6], text: '0.3' }
  - { type: text, at: [0, -0.6], text: '0.4' }
  - { type: text, at: [5, -0.6], text: '0.5' }
  - { type: text, at: [7.5, -0.6], text: '0.55' }
  - { type: text, at: [10.2, -0.6], text: '\hat{p}' }
```

So for a large sample, $\hat{p}$ is **approximately normal**:
$$\hat{p} \text{ is approximately } N\left(p, \frac{p(1 - p)}{n}\right).$$

How large is large enough? If $p$ is near 0 or 1, the distribution is squashed against one end, and a larger sample is needed. A common rule is that $np$ and $n(1 - p)$ should both be at least 10. In words, expect at least 10 successes and at least 10 failures.

**Probabilities for p̂.** Once $\hat{p}$ is approximately normal, use the [normal distribution](/methods/learn/meth.continuous.normal-probabilities) as usual, with mean $p$ and standard deviation $\sigma_{\hat{p}}$. For the bicycles, the probability that more than 45% of the sample are owners is
$$P(\hat{p} > 0.45) \approx 0.1056, \qquad \text{using } \mu = 0.4 \text{ and } \sigma = 0.04.$$

This is an approximation. The binomial distribution gives $0.1061$ for more than 67.5 owners, which is very close.

## Method

1. Write down $p$ and $n$. The value $p$ is for the *population*.
2. **Mean and standard deviation:** $p$ and $\sqrt{\dfrac{p(1 - p)}{n}}$.
3. **Small sample:** change the question into one about $X = n\hat{p}$, and use the binomial distribution.
4. **Large sample:** check that $np$ and $n(1 - p)$ are at least 10. Then use the normal distribution with the mean and standard deviation from step 2.
5. **Unknown $n$:** find the standard deviation that is needed, then solve $\sqrt{\dfrac{p(1 - p)}{n}} = \sigma_{\hat{p}}$. Round $n$ up.

## Worked examples

### Example 1
In a large population, 20% of people are left-handed. Find the mean and standard deviation of $\hat{p}$ for random samples of 64 people.

1. The mean is $p = 0.2$.
2. The standard deviation is $\sqrt{\dfrac{0.2 \times 0.8}{64}} = \sqrt{0.0025} = 0.05$.

### Example 2
30% of the drivers in a city are under 30. A random sample of 200 drivers is taken. Find the probability that fewer than 25% of the sample are under 30.

1. $np = 60$ and $n(1 - p) = 140$ are both at least 10, so $\hat{p}$ is approximately normal.
2. The mean is $0.3$ and the standard deviation is $\sqrt{\dfrac{0.3 \times 0.7}{200}} \approx 0.0324$.
3. $P(\hat{p} < 0.25) \approx 0.0614$.

### Example 3
A fair coin is tossed 6 times. Find the probability that the proportion of heads is more than $0.7$.

1. The sample is small, so use the number of heads, $X \sim \text{Bin}(6, 0.5)$.
2. $\hat{p} > 0.7$ means that $X > 4.2$, so $X$ is 5 or 6.
3. $P(X = 5) + P(X = 6) = \dfrac{6}{64} + \dfrac{1}{64} = \dfrac{7}{64}$.

## Watch out
- $p$ is a fixed number for the population. $\hat{p}$ changes from sample to sample.
- The standard deviation has $n$ *inside* the square root.
- Don't round the standard deviation before using it in the calculator.
