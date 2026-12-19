---
skill: spec.inference.confidence-intervals
status: draft
terms:
  - term: confidence interval
    definition: An interval worked out from a sample that, over many samples, contains the true mean for a stated proportion of them.
  - term: margin of error
    definition: Half the width of a confidence interval, z·s/√n for the mean.
---
## Key ideas

**Estimating μ.** A sample mean $\bar{x}$ is a single-number estimate of the population mean $\mu$, and it is almost never exactly right. An interval estimate gives a range of plausible values instead, with a statement of how often such ranges catch $\mu$.

**Where the interval comes from.** By the [Central Limit Theorem](/specialist/learn/spec.inference.sample-means), for large $n$ the standardized sample mean is approximately standard normal, and 95% of the standard normal lies between $-1.96$ and $1.96$:
$$P\left(-1.96 < \frac{\bar{X} - \mu}{\sigma/\sqrt{n}} < 1.96\right) \approx 0.95.$$
Rearranging the inequalities to have $\mu$ in the middle:
$$P\left(\bar{X} - 1.96\frac{\sigma}{\sqrt{n}} < \mu < \bar{X} + 1.96\frac{\sigma}{\sqrt{n}}\right) \approx 0.95.$$
So the random interval $\bar{X} \pm 1.96\dfrac{\sigma}{\sqrt{n}}$ contains $\mu$ for about 95% of samples.

**The confidence interval.** From one sample, with $\sigma$ replaced by the sample standard deviation $s$ (fine for $n \ge 30$), the **confidence interval** for $\mu$ is
$$\bar{x} - z\frac{s}{\sqrt{n}} < \mu < \bar{x} + z\frac{s}{\sqrt{n}}.$$
Here $z$ depends on the confidence level: the middle 90%, 95% or 99% of the standard normal lies within $\pm 1.645$, $\pm 1.960$ or $\pm 2.576$. Calculators find these, and the interval itself, directly.

For example, a sample of 100 has $\bar{x} = 52.3$ and $s = 8.1$. The 95% interval is $52.3 \pm 1.96 \times 0.81 = 52.3 \pm 1.59$, that is $(50.71, 53.89)$.

**Margin of error.** The **margin of error** is the half-width $E = z\dfrac{s}{\sqrt{n}}$, so the interval is $\bar{x} \pm E$. Given an interval, $\bar{x}$ is its midpoint and $E$ is half its width.

- A higher confidence level needs a larger $z$, so a wider interval.
- A larger sample gives a narrower interval: four times the sample halves the width.
- For a margin of error at most $E$, solve $z\dfrac{\sigma}{\sqrt{n}} \le E$: $n \ge \left(\dfrac{z\sigma}{E}\right)^2$, rounded up, using an estimate of $\sigma$.

**What the confidence level means.** The 95% describes the method, not one interval. Imagine taking 20 samples and computing a 95% interval from each. Each interval is centered at its own $\bar{x}$, so they move around; on average 19 of the 20 contain $\mu$, and about one misses. For a particular interval such as $(50.71, 53.89)$, $\mu$ either is or isn't inside; it is not right to say there is a 95% probability that $\mu$ is in it.

```diagram
view: [44, 56, -0.8, 10.6]
width: 280
axes: false
alt: "Twenty 95% confidence intervals from twenty samples, drawn as horizontal segments; a vertical dashed line marks the true mean 50; nineteen intervals cross it and one, the fourteenth, misses it entirely"
draw:
  - { type: line, x: 50, dashed: true, color: muted }
  - { type: segment, from: [47.3, 0.5], to: [51.9, 0.5] }
  - { type: segment, from: [48.9, 1.0], to: [53.5, 1.0] }
  - { type: segment, from: [46.6, 1.5], to: [51.2, 1.5] }
  - { type: segment, from: [48.1, 2.0], to: [52.7, 2.0] }
  - { type: segment, from: [49.4, 2.5], to: [54.0, 2.5] }
  - { type: segment, from: [47.9, 3.0], to: [52.5, 3.0] }
  - { type: segment, from: [45.9, 3.5], to: [50.5, 3.5] }
  - { type: segment, from: [48.5, 4.0], to: [53.1, 4.0] }
  - { type: segment, from: [47.0, 4.5], to: [51.6, 4.5] }
  - { type: segment, from: [48.8, 5.0], to: [53.4, 5.0] }
  - { type: segment, from: [46.9, 5.5], to: [51.5, 5.5] }
  - { type: segment, from: [48.2, 6.0], to: [52.8, 6.0] }
  - { type: segment, from: [47.6, 6.5], to: [52.2, 6.5] }
  - { type: segment, from: [50.6, 7.0], to: [55.2, 7.0], color: bad }
  - { type: segment, from: [46.4, 7.5], to: [51.0, 7.5] }
  - { type: segment, from: [48.6, 8.0], to: [53.2, 8.0] }
  - { type: segment, from: [47.4, 8.5], to: [52.0, 8.5] }
  - { type: segment, from: [46.2, 9.0], to: [50.8, 9.0] }
  - { type: segment, from: [48.4, 9.5], to: [53.0, 9.5] }
  - { type: segment, from: [47.7, 10.0], to: [52.3, 10.0] }
  - { type: text, at: [50, -0.1], text: '\mu', pos: s }
```

## Method

1. Find $\bar{x}$, $s$ (or $\sigma$) and $n$, and check $n \ge 30$.
2. Choose $z$ for the confidence level.
3. Compute $E = z\dfrac{s}{\sqrt{n}}$, and the interval $\bar{x} \pm E$.
4. To work backward from an interval: $\bar{x}$ is the midpoint and $E$ is half the width.
5. For a sample size, solve $z\dfrac{\sigma}{\sqrt{n}} \le E$ and round up.

## Worked examples

### Example 1
A sample of 40 batteries has mean life 31.5 hours and standard deviation 2.4 hours. Find a 90% confidence interval for the mean life.

1. $\dfrac{s}{\sqrt{n}} = \dfrac{2.4}{\sqrt{40}} \approx 0.3795$.
2. $E = 1.645 \times 0.3795 \approx 0.624$.
3. The interval is $(30.88, 32.12)$ hours.

### Example 2
How large a sample is needed for a 95% confidence interval with margin of error at most 0.5, if $\sigma$ is about 4?

1. $1.96 \times \dfrac{4}{\sqrt{n}} \le 0.5$ gives $\sqrt{n} \ge 15.68$.
2. $n \ge 245.9$, so a sample of 246.

### Example 3
A 95% confidence interval from a sample of 64 is $(12.4, 13.6)$. Find $\bar{x}$ and $s$.

1. The midpoint: $\bar{x} = 13$. Half the width: $E = 0.6$.
2. $1.96 \times \dfrac{s}{8} = 0.6$, so $s \approx 2.45$.

## Watch out
- Use $\dfrac{s}{\sqrt{n}}$, not $s$, in the margin of error.
- Round sample sizes up, never to the nearest.
- A 95% interval doesn't contain 95% of the data values; it is an estimate of the mean.
