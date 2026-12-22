---
skill: meth.sequences.arithmetic-series
status: draft
terms:
  - term: series
    definition: The sum of the terms of a sequence, added in order.
  - term: arithmetic series
    definition: The sum of the terms of an arithmetic sequence.
---
## Key ideas

**From a sequence to a series.** A [sequence](/methods/learn/meth.sequences.arithmetic) is a list, such as $3, 7, 11, 15$. A **series** is what you get by adding its terms: $3 + 7 + 11 + 15 = 36$. If the sequence is arithmetic, the sum is an **arithmetic series**.

We write $S_n$ for the sum of the first $n$ terms:
$$S_n = t_1 + t_2 + t_3 + \cdots + t_n.$$

For $3, 7, 11, 15, \ldots$ this gives $S_1 = 3$, $S_2 = 10$, $S_3 = 21$ and $S_4 = 36$. Notice the difference: $t_4 = 15$ is one term, and $S_4 = 36$ is a total.

**The idea behind the formula.** To add $1 + 2 + 3 + \cdots + 100$ quickly, write the sum twice, once in each direction, and add the columns:
$$\begin{aligned} S &= \;\;1 + \;\;2 + \;\;3 + \cdots + 100 \\ S &= 100 + 99 + 98 + \cdots + \;\;1 \\ 2S &= 101 + 101 + 101 + \cdots + 101 \end{aligned}$$

Every column adds to 101. There are 100 columns, so $2S = 100 \times 101$ and $S = 5050$.

**Why it works for any arithmetic sequence.** Call the last term $\ell$, so $\ell = t_n$. Going forward, the terms are $t_1,\; t_1 + d,\; t_1 + 2d, \ldots$ Going backward from the last term, they are $\ell,\; \ell - d,\; \ell - 2d, \ldots$ Write the sum both ways and add:
$$\begin{aligned} S_n &= t_1 + (t_1 + d) + (t_1 + 2d) + \cdots + \ell \\ S_n &= \;\ell\, + (\ell - d) + (\ell - 2d) + \cdots + t_1 \end{aligned}$$

In each column, the top term has gone up by some number of $d$s and the bottom term has gone down by the same number. The $d$s cancel, so every column adds to $t_1 + \ell$. With $n$ columns, $2S_n = n(t_1 + \ell)$, and
$$S_n = \frac{n}{2}(t_1 + \ell).$$

You can read this as the number of terms multiplied by the average of the first and last.

**When you don't know the last term.** Replace $\ell$ with $t_1 + (n - 1)d$:
$$S_n = \frac{n}{2}\left(t_1 + t_1 + (n - 1)d\right) = \frac{n}{2}\left(2t_1 + (n - 1)d\right).$$

Both formulas give the same answer. Use the first when you know the last term, and the second when you know $d$.

**Adding part of a sequence.** To add from $t_{11}$ to $t_{30}$, take the sum of the first 30 terms and remove the first 10:
$$t_{11} + t_{12} + \cdots + t_{30} = S_{30} - S_{10}.$$

It is $S_{10}$, not $S_{11}$, because $t_{11}$ has to stay in.

**Getting terms back from sums.** The totals $S_n$ and $S_{n-1}$ differ by exactly one term, the $n$th. So
$$t_n = S_n - S_{n-1} \quad \text{for } n \ge 2, \qquad \text{and} \qquad t_1 = S_1.$$

For example, if $S_n = n^2 + 4n$, then $t_1 = S_1 = 5$, and $t_2 = S_2 - S_1 = 12 - 5 = 7$.

**Finding the number of terms.** Expanding $\dfrac{n}{2}\left(2t_1 + (n - 1)d\right)$ gives an $n^2$ term. So if you know the sum and want $n$, you get a quadratic equation. Solve it by factorizing or with a calculator. Only a positive whole number can be a number of terms, so reject any other solution.

Sometimes two positive whole numbers work. In $10, 8, 6, 4, 2, 0, -2, \ldots$, both $S_5$ and $S_6$ equal 30, because $t_6 = 0$.

## Method

1. **Find the sum:** write down $t_1$, $n$, and either $d$ or the last term. If $n$ isn't given, find it first from $t_n = t_1 + (n - 1)d$.
2. **Find the number of terms:** substitute into the formula with $d$, multiply by 2 to clear the fraction, and solve for $n$.
3. **First total past a value:** solve the equation for $n$, then test the whole numbers on either side.
4. **In a context:** decide whether the question wants one term ("in week 8") or a total ("in the first 8 weeks").

## Worked examples

### Example 1
Find the sum of the first 20 terms of $6, 11, 16, 21, \ldots$

1. Here $t_1 = 6$, $d = 5$ and $n = 20$.
2. $S_{20} = \dfrac{20}{2}(2 \times 6 + 19 \times 5) = 10 \times 107 = 1070$.

### Example 2
Find $9 + 13 + 17 + \cdots + 201$.

1. The last term is known but the number of terms isn't. Here $t_1 = 9$ and $d = 4$, so $9 + (n - 1) \times 4 = 201$.
2. Then $(n - 1) \times 4 = 192$, so $n - 1 = 48$ and $n = 49$.
3. $S_{49} = \dfrac{49}{2}(9 + 201) = 49 \times 105 = 5145$.

### Example 3
A theater has 18 seats in the front row, and each row has 2 more seats than the row in front of it. How many rows are needed for 480 seats?

1. The rows are an arithmetic sequence with $t_1 = 18$ and $d = 2$. We need a total of 480, so $S_n = 480$.
2. Substitute: $\dfrac{n}{2}\left(36 + 2(n - 1)\right) = 480$, which simplifies to $n(n + 17) = 480$.
3. So $n^2 + 17n - 480 = 0$, and $(n - 15)(n + 32) = 0$.
4. A number of rows can't be negative, so $n = 15$. As a check, the last row has $18 + 14 \times 2 = 46$ seats, and $\dfrac{15}{2}(18 + 46) = 480$.

## Watch out
- Don't mix up $t_n$ and $S_n$. "The 12th payment" is a term, and "the total of 12 payments" is a sum.
- From $t_a$ to $t_b$ there are $b - a + 1$ terms, not $b - a$.
- $t_n = S_n - S_{n-1}$ doesn't work for $n = 1$. Use $t_1 = S_1$.
