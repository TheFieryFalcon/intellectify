---
skill: meth.probability.conditional
status: reviewed
terms:
  - term: conditional probability
    definition: The probability of one event when you know that another has happened. P(A | B) is read "the probability of A given B".
  - term: tree diagram
    definition: A diagram that shows a chance experiment one stage at a time, with a branch for each result and its probability written on the branch.
---
## Key ideas

**Knowing something changes a probability.** Roll a fair die. The probability of a 6 is $\frac{1}{6}$. Now suppose someone looks and tells you that the number is even. Only 2, 4 and 6 are still possible, so the probability of a 6 is now $\frac{1}{3}$.

This is a **conditional probability**: the probability of one event when you know that another has happened. The probability of $A$ given $B$ is written $P(A \mid B)$. The event after the bar is the one you know about. For the die, $P(\text{6} \mid \text{even}) = \frac{1}{3}$.

**The language.** The condition isn't always marked by the word "given". All of these ask for $P(A \mid B)$, where $B$ is "owns a car" and $A$ is "cycles":

- the probability that a person cycles, **given that** the person owns a car
- **if** a person owns a car, the probability that the person cycles
- the proportion **of car owners** who cycle
- a car owner is chosen at random; the probability that this person cycles.

Compare "the probability that a person owns a car **and** cycles". That is $P(A \cap B)$, because nothing is known about the person in advance.

**The formula.** Suppose outcomes are equally likely. Once you know that $B$ has happened, the outcomes in $B$ are the only ones left. Of these, the ones where $A$ also happens are in $A \cap B$. So

$$P(A \mid B) = \frac{n(A \cap B)}{n(B)}.$$

Dividing the top and bottom by $n(S)$ turns the counts into probabilities:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

This holds for every chance experiment, as long as $P(B)$ isn't 0. In words: of all the times $B$ happens, it is the fraction in which $A$ happens too.

**Order matters.** $P(A \mid B)$ and $P(B \mid A)$ have the same top, $P(A \cap B)$, but different bottoms. Every kangaroo is an animal, but very few animals are kangaroos.

**Two-way tables.** In a two-way table, the condition picks out one row or one column. Divide the entry you want by that row's or column's total.

| | Cycles | Doesn't cycle | Total |
|---|---|---|---|
| Owns a car | 12 | 48 | 60 |
| No car | 14 | 26 | 40 |
| Total | 26 | 74 | 100 |

Of the 60 car owners, 12 cycle, so $P(\text{cycles} \mid \text{car}) = \frac{12}{60} = 0.2$. Of the 26 cyclists, 12 own a car, so $P(\text{car} \mid \text{cycles}) = \frac{12}{26} = \frac{6}{13}$.

**The multiplication rule.** Multiply both sides of the formula by $P(B)$:

$$P(A \cap B) = P(A \mid B) \times P(B).$$

The probability that both happen is the probability of one, times the probability of the other *given that one*. You can start with either event, so $P(A \cap B) = P(B \mid A) \times P(A)$ too.

**Complements.** Once $B$ is known, $A$ either happens or it doesn't. So

$$P(\overline{A} \mid B) = 1 - P(A \mid B).$$

The condition must stay the same. There is no such link between $P(A \mid B)$ and $P(A \mid \overline{B})$.

**Tree diagrams.** A **tree diagram** shows an experiment one stage at a time. Suppose it rains on 30% of days. When it rains, a bus is late with probability $0.4$. When it is dry, the bus is late with probability $0.1$.

```diagram
view: [-0.4, 9.4, -3.4, 3.4]
width: 420
alt: "Tree diagram. First branches: rain 0.3, dry 0.7. After rain: late 0.4, on time 0.6. After dry: late 0.1, on time 0.9. The ends are 0.12, 0.18, 0.07 and 0.63"
points: { O: [0, 0], R: [2.8, 1.6], D: [2.8, -1.6], RR: [3.5, 1.6], DD: [3.5, -1.6], A: [6, 2.5], B: [6, 0.7], C: [6, -0.7], E: [6, -2.5] }
draw:
  - { type: segment, from: O, to: R }
  - { type: segment, from: O, to: D }
  - { type: segment, from: RR, to: A }
  - { type: segment, from: RR, to: B }
  - { type: segment, from: DD, to: C }
  - { type: segment, from: DD, to: E }
  - { type: text, at: [3.15, 1.6], text: 'R', pos: c }
  - { type: text, at: [3.15, -1.6], text: '\overline{R}', pos: c }
  - { type: text, at: [6.35, 2.5], text: 'L', pos: c }
  - { type: text, at: [6.35, 0.7], text: '\overline{L}', pos: c }
  - { type: text, at: [6.35, -0.7], text: 'L', pos: c }
  - { type: text, at: [6.35, -2.5], text: '\overline{L}', pos: c }
  - { type: text, at: [1.2, 1.15], text: '0.3', pos: c }
  - { type: text, at: [1.2, -1.15], text: '0.7', pos: c }
  - { type: text, at: [4.6, 2.5], text: '0.4', pos: c }
  - { type: text, at: [4.6, 0.75], text: '0.6', pos: c }
  - { type: text, at: [4.6, -0.75], text: '0.1', pos: c }
  - { type: text, at: [4.6, -2.5], text: '0.9', pos: c }
  - { type: text, at: [8, 2.5], text: '0.12', pos: c }
  - { type: text, at: [8, 0.7], text: '0.18', pos: c }
  - { type: text, at: [8, -0.7], text: '0.07', pos: c }
  - { type: text, at: [8, -2.5], text: '0.63', pos: c }
```

