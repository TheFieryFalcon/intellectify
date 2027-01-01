---
skill: meth.proportions.confidence-intervals
status: draft
terms:
  - term: interval estimate
    definition: A range of values, worked out from a sample, that is likely to contain an unknown number such as a population proportion.
  - term: confidence interval
    definition: An interval estimate made in a way that contains the true value for a stated percentage of samples.
  - term: confidence level
    definition: The percentage of samples for which a confidence interval contains the true value, such as 95%.
---
## Key ideas

**One number isn't enough.** A council wants to know what proportion $p$ of its residents would use a new library. In a random sample of 150 residents, 60 say that they would. So the [sample proportion](/methods/learn/meth.proportions.sample-proportions) is $\hat{p} = \dfrac{60}{150} = 0.4$.

This is our best single estimate of $p$, but it is almost certainly not exactly right. Another sample would give another $\hat{p}$. It is more honest to give a range, such as "between 0.32 and 0.48". A range of values worked out from a sample is an **interval estimate**.

**How far from p is a sample proportion?** For large samples, $\hat{p}$ is approximately normal with mean $p$ and standard deviation $\sqrt{\dfrac{p(1 - p)}{n}}$. The middle 95% of a [normal distribution](/methods/learn/meth.continuous.normal-probabilities) is within $1.96$ standard deviations of its mean. So for about 95% of samples,

$$\text{the distance from } \hat{p} \text{ to } p \text{ is at most } 1.96\sqrt{\frac{p(1 - p)}{n}}.$$

**Turning it around.** If $\hat{p}$ is within some distance of $p$, then $p$ is within the same distance of $\hat{p}$. So start from the $\hat{p}$ that we know, and go this distance to each side. For about 95% of samples, the interval we get contains $p$.

There is one problem: the distance depends on $p$, which we don't know. But in a large sample $\hat{p}$ is close to $p$, so we use $\hat{p}$ in its place. This gives the approximate 95% **confidence interval** for $p$:

$$\hat{p} - 1.96\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \le p \le \hat{p} + 1.96\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}.$$

For the library, $\sqrt{\dfrac{0.4 \times 0.6}{150}} = 0.04$. The interval goes from $0.4 - 1.96 \times 0.04 = 0.3216$ to $0.4 + 1.96 \times 0.04 = 0.4784$.

**Other levels.** The 95% is the **confidence level**. For another level, only the number $1.96$ changes. We call this number $z$. The middle part of the standard normal distribution, from $-z$ to $z$, must have an area equal to the confidence level.

| Confidence level | 90% | 95% | 99% |
|---|---|---|---|
| $z$ | $1.645$ | $1.960$ | $2.576$ |

To find $z$ for 90%, notice that 5% is left over on each side. So the area to the left of $z$ is $0.95$, and the inverse normal function on a calculator gives $z \approx 1.645$. In general,

$$\hat{p} - z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \le p \le \hat{p} + z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}.$$

A higher level needs a larger $z$, so the interval is wider.

**What 95% confident means.** Imagine that ten people each take their own random sample from the same population, and each works out a 95% confidence interval. They get ten different intervals. In the diagram, the dashed line is the true value $p$, and each dot is a $\hat{p}$.

```diagram
view: [-4.8, 5, -0.7, 5.6]
width: 400
alt: "Ten horizontal intervals, one above the other, with a dot in the middle of each. A dashed vertical line marks the true proportion p. Nine of the intervals cross the line. The seventh is completely to the right of it"
points: { A: [0, -0.1], B: [0, 5.4] }
draw:
  - { type: segment, from: A, to: B, dashed: true, color: ink }
  - { type: segment, from: [-1.61, 5.0], to: [2.31, 5.0], color: accent }
  - { type: point, at: [0.35, 5.0] }
  - { type: segment, from: [-2.86, 4.5], to: [1.06, 4.5], color: accent }
  - { type: point, at: [-0.9, 4.5] }
  - { type: segment, from: [-0.76, 4.0], to: [3.16, 4.0], color: accent }
  - { type: point, at: [1.2, 4.0] }
  - { type: segment, from: [-2.21, 3.5], to: [1.71, 3.5], color: accent }
  - { type: point, at: [-0.25, 3.5] }
  - { type: segment, from: [-1.21, 3.0], to: [2.71, 3.0], color: accent }
  - { type: point, at: [0.75, 3.0] }
  - { type: segment, from: [-3.46, 2.5], to: [0.46, 2.5], color: accent }
  - { type: point, at: [-1.5, 2.5] }
  - { type: segment, from: [0.39, 2.0], to: [4.31, 2.0], color: bad }
  - { type: point, at: [2.35, 2.0] }
  - { type: segment, from: [-1.86, 1.5], to: [2.06, 1.5], color: accent }
  - { type: point, at: [0.1, 1.5] }
  - { type: segment, from: [-2.56, 1.0], to: [1.36, 1.0], color: accent }
  - { type: point, at: [-0.6, 1.0] }
  - { type: segment, from: [-1.01, 0.5], to: [2.91, 0.5], color: accent }
  - { type: point, at: [0.95, 0.5] }
  - { type: text, at: [0, -0.45], text: 'p' }
```

