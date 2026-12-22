---
skill: meth.probability.independence
status: draft
terms:
  - term: independent events
    definition: Two events where knowing that one has happened doesn't change the probability of the other.
---
## Key ideas

**What independence means.** Toss a coin and roll a die. If you see that the coin landed heads, the probability of a 6 is still $\frac{1}{6}$. The coin tells you nothing about the die.

Two events are **independent** if knowing that one has happened doesn't change the probability of the other. In symbols, $A$ and $B$ are independent if

$$P(A \mid B) = P(A).$$

The left side is the probability of $A$ when you know that $B$ happened. The right side is the probability of $A$ when you know nothing. (Here $P(B)$ can't be 0, or the left side has no meaning.)

**The product rule for independent events.** The multiplication rule, $P(A \cap B) = P(A \mid B) \times P(B)$, holds for every pair of events. When $A$ and $B$ are independent, you can replace $P(A \mid B)$ with $P(A)$:

$$P(A \cap B) = P(A) \times P(B).$$

It works the other way too. If $P(A \cap B) = P(A)P(B)$, dividing by $P(B)$ gives $P(A \mid B) = P(A)$. So either equation can be used to test for independence.

**Independence goes both ways.** Suppose $A$ is independent of $B$, so $P(A \cap B) = P(A)P(B)$. Divide by $P(A)$ instead of $P(B)$, as long as $P(A)$ isn't 0:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = P(B).$$

So $B$ is also independent of $A$. That is why we just say "$A$ and $B$ are independent".

**Complements stay independent.** If knowing that $B$ happened tells you nothing about $A$, neither does knowing that $B$ didn't happen. To see this, use the fact that $A$ splits into the part in $B$ and the part outside $B$:

$$\begin{aligned} P(A \cap \overline{B}) &= P(A) - P(A)P(B) \\ &= P(A)\big(1 - P(B)\big) \\ &= P(A)P(\overline{B}). \end{aligned}$$

So $A$ and $\overline{B}$ are independent. In the same way, so are $\overline{A}$ and $B$, and $\overline{A}$ and $\overline{B}$.

**More than two events.** When separate trials don't affect each other, such as several tosses of a coin, multiply all the probabilities. The probability of three 6s in three rolls is $\left(\frac{1}{6}\right)^3$. For "at least one", use the complement:

$$P(\text{at least one 6 in three rolls}) = 1 - \left(\tfrac{5}{6}\right)^3 = \tfrac{91}{216}.$$

**Independent is not mutually exclusive.** These two ideas are easy to mix up.

- Mutually exclusive: $A$ and $B$ can't both happen, so $P(A \cap B) = 0$.
- Independent: one happening doesn't change the probability of the other, so $P(A \cap B) = P(A)P(B)$.

If $A$ and $B$ are mutually exclusive, knowing that $B$ happened tells you that $A$ certainly didn't. That is a lot of information. So two mutually exclusive events with nonzero probabilities are never independent: $P(A)P(B)$ isn't 0, but $P(A \cap B)$ is.

**Judging independence from data.** Relative frequencies can suggest whether two events are independent. Here are the results for 200 people who were asked whether they exercise and whether they sleep well.

| | Sleeps well | Doesn't | Total |
|---|---|---|---|
| Exercises | 63 | 27 | 90 |
| Doesn't exercise | 44 | 66 | 110 |
| Total | 107 | 93 | 200 |

Estimate two probabilities and compare them:

$$P(\text{sleeps well} \mid \text{exercises}) \approx \tfrac{63}{90} = 0.7, \qquad P(\text{sleeps well}) \approx \tfrac{107}{200} = 0.535.$$

They are far apart, so the data suggest that the events are **not** independent.

If the two values had been close, such as $0.55$ and $0.535$, the data would suggest independence. Don't expect them to match exactly. Relative frequencies vary from one sample to the next, so independent events usually give values that are close but not equal. The smaller the sample, the larger the difference you should expect.

Data can't prove independence, and they don't explain a connection. The table doesn't say whether exercise helps people sleep, or whether good sleepers have more energy to exercise.

## Method

To test whether $A$ and $B$ are independent:

1. Find $P(A)$, $P(B)$ and $P(A \cap B)$ separately. Don't get $P(A \cap B)$ by multiplying, because that assumes the answer.
2. Compare $P(A \cap B)$ with $P(A) \times P(B)$, or compare $P(A \mid B)$ with $P(A)$.
3. For exact probabilities, they must be exactly equal. For data, decide whether they are close.
4. Write a conclusion that names the events.

To use independence that you are told about:

1. Write $P(A \cap B) = P(A)P(B)$.
2. Put this into the addition rule, or multiply along the branches of a tree.
3. For "at least one", find 1 minus the probability of "none".

## Worked examples

### Example 1
$A$ and $B$ are independent, with $P(A) = 0.3$ and $P(B) = 0.8$. Find $P(A \cup B)$.

1. The events are independent, so $P(A \cap B) = 0.3 \times 0.8 = 0.24$.
2. By the addition rule, $P(A \cup B) = 0.3 + 0.8 - 0.24 = 0.86$.

### Example 2
A whole number from 1 to 12 is chosen at random. Let $E$ be "even" and $T$ be "a multiple of 3". Are $E$ and $T$ independent?

1. There are 6 even numbers, so $P(E) = \dfrac{6}{12} = \dfrac{1}{2}$.
2. The multiples of 3 are 3, 6, 9 and 12, so $P(T) = \dfrac{4}{12} = \dfrac{1}{3}$.
3. The even multiples of 3 are 6 and 12, so $P(E \cap T) = \dfrac{2}{12} = \dfrac{1}{6}$.
4. Compare: $P(E) \times P(T) = \dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6} = P(E \cap T)$. So $E$ and $T$ are independent.

### Example 3
$A$ and $B$ are independent, with $P(A) = 0.4$ and $P(A \cup B) = 0.7$. Find $P(B)$.

1. Let $P(B) = b$. By independence, $P(A \cap B) = 0.4b$.
2. By the addition rule, $0.7 = 0.4 + b - 0.4b$.
3. Simplify: $0.3 = 0.6b$, so $b = 0.5$.

## Watch out
- Only use $P(A \cap B) = P(A)P(B)$ when you are told, or have shown, that the events are independent.
- Mutually exclusive events aren't independent (unless one of them has probability 0).
- Drawing without replacement makes the draws dependent, because the first changes what is left.
