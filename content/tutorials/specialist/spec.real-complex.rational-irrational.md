---
skill: spec.real-complex.rational-irrational
status: draft
terms:
  - term: terminating decimal
    definition: A decimal with finitely many digits after the point, such as 0.375.
  - term: recurring decimal
    definition: A decimal in which a block of digits repeats forever, written with a bar over the block, e.g. 0.1666… = 0.1\overline{6}.
---
## Key ideas

**Fractions to decimals.** Divide $p$ by $q$ by long division. Each step leaves a remainder from $0$ to $q - 1$.
- If a remainder is 0, the division stops: a **terminating decimal**.
- Otherwise there are only $q - 1$ possible remainders, so one must repeat, and from then on the digits repeat too: a **recurring decimal**, such as $\tfrac{7}{12} = 0.58\overline{3}$. The bar marks the repeating block (some books put dots over its first and last digits).

So every rational number is a terminating or recurring decimal. A fraction in lowest terms terminates exactly when its denominator has no prime factors other than 2 and 5, since then it can be rewritten over a power of 10: $\tfrac{3}{40} = \tfrac{3 \times 25}{1000} = 0.075$.

**Recurring decimals to fractions.** Multiply by $10^k$, where $k$ is the length of the repeating block, so the repeating tails line up, then subtract:
$$x = 0.\overline{27} \;\Rightarrow\; 100x = 27.\overline{27} \;\Rightarrow\; 99x = 27 \;\Rightarrow\; x = \tfrac{27}{99} = \tfrac{3}{11}.$$
(Equivalently, $0.\overline{27} = \tfrac{27}{100} + \tfrac{27}{100^2} + \cdots$ is a geometric series with sum $\tfrac{27/100}{1 - 1/100}$.) So every recurring decimal is rational.

**Irrationality by contradiction.** An irrational number has a decimal that neither terminates nor recurs. To prove a number is irrational, assume it equals $\tfrac{p}{q}$ and reach a contradiction.

**Proof that $\sqrt{2}$ is irrational.** Suppose $\sqrt{2} = \dfrac{p}{q}$ with $p$ and $q$ positive integers and the fraction in lowest terms (no common factor greater than 1).
1. Squaring, $p^2 = 2q^2$, so $p^2$ is even, and so $p$ is even (the square of an odd number is odd). Write $p = 2k$.
2. Then $4k^2 = 2q^2$, so $q^2 = 2k^2$ is even, and $q$ is even.
3. Now $p$ and $q$ share the factor 2, contradicting lowest terms. So $\sqrt{2}$ is irrational.

**A logarithm-style example.** Let $x$ be the number with $2^x = 3$ (it lies between 1 and 2). If $x = \tfrac{p}{q}$ with $p, q$ positive integers, then $2^{p/q} = 3$, so $2^p = 3^q$. The left side is even and the right side odd: a contradiction. So $x$ is irrational.

## Method

1. Fraction to decimal: divide, and watch for a remainder that repeats.
2. Recurring decimal to fraction: let $x$ be the decimal, multiply by a power of 10 to shift by one block (two powers if the repeat starts later), subtract, and simplify.
3. Irrationality: assume $\tfrac{p}{q}$ (in lowest terms when useful), clear fractions, and find a contradiction in parity, divisibility or lowest terms.

## Worked examples

### Example 1
Write $0.1\overline{6}$ as a fraction in lowest terms.

1. Let $x = 0.1\overline{6}$. Then $10x = 1.\overline{6}$ and $100x = 16.\overline{6}$.
2. Subtract: $90x = 15$, so $x = \dfrac{15}{90} = \dfrac{1}{6}$.

### Example 2
Prove that $3 + \sqrt{2}$ is irrational.

1. Suppose $3 + \sqrt{2} = r$ with $r$ rational.
2. Then $\sqrt{2} = r - 3$, a difference of rationals, which is rational.
3. This contradicts the irrationality of $\sqrt{2}$, so $3 + \sqrt{2}$ is irrational.

## Watch out
- Multiply by $10^{(\text{block length})}$, not always by 10.
- In the $\sqrt{2}$ proof, say why $p^2$ even makes $p$ even.
- $\tfrac{p}{q}$ needs $p$ and $q$ to be integers; $\tfrac{\sqrt{8}}{2}$ isn't of that form.
