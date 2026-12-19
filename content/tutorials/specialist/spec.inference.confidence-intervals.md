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

**Estimating μ.** A sample mean $\bar{x}$ estimates the population mean $\mu$, but it is almost never exactly right: another sample would give a different $\bar{x}$. A better answer is a range of plausible values for $\mu$, together with a statement of how often ranges made this way contain $\mu$.

**Where 1.96 comes from.** For large $n$, the [sample mean](/specialist/learn/spec.inference.sample-means) is approximately normal, so the standardized mean $Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}}$ is approximately standard normal. For the standard normal, $P(Z < 1.96) = 0.975$, so 2.5% lies above 1.96, 2.5% lies below $-1.96$ by symmetry, and the middle 95% lies between them:
$$P\left(-1.96 < \frac{\bar{X} - \mu}{\sigma/\sqrt{n}} < 1.96\right) \approx 0.95.$$

**Turning it round.** Multiply each part of the inequality by $\dfrac{\sigma}{\sqrt{n}}$, which is positive:
$$-1.96\frac{\sigma}{\sqrt{n}} < \bar{X} - \mu < 1.96\frac{\sigma}{\sqrt{n}}.$$
This says that $\bar{X}$ is within $1.96\dfrac{\sigma}{\sqrt{n}}$ of $\mu$. That is the same as saying $\mu$ is within $1.96\dfrac{\sigma}{\sqrt{n}}$ of $\bar{X}$:
$$\bar{X} - 1.96\frac{\sigma}{\sqrt{n}} < \mu < \bar{X} + 1.96\frac{\sigma}{\sqrt{n}}.$$
So the interval $\bar{X} \pm 1.96\dfrac{\sigma}{\sqrt{n}}$, worked out from a sample, contains $\mu$ for about 95% of samples.

**The confidence interval.** In practice $\sigma$ is unknown, so it is replaced by the sample standard deviation $s$, which is fine for $n \ge 30$. The 95% **confidence interval** for $\mu$ is then
$$\bar{x} - 1.96\frac{s}{\sqrt{n}} < \mu < \bar{x} + 1.96\frac{s}{\sqrt{n}}.$$
For example, a sample of 100 has $\bar{x} = 52.3$ and $s = 8.1$. Then $\dfrac{s}{\sqrt{n}} = \dfrac{8.1}{10} = 0.81$, and $1.96 \times 0.81 \approx 1.59$, so the interval is $52.3 \pm 1.59$, that is $(50.71, 53.89)$.

**Other confidence levels.** For a different level, replace 1.96 by the $z$ that has that proportion of the standard normal between $-z$ and $z$. The most common are:

| Level | 90% | 95% | 99% |
|---|---|---|---|
| $z$ | 1.645 | 1.960 | 2.576 |

For any level, the part left over is split equally between the two tails. For 80%, each tail has 10%, so $P(Z < z) = 0.9$ and the calculator's inverse normal gives $z \approx 1.2816$.

**Margin of error.** The **margin of error** is the distance from $\bar{x}$ to either end of the interval, $E = z\dfrac{s}{\sqrt{n}}$, so the interval is $\bar{x} \pm E$. Working backward from an interval, $\bar{x}$ is its midpoint and $E$ is half its width.

The formula for $E$ shows how the width changes. A higher confidence level has a larger $z$, so a wider interval. A larger sample has a larger $\sqrt{n}$, so a narrower interval; four times the sample halves the width, since $\sqrt{4} = 2$.

**Choosing a sample size.** For a margin of error of at most $E$, solve $z\dfrac{\sigma}{\sqrt{n}} \le E$ for $n$, using an estimate of $\sigma$ from earlier data. Multiplying by $\sqrt{n}$ and dividing by $E$ gives $\sqrt{n} \ge \dfrac{z\sigma}{E}$, so
$$n \ge \left(\frac{z\sigma}{E}\right)^2.$$
Round up: rounding down would give a margin of error slightly too big.

**What the confidence level means.** The 95% describes the method, not one interval. Imagine taking 20 samples and working out a 95% interval from each. Each interval is centered at its own $\bar{x}$, so they move around, while $\mu$ stays fixed. On average 19 of the 20 contain $\mu$, and about one misses:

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

Each interval contains $\mu$ with probability 0.95, independently of the others, so the number of the 20 that contain $\mu$ is binomial with $n = 20$ and $p = 0.95$.

Once one interval such as $(50.71, 53.89)$ has been worked out, $\mu$ either is or isn't inside it. It is not correct to say there is a 95% probability that $\mu$ is in that interval; say instead that you are 95% confident it is, because the method works for 95% of samples.

**Using an interval.** A claimed value of $\mu$ inside the interval is plausible; one outside it is not, at that confidence level. To estimate a total over $N$ items (such as $N$ households), multiply both ends of the interval for the mean by $N$.

## Method

1. Find $\bar{x}$, $s$ and $n$, and check that $n \ge 30$.
2. Choose $z$ for the confidence level.
3. Work out $\dfrac{s}{\sqrt{n}}$, then $E = z\dfrac{s}{\sqrt{n}}$, then the interval $\bar{x} \pm E$.
4. Working backward from an interval: $\bar{x}$ is the midpoint and $E$ is half the width.
5. For a sample size, solve $z\dfrac{\sigma}{\sqrt{n}} \le E$ and round up.

## Worked examples

### Example 1
A sample of 40 batteries has mean life 31.5 hours and standard deviation 2.4 hours. Find a 90% confidence interval for the mean life of all such batteries.

1. $n = 40 \ge 30$, so the interval $\bar{x} \pm z\dfrac{s}{\sqrt{n}}$ can be used, with $z = 1.645$ for 90%.
2. $\dfrac{s}{\sqrt{n}} = \dfrac{2.4}{\sqrt{40}} \approx 0.3795$, so $E = 1.645 \times 0.3795 \approx 0.624$.
3. The interval is $31.5 \pm 0.624$, that is $(30.88, 32.12)$ hours.

### Example 2
Earlier data suggest $\sigma$ is about 4. How large a sample is needed for a 95% confidence interval with margin of error at most 0.5?

1. Need $1.96 \times \dfrac{4}{\sqrt{n}} \le 0.5$.
2. Rearranging: $\sqrt{n} \ge \dfrac{1.96 \times 4}{0.5} = 15.68$, so $n \ge 15.68^2 \approx 245.9$.
3. Round up: a sample of 246.

### Example 3
A 95% confidence interval for $\mu$ from a sample of 64 is $(12.4, 13.6)$. Find $\bar{x}$ and $s$, and say whether $\mu = 13.8$ is plausible.

1. $\bar{x}$ is the midpoint: $\dfrac{12.4 + 13.6}{2} = 13$. $E$ is half the width: $\dfrac{13.6 - 12.4}{2} = 0.6$.
2. $E = 1.96 \times \dfrac{s}{\sqrt{64}}$, so $1.96 \times \dfrac{s}{8} = 0.6$ and $s = \dfrac{0.6 \times 8}{1.96} \approx 2.45$.
3. 13.8 is outside the interval, so at the 95% level it is not a plausible value of $\mu$.

## Watch out
- Use $\dfrac{s}{\sqrt{n}}$, not $s$, in the margin of error.
- Round sample sizes up, never to the nearest whole number.
- A 95% interval for $\mu$ doesn't contain 95% of the data values.
