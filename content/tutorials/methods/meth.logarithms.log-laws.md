---
skill: meth.logarithms.log-laws
status: draft
terms:
  - term: logarithm
    definition: The index that a base must be raised to in order to give a number. For example, log₂ 8 = 3, because 2³ = 8.
  - term: base of a logarithm
    definition: In logₐ y, the number a that is raised to a power.
---
## Key ideas

**A logarithm is an index.** What power of 2 gives 8? Since $2^3 = 8$, the answer is 3. We write this as $\log_2 8 = 3$ and read it as "log base 2 of 8 is 3".

In general, $\log_a y$ is the index that $a$ must be raised to in order to give $y$. It is called a **logarithm**, and $a$ is the **base of the logarithm**. So these two statements say the same thing:
$$a^x = y \qquad \text{and} \qquad \log_a y = x.$$

Moving between the two forms is the most useful skill in this topic. The base stays the base, and the logarithm is the index:

| Index form | Logarithm form |
|---|---|
| $5^2 = 25$ | $\log_5 25 = 2$ |
| $10^{-3} = 0.001$ | $\log_{10} 0.001 = -3$ |
| $9^{\frac{1}{2}} = 3$ | $\log_9 3 = \dfrac{1}{2}$ |

**Which logarithms exist?** The base must be positive and not equal to 1. A power of a positive number is always positive, so $\log_a y$ exists only for $y > 0$. There is no $\log_2(-4)$ and no $\log_2 0$. The logarithm itself can be any number: positive, negative or 0.

Two values are worth remembering. Since $a^0 = 1$ and $a^1 = a$,
$$\log_a 1 = 0 \qquad \text{and} \qquad \log_a a = 1.$$

When no base is written, $\log y$ means $\log_{10} y$.

**Logarithms and powers undo each other.** Start with a number $x$, find $a^x$, and then take $\log_a$. This asks "what index of $a$ gives $a^x$?", so the answer is $x$ again:
$$\log_a\left(a^x\right) = x.$$

It works the other way around too. $\log_a y$ is *by definition* the index that turns $a$ into $y$. So if you raise $a$ to that index, you get $y$:
$$a^{\log_a y} = y \quad (y > 0).$$

For example, $\log_7\left(7^{4}\right) = 4$ and $7^{\log_7 4} = 4$. We say that $\log_a$ and "raise $a$ to a power" are inverses.

**The laws of logarithms.** Logarithms are indices, so each index law gives a law for logarithms. Let $\log_a m = p$ and $\log_a n = q$. In index form, $m = a^p$ and $n = a^q$.

- **Product.** $mn = a^p \times a^q = a^{p + q}$. So the index that gives $mn$ is $p + q$.
- **Quotient.** $\dfrac{m}{n} = \dfrac{a^p}{a^q} = a^{p - q}$. So the index that gives $\dfrac{m}{n}$ is $p - q$.
- **Power.** $m^k = \left(a^p\right)^k = a^{kp}$. So the index that gives $m^k$ is $kp$.

Writing $p$ and $q$ as logarithms again gives the three laws, for $m > 0$ and $n > 0$:
$$\log_a(mn) = \log_a m + \log_a n$$
$$\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$$
$$\log_a\left(m^k\right) = k\log_a m$$

Multiplying numbers *adds* their logarithms, and dividing *subtracts* them. For example,
$$\log_6 4 + \log_6 9 = \log_6 36 = 2,$$
although neither $\log_6 4$ nor $\log_6 9$ is a whole number.

With $m = 1$, the quotient law gives $\log_a \dfrac{1}{n} = 0 - \log_a n = -\log_a n$.

**What the laws don't say.** There is no law for the logarithm of a sum. $\log_a(m + n)$ can't be split up. The laws also need the same base in every logarithm.

**Estimating.** Most logarithms aren't whole numbers. To estimate $\log_2 20$, trap 20 between powers of 2: $2^4 = 16$ and $2^5 = 32$. So $\log_2 20$ is between 4 and 5. A calculator gives 4.32.

## Method

1. **To evaluate $\log_a y$:** call it $x$ and write $a^x = y$. Then write both sides as powers of the same number, and compare the indices.
2. **To combine logarithms into one:** first use the power law to move any number in front of a logarithm into an index. Then multiply for each plus sign and divide for each minus sign.
3. **To split a logarithm up:** write the number inside as a product of powers. Then use the laws the other way around.
4. **To write a plain number as a logarithm:** use $\log_a a = 1$. So $3 = 3\log_2 2 = \log_2 8$.

## Worked examples

### Example 1
Evaluate $\log_8 16$.

1. Let $\log_8 16 = x$. In index form, $8^x = 16$.
2. Write both sides as powers of 2: $2^{3x} = 2^4$.
3. The indices are equal, so $3x = 4$ and $x = \dfrac{4}{3}$.

### Example 2
Write $2\log_5 10 - \log_5 4$ as a single logarithm, and evaluate it.

1. Use the power law on the first term: $2\log_5 10 = \log_5 10^2 = \log_5 100$.
2. Use the quotient law: $\log_5 100 - \log_5 4 = \log_5 25$.
3. Since $5^2 = 25$, the value is 2.

### Example 3
Given that $\log_a 2 = p$ and $\log_a 5 = q$, write $\log_a \dfrac{40}{a}$ in terms of $p$ and $q$.

1. Factorize 40 into 2s and 5s: $40 = 2^3 \times 5$.
2. Use the quotient and product laws: $\log_a \dfrac{40}{a} = \log_a 2^3 + \log_a 5 - \log_a a$.
3. Use the power law, and $\log_a a = 1$: the answer is $3p + q - 1$.

## Watch out
- $\log_a(m + n)$ is *not* $\log_a m + \log_a n$. Adding logarithms multiplies the numbers.
- $(\log_a m)^2$ is not $2\log_a m$. The power law needs the power on the number inside.
- $\dfrac{\log_a m}{\log_a n}$ is not $\log_a \dfrac{m}{n}$. The quotient law is about a difference of logarithms.
