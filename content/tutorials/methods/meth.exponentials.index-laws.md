---
skill: meth.exponentials.index-laws
status: draft
terms:
  - term: base of a power
    definition: In a power such as aⁿ, the number a that is raised to the power.
  - term: index
    definition: In a power such as aⁿ, the small raised number n. The plural is indices.
  - term: radical
    definition: A root written with a root sign, such as √5 or ∛x.
  - term: scientific notation
    definition: A number written as a × 10ⁿ, where 1 ≤ a < 10 and n is an integer.
  - term: significant figures
    definition: The digits of a number that count toward its accuracy, starting from the first nonzero digit.
---
## Key ideas

**Powers.** In $a^n$, the number $a$ is the **base** and $n$ is the **index** (plural *indices*). When $n$ is a positive integer, the index counts how many times the base appears in a product: $2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$.

**The index laws.** Counting factors gives a rule for each way of combining powers.

- **Multiplying.** $a^3 \times a^2$ is three $a$s followed by two more, five in all. So multiplying powers of the same base adds the indices.
- **Dividing.** In $\dfrac{a^5}{a^2}$, two of the five $a$s on top cancel with the two below, which leaves three. So dividing powers of the same base subtracts the indices.
- **A power of a power.** $(a^2)^3$ is $a^2 \times a^2 \times a^2$, three lots of two $a$s. So the indices multiply.
- **A power of a product or a quotient.** $(ab)^3 = ab \times ab \times ab = a^3b^3$. Every factor in the brackets gets the power, and the same is true for a quotient.

$$a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{mn}$$
$$(ab)^n = a^nb^n \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$$

The first two laws need the *same* base. In $2^3 \times 5^2$ the bases differ, so the indices can't be combined.

**A zero index.** Counting factors makes no sense for $a^0$, so its meaning is chosen to keep the laws true. The division law gives $\dfrac{a^3}{a^3} = a^{3-3} = a^0$. But any nonzero number divided by itself is 1. So
$$a^0 = 1 \quad (a \ne 0).$$

**Negative indices.** The same idea fixes the meaning of $a^{-n}$. The multiplication law gives $a^n \times a^{-n} = a^0 = 1$, so $a^{-n}$ is the number that multiplies $a^n$ to make 1:
$$a^{-n} = \frac{1}{a^n} \quad (a \ne 0).$$

For example, $5^{-2} = \dfrac{1}{5^2} = \dfrac{1}{25}$. A negative index means "one over", not a negative number.

For a fraction, one over it turns it upside down:
$$\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n, \qquad \text{so} \qquad \left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^2 = \frac{9}{4}.$$

**Fractional indices.** What should $a^{\frac{1}{2}}$ mean? The power of a power law gives $\left(a^{\frac{1}{2}}\right)^2 = a^1 = a$. So $a^{\frac{1}{2}}$ is a number whose square is $a$. We take the positive one, $\sqrt{a}$.

In the same way, $\left(a^{\frac{1}{n}}\right)^n = a$, so $a^{\frac{1}{n}}$ is the $n$th root of $a$. A root written with a root sign is called a **radical**. For $a > 0$,
$$a^{\frac{1}{n}} = \sqrt[n]{a}.$$

For other fractions, split the index into a root and a power. Since $\dfrac{m}{n} = \dfrac{1}{n} \times m = m \times \dfrac{1}{n}$, you can do them in either order:
$$a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}.$$

The denominator is the root and the numerator is the power. Taking the root first keeps the numbers small: $8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$.

All the index laws still hold for zero, negative and fractional indices, as long as the base is positive.

**Scientific notation.** Very large and very small numbers are easier to read and compare in **scientific notation**: $a \times 10^n$, where $1 \le a < 10$ and $n$ is an integer.

To find $n$, count how many places the decimal point moves to sit just after the first nonzero digit.
- For a number of 10 or more, $n$ is positive: $47\,000 = 4.7 \times 10^4$.
- For a number between 0 and 1, $n$ is negative: $0.0032 = 3.2 \times 10^{-3}$.

To multiply or divide, deal with the front numbers and the powers of 10 separately, then adjust the front number if it isn't between 1 and 10:
$$(6 \times 10^5) \times (4 \times 10^3) = 24 \times 10^8 = 2.4 \times 10^9.$$

To add or subtract, first write both numbers with the same power of 10.

**Significant figures.** The **significant figures** of a number are the digits that show how accurately it is known. Count from the first nonzero digit.
- Zeros at the front don't count: $0.00482$ has 3 significant figures (4, 8 and 2).
- Zeros between other digits count: $3.07$ has 3.
- Zeros at the end of a decimal count: $2.50$ has 3, because it says the last digit is known to be 0.

Zeros at the end of a whole number are unclear: $5200$ could be accurate to 2, 3 or 4 significant figures. Scientific notation settles it, because every digit of the front number counts. For example, $5.20 \times 10^3$ has exactly 3.

To round to 3 significant figures, keep three digits from the first nonzero one. Then look at the next digit: round up if it is 5 or more. So $0.028\,374 \approx 0.0284$.

## Method

1. **Evaluating a power:** use a negative index to turn the base upside down, then take the root, then the power.
2. **Simplifying an expression:** write every radical as a fractional index. Remove brackets by multiplying indices. Then collect each base, adding indices for a product and subtracting for a quotient.
3. **Numbers with different bases:** write each one as a power of the same prime, such as $8 = 2^3$ and $\dfrac{1}{4} = 2^{-2}$.
4. **Calculating in scientific notation:** keep full accuracy in your working and round only the final answer.

## Worked examples

### Example 1
Evaluate $16^{-\frac{3}{4}}$.

1. The negative index means "one over": $16^{-\frac{3}{4}} = \dfrac{1}{16^{\frac{3}{4}}}$.
2. The denominator of $\dfrac{3}{4}$ is the root: $\sqrt[4]{16} = 2$, because $2^4 = 16$.
3. The numerator is the power: $16^{\frac{3}{4}} = 2^3 = 8$.
4. So $16^{-\frac{3}{4}} = \dfrac{1}{8}$.

### Example 2
Simplify $\dfrac{(3x^2y)^3}{9x^{-1}y^5}$, writing your answer with positive indices.

1. Give every factor in the brackets the power 3: $(3x^2y)^3 = 27x^6y^3$.
2. Divide the numbers: $27 \div 9 = 3$.
3. Subtract the indices of $x$: $6 - (-1) = 7$. Subtract the indices of $y$: $3 - 5 = -2$.
4. So the expression is $3x^7y^{-2} = \dfrac{3x^7}{y^2}$.

### Example 3
Write $\dfrac{4^{n+1} \times \sqrt{8}}{2^n}$ as a single power of 2.

1. Write each part with base 2. Since $4 = 2^2$, $4^{n+1} = 2^{2(n+1)} = 2^{2n+2}$.
2. Since $8 = 2^3$, $\sqrt{8} = (2^3)^{\frac{1}{2}} = 2^{\frac{3}{2}}$.
3. Add the indices on top and subtract the one below: $(2n + 2) + \dfrac{3}{2} - n = n + \dfrac{7}{2}$.
4. So the expression is $2^{n + \frac{7}{2}}$.

## Watch out
- The index laws are for products and quotients. A sum such as $2^3 + 2^4$ can't be combined by adding indices.
- $(2x)^3 = 8x^3$, not $2x^3$: the number in the brackets gets the power too.
- $-3^2 = -9$ but $(-3)^2 = 9$: without brackets, the power belongs only to the 3.
