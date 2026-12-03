---
skill: spec.real-complex.complex-arithmetic
status: draft
terms:
  - term: complex number
    definition: A number z = a + bi with a and b real and i² = −1. The set of complex numbers is written ℂ.
  - term: real part
    definition: For z = a + bi, the real number a, written Re(z).
  - term: imaginary part
    definition: For z = a + bi, the real number b (not bi), written Im(z).
  - term: complex conjugate
    definition: For z = a + bi, the number z̄ = a − bi, with the sign of the imaginary part changed.
---
## Key ideas

**A new number, $i$.** The square of every real number is 0 or positive, so the equation $x^2 = -1$ has no real solution. To solve it anyway, we bring in a new number $i$, defined by
$$i^2 = -1.$$
So $i$ is a solution of $x^2 = -1$, and so is $-i$, since $(-i)^2 = i^2 = -1$. This also gives square roots of other negative numbers: $\sqrt{-9} = 3i$, because $(3i)^2 = 9i^2 = -9$. In general, for a positive real number $a$, $\sqrt{-a} = i\sqrt{a}$.

**Complex numbers.** A **complex number** is a number of the form
$$z = a + bi, \quad\text{with } a \text{ and } b \text{ real}.$$
For example $3 + 2i$, $-1 - 4i$ and $5i$. The two real numbers have names:
- the **real part**, $\operatorname{Re}(z) = a$;
- the **imaginary part**, $\operatorname{Im}(z) = b$. This is the real number $b$, not $bi$. For example, $\operatorname{Im}(3 - 5i) = -5$.

If $b = 0$, then $z = a$ is an ordinary real number, so the real numbers are part of the complex numbers. If $a = 0$ and $b \ne 0$, $z$ is called purely imaginary.

**Equal complex numbers.** $a + bi = c + di$ exactly when $a = c$ **and** $b = d$: the real parts match and the imaginary parts match. So one equation between complex numbers gives two equations between real numbers. This is how you find unknowns (Example 2).

**Adding and subtracting.** Add the real parts, and add the imaginary parts:
$$(a + bi) + (c + di) = (a + c) + (b + d)i.$$
For example, $(3 + 2i) + (1 - 5i) = 4 - 3i$. Subtraction works the same way.

**Multiplying.** Expand the brackets as in ordinary algebra, treating $i$ like a variable. Then replace $i^2$ with $-1$ and collect the real and imaginary parts:
$$\begin{aligned}(a + bi)(c + di) &= ac + adi + bci + bdi^2 \\ &= (ac - bd) + (ad + bc)i.\end{aligned}$$
For example, $(2 + 3i)(1 + 4i) = 2 + 8i + 3i + 12i^2 = 2 + 11i - 12 = -10 + 11i$. All the usual rules of algebra, such as expanding, factorizing and the binomial expansion, still work.

**Powers of $i$.** Multiplying by $i$ again and again gives a cycle of four:
$$i^1 = i, \qquad i^2 = -1,$$
$$i^3 = i^2 \cdot i = -i, \qquad i^4 = (i^2)^2 = 1.$$
After that it repeats: $i^5 = i^4 \cdot i = i$, and so on. So to find $i^n$, divide $n$ by 4 and use the remainder: $i^{4m + r} = i^r$. For example, $i^{23} = i^{20} \cdot i^3 = 1 \cdot (-i) = -i$.

**The conjugate.** The **complex conjugate** of $z = a + bi$ is $\bar{z} = a - bi$: the same number with the sign of the imaginary part changed. Multiplying a number by its conjugate gives a real number:
$$\begin{aligned}z\bar{z} &= (a + bi)(a - bi) \\ &= a^2 - abi + abi - b^2i^2 \\ &= a^2 + b^2.\end{aligned}$$
This is real and never negative. Also, $z + \bar{z} = 2a$ and $z - \bar{z} = 2bi$.

Conjugates fit with arithmetic: the conjugate of a sum is the sum of the conjugates, $\overline{z + w} = \bar{z} + \bar{w}$, and the same for products, $\overline{zw} = \bar{z}\,\bar{w}$. You can check both by expanding each side.

**Dividing.** To divide by $c + di$, multiply the top and the bottom by its conjugate, $c - di$. This doesn't change the value (you are multiplying by 1), but it makes the bottom the real number $c^2 + d^2$:
$$\frac{a + bi}{c + di} = \frac{(a + bi)(c - di)}{(c + di)(c - di)} = \frac{(a + bi)(c - di)}{c^2 + d^2}.$$
Expand the top, then divide each part by the real bottom. This works for any $c + di \ne 0$.

## Method

1. Expand, replace $i^2$ with $-1$, and collect the real and imaginary parts.
2. To divide, multiply top and bottom by the conjugate of the bottom.
3. To find unknowns, write $z = a + bi$, simplify, then equate the real parts and the imaginary parts separately.

## Worked examples

### Example 1
Write $\dfrac{4 - 3i}{2 + i}$ in the form $a + bi$.

1. The conjugate of the bottom is $2 - i$. Multiply top and bottom by it.
2. Bottom: $(2 + i)(2 - i) = 2^2 + 1^2 = 5$.
3. Top: $(4 - 3i)(2 - i) = 8 - 4i - 6i + 3i^2 = 8 - 10i - 3 = 5 - 10i$.
4. So $\dfrac{4 - 3i}{2 + i} = \dfrac{5 - 10i}{5} = 1 - 2i$.

### Example 2
Find the complex number $z$ with $3z - 2\bar{z} = 4 + 15i$.

1. Let $z = a + bi$, with $a$ and $b$ real. Then $\bar{z} = a - bi$.
2. The left side is $3(a + bi) - 2(a - bi) = 3a + 3bi - 2a + 2bi = a + 5bi$.
3. So $a + 5bi = 4 + 15i$. Equate real parts: $a = 4$. Equate imaginary parts: $5b = 15$, so $b = 3$.
4. $z = 4 + 3i$.

## Watch out
- $i^2 = -1$, so $(bi)^2 = -b^2$, not $b^2$.
- $\operatorname{Im}(3 - 5i) = -5$, not $-5i$.
- $\sqrt{a}\sqrt{b} = \sqrt{ab}$ can fail for negative numbers: $\sqrt{-1}\sqrt{-1} = i^2 = -1$, not $\sqrt{1}$.
