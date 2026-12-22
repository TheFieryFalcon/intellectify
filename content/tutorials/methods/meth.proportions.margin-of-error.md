---
skill: meth.proportions.margin-of-error
status: draft
terms:
  - term: margin of error
    definition: Half the width of a confidence interval, which is z√(p̂(1 − p̂)/n) for a proportion. It is written E.
---
## Key ideas

**Half the width.** A [confidence interval](/methods/learn/meth.proportions.confidence-intervals) for a proportion goes the same distance to each side of $\hat{p}$. This distance is the **margin of error**, $E$:
$$E = z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}.$$

So the interval is $\hat{p} - E \le p \le \hat{p} + E$, and its full width is $2E$. A newspaper that says "42%, with a margin of error of 3%" means the interval from 39% to 45%.

For example, take a random sample of 600 people with $\hat{p} = 0.4$. Here $\sqrt{\dfrac{0.4 \times 0.6}{600}} = 0.02$. At the 95% level, $E = 1.96 \times 0.02 = 0.0392$.

A small margin of error means a precise estimate. The formula shows the three things that change it.

**1. The confidence level.** A higher level needs a larger $z$, so $E$ is larger. For the same 600 people:

| Confidence level | $z$ | $E$ |
|---|---|---|
| 90% | $1.645$ | $0.0329$ |
| 95% | $1.960$ | $0.0392$ |
| 99% | $2.576$ | $0.0515$ |

This is a **trade-off**. With the same sample, you can be more confident or more precise, but not both. To be surer that the interval contains $p$, you must make it wider. An interval from 0 to 1 would contain $p$ every time, but it would tell you nothing.

**2. The sample size.** A larger $n$ makes $E$ smaller. But $n$ is inside a square root, so the gain is slow. To *halve* the margin of error, you need *four* times as many people. To divide it by 3, you need nine times as many.

The size of the *population* isn't in the formula. As long as the population is much larger than the sample, 600 people give the same precision for a town as for a whole country.

**3. The sample proportion.** The product $\hat{p}(1 - \hat{p})$ also matters.

```diagram
view: [-0.12, 1.15, -0.09, 0.36]
width: 340
axes: { x: '\hat{p}', y: '\hat{p}(1 - \hat{p})' }
alt: "The graph of p-hat times 1 minus p-hat. It is a parabola that opens downward, from 0 at 0 up to a highest point at 0.5, and back to 0 at 1"
points: { M: [0.5, 0.25], F: [0.5, 0] }
draw:
  - { type: function, fn: 'x(1 - x)', domain: [0, 1] }
  - { type: segment, from: F, to: M, dashed: true }
  - { type: text, at: [0.5, -0.045], text: '0.5' }
  - { type: text, at: [1, -0.045], text: '1' }
  - { type: text, at: [0.5, 0.295], text: '0.25' }
```

It is a parabola with zeros at 0 and 1, so its greatest value is halfway between them, at $\hat{p} = 0.5$. This value is $0.5 \times 0.5 = 0.25$. So for a given $n$ and level, the margin of error is largest when $\hat{p} = 0.5$.

**Choosing a sample size.** Before a survey, you can decide on the margin of error that you want, and work out how many people to ask. Make $n$ the subject of the formula. Divide by $z$, square both sides and rearrange:
$$\frac{E}{z} = \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \qquad \text{gives} \qquad n = \left(\frac{z}{E}\right)^2\hat{p}(1 - \hat{p}).$$

There is a catch: you don't know $\hat{p}$ until you have done the survey. There are two ways around this.

- Use an estimate from an earlier survey or a small trial.
- If you have no estimate, use $\hat{p} = 0.5$. This gives the largest $n$ that could be needed. Whatever $\hat{p}$ turns out to be, the margin of error will be no larger than you wanted.

The answer is hardly ever a whole number. Always round *up*, because rounding down would make $E$ a little too large.

## Method

1. **Margin of error from data:** find $\hat{p}$ and $z$, and use $E = z\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$.
2. **Margin of error from an interval:** take half of the width.
3. **Sample size:** use $n = \left(\dfrac{z}{E}\right)^2\hat{p}(1 - \hat{p})$, with an earlier estimate or $0.5$. Write $E$ as a decimal ($3\% = 0.03$). Round up.
4. **Comparing two surveys:** write both margins of error with the formula and divide. Whatever is the same in both cancels.
5. **Confidence level:** find $z$ from the formula, and then the area between $-z$ and $z$ under the standard normal curve.

## Worked examples

### Example 1
In a random sample of 250 dogs, 45 were afraid of water. Find the margin of error at the 95% level for the proportion of all dogs that are afraid of water.

1. $\hat{p} = \dfrac{45}{250} = 0.18$, and $z = 1.96$.
2. $E = 1.96\sqrt{\dfrac{0.18 \times 0.82}{250}} \approx 0.0476$.

### Example 2
A council wants to estimate the proportion of residents who recycle glass. It wants a margin of error of at most 2.5%, at the 95% level. How many residents should it ask if (a) an earlier survey gave 70%, (b) nothing is known in advance?

1. In both parts $E = 0.025$ and $z = 1.96$.
2. (a) $n = \left(\dfrac{1.96}{0.025}\right)^2 \times 0.7 \times 0.3 \approx 1290.8$. Round up to 1291 residents.
3. (b) Use $\hat{p} = 0.5$. Then $n = \left(\dfrac{1.96}{0.025}\right)^2 \times 0.25 \approx 1536.6$. Round up to 1537 residents.

### Example 3
A sample gives a margin of error of $0.06$ at the 95% level. A second survey will ask 9 times as many people, and use the 99% level. If $\hat{p}$ is the same, what will its margin of error be?

1. Nine times as many people divides $E$ by $\sqrt{9} = 3$, which gives $0.02$.
2. The new level changes $z$ from $1.96$ to $2.576$, so multiply by $\dfrac{2.576}{1.96}$.
3. The new margin of error is $0.02 \times \dfrac{2.576}{1.96} \approx 0.0263$.

## Watch out
- The margin of error is *half* of the width of the interval, not all of it.
- Doubling the sample doesn't halve the margin of error. It divides it by $\sqrt{2}$.
- The margin of error allows only for chance in a random sample. It says nothing about bias.
