---
skill: meth.discrete.bernoulli
status: draft
terms:
  - term: Bernoulli random variable
    definition: A random variable that takes only the values 1 (success, with probability p) and 0 (failure, with probability 1 − p).
---
## Key ideas

**Two outcomes.** Some experiments have only two outcomes that matter. A coin lands heads or tails. A seed grows or doesn't. A light works or is faulty. We call one of the outcomes "success" and the other "failure". These are only labels: if we are counting faulty lights, then "faulty" is the success.

A **Bernoulli random variable** $X$ turns the two outcomes into numbers. $X = 1$ for a success and $X = 0$ for a failure. If the probability of success is $p$, its distribution is

| $x$ | 0 | 1 |
|---|---|---|
| $P(X = x)$ | $1 - p$ | $p$ |

The number $p$ is all we need to know. Once we have $p$, everything else follows.

**More than two outcomes.** An experiment with many outcomes can still give a Bernoulli random variable. Sort the outcomes into two groups. The number on a die has six values, but "is it a 6?" has only two answers. So let $X = 1$ for a 6 and $X = 0$ for anything else. Then $p = \frac{1}{6}$.

The two outcomes don't have to be equally likely. Two outcomes doesn't mean that $p = \frac{1}{2}$.

**The mean.** Use the rule for the [expected value](/methods/learn/meth.discrete.expectation):
$$E(X) = 0 \times (1 - p) + 1 \times p = p.$$

This makes sense. Over many repeats, the average of the 0s and 1s is the fraction of them that are 1s, which gets close to $p$.

**The variance.** $X$ is 0 or 1, and $0^2 = 0$ and $1^2 = 1$. So $X^2$ is always equal to $X$, and $E(X^2) = E(X) = p$. Then
$$\text{Var}(X) = E(X^2) - \left(E(X)\right)^2 = p - p^2 = p(1 - p).$$

The standard deviation is $\sqrt{p(1 - p)}$.

**What the variance says.** The graph of $p(1 - p)$ is a parabola. It is 0 at $p = 0$ and $p = 1$, and greatest in the middle, at $p = \frac{1}{2}$.

```diagram
view: [-0.7, 6, -0.7, 4.2]
width: 260
axes: { x: p, y: '\text{Var}(X)' }
alt: "The graph of variance against p. It is a parabola that rises from 0 at p = 0 to a greatest value of 0.25 at p = 0.5 and falls to 0 at p = 1"
points: { M: [2.5, 3.125], N: [2.5, 0], L: [0, 3.125] }
draw:
  - { type: function, fn: 'x*(5 - x)/2', domain: [0, 5], color: accent }
  - { type: segment, from: M, to: N, dashed: true, color: muted }
  - { type: segment, from: M, to: L, dashed: true, color: muted }
  - { type: text, at: [2.5, -0.4], text: '0.5' }
  - { type: text, at: [5, -0.4], text: '1' }
  - { type: text, at: [-0.42, 3.1], text: '0.25' }
```

If $p$ is close to 0 or 1, we are nearly sure what will happen, so there is little spread. If $p = \frac{1}{2}$, the result is as hard to predict as it can be. Also, $p$ and $1 - p$ give the same variance. Swapping the labels "success" and "failure" doesn't change how spread out the results are.

**Using a Bernoulli model.** Many situations are "either this amount or that amount". They can be written with a Bernoulli random variable and a [linear change](/methods/learn/meth.discrete.linear-changes). Suppose that a customer buys a \$30 ticket with probability $0.4$, and otherwise buys nothing. The money taken is $30X$, where $X$ is Bernoulli with $p = 0.4$. Its mean is $30 \times 0.4 = 12$ dollars, and its standard deviation is $30\sqrt{0.4 \times 0.6} \approx 14.70$ dollars.

## Method

1. Decide what counts as a success, and write $X = 1$ for it.
2. Find $p$, the probability of a success. You may need to count outcomes or use a tree diagram.
3. The mean is $p$ and the variance is $p(1 - p)$.
4. If you are given the variance, solve $p(1 - p) = \text{Var}(X)$. This usually has two solutions, $p$ and $1 - p$. Use the words of the question to choose.

## Worked examples

### Example 1
A card is drawn from a standard pack of 52. Let $X = 1$ if it is a heart, and $X = 0$ if not. Find the mean and standard deviation of $X$.

1. There are 13 hearts, so $p = \dfrac{13}{52} = \dfrac{1}{4}$.
2. The mean is $\dfrac{1}{4}$.
3. The variance is $\dfrac{1}{4} \times \dfrac{3}{4} = \dfrac{3}{16}$, so the standard deviation is $\dfrac{\sqrt{3}}{4}$.

### Example 2
A Bernoulli random variable has a variance of $0.24$, and failure is more likely than success. Find $p$.

1. $p(1 - p) = 0.24$, so $p^2 - p + 0.24 = 0$.
2. Factorize: $(p - 0.4)(p - 0.6) = 0$, so $p = 0.4$ or $p = 0.6$.
3. Failure is more likely, so $p < 0.5$. Therefore $p = 0.4$.

## Watch out
- $X$ is 1 or 0, not "yes" or "no". Say which outcome is 1.
- The variance is $p(1 - p)$. Take the square root for the standard deviation.
- A Bernoulli random variable is about *one* trial. Counting the successes in several trials is a different random variable.
