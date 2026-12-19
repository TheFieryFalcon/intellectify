---
skill: spec.inference.population-intervals
status: draft
terms: []
---
## Key ideas

**Two different questions.** From a sample with mean $\bar{x}$ and standard deviation $s$ we can ask:
- Where do most of the individual values lie? For example, between which heights are the middle 95% of adults?
- Where is the population mean? This is answered by a [confidence interval](/specialist/learn/spec.inference.confidence-intervals) for $\mu$.

They have different answers, and the second interval is much narrower.

**An interval for the values.** If $X$ is normal with mean $\mu$ and standard deviation $\sigma$, the middle 95% of its values lie within $1.96\sigma$ of $\mu$: $P(\mu - 1.96\sigma < X < \mu + 1.96\sigma) = 0.95$. Estimating $\mu$ by $\bar{x}$ and $\sigma$ by $s$ gives the estimated interval
$$\bar{x} - 1.96s < x < \bar{x} + 1.96s.$$
Other proportions work the same way, with the matching $z$: the middle 90% uses $1.645$, the middle 99% uses $2.576$. A one-sided question, such as the value exceeded by only 10% of the population, uses $\bar{x} + 1.2816s$, since $P(Z > 1.2816) = 0.1$.

For example, 50 adults have mean height $\bar{x} = 170$ cm and $s = 8$ cm. The middle 95% of heights are estimated to lie in $170 \pm 1.96 \times 8 = 170 \pm 15.7$, that is $(154.3, 185.7)$ cm.

The same estimates give proportions of values. For example, the proportion of adults taller than 185 cm is estimated by $P\left(Z > \dfrac{185 - 170}{8}\right) = P(Z > 1.875) \approx 0.0304$.

All of this needs $X$ itself to be normal: the Central Limit Theorem is about means, not individual values.

**Comparing with the interval for μ.** The 95% confidence interval for $\mu$ from the same sample is $\bar{x} \pm 1.96\dfrac{s}{\sqrt{n}}$, which is $170 \pm 2.2$, that is $(167.8, 172.2)$ cm. The two intervals have the same center, and the confidence interval is $\sqrt{n}$ times narrower:
$$\frac{\text{width for values}}{\text{width for } \mu} = \frac{2 \times 1.96s}{2 \times 1.96s/\sqrt{n}} = \sqrt{n}.$$

```diagram
view: [140, 200, -3, 27]
width: 300
axes: { x: '\text{height (cm)}', y: ' ', ticks: [10, 50] }
alt: "A normal curve of heights centered at 170 with the estimated middle 95% of values, 154.3 to 185.7, shaded; above it, a much shorter segment from 167.8 to 172.2 shows the 95% confidence interval for the mean"
draw:
  - { type: region, fn: '400e^(-(x - 170)^2/128)/(8sqrt(2pi))', from: 154.3, to: 185.7 }
  - { type: function, fn: '400e^(-(x - 170)^2/128)/(8sqrt(2pi))', domain: [142, 198] }
  - { type: segment, from: [167.8, 23.5], to: [172.2, 23.5], color: bad }
  - { type: text, at: [170, 8], text: '\text{95\% of heights}', pos: c }
  - { type: text, at: [174, 23.5], text: '\text{interval for } \mu', pos: e }
```

**What happens as n grows.** With a bigger sample, $\bar{x}$ and $s$ become better estimates of $\mu$ and $\sigma$. So the interval for values settles down to about $\mu \pm 1.96\sigma$: it doesn't shrink, because the individual values are just as spread out as ever. The confidence interval for $\mu$ keeps shrinking toward a single point, since the mean is pinned down more and more precisely.

## Method

1. Decide whether the question is about individual values or about the mean $\mu$.
2. For values: $\bar{x} \pm zs$ (two-sided), or $\bar{x} + zs$ or $\bar{x} - zs$ (one-sided), with $z$ for the proportion asked; check that normality is reasonable.
3. For the mean: $\bar{x} \pm z\dfrac{s}{\sqrt{n}}$.
4. Compare: the widths differ by a factor of $\sqrt{n}$.

## Worked examples

### Example 1
A sample of 40 oranges has mean mass 180 g and standard deviation 15 g. Assuming masses are normal, estimate the interval holding the middle 90% of masses.

1. For the middle 90%, $z = 1.645$.
2. $180 \pm 1.645 \times 15 = 180 \pm 24.7$, so about $(155.3, 204.7)$ g.

### Example 2
For the oranges in Example 1, find the 90% confidence interval for the mean mass, and compare its width with Example 1's.

1. $180 \pm 1.645 \times \dfrac{15}{\sqrt{40}} = 180 \pm 3.9$, so $(176.1, 183.9)$ g.
2. The interval for values is $\sqrt{40} \approx 6.3$ times as wide.

## Watch out
- "95% of values" uses $s$; "95% confidence for $\mu$" uses $\dfrac{s}{\sqrt{n}}$.
- An interval for values needs the values to be normal; a large sample doesn't fix that.
- More data doesn't narrow the spread of the values themselves.
