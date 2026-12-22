---
skill: meth.discrete.binomial-problems
status: draft
---
## Key ideas

**From a story to a model.** Most problems with the [binomial distribution](/methods/learn/meth.discrete.binomial) don't mention it. Look for the same action repeated a fixed number of times, with a yes-or-no result each time, and a question about *how many* times the answer is yes. Then ask three things:

- What is one trial?
- What counts as a success, and what is its probability $p$?
- How many trials are there?

Write the answers down as one line, such as "Let $X$ be the number of late buses out of 12. $X \sim \text{Bin}(12, 0.15)$." If you have to assume that the trials are independent, say so.

**Finding p.** Sometimes $p$ isn't given, but a probability is. Write that probability in terms of $p$ and solve. The easiest ones to use are "none" and "all":
$$P(X = 0) = (1 - p)^n, \qquad P(X = n) = p^n.$$

Suppose that all 3 of 3 flights are on time with probability $0.729$. Then $p^3 = 0.729$, so $p = 0.9$.

If you know $P(X \ge 1)$, take it away from 1 first. That gives $P(X = 0)$.

**Finding n.** A common question is "how many trials are needed so that the probability of at least one success is at least $0.99$?" At least one is the complement of none:
$$1 - (1 - p)^n \ge 0.99, \qquad \text{so} \qquad (1 - p)^n \le 0.01.$$

The left side gets smaller as $n$ grows, so there is a smallest $n$ that works. Find it with a calculator, by solving or by trying values of $n$. If $p = 0.3$, then $0.7^{12} \approx 0.0138$ is too big and $0.7^{13} \approx 0.0097$ is small enough. So 13 trials are needed.

The number of trials is a whole number, so always round *up* here. Check the value just below as well, to show that it isn't enough.

**Conditional probabilities.** Use the usual rule for a [conditional probability](/methods/learn/meth.probability.conditional), $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. With binomial events, the top is often simple. For example, if $X \ge 5$ then $X \ge 2$ is certainly true. So "$X \ge 5$ and $X \ge 2$" is the same as just $X \ge 5$:
$$P(X \ge 5 \mid X \ge 2) = \frac{P(X \ge 5)}{P(X \ge 2)}.$$

In general, list the values of $X$ that satisfy both conditions. Their probability goes on top.

**Binomial inside a larger problem.** Often a probability has to be worked out first, and then it becomes the $p$ of a binomial distribution. For example, lamps are packed in boxes of 10. The probability that a box has a faulty lamp comes from one binomial distribution. Now a shop buys 20 boxes. The number of boxes with a faulty lamp has a *second* binomial distribution. Its $p$ is the answer to the first part.

Keep the two apart by using two letters and writing down what each one counts. In the first, a trial is a lamp. In the second, a trial is a box. Use the full calculator value of the first answer in the second part, not a rounded one.

It also happens that a situation splits into cases, such as two machines or a weekday and a weekend. Find the binomial probability in each case. Then combine them with a tree diagram.

**Is a claim believable?** A company says that 80% of customers are happy, but only 11 of 20 people asked are happy. If the claim were true, $X \sim \text{Bin}(20, 0.8)$ and $P(X \le 11) \approx 0.01$. A result this low would hardly ever happen. So the sample gives good reason to doubt the claim. It doesn't prove that the claim is false, because unlikely results do happen.

Use the probability of a result *at least as extreme* as the one seen, not the probability of exactly that result. With many trials, every single value is unlikely.

## Method

1. Define the random variable in words, and write $X \sim \text{Bin}(n, p)$.
2. Translate the question into $=$, $\le$ or $\ge$.
3. If $n$ or $p$ is unknown, write an equation or inequality. "None" and "all" give the simplest ones.
4. If one answer feeds into another part, define a second random variable.
5. Round only at the end. Give probabilities to 4 decimal places.

## Worked examples

### Example 1
A nursery sells trays of 15 seedlings. Each seedling survives with probability $0.92$, independently. Find the probability that at least 14 in a tray survive, given that at least 12 do.

1. Let $X$ be the number that survive. $X \sim \text{Bin}(15, 0.92)$.
2. If $X \ge 14$ then $X \ge 12$, so the probability is $\dfrac{P(X \ge 14)}{P(X \ge 12)}$.
3. By calculator this is $\dfrac{0.65973}{0.97269} \approx 0.6783$.

### Example 2
A game is won with probability $p$. The probability of winning at least one of two games is $0.64$. Find the probability of winning exactly 3 of 5 games.

1. The probability of winning neither is $1 - 0.64 = 0.36$. So $(1 - p)^2 = 0.36$, which gives $1 - p = 0.6$ and $p = 0.4$.
2. Let $X$ be the number of wins in 5 games. $X \sim \text{Bin}(5, 0.4)$.
3. $P(X = 3) = \binom{5}{3} \times 0.4^3 \times 0.6^2 = 0.2304$.

### Example 3
Each tile that a machine makes is chipped with probability $0.03$, independently. Tiles are packed in boxes of 20. A box is sent back if it has 2 or more chipped tiles. A builder buys 8 boxes. Find the probability that at least one box is sent back.

1. Let $X$ be the number of chipped tiles in a box. $X \sim \text{Bin}(20, 0.03)$.
2. $P(X \ge 2) = 1 - P(X \le 1) \approx 0.119838$. This is the probability that a box is sent back.
3. Let $Y$ be the number of boxes sent back. $Y \sim \text{Bin}(8, 0.119838)$.
4. $P(Y \ge 1) = 1 - (1 - 0.119838)^8 \approx 0.6398$.

## Watch out
- Say what one trial is. In a problem with boxes of items, there are two different kinds of trial.
- When you look for the smallest $n$, round up, not to the nearest whole number.
- For "given that" questions, the bottom is the probability of the condition, not 1.
