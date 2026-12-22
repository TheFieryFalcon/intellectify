---
skill: meth.discrete.random-variables
status: draft
terms:
  - term: random variable
    definition: A number whose value depends on the result of a chance experiment. It is written with a capital letter, such as X.
  - term: discrete random variable
    definition: A random variable whose possible values can be listed one by one, such as 0, 1, 2, 3.
  - term: probability function
    definition: A table, graph or rule that gives the probability P(X = x) of every value x that a discrete random variable can take.
  - term: uniform distribution
    definition: A distribution in which all the possible values are equally likely.
---
## Key ideas

**Turning outcomes into numbers.** Toss a coin three times. There are 8 equally likely results, such as HTH. Often we don't care about the exact order, only about a number, such as how many heads there were.

Let $X$ be the number of heads. Before the coin is tossed, we don't know what $X$ will be. It depends on chance. So $X$ is a **random variable**: a number whose value depends on the result of a chance experiment.

We use a capital letter, $X$, for the random variable, and a small letter, $x$, for one of the values it can take. So $P(X = 2)$ means "the probability that there are 2 heads", and $P(X = x)$ means "the probability that there are $x$ heads".

**Discrete random variables.** $X$ can only be 0, 1, 2 or 3. When the possible values can be listed one by one like this, the random variable is **discrete**. Most discrete random variables *count* something: goals, faulty lamps, people in a queue.

The list may go on forever. If $Y$ is the number of rolls of a die until the first 6, then $Y$ can be 1, 2, 3, and so on without end. It is still discrete.

The exact time you take to run 100 m is different. It can be any number in an interval, so its values can't be listed. It isn't discrete.

**The probability function.** To describe a discrete random variable, say how likely each value is. The rule that gives $P(X = x)$ for each $x$ is the **probability function**. All the values together with their probabilities are called the *probability distribution* of $X$.

For the three coins, count the results with each number of heads:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Results | TTT | HTT, THT, TTH | HHT, HTH, THH | HHH |
| $P(X = x)$ | $\frac{1}{8}$ | $\frac{3}{8}$ | $\frac{3}{8}$ | $\frac{1}{8}$ |

We can also draw it as a graph, with a column for each value.

```diagram
view: [-0.9, 4.3, -0.7, 3.8]
width: 260
axes: { x: x, y: 'P(X = x)' }
alt: "A column graph. The columns at 0, 1, 2 and 3 have heights one eighth, three eighths, three eighths and one eighth"
points: { A: [-0.25, 0], B: [0.25, 0], C: [0.25, 1], D: [-0.25, 1], E: [0.75, 0], F: [1.25, 0], G: [1.25, 3], H: [0.75, 3], I: [1.75, 0], J: [2.25, 0], K: [2.25, 3], L: [1.75, 3], M: [2.75, 0], N: [3.25, 0], P: [3.25, 1], Q: [2.75, 1] }
draw:
  - { type: polygon, points: [A, B, C, D], fill: true, color: accent }
  - { type: polygon, points: [E, F, G, H], fill: true, color: accent }
  - { type: polygon, points: [I, J, K, L], fill: true, color: accent }
  - { type: polygon, points: [M, N, P, Q], fill: true, color: accent }
  - { type: text, at: [0, -0.35], text: '0' }
  - { type: text, at: [1, -0.35], text: '1' }
  - { type: text, at: [2, -0.35], text: '2' }
  - { type: text, at: [3, -0.35], text: '3' }
```

**Two rules for a probability function.** Every value has a [probability](/methods/learn/meth.probability.probability-rules) between 0 and 1. And $X$ has to take exactly one of its values, so the probabilities add to 1:
$$P(X = x) \ge 0 \text{ for every } x, \qquad \sum P(X = x) = 1.$$

The sign $\sum$ means "add up over all the values of $x$". If a table or a formula breaks either rule, it isn't a probability function. The second rule is also how you find an unknown probability.

