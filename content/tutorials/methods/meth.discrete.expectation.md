---
skill: meth.discrete.expectation
status: draft
terms:
  - term: expected value
    definition: The long-run average value of a random variable, also called its mean. It is found by multiplying each value by its probability and adding. It is written E(X) or μ.
  - term: fair game
    definition: A game in which each player's expected gain is 0.
  - term: variance
    definition: The expected value of the squared distance of a random variable from its mean. It is written Var(X) or σ².
  - term: standard deviation
    definition: The square root of the variance. It measures how spread out a distribution is, in the same units as the variable. It is written σ.
---
## Key ideas

**An average before you play.** A game pays \$1 with probability $0.5$, \$2 with probability $0.3$ and \$10 with probability $0.2$. How much does it pay on average?

Imagine playing 100 times. You would expect about 50 payments of \$1, 30 of \$2 and 20 of \$10. The average payment would be about
$$\frac{50 \times 1 + 30 \times 2 + 20 \times 10}{100} = 1 \times 0.5 + 2 \times 0.3 + 10 \times 0.2 = 3.1.$$

Look at the right side. Each value is multiplied by its probability, and the results are added. This is the **expected value** of the [random variable](/methods/learn/meth.discrete.random-variables) $X$, the amount paid:
$$E(X) = \sum x \times P(X = x).$$

It is also called the **mean** of $X$, and written $\mu$ (the Greek letter mu).

**What it means.** The expected value is a long-run average. It tells us where the center of the distribution is. It isn't the value that you should expect to see next. No single game pays \$3.10. But over many games, the average payment gets close to \$3.10.

If the columns of the graph of the distribution were blocks sitting on a plank, the mean is the point where the plank would balance. So if a distribution is symmetrical, the mean is in the middle.

**Fair games.** Let $G$ be a player's gain: what the player wins minus what the player paid. Losses are negative. A **fair game** is one with $E(G) = 0$, so that in the long run nobody comes out ahead. The game above is fair if it costs \$3.10 to play.

**The mean of a function of X.** To find the mean of $X^2$, square each value first, and keep the probabilities as they are:
$$E(X^2) = \sum x^2 \times P(X = x).$$

For the game, $E(X^2) = 1 \times 0.5 + 4 \times 0.3 + 100 \times 0.2 = 21.7$. This isn't $3.1^2$.

**Measuring spread.** Two random variables can have the same mean and still be very different. Let $A$ be 9 or 11, each with probability $\frac{1}{2}$. Let $B$ be 0 or 20, each with probability $\frac{1}{2}$. Both have a mean of 10, but $B$ is far more spread out.

To measure spread, look at the distance of each value from the mean, $x - \mu$. The average of these distances is always 0, because the positive and negative ones cancel. So square them first. The average of the *squared* distances is the **variance**:
$$\text{Var}(X) = E\left((X - \mu)^2\right) = \sum (x - \mu)^2 \times P(X = x).$$

For $A$, both distances are 1, so $\text{Var}(A) = 1$. For $B$, both distances are 10, so $\text{Var}(B) = 100$.

The variance is in squared units, such as dollars squared. To get back to the original units, take the square root. This is the **standard deviation**, written $\sigma$ (the Greek letter sigma):
$$\sigma = \sqrt{\text{Var}(X)}.$$

So $A$ has a standard deviation of 1 and $B$ has a standard deviation of 10. Roughly, the standard deviation says how far from the mean a typical value is. It is 0 only if $X$ always takes the same value.

**A quicker formula for the variance.** Expand the bracket:
$$\sum (x - \mu)^2 P(X = x) = \sum x^2 P(X = x) - 2\mu\sum x P(X = x) + \mu^2\sum P(X = x).$$

The three sums on the right are $E(X^2)$, $\mu$ and 1. So this is $E(X^2) - 2\mu^2 + \mu^2$, which gives
$$\text{Var}(X) = E(X^2) - \mu^2.$$

In words: the mean of the squares minus the square of the mean. For the game above, $\text{Var}(X) = 21.7 - 3.1^2 = 12.09$, and $\sigma = \sqrt{12.09} \approx 3.48$.

**Unknown probabilities.** If two probabilities are unknown, you need two equations. One is that all the probabilities add to 1. The other comes from the given mean.

## Method

1. Write the distribution as a table. If there are unknowns, use letters.
2. Add a row for $x \times P(X = x)$. Its total is $E(X)$.
3. For the variance, add a row for $x^2 \times P(X = x)$. Its total is $E(X^2)$. Then use $E(X^2) - \mu^2$.
4. Take the square root for the standard deviation.
5. Check that the mean is between the smallest and largest values, and that the variance isn't negative.

A calculator does this too. Enter the values in one list and the probabilities in another, and use one-variable statistics with the probabilities as frequencies. The standard deviation you want is $\sigma_x$.

## Worked examples

### Example 1
Find the mean, variance and standard deviation of $X$.

| $x$ | 1 | 2 | 5 |
|---|---|---|---|
| $P(X = x)$ | $0.2$ | $0.5$ | $0.3$ |

1. $E(X) = 1 \times 0.2 + 2 \times 0.5 + 5 \times 0.3 = 0.2 + 1 + 1.5 = 2.7$.
2. $E(X^2) = 1 \times 0.2 + 4 \times 0.5 + 25 \times 0.3 = 0.2 + 2 + 7.5 = 9.7$.
3. $\text{Var}(X) = 9.7 - 2.7^2 = 9.7 - 7.29 = 2.41$.
4. $\sigma = \sqrt{2.41} \approx 1.55$.

### Example 2
A player pays \$4 to roll a fair die. A 6 wins \$12, a 5 wins \$6, and anything else wins nothing. Find the player's expected gain.

1. Let $G$ be the gain in dollars. A 6 gives $12 - 4 = 8$, a 5 gives $6 - 4 = 2$, and anything else gives $-4$.
2. $E(G) = 8 \times \dfrac{1}{6} + 2 \times \dfrac{1}{6} + (-4) \times \dfrac{4}{6} = \dfrac{8 + 2 - 16}{6} = -1$.
3. The player loses \$1 per game on average, so the game isn't fair. It would be fair if it cost \$3.

### Example 3
$X$ takes the values 0, 1, 2 and 3 with probabilities $0.1$, $a$, $b$ and $0.2$, and $E(X) = 1.7$. Find $a$ and $b$.

1. The probabilities add to 1, so $a + b = 0.7$.
2. The mean is $0 + a + 2b + 0.6 = 1.7$, so $a + 2b = 1.1$.
3. Subtract: $b = 0.4$, and then $a = 0.3$.

## Watch out
- $E(X^2)$ and $\left(E(X)\right)^2$ are different.
- For a gain, take away the cost of playing, even when the player wins.
- Don't round the mean before you use it to find the variance.
