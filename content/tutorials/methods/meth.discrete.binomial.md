---
skill: meth.discrete.binomial
status: draft
terms:
  - term: Bernoulli trials
    definition: Repeated trials that each have two outcomes, are independent of one another and have the same probability of success p.
  - term: binomial random variable
    definition: The number of successes in a fixed number n of Bernoulli trials with probability of success p. It is written X ~ Bin(n, p).
---
## Key ideas

**Many trials instead of one.** A [Bernoulli random variable](/methods/learn/meth.discrete.bernoulli) describes a single trial. Now repeat the trial and count the successes. Trials are **Bernoulli trials** if

- each has two outcomes, success and failure;
- they are [independent](/methods/learn/meth.probability.independence), so that no result affects another;
- the probability of success, $p$, is the same every time.

Do a *fixed* number $n$ of Bernoulli trials, and let $X$ be the number of successes. Then $X$ is a **binomial random variable**. We write $X \sim \text{Bin}(n, p)$. The numbers $n$ and $p$ are called the parameters. $X$ can be any whole number from 0 to $n$.

For example, if a fair die is rolled 10 times, the number of 6s is $X \sim \text{Bin}\left(10, \frac{1}{6}\right)$.

**When it doesn't fit.** Check each condition. Take 3 cards from a pack *without replacement* and count the hearts. The first card changes what is left, so the trials aren't independent and $X$ isn't binomial. Or roll a die until the first 6 and count the rolls. The number of trials isn't fixed, so this isn't binomial either.

If a small sample is taken without replacement from a very large group, $p$ hardly changes from one choice to the next. Then the binomial distribution is a very good approximation.

**The probability of each value.** Suppose that a basketball player scores with probability $0.7$ on each shot, and takes 4 shots. What is the probability of exactly 3 scores?

One way is to score, score, score and miss: SSSM. The shots are independent, so multiply:
$$0.7 \times 0.7 \times 0.7 \times 0.3 = 0.7^3 \times 0.3.$$

The miss could also come first, second or third: MSSS, SMSS, SSMS. Each of these has the same probability, $0.7^3 \times 0.3$, with the factors in a different order. There are 4 orders in total, because we choose which 3 of the 4 shots are the scores: $\binom{4}{3} = 4$. So
$$P(X = 3) = 4 \times 0.7^3 \times 0.3 = 0.4116.$$

The same argument works for any $n$ and $x$. One particular order with $x$ successes and $n - x$ failures has probability $p^x(1 - p)^{n - x}$. The number of orders is the number of ways to [choose](/methods/learn/meth.probability.combinations) which $x$ of the $n$ trials are the successes. So
$$P(X = x) = \binom{n}{x}p^x(1 - p)^{n - x}, \qquad x = 0, 1, 2, \dots, n.$$

**The shape.** Here is the distribution for $n = 10$ and $p = 0.3$. The most likely values are near 3, and values far from 3 are unlikely.

```diagram
view: [-0.9, 11, -0.8, 4.6]
width: 380
axes: { x: x, y: 'P(X = x)' }
alt: "A column graph of the binomial distribution with n = 10 and p = 0.3. The columns rise to a peak at 3 and fall away on both sides, with almost nothing above 7"
points: { A0: [0, 0], B0: [0, 0.42], A1: [1, 0], B1: [1, 1.82], A2: [2, 0], B2: [2, 3.5], A3: [3, 0], B3: [3, 4], A4: [4, 0], B4: [4, 3], A5: [5, 0], B5: [5, 1.54], A6: [6, 0], B6: [6, 0.55], A7: [7, 0], B7: [7, 0.14], A8: [8, 0], B8: [8, 0.03] }
draw:
  - { type: segment, from: A0, to: B0, color: accent }
  - { type: segment, from: A1, to: B1, color: accent }
  - { type: segment, from: A2, to: B2, color: accent }
  - { type: segment, from: A3, to: B3, color: accent }
  - { type: segment, from: A4, to: B4, color: accent }
  - { type: segment, from: A5, to: B5, color: accent }
  - { type: segment, from: A6, to: B6, color: accent }
  - { type: segment, from: A7, to: B7, color: accent }
  - { type: segment, from: A8, to: B8, color: accent }
  - { type: point, at: B0 }
  - { type: point, at: B1 }
  - { type: point, at: B2 }
  - { type: point, at: B3 }
  - { type: point, at: B4 }
  - { type: point, at: B5 }
  - { type: point, at: B6 }
  - { type: point, at: B7 }
  - { type: point, at: B8 }
  - { type: text, at: [0, -0.4], text: '0' }
  - { type: text, at: [3, -0.4], text: '3' }
  - { type: text, at: [6, -0.4], text: '6' }
  - { type: text, at: [10, -0.4], text: '10' }
```