Nine of these intervals contain $p$. One misses, because its sample happened to have an unusually high $\hat{p}$. If thousands of people did this, about 95% of the intervals would contain $p$ and about 5% wouldn't.

So the 95% describes the *method*. The number $p$ is fixed, and it is the intervals that move. Once you have worked out an interval such as $0.3216 \le p \le 0.4784$, either it contains $p$ or it doesn't, and you can't tell which. We say that we are "95% confident" that it does.

**Using an interval to check a claim.** The values inside the interval are the ones that fit the sample well. Suppose that the mayor claims that half of the residents would use the library. The value $0.5$ is outside the interval, so the sample is evidence against the claim. The value $0.45$ is inside, so the sample is consistent with it. That doesn't *prove* that $p = 0.45$: every other value in the interval is consistent too.

**Working back.** An interval is symmetrical about $\hat{p}$. So if you know its ends $a$ and $b$,

$$\hat{p} = \frac{a + b}{2} \qquad \text{and} \qquad z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = \frac{b - a}{2}.$$

The first equation gives $\hat{p}$. The second then gives $n$ if you know $z$, or $z$ if you know $n$.

## Method

1. Find $\hat{p} = \dfrac{x}{n}$. Check that the sample is random and large: at least 10 successes and at least 10 failures.
2. Find $z$ for the confidence level.
3. Work out $\hat{p} \pm z\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$. Keep full accuracy until the end.
4. **To judge a claimed value:** see if it is inside the interval, and say what this suggests.
5. **To work back:** find the middle and half the width, and use them as above.
6. **Many intervals:** the number that contain $p$ is [binomial](/methods/learn/meth.discrete.binomial), with the confidence level as the probability of success.

## Worked examples

### Example 1
In a random sample of 500 drivers, 120 had been driving for less than 5 years. Find an approximate 95% confidence interval for the proportion of all drivers who have been driving for less than 5 years.

1. $\hat{p} = \dfrac{120}{500} = 0.24$.
2. $\sqrt{\dfrac{0.24 \times 0.76}{500}} \approx 0.0191$, and $z = 1.96$ for 95%.
3. The ends are $0.24 \pm 1.96 \times 0.0191$, using full accuracy.
4. The interval is $0.2026 \le p \le 0.2774$.

### Example 2
A 90% confidence interval for a proportion is $0.255 \le p \le 0.345$, with the ends rounded. It came from a random sample of 280 people. How many people in the sample were successes?

1. The sample proportion is in the middle: $\hat{p} = \dfrac{0.255 + 0.345}{2} = 0.3$.
2. $\hat{p} = \dfrac{x}{n}$, so $x = 0.3 \times 280 = 84$. There were 84 successes.

### Example 3
Six students each take their own random sample from the same large population, and each finds a 90% confidence interval for $p$. Find the probability that at least five of the intervals contain $p$.

1. Each interval contains $p$ with probability $0.9$, independently of the others.
2. The number that contain $p$ is $X \sim \text{Bin}(6, 0.9)$.
3. $P(X \ge 5) = 6 \times 0.9^5 \times 0.1 + 0.9^6 \approx 0.8857$.

## Watch out
- "95% confident" doesn't mean that 95% of the population is in the interval. The interval is about $p$, one number.
- Use $\hat{p}$, not $p$, inside the square root. You don't know $p$.
- An interval only allows for the luck of random sampling. It can't repair a biased sample.
