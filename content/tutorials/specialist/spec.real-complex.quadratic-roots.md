---
skill: spec.real-complex.quadratic-roots
status: draft
terms:
  - term: discriminant
    definition: For az² + bz + c, the number Δ = b² − 4ac. Its sign tells whether the roots are two real, one repeated real, or two non-real conjugates.
---
## Key ideas

**Every quadratic now has roots.** With real numbers only, $z^2 + 2z + 10 = 0$ has no solution: the quadratic formula asks for $\sqrt{-36}$. With complex numbers that square root exists, $\sqrt{-36} = 6i$, so the formula works for every quadratic.

**The quadratic formula.** For $az^2 + bz + c = 0$ with $a$, $b$, $c$ real and $a \ne 0$,
$$z = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac.$$
The number $\Delta$ under the square root is called the **discriminant**.

**What the discriminant tells you.** Its sign decides what kind of roots there are.
- **$\Delta > 0$:** $\sqrt{\Delta}$ is a positive real number, so $\pm\sqrt{\Delta}$ gives two different real roots.
- **$\Delta = 0$:** the $\pm$ part is 0, so there is one repeated real root, $z = -\dfrac{b}{2a}$.
- **$\Delta < 0$:** $\Delta$ is negative, so $-\Delta$ is positive and $\sqrt{\Delta} = i\sqrt{-\Delta}$. (Check: $\left(i\sqrt{-\Delta}\right)^2 = i^2 \times (-\Delta) = \Delta$.) The roots are
$$z = \frac{-b}{2a} \pm \frac{\sqrt{-\Delta}}{2a}\,i.$$
These are two non-real roots with the same real part and opposite imaginary parts: a conjugate pair.

For example, $z^2 - 6z + 9$ has $\Delta = 36 - 36 = 0$ (one repeated root, 3), and $z^2 + z + 1$ has $\Delta = 1 - 4 = -3$ (two non-real roots).

**Why non-real roots come in conjugate pairs.** This holds whenever the coefficients are real, and here is why. Suppose $z$ is a root, so $az^2 + bz + c = 0$. Take the conjugate of both sides. The conjugate of 0 is 0. On the left, conjugates of sums and products are sums and products of conjugates, and a real number is its own conjugate ($\bar{a} = a$, and so on). So
$$a\bar{z}^2 + b\bar{z} + c = \overline{az^2 + bz + c} = \bar{0} = 0.$$
That says $\bar{z}$ is a root too. So if $p + qi$ is a root of a real quadratic, $p - qi$ is the other one.

**Factoring into linear factors.** If $\alpha$ and $\beta$ are the two roots of $az^2 + bz + c$, then
$$az^2 + bz + c = a(z - \alpha)(z - \beta).$$
Once complex numbers are allowed, every real quadratic splits into linear factors like this. For example, $z^2 + 4$ has roots $\pm 2i$, so $z^2 + 4 = (z - 2i)(z + 2i)$.

**Sum and product of roots.** Expanding the factors, $(z - \alpha)(z - \beta) = z^2 - (\alpha + \beta)z + \alpha\beta$. Dividing $az^2 + bz + c = a(z - \alpha)(z - \beta)$ through by $a$ gives $z^2 + \dfrac{b}{a}z + \dfrac{c}{a} = z^2 - (\alpha + \beta)z + \alpha\beta$. Matching the coefficient of $z$ and the constant term:
- the sum of the roots is $\alpha + \beta = -\dfrac{b}{a}$;
- the product of the roots is $\alpha\beta = \dfrac{c}{a}$.

**Building a quadratic from a conjugate pair.** For the roots $p + qi$ and $p - qi$:
- the sum is $2p$;
- the product is $(p + qi)(p - qi) = p^2 + q^2$.

So the quadratic with these roots and leading coefficient 1 is
$$z^2 - 2pz + (p^2 + q^2).$$

## Method

1. Find $\Delta$ to see what kind of roots to expect.
2. Use the formula, writing $\sqrt{\Delta} = i\sqrt{-\Delta}$ when $\Delta < 0$.
3. Given one non-real root of a real quadratic, the other is its conjugate; build the quadratic from their sum and product.
4. To factor, write $a(z - \alpha)(z - \beta)$.

## Worked examples

### Example 1
Solve $z^2 + 2z + 10 = 0$ and factor $z^2 + 2z + 10$ over the complex numbers.

1. $\Delta = 2^2 - 4(1)(10) = 4 - 40 = -36$. It is negative, so the roots are a non-real conjugate pair.
2. $\sqrt{-36} = 6i$, so $z = \dfrac{-2 \pm 6i}{2} = -1 \pm 3i$.
3. The roots are $\alpha = -1 + 3i$ and $\beta = -1 - 3i$, and $a = 1$. So $z^2 + 2z + 10 = (z - (-1 + 3i))(z - (-1 - 3i)) = (z + 1 - 3i)(z + 1 + 3i)$.

### Example 2
$2 + 5i$ is a root of $z^2 + bz + c = 0$, where $b$ and $c$ are real. Find $b$ and $c$.

1. The coefficients are real, so the other root is the conjugate, $2 - 5i$.
2. Sum of the roots: $(2 + 5i) + (2 - 5i) = 4$. Product: $2^2 + 5^2 = 29$.
3. The quadratic is $z^2 - (\text{sum})z + \text{product} = z^2 - 4z + 29$.
4. So $b = -4$ and $c = 29$.

## Watch out
- The conjugate-pair rule needs real coefficients.
- $\sqrt{-36} = 6i$, not $-6$.
- With $a \ne 1$, factor as $a(z - \alpha)(z - \beta)$; don't drop the $a$.
