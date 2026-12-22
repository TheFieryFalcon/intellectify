---
skill: meth.probability.probability-rules
status: draft
terms:
  - term: probability
    definition: A number from 0 to 1 that says how likely an event is. 0 means impossible and 1 means certain.
  - term: two-way table
    definition: A table that sorts outcomes by two features at once, with one feature along the rows and the other along the columns.
  - term: relative frequency
    definition: The proportion of trials in which an event happened, that is, the number of times it happened divided by the number of trials.
---
## Key ideas

**The probability scale.** The **probability** of an event $A$, written $P(A)$, is a number from 0 to 1 that says how likely $A$ is. An impossible event has probability 0, a certain event has probability 1, and an event that is as likely to happen as not has probability $0.5$. So for every event

$$0 \le P(A) \le 1.$$

An answer such as $1.3$ or $-0.2$ is a sign of a mistake.

**Adding up outcomes.** The probability of an event is the sum of the probabilities of its [outcomes](/methods/learn/meth.probability.events-sets). One of the outcomes in the sample space $S$ is certain to happen, so the probabilities of all the outcomes add to 1. When all the outcomes are equally likely, this gives

$$P(A) = \frac{n(A)}{n(S)}.$$

For one roll of a fair die, "less than 3" is the event $\{1, 2\}$, with probability $\frac{2}{6} = \frac{1}{3}$. If the die isn't fair, you can't just count outcomes. You need the probability of each one.

**The complement rule.** The complement $\overline{A}$ is the event that $A$ doesn't happen. Every outcome is in exactly one of $A$ and $\overline{A}$, so together their probabilities add to 1. Therefore

$$P(\overline{A}) = 1 - P(A).$$

If the probability of rain is $0.3$, the probability of no rain is $0.7$. The rule is most useful when $\overline{A}$ is simpler than $A$, as with "at least one".

**The addition rule.** To find the probability of $A$ or $B$, you might add $P(A)$ and $P(B)$. But outcomes in both events would be counted twice, so subtract them once:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

Here $P(A \cup B)$ is the probability that at least one of the events happens, and $P(A \cap B)$ is the probability that both happen. For one roll of a fair die, let $A$ be "even" and $B$ be "more than 3". Then $A \cap B = \{4, 6\}$ and

$$P(A \cup B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}.$$

If $A$ and $B$ are mutually exclusive, they can't both happen, so $P(A \cap B) = 0$ and the rule becomes $P(A \cup B) = P(A) + P(B)$.

**Two-way tables.** A **two-way table** splits the sample space by $A$ and $\overline{A}$ one way, and by $B$ and $\overline{B}$ the other way. It can hold counts or probabilities. With probabilities it looks like this:

| | $B$ | $\overline{B}$ | Total |
|---|---|---|---|
| $A$ | $P(A \cap B)$ | $P(A \cap \overline{B})$ | $P(A)$ |
| $\overline{A}$ | $P(\overline{A} \cap B)$ | $P(\overline{A} \cap \overline{B})$ | $P(\overline{A})$ |
| Total | $P(B)$ | $P(\overline{B})$ | $1$ |

Each row and each column adds to its total. That means you can fill in the whole table from a few entries, one subtraction at a time.

**Relative frequency.** For some events there are no equally likely outcomes to count. What is the probability that a dropped piece of toast lands butter side down? The only way to find out is to try it many times. The **relative frequency** of an event is

$$\frac{\text{number of times the event happened}}{\text{number of trials}}.$$

If the toast lands butter side down in 124 of 200 drops, the relative frequency is $\frac{124}{200} = 0.62$, and this is our estimate of the probability.

A relative frequency is only an estimate. Another 200 drops would probably give a slightly different value. With few trials it can be a long way from the probability. As the number of trials grows, it tends to settle close to the probability, so an estimate from more trials is more reliable.

An estimated probability can be used to predict. In 500 more drops, we would expect the toast to land butter side down about $0.62 \times 500 = 310$ times.

## Method

1. Name the events with letters and write down the probabilities you are given in symbols.
2. For "not", "neither" or "at least one", check whether the complement is easier.
3. If you know three of $P(A)$, $P(B)$, $P(A \cap B)$ and $P(A \cup B)$, use the addition rule to find the fourth.
4. If the question mixes "and" with "not", draw a two-way table. Fill in what you know, then subtract to find the rest.
5. Check that every probability is between 0 and 1, and that the table's rows and columns add up.

## Worked examples

### Example 1
On any day, the probability that a bus is late is $0.3$, the probability that it is full is $0.25$ and the probability that it is both is $0.1$. Find the probability that it is neither late nor full.

1. Let $L$ be "late" and $F$ be "full". Then $P(L) = 0.3$, $P(F) = 0.25$ and $P(L \cap F) = 0.1$.
2. By the addition rule, $P(L \cup F) = 0.3 + 0.25 - 0.1 = 0.45$.
3. "Neither" is the complement of "at least one": $1 - 0.45 = 0.55$.

### Example 2
The table shows whether 80 customers at a café bought a drink and whether they bought food. A customer is chosen at random. Find the probability that the customer bought a drink or food, but not both.

| | Food | No food | Total |
|---|---|---|---|
| Drink | 22 | 34 | 56 |
| No drink | 15 | 9 | 24 |
| Total | 37 | 43 | 80 |

1. A drink but no food: 34 customers. Food but no drink: 15 customers.
2. These groups are mutually exclusive, so add them: $34 + 15 = 49$.
3. Each customer is equally likely to be chosen, so the probability is $\dfrac{49}{80}$.

### Example 3
For two events, $P(A) = 0.55$, $P(\overline{B}) = 0.6$ and $P(A \cup B) = 0.75$. Find $P(A \cap \overline{B})$.

1. By the complement rule, $P(B) = 1 - 0.6 = 0.4$.
2. By the addition rule, $0.75 = 0.55 + 0.4 - P(A \cap B)$, so $P(A \cap B) = 0.2$.
3. Put these in a two-way table and subtract to fill in the rest.

| | $B$ | $\overline{B}$ | Total |
|---|---|---|---|
| $A$ | $0.2$ | $0.35$ | $0.55$ |
| $\overline{A}$ | $0.2$ | $0.25$ | $0.45$ |
| Total | $0.4$ | $0.6$ | $1$ |

4. The row for $A$ gives $P(A \cap \overline{B}) = 0.55 - 0.2 = 0.35$.

## Watch out
- Only add $P(A)$ and $P(B)$ on their own when the events are mutually exclusive.
- $P(\overline{A} \cap \overline{B})$ is "neither", which is $1 - P(A \cup B)$. It isn't $1 - P(A \cap B)$.
- A short run of trials proves very little. Three heads in three tosses doesn't mean the coin always lands heads.