- The probabilities on the second branches are **conditional**. The $0.4$ is $P(L \mid R)$, not $P(L)$.
- The branches from any one point add to 1.
- **Multiply along a path.** By the multiplication rule, $P(R \cap L) = 0.3 \times 0.4 = 0.12$.
- **Add different paths.** The bus is late on two paths, which can't both happen, so $P(L) = 0.12 + 0.07 = 0.19$.

**Working backwards.** The tree gives $P(L \mid R)$. What if you know that the bus was late, and want the probability that it rained? Use the formula, with the two paths that end in "late" at the bottom:

$$P(R \mid L) = \frac{P(R \cap L)}{P(L)} = \frac{0.12}{0.12 + 0.07} = \frac{12}{19}.$$

Of all the late days, that is the fraction that came from the rain path.

## Method

1. Name the events. Decide whether each number is $P(A)$, $P(A \cap B)$ or $P(A \mid B)$. Look for the group that a percentage is taken *of*: that group is the condition.
2. Use a two-way table when you know counts or "and" probabilities. Use a tree when you know conditional probabilities or the experiment has stages.
3. For a tree, multiply along each path and add the paths you want.
4. For $P(A \mid B)$, write $\dfrac{P(A \cap B)}{P(B)}$ and find the top and bottom separately. The bottom is often a sum of several paths.
5. When objects are drawn without replacement, reduce both the count and the total on the later branches.

## Worked examples

### Example 1
$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cup B) = 0.78$. Find $P(A \mid B)$.

1. The formula needs $P(A \cap B)$. By the addition rule, $P(A \cap B) = 0.5 + 0.4 - 0.78 = 0.12$.
2. The condition is $B$, so divide by $P(B)$: $P(A \mid B) = \dfrac{0.12}{0.4} = 0.3$.

### Example 2
A drawer holds 5 black socks and 4 white socks. Two socks are taken out at random, without replacement. Find the probability that they are different colors.

1. There are two paths: black then white, and white then black.
2. Black then white: $\dfrac{5}{9} \times \dfrac{4}{8} = \dfrac{20}{72}$. After a black sock is taken, 8 socks are left and 4 of them are white.
3. White then black: $\dfrac{4}{9} \times \dfrac{5}{8} = \dfrac{20}{72}$.
4. Add the paths: $\dfrac{40}{72} = \dfrac{5}{9}$.

### Example 3
A shop buys 60% of its lamps from factory $F$ and the rest from factory $G$. Of the lamps from $F$, 5% are faulty. Of the lamps from $G$, 10% are faulty. A lamp chosen at random is faulty. Find the probability that it came from $G$.

1. Let $X$ be "faulty". Then $P(F) = 0.6$, $P(G) = 0.4$, $P(X \mid F) = 0.05$ and $P(X \mid G) = 0.1$.
2. Multiply along the paths: $P(F \cap X) = 0.6 \times 0.05 = 0.03$ and $P(G \cap X) = 0.4 \times 0.1 = 0.04$.
3. Add them: $P(X) = 0.03 + 0.04 = 0.07$.
4. The condition is $X$: $P(G \mid X) = \dfrac{0.04}{0.07} = \dfrac{4}{7}$.

## Watch out
- $P(A \mid B)$ and $P(B \mid A)$ are different probabilities. Check which event is known.
- "30% of the students who play sport also play music" is conditional. It isn't $P(\text{sport} \cap \text{music})$.
- $P(A \mid \overline{B})$ is not $1 - P(A \mid B)$.
