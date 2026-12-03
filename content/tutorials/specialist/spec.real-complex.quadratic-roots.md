---
skill: spec.real-complex.quadratic-roots
status: draft
terms:
  - term: discriminant
    definition: For az² + bz + c, the number Δ = b² − 4ac. Its sign tells whether the roots are two real, one repeated real, or two non-real conjugates.
---
## Key ideas

**The quadratic formula still works.** For $az^2 + bz + c = 0$ with real $a \ne 0$, $b$, $c$, completing the square gives
$$z = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac.$$
The **discriminant** $\Delta$ decides the nature of the roots:

| $\Delta$ | Roots |
|---|---|
| $\Delta > 0$ | two different real roots |
| $\Delta = 0$ | one repeated real root, $-\dfrac{b}{2a}$ |
| $\Delta < 0$ | two non-real roots, $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$, a conjugate pair |

When $\Delta < 0$, write $\sqrt{\Delta} = i\sqrt{-\Delta}$, since $\left(i\sqrt{-\Delta}\right)^2 = -(-\Delta) = \Delta$.

**Conjugate roots.** If the coefficients are real and $z$ is a root, then so is $\bar{z}$. Taking conjugates of $az^2 + bz + c = 0$, and using $\overline{zw} = \bar{z}\bar{w}$ with $\bar{a} = a$ for real $a$:
$$a\bar{z}^2 + b\bar{z} + c = \overline{az^2 + bz + c} = \bar{0} = 0.$$
So non-real roots of real quadratics come in conjugate pairs $p \pm qi$.

**Linear factors over $\mathbb{C}$.** If $\alpha$ and $\beta$ are the roots, then
$$az^2 + bz + c = a(z - \alpha)(z - \beta).$$
So every real quadratic splits into linear factors once complex numbers are allowed, for example $z^2 + 4 = (z - 2i)(z + 2i)$. Expanding, $(z - \alpha)(z - \beta) = z^2 - (\alpha + \beta)z + \alpha\beta$, so the roots have sum $-\dfrac{b}{a}$ and product $\dfrac{c}{a}$.

For the conjugate pair $p \pm qi$: sum $2p$ and product $p^2 + q^2$, so the monic quadratic with these roots is
$$z^2 - 2pz + (p^2 + q^2).$$

## Method

1. Find $\Delta$ to see what kind of roots to expect.
2. Use the formula (or complete the square), writing $\sqrt{\Delta} = i\sqrt{-\Delta}$ when $\Delta < 0$.
3. Given one non-real root of a real quadratic, the other is its conjugate; build the quadratic from their sum and product.
4. To factor, write $a(z - \alpha)(z - \beta)$.

## Worked examples

### Example 1
Solve $z^2 + 2z + 10 = 0$ and factor $z^2 + 2z + 10$ over the complex numbers.

1. $\Delta = 4 - 40 = -36 < 0$, so the roots are a non-real conjugate pair.
2. $z = \dfrac{-2 \pm \sqrt{-36}}{2} = \dfrac{-2 \pm 6i}{2} = -1 \pm 3i$.
3. So $z^2 + 2z + 10 = (z + 1 - 3i)(z + 1 + 3i)$.

### Example 2
$2 + 5i$ is a root of $z^2 + bz + c = 0$, where $b$ and $c$ are real. Find $b$ and $c$.

1. The coefficients are real, so $2 - 5i$ is the other root.
2. Sum $= 4$ and product $= 4 + 25 = 29$, so the quadratic is $z^2 - 4z + 29$.
3. $b = -4$ and $c = 29$.

## Watch out
- The conjugate-pair rule needs real coefficients.
- $\sqrt{-36} = 6i$, not $-6$.
- With $a \ne 1$, factor as $a(z - \alpha)(z - \beta)$; don't drop the $a$.