If $p = 0.5$ the graph is symmetrical. If $p < 0.5$ the columns on the left are taller than the matching ones on the right, and if $p > 0.5$ the columns on the right are taller.

**At least and at most.** To find the probability of a range of values, add the probabilities of all the values in it. Often the complement is quicker:
$$P(X \ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n.$$

A calculator has two functions for this. The *binomial PDF* gives $P(X = x)$. The *binomial CDF* gives the probability that $X$ is in a range from a lower to an upper value, both included. So rewrite the question with $\le$ and $\ge$ before you type: "more than 5" out of 12 is $6 \le X \le 12$, and "fewer than 5" is $0 \le X \le 4$.

**Mean and variance.** If a player scores 70% of the time and takes 40 shots, we expect $40 \times 0.7 = 28$ scores. In general, each trial adds $p$ to the mean, and the $n$ trials together give
$$E(X) = np.$$

Each trial adds $p(1 - p)$ to the variance, because variances add when trials are independent. So
$$\text{Var}(X) = np(1 - p), \qquad \sigma = \sqrt{np(1 - p)}.$$

For the 40 shots, $\sigma = \sqrt{40 \times 0.7 \times 0.3} = \sqrt{8.4} \approx 2.90$.

## Method

1. Say what a success is, and check the conditions: a fixed number of independent trials, with the same $p$.
2. Write $X \sim \text{Bin}(n, p)$ with the numbers.
3. Write what you want as a probability with $=$, $\le$ or $\ge$.
4. Use the formula for one value. For a range, use the binomial CDF or the complement.

**To find $n$ and $p$ from the mean and variance**, divide: $\dfrac{\text{Var}(X)}{E(X)} = 1 - p$. Then $n = \dfrac{E(X)}{p}$.

## Worked examples

### Example 1
$X \sim \text{Bin}(5, 0.2)$. Find $P(X = 2)$ and $P(X \ge 1)$.

1. $P(X = 2) = \binom{5}{2} \times 0.2^2 \times 0.8^3 = 10 \times 0.04 \times 0.512 = 0.2048$.
2. $P(X \ge 1) = 1 - P(X = 0) = 1 - 0.8^5 = 1 - 0.32768 = 0.67232$.

### Example 2
In a large city, 35% of homes have a cat. Twenty homes are chosen at random. Find the probability that more than 4 but fewer than 10 have a cat.

1. The city is large, so the choices are very nearly independent with $p = 0.35$. Let $X$ be the number of homes with a cat. $X \sim \text{Bin}(20, 0.35)$.
2. "More than 4 but fewer than 10" is $5 \le X \le 9$.
3. By calculator, $P(5 \le X \le 9) \approx 0.7600$.

### Example 3
A binomial random variable has a mean of 12 and a standard deviation of 3. Find $n$ and $p$.

1. $np = 12$ and $np(1 - p) = 3^2 = 9$.
2. Divide: $1 - p = \dfrac{9}{12} = 0.75$, so $p = 0.25$.
3. $n = \dfrac{12}{0.25} = 48$.

## Watch out
- Don't leave out $\binom{n}{x}$. Without it, you have the probability of just one order.
- "At least 3" includes 3, and "more than 3" doesn't.
- A sample without replacement from a small group isn't binomial.
