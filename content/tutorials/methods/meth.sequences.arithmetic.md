---
skill: meth.sequences.arithmetic
status: draft
terms:
  - term: sequence
    definition: A list of numbers in a definite order. Each number in it is called a term.
  - term: recursive rule
    definition: A rule that gives each term of a sequence from the one before it, together with the first term.
  - term: arithmetic sequence
    definition: A sequence in which the same number is added each time to get the next term.
  - term: common difference
    definition: The number added to each term of an arithmetic sequence to get the next. It is negative if the terms decrease.
  - term: general term
    definition: A formula for the nth term of a sequence, which gives any term directly from its position n.
  - term: simple interest
    definition: Interest worked out only on the amount first invested or borrowed, so the same amount is added each period.
---
## Key ideas

**Sequences.** A **sequence** is a list of numbers in a definite order, such as $5, 8, 11, 14, \ldots$ Each number is a *term*. The small number in $t_1, t_2, t_3, \ldots$ gives the position, so here $t_1 = 5$ and $t_3 = 11$. We write $t_n$ for the term in position $n$, where $n$ is a positive whole number.

**Arithmetic sequences.** In $5, 8, 11, 14, \ldots$ you add 3 every time. A sequence in which you add the same number every time is an **arithmetic sequence**. The number added is the **common difference**, $d$. Find it by subtracting any term from the one after it:
$$d = t_{n+1} - t_n.$$

If the terms decrease, $d$ is negative. For $20, 16, 12, \ldots$, $d = 16 - 20 = -4$.

To test whether a sequence is arithmetic, check that *every* difference is the same. The sequence $1, 2, 4, 7$ is not arithmetic, because its differences are 1, 2 and 3.

**The recursive rule.** A **recursive rule** says how to get each term from the one before it. Here $t_n$ is any term and $t_{n+1}$ is the next one. For an arithmetic sequence,
$$t_{n+1} = t_n + d, \qquad t_1 = \text{the first term}.$$

For $5, 8, 11, 14, \ldots$ the rule is $t_{n+1} = t_n + 3$, $t_1 = 5$. The first term is part of the rule. Without it, "add 3" would also describe $1, 4, 7, \ldots$

**The general term.** To find $t_{100}$ from the recursive rule, you would have to work out all 99 terms before it. A formula that goes straight there is called the **general term**. Watch how many times $d$ has been added:

| Term | Value | Number of $d$s added |
|---|---|---|
| $t_1$ | $t_1$ | 0 |
| $t_2$ | $t_1 + d$ | 1 |
| $t_3$ | $t_1 + 2d$ | 2 |
| $t_4$ | $t_1 + 3d$ | 3 |

It takes $n - 1$ steps to go from the first term to the $n$th. So
$$t_n = t_1 + (n - 1)d.$$

For $5, 8, 11, \ldots$ this is $t_n = 5 + (n - 1) \times 3 = 3n + 2$. Then $t_{100} = 302$.

**The graph.** Expanding the formula gives $t_n = dn + (t_1 - d)$. This has the form $y = mx + c$, so the points $(n, t_n)$ lie on a straight line with gradient $d$. The graph is separate points, not a line, because there is no term in position 1.5.

```diagram
view: [-0.8, 6.8, -1, 9]
width: 300
axes: { x: n, y: 't_n', ticks: 1 }
alt: "Five separate points of the sequence 1, 2.5, 4, 5.5, 7 lying on a dashed straight line"
points: { A: [1, 1], B: [2, 2.5], C: [3, 4], D: [4, 5.5], E: [5, 7] }
draw:
  - { type: line, slope: 1.5, intercept: -0.5, dashed: true, color: muted }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: point, at: C }
  - { type: point, at: D }
  - { type: point, at: E }
```

This is why something that changes by the same *amount* in each step is said to show **linear growth** (or linear decay, if $d$ is negative).

**Two terms are enough.** Going from $t_p$ to $t_q$ takes $q - p$ steps of size $d$. So
$$t_q - t_p = (q - p)d.$$

If $t_4 = 19$ and $t_{10} = 43$, then 6 steps add 24, so $d = 4$. The first term is 3 steps back from $t_4$: $t_1 = 19 - 3 \times 4 = 7$.

**Simple interest.** With **simple interest**, the interest each year is a percentage of the amount *first* invested, called the principal. Suppose \$2000 earns simple interest of 6% per year. Every year adds $0.06 \times 2000 = 120$ dollars. The value after 1 year, 2 years, 3 years, … is
$$2120,\; 2240,\; 2360,\; \ldots$$
which is arithmetic with $d = 120$. After $n$ years, $n$ lots of interest have been added to the 2000, so the value is $2000 + 120n$.

**Which term is the start?** In a context, say what $n = 1$ means. If $t_1$ is the value after 1 year, then the starting value is one step earlier. If $t_1$ is the starting value itself, then the value after 5 years is $t_6$.

## Method

1. **General term from a list:** find $d$ by subtracting, then substitute $t_1$ and $d$ into $t_n = t_1 + (n - 1)d$ and simplify.
2. **Which term equals a given value:** set $t_n$ equal to the value and solve for $n$. If $n$ isn't a positive whole number, the value isn't in the sequence.
3. **First term past a value:** solve the inequality for $n$, then take the next whole number that satisfies it.
4. **From two terms:** divide the change by the number of steps to get $d$, then step back to $t_1$.

## Worked examples

### Example 1
Find the general term of $11, 18, 25, 32, \ldots$, and find $t_{40}$.

1. The common difference is $d = 18 - 11 = 7$, and $t_1 = 11$.
2. The general term is $t_n = 11 + (n - 1) \times 7 = 7n + 4$.
3. So $t_{40} = 7 \times 40 + 4 = 284$.

### Example 2
In an arithmetic sequence $t_5 = 31$ and $t_{12} = 10$. Write a recursive rule for the sequence.

1. From $t_5$ to $t_{12}$ is 7 steps, and the change is $10 - 31 = -21$. So $d = \dfrac{-21}{7} = -3$.
2. The first term is 4 steps before $t_5$: $t_1 = 31 - 4 \times (-3) = 43$.
3. The rule is $t_{n+1} = t_n - 3$, $t_1 = 43$.

### Example 3
A machine costs \$18 500 and loses \$1350 of its value each year. At the end of which year is it first worth less than \$5000?

1. Let $t_n$ be its value in dollars after $n$ years. After 1 year $t_1 = 18\,500 - 1350 = 17\,150$, and $d = -1350$.
2. So $t_n = 17\,150 + (n - 1)(-1350) = 18\,500 - 1350n$.
3. We need $18\,500 - 1350n < 5000$. Then $13\,500 < 1350n$, so $n > 10$.
4. At $n = 10$ the value is exactly \$5000, which is not less than \$5000. So the answer is the end of year 11.

## Watch out
- The formula has $(n - 1)d$, not $nd$. The first term has had nothing added to it.
- Take differences in the right order, later minus earlier, so that a decreasing sequence gets a negative $d$.
- When you solve for $n$, answer the question asked: the position $n$ and the term $t_n$ are different things.