**A rule as a formula.** A probability function is sometimes given as a formula. Suppose
$$P(X = x) = \frac{x}{10} \quad \text{for } x = 1, 2, 3, 4.$$
The probabilities are $0.1$, $0.2$, $0.3$ and $0.4$. They add to 1, so this is a probability function.

**Finding other probabilities.** Add the probabilities of the values you want. Watch the ends: for the formula above, $P(X \ge 3) = 0.3 + 0.4 = 0.7$, but $P(X > 3) = 0.4$. [Conditional probability](/methods/learn/meth.probability.conditional) works as usual:
$$P(X = 4 \mid X \ge 3) = \frac{P(X = 4)}{P(X \ge 3)} = \frac{0.4}{0.7} = \frac{4}{7}.$$

**Uniform distributions.** If all the values are equally likely, the distribution is **uniform**. With $n$ values, each has probability $\dfrac{1}{n}$. The number rolled on a fair die is uniform, with $P(X = x) = \frac{1}{6}$ for $x = 1, 2, \dots, 6$. The number of heads in three tosses is *non-uniform*, because the columns of its graph have different heights.

In a uniform distribution, finding a probability is only counting. To count the whole numbers from $a$ to $b$, including both ends, work out $b - a + 1$.

**Estimates from data.** For many random variables, you can't work out the probabilities by reasoning. How many customers come into a shop in a minute? Record it many times. The [relative frequency](/methods/learn/meth.probability.probability-rules) of each value is an estimate of its probability. If 12 of 80 minutes had no customers, then $P(X = 0)$ is about $\frac{12}{80} = 0.15$.

These are point estimates: each is a single number used in place of a probability that we don't know. Another 80 minutes would give slightly different ones. More data usually gives estimates closer to the true values.

## Method

1. Say in words what $X$ is, and list the values it can take.
2. Find $P(X = x)$ for each value, by counting outcomes, a tree diagram, a formula or data.
3. Check that the probabilities add to 1. If there is an unknown, use this to find it, and reject any value that makes a probability negative or more than 1.
4. For an event such as $X \ge 3$, list the values in it and add their probabilities.

## Worked examples

### Example 1
$P(X = x) = \dfrac{x + 2}{k}$ for $x = 0, 1, 2, 3$. Find $k$ and $P(X \le 1)$.

1. The probabilities are $\dfrac{2}{k}$, $\dfrac{3}{k}$, $\dfrac{4}{k}$ and $\dfrac{5}{k}$, and they add to $\dfrac{14}{k}$.
2. This is 1, so $k = 14$.
3. $P(X \le 1) = \dfrac{2}{14} + \dfrac{3}{14} = \dfrac{5}{14}$.

### Example 2
A bag holds 2 red and 3 blue counters. Two counters are taken out without replacement. Let $X$ be the number of red ones. Find the probability distribution of $X$.

1. $X$ can be 0, 1 or 2.
2. $P(X = 0) = \dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{3}{10}$ and $P(X = 2) = \dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{1}{10}$.
3. The probabilities add to 1, so $P(X = 1) = 1 - \dfrac{3}{10} - \dfrac{1}{10} = \dfrac{6}{10}$.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $P(X = x)$ | $\frac{3}{10}$ | $\frac{6}{10}$ | $\frac{1}{10}$ |

### Example 3
$X$ takes the values 1, 2 and 3 with probabilities $2k^2$, $k$ and $4k^2$. Find $k$.

1. The probabilities add to 1, so $6k^2 + k = 1$, or $6k^2 + k - 1 = 0$.
2. Factorize: $(3k - 1)(2k + 1) = 0$, so $k = \dfrac{1}{3}$ or $k = -\dfrac{1}{2}$.
3. $P(X = 2) = k$ can't be negative, so $k = \dfrac{1}{3}$. The probabilities are $\dfrac{2}{9}$, $\dfrac{1}{3}$ and $\dfrac{4}{9}$, which add to 1.

## Watch out
- $P(X \ge 3)$ includes $X = 3$, but $P(X > 3)$ doesn't.
- $X$ is the random variable and $x$ is a value. Write $P(X = x)$, not $P(x)$.
- A relative frequency is an estimate of a probability, not its exact value.
