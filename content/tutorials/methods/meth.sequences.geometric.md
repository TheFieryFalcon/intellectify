---
skill: meth.sequences.geometric
status: draft
terms:
  - term: geometric sequence
    definition: A sequence in which each term is multiplied by the same number to get the next term.
  - term: common ratio
    definition: The number each term of a geometric sequence is multiplied by to get the next, found by dividing a term by the one before it.
---
## Key ideas

**Multiplying instead of adding.** In an [arithmetic sequence](/methods/learn/meth.sequences.arithmetic) you add the same number each time. In a **geometric sequence** you *multiply* by the same number each time. In $3, 6, 12, 24, \ldots$ each term is twice the one before.

The number you multiply by is the **common ratio**, $r$. Find it by dividing any term by the one before it:
$$r = \frac{t_{n+1}}{t_n}.$$

For $80, 40, 20, \ldots$, $r = \dfrac{40}{80} = \dfrac{1}{2}$. For $5, -15, 45, \ldots$, $r = \dfrac{-15}{5} = -3$. A negative ratio makes the signs alternate. No term of a geometric sequence is 0, and $r$ isn't 0.

To test whether a sequence is geometric, check that *every* ratio is the same.

**The recursive rule.** To get the next term, multiply by $r$:
$$t_{n+1} = t_n r, \qquad t_1 = \text{the first term}.$$

For $3, 6, 12, 24, \ldots$ the rule is $t_{n+1} = 2t_n$, $t_1 = 3$.

**The general term.** Count how many times the first term has been multiplied by $r$:

| Term | Value | Times multiplied by $r$ |
|---|---|---|
| $t_1$ | $t_1$ | 0 |
| $t_2$ | $t_1r$ | 1 |
| $t_3$ | $t_1r^2$ | 2 |
| $t_4$ | $t_1r^3$ | 3 |

It takes $n - 1$ multiplications to reach the $n$th term, so
$$t_n = t_1r^{n-1}.$$

For $3, 6, 12, \ldots$ this gives $t_n = 3 \times 2^{n-1}$, and $t_{10} = 3 \times 2^9 = 1536$. Only the $r$ is raised to the power, not the 3.

This has the form of an [exponential function](/methods/learn/meth.exponentials.exponential-graphs), so when $r$ is positive the points $(n, t_n)$ lie on an exponential curve.

**Finding the ratio from two terms.** Going from $t_p$ to $t_q$ multiplies by $r$ a total of $q - p$ times:
$$\frac{t_q}{t_p} = r^{q-p}.$$

If $t_2 = 6$ and $t_5 = 48$, then $r^3 = 8$ and $r = 2$. An odd power like this gives one real value of $r$.

An *even* power gives two. If $t_1 = 5$ and $t_3 = 45$, then $r^2 = 9$, so $r = 3$ or $r = -3$. Both work: $5, 15, 45$ and $5, -15, 45$. Keep both unless the question rules one out, for example by saying that the terms are positive.

**What happens in the long run.** As $n$ gets larger, the behavior of $t_1r^{n-1}$ depends on $r$. The examples start at 8.

| Ratio | Example | Long-run behavior |
|---|---|---|
| $r > 1$ | $8, 16, 32, 64, \ldots$ | grows without limit |
| $r = 1$ | $8, 8, 8, 8, \ldots$ | stays the same |
| $0 < r < 1$ | $8, 4, 2, 1, \ldots$ | approaches 0 from one side |
| $-1 < r < 0$ | $8, -4, 2, -1, \ldots$ | approaches 0, alternating in sign |
| $r = -1$ | $8, -8, 8, -8, \ldots$ | jumps between two values |
| $r < -1$ | $8, -16, 32, -64, \ldots$ | alternates in sign, growing in size |

If $t_1$ is negative and $r > 1$, the terms go down without limit instead, as in $-8, -16, -32, \ldots$

The key fact is that multiplying again and again by a number between $-1$ and 1 shrinks the size of the terms toward 0:
$$\text{if } -1 < r < 1, \text{ then } t_n \to 0 \text{ as } n \to \infty.$$

The arrow means "approaches". No term ever equals 0, but the terms get as close to 0 as you like.

```diagram
view: [-0.7, 8.6, -5, 9]
width: 320
axes: { x: n, y: 't_n', ticks: [1, 2] }
alt: "Points of the sequence 8, −4, 2, −1, and so on, alternating above and below the n-axis and getting closer to it"
points: { A: [1, 8], B: [2, -4], C: [3, 2], D: [4, -1], E: [5, 0.5], F: [6, -0.25], G: [7, 0.125] }
draw:
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: point, at: C }
  - { type: point, at: D }
  - { type: point, at: E }
  - { type: point, at: F }
  - { type: point, at: G }
```

**Three terms in a row.** If $a, b, c$ are three terms in a row of a geometric sequence, the two ratios are equal: $\dfrac{b}{a} = \dfrac{c}{b}$. Multiplying by $ab$ gives $b^2 = ac$. This is useful when the terms contain an unknown.

## Method

1. **General term from a list:** divide to find $r$, check it with another pair, then substitute into $t_n = t_1r^{n-1}$.
2. **From two terms:** divide them to get a power of $r$, and take the root. For an even power, consider both signs. Then divide back to find $t_1$.
3. **Which term, or the first term past a value:** solve $t_1r^{n-1} = $ the value with a calculator, then choose the whole number that fits. Test the terms on either side.
4. **Long-run behavior:** compare $r$ with $-1$ and 1.

## Worked examples

### Example 1
Find the general term of $4, 12, 36, 108, \ldots$, and find $t_8$.

1. The ratio is $r = \dfrac{12}{4} = 3$, and $\dfrac{36}{12} = 3$ as well.
2. So $t_n = 4 \times 3^{n-1}$.
3. $t_8 = 4 \times 3^7 = 8748$.

### Example 2
A geometric sequence has $t_3 = 20$ and $t_6 = -\dfrac{5}{2}$. Find $r$ and $t_1$, and describe the terms in the long run.

1. From $t_3$ to $t_6$ is 3 steps, so $r^3 = -\dfrac{5}{2} \div 20 = -\dfrac{1}{8}$. So $r = -\dfrac{1}{2}$.
2. The third term is $t_1r^2 = \dfrac{t_1}{4} = 20$, so $t_1 = 80$.
3. Since $r$ is between $-1$ and 0, the terms alternate in sign and approach 0.

### Example 3
The numbers $x$, $x + 4$ and $x + 10$ are three terms in a row of a geometric sequence. Find $x$ and the common ratio.

1. The ratios are equal, so $(x + 4)^2 = x(x + 10)$.
2. Expand: $x^2 + 8x + 16 = x^2 + 10x$. So $16 = 2x$ and $x = 8$.
3. The terms are 8, 12 and 18, and $r = \dfrac{12}{8} = 1.5$. As a check, $\dfrac{18}{12} = 1.5$.

## Watch out
- $4 \times 3^{n-1}$ is not $12^{n-1}$. The index belongs to the 3 only.
- Write brackets around a negative or fractional ratio: $(-2)^4 = 16$, but $-2^4 = -16$.
- A decreasing sequence of positive terms has a ratio between 0 and 1, not a negative one.
