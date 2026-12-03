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

**The number $i$.** No real number squares to $-1$, so $x^2 = -1$ has no real solution. We bring in a new number $i$ with
$$i^2 = -1,$$
so $i$ is a root of $x^2 = -1$ (and so is $-i$). Then $\sqrt{-9}$ can be written $3i$, since $(3i)^2 = 9i^2 = -9$.

**Complex numbers.** A **complex number** is $z = a + bi$ with $a$ and $b$ real. Its **real part** is $\operatorname{Re}(z) = a$ and its **imaginary part** is $\operatorname{Im}(z) = b$ (a real number). If $b = 0$, $z$ is real; if $a = 0$ and $b \ne 0$, $z$ is purely imaginary.

Two complex numbers are equal exactly when their real parts are equal **and** their imaginary parts are equal. So one complex equation gives two real equations.

**Arithmetic.** Treat $i$ like a variable, then replace $i^2$ by $-1$:
- $(a + bi) \pm (c + di) = (a \pm c) + (b \pm d)i$;
- $(a + bi)(c + di) = ac + adi + bci + bdi^2 = (ac - bd) + (ad + bc)i$.

All the usual rules (expanding, factorizing, the binomial expansion) still work.

**Powers of $i$** repeat every four: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$. So $i^n$ depends only on the remainder of $n$ on division by 4: $i^{4m + r} = i^r$.

**Conjugates.** The **complex conjugate** of $z = a + bi$ is $\bar{z} = a - bi$. Then
$$z\bar{z} = a^2 - (bi)^2 = a^2 + b^2, \qquad z + \bar{z} = 2a, \qquad z - \bar{z} = 2bi.$$
$z\bar{z}$ is real and never negative. Conjugates also respect arithmetic: $\overline{z + w} = \bar{z} + \bar{w}$ and $\overline{zw} = \bar{z}\,\bar{w}$ (expand both sides to check).

**Division.** Multiply the top and bottom by the conjugate of the bottom, which makes the bottom real:
$$\frac{a + bi}{c + di} = \frac{(a + bi)(c - di)}{(c + di)(c - di)} = \frac{(ac + bd) + (bc - ad)i}{c^2 + d^2}.$$
This works whenever $c + di \ne 0$.

## Method

1. Expand, replace $i^2$ with $-1$, and collect real and imaginary parts.
2. To divide, multiply top and bottom by the conjugate of the bottom.
3. To find unknowns, write $z = a + bi$, simplify, then equate real parts and imaginary parts separately.

## Worked examples

### Example 1
Write $\dfrac{4 - 3i}{2 + i}$ in the form $a + bi$.

1. Multiply by $\dfrac{2 - i}{2 - i}$: the bottom becomes $4 + 1 = 5$.
2. The top is $(4 - 3i)(2 - i) = 8 - 4i - 6i + 3i^2 = 5 - 10i$.
3. So the quotient is $\dfrac{5 - 10i}{5} = 1 - 2i$.

### Example 2
Find the complex number $z$ with $3z - 2\bar{z} = 4 + 15i$.

1. Let $z = a + bi$, so $\bar{z} = a - bi$.
2. $3(a + bi) - 2(a - bi) = a + 5bi$.
3. Equate parts: $a = 4$ and $5b = 15$, so $b = 3$ and $z = 4 + 3i$.

## Watch out
- $i^2 = -1$, so $(bi)^2 = -b^2$, not $b^2$.
- $\operatorname{Im}(3 - 5i) = -5$, not $-5i$.
- $\sqrt{a}\sqrt{b} = \sqrt{ab}$ can fail for negative numbers: $\sqrt{-1}\sqrt{-1} = i^2 = -1$, not $\sqrt{1}$.
