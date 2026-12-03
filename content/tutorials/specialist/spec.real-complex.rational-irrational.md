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

**Fractions to decimals.** To turn $\dfrac{p}{q}$ into a decimal, divide $p$ by $q$ by long division. At each step you bring down a 0 and divide, leaving a remainder between $0$ and $q - 1$. Two things can happen.
- **A remainder is 0.** The division stops, and the result is a **terminating decimal**, one with finitely many digits, such as $\dfrac{3}{8} = 0.375$.
- **No remainder is ever 0.** There are only $q - 1$ possible nonzero remainders, so within $q$ steps some remainder must come up for the second time. From then on, the division repeats exactly what it did before, so the digits repeat forever. The result is a **recurring decimal**.

For example, $\dfrac{7}{12} = 0.58333\ldots$, written $0.58\overline{3}$. The bar marks the block of digits that repeats. (Some books put dots over the first and last digits of the block instead.)

So every rational number is either a terminating or a recurring decimal.

**Which fractions terminate.** A terminating decimal is a fraction over a power of 10, such as $0.075 = \dfrac{75}{1000}$. The only prime factors of $10 = 2 \times 5$ are 2 and 5. So a fraction in lowest terms terminates exactly when its denominator has no prime factors other than 2 and 5. Then you can multiply top and bottom to reach a power of 10: $\dfrac{3}{40} = \dfrac{3 \times 25}{40 \times 25} = \dfrac{75}{1000} = 0.075$. But $\dfrac{1}{3}$ recurs, because no power of 10 is a multiple of 3.

**Recurring decimals to fractions.** Call the decimal $x$. Multiply by $10^k$, where $k$ is the number of digits in the repeating block. This shifts the decimal by one whole block, so the repeating tails line up exactly. Subtracting then removes the tail.
$$\begin{aligned} x &= 0.272727\ldots \\ 100x &= 27.272727\ldots \end{aligned}$$
Subtract the first line from the second: $99x = 27$, so $x = \dfrac{27}{99} = \dfrac{3}{11}$.

You can also see this as a geometric series: $0.\overline{27} = \dfrac{27}{100} + \dfrac{27}{100^2} + \dfrac{27}{100^3} + \cdots$, which has first term $\dfrac{27}{100}$ and ratio $\dfrac{1}{100}$, so its sum is $\dfrac{27/100}{1 - 1/100} = \dfrac{27}{99}$.

If the repeat starts later, as in $0.1\overline{6}$, first multiply by a power of 10 to move the non-repeating part in front of the point (Example 1).

So every recurring decimal is rational, and the rational numbers are exactly the terminating and recurring decimals.

**Irrational numbers.** An irrational number is a real number that isn't rational. Its decimal never stops and never settles into a repeating block. You can't show this by looking at digits, because you can only ever see finitely many. Instead, prove it by contradiction: assume the number equals $\dfrac{p}{q}$ and show that this leads to something impossible.

**Proof that $\sqrt{2}$ is irrational.** Suppose $\sqrt{2} = \dfrac{p}{q}$, where $p$ and $q$ are positive integers and the fraction is in lowest terms (so $p$ and $q$ have no common factor greater than 1).
1. Square both sides: $2 = \dfrac{p^2}{q^2}$, so $p^2 = 2q^2$. That makes $p^2$ even.
2. If $p$ were odd, $p^2$ would be odd (an odd number times an odd number is odd). So $p$ is even. Write $p = 2k$.
3. Substitute: $(2k)^2 = 2q^2$, so $4k^2 = 2q^2$, and $q^2 = 2k^2$. So $q^2$ is even, and by the same reasoning $q$ is even.
4. Now $p$ and $q$ are both even, so they share the factor 2. That contradicts the fraction being in lowest terms. So the assumption was false, and $\sqrt{2}$ is irrational.

**Another example.** Let $x$ be the number with $2^x = 3$. Suppose $x = \dfrac{p}{q}$ with $p$ and $q$ positive integers ($x$ is positive, since $2^x > 1$). Then $2^{p/q} = 3$. Raise both sides to the power $q$: $2^p = 3^q$. But $2^p$ is even and $3^q$ is odd, so they can't be equal. So $x$ is irrational.

## Method

1. Fraction to decimal: divide, and watch for a remainder that repeats.
2. Recurring decimal to fraction: let $x$ be the decimal, multiply by a power of 10 to shift by one block (and first by another power of 10 if the repeat starts later), subtract, and simplify.
3. Irrationality: assume the number is $\dfrac{p}{q}$ (in lowest terms when useful), clear fractions, and find a contradiction in parity, divisibility or lowest terms.

## Worked examples

### Example 1
Write $0.1\overline{6}$ as a fraction in lowest terms.

1. Let $x = 0.1666\ldots$ The repeating block is one digit, 6, but it starts one place after the point.
2. Multiply by 10 to move the 1 in front of the point: $10x = 1.666\ldots$
3. Multiply by 10 again to shift by one block: $100x = 16.666\ldots$
4. Subtract: $100x - 10x = 16.666\ldots - 1.666\ldots$, so $90x = 15$.
5. $x = \dfrac{15}{90} = \dfrac{1}{6}$.

### Example 2
Prove that $3 + \sqrt{2}$ is irrational.

1. Suppose, for contradiction, that $3 + \sqrt{2}$ is rational. Call it $r$.
2. Then $\sqrt{2} = r - 3$. A rational number minus 3 is rational, so $\sqrt{2}$ would be rational.
3. But $\sqrt{2}$ is irrational, so this is a contradiction. Therefore $3 + \sqrt{2}$ is irrational.

## Watch out
- Multiply by $10^{(\text{block length})}$, not always by 10.
- In the $\sqrt{2}$ proof, say why $p^2$ even makes $p$ even.
- $\dfrac{p}{q}$ needs $p$ and $q$ to be integers; $\dfrac{\sqrt{8}}{2}$ isn't of that form.
