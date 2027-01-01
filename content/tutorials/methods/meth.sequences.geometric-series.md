---
skill: meth.sequences.geometric-series
status: draft
terms:
  - term: geometric series
    definition: The sum of the terms of a geometric sequence.
---
## Key ideas

**Adding a geometric sequence.** A **geometric series** is the sum of the terms of a [geometric sequence](/methods/learn/meth.sequences.geometric), such as $3 + 6 + 12 + 24 + 48$. As with an [arithmetic series](/methods/learn/meth.sequences.arithmetic-series), $S_n$ stands for the sum of the first $n$ terms.

Adding forward and backward doesn't help here, because the columns don't have equal totals. A different idea works: multiply the whole sum by the ratio.

**The idea on an example.** Let $S = 3 + 6 + 12 + 24 + 48$, which has $r = 2$. Multiply every term by 2, and line up the terms that match:
$$\begin{aligned} 2S &= \phantom{3 + {}} 6 + 12 + 24 + 48 + 96 \\ S &= 3 + 6 + 12 + 24 + 48 \end{aligned}$$

Multiplying by the ratio moves every term along one place, so the two lines share nearly everything. Subtract, and only the ends are left:
$$2S - S = 96 - 3, \qquad \text{so} \qquad S = 93.$$

**The formula.** The same steps work for any first term $t_1$ and any ratio $r$:
$$\begin{aligned} S_n &= t_1 + t_1r + t_1r^2 + \cdots + t_1r^{n-1} \\ rS_n &= \phantom{t_1 + {}} t_1r + t_1r^2 + \cdots + t_1r^{n-1} + t_1r^n \end{aligned}$$

Subtract the first line from the second. All the terms in the middle cancel:
$$rS_n - S_n = t_1r^n - t_1.$$

Factorize both sides: $S_n(r - 1) = t_1(r^n - 1)$. If $r \ne 1$, we can divide by $r - 1$:
$$S_n = \frac{t_1(r^n - 1)}{r - 1}.$$

Multiplying the top and bottom by $-1$ gives another version of the same formula:
$$S_n = \frac{t_1(1 - r^n)}{1 - r}.$$

They always agree. The first avoids negative numbers when $r > 1$, and the second does when $-1 < r < 1$. If $r < -1$, use either one.

**When $r = 1$.** The formula would divide by 0, so it can't be used. It isn't needed either: every term is $t_1$, so $S_n = n \times t_1$.

**The power is $n$, not $n - 1$.** The general term $t_n = t_1r^{n-1}$ has the power $n - 1$. The sum has the power $n$, because multiplying by $r$ pushed the last term up to $t_1r^n$.

**Check with a small case.** For $5 + 10 + 20$, the formula gives $\dfrac{5(2^3 - 1)}{2 - 1} = 35$, which matches adding the terms.

**Finding the number of terms.** If you know the sum, substitute and leave $r^n$ on its own. For $3 + 6 + 12 + \cdots$ with a sum of 3069:
$$3(2^n - 1) = 3069, \qquad 2^n = 1024, \qquad n = 10.$$

If the value isn't a neat power, solve with a calculator, then think about which whole number the question needs.

If you know the last term instead, find $n$ from $t_n = t_1r^{n-1}$ first.

**Arithmetic or geometric?** Look at how each term comes from the one before. Adding the same number gives an arithmetic series, and multiplying by the same number gives a geometric one.

In the long run, a geometric series with $t_1 > 0$ and $r > 1$ overtakes any arithmetic series, even if it starts far behind. Compare saving \$100, \$110, \$120, … each week with saving \$1, \$2, \$4, … each week:

| Weeks | Arithmetic total (\$) | Geometric total (\$) |
|---|---|---|
| 5 | 600 | 31 |
| 10 | 1450 | 1023 |
| 11 | 1650 | 2047 |
| 15 | 2550 | 32 767 |

**Part of a series.** To add from $t_a$ to $t_b$, use $S_b - S_{a-1}$. You can also treat $t_a$ as a new first term, with $b - a + 1$ terms and the same ratio.

## Method

1. **Find a sum:** write down $t_1$, $r$ and $n$. If $n$ isn't given, find it from the last term.
2. **Substitute** into the version of the formula that suits $r$. Put brackets around a negative or fractional ratio.
3. **Find the number of terms:** substitute the sum, leave $r^n$ on its own, and solve for $n$.
4. **Two sums known:** divide one by the other. The first term and $r - 1$ cancel, which leaves an equation in $r$.

## Worked examples

### Example 1
Find the sum of the first 8 terms of $5, 15, 45, \ldots$

1. Here $t_1 = 5$, $r = \dfrac{15}{5} = 3$ and $n = 8$.
2. $S_8 = \dfrac{5(3^8 - 1)}{3 - 1} = \dfrac{5 \times 6560}{2} = 16\,400$.

### Example 2
Find the exact value of $96 - 48 + 24 - \cdots - \dfrac{3}{4}$.

1. The ratio is $r = \dfrac{-48}{96} = -\dfrac{1}{2}$.
2. Find the number of terms: $96\left(-\dfrac{1}{2}\right)^{n-1} = -\dfrac{3}{4}$, so $\left(-\dfrac{1}{2}\right)^{n-1} = -\dfrac{1}{128} = \left(-\dfrac{1}{2}\right)^7$. So $n = 8$.
3. Since $r < 1$, use the second version:
$$S_8 = \frac{96\left(1 - \left(-\frac{1}{2}\right)^8\right)}{1 - \left(-\frac{1}{2}\right)} = \frac{96 \times \frac{255}{256}}{\frac{3}{2}} = \frac{255}{4}.$$

### Example 3
A video is watched 400 times on its first day, and each day it gets 15% more views than the day before. After how many days do the total views first pass 20 000?

1. The daily views are geometric with $t_1 = 400$ and $r = 1.15$.
2. The total after $n$ days is $S_n = \dfrac{400(1.15^n - 1)}{0.15}$.
3. Set $S_n = 20\,000$. Then $1.15^n - 1 = \dfrac{20\,000 \times 0.15}{400} = 7.5$, so $1.15^n = 8.5$.
4. A calculator gives $n \approx 15.31$. So 15 days aren't enough, and the total first passes 20 000 after 16 days.

## Watch out
- Use $r^n$ in the sum, and $r^{n-1}$ in the general term.
- Work out $r^n$ before subtracting 1. In $t_1(r^n - 1)$, the 1 isn't part of the index.
- For $r = 0.8$, the bottom of the second version is $1 - 0.8 = 0.2$, not $0.8$.
