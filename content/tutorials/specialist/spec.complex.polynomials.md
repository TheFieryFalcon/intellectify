---
skill: spec.complex.polynomials
status: draft
terms:
  - term: polynomial
    definition: An expression a_n zⁿ + … + a_1 z + a_0 with constant coefficients a_k and a whole-number power n. Its degree is the highest power with a non-zero coefficient.
  - term: remainder theorem
    definition: When a polynomial P(z) is divided by z − a, the remainder is P(a).
  - term: factor theorem
    definition: z − a is a factor of a polynomial P(z) exactly when P(a) = 0.
  - term: conjugate root theorem
    definition: If a polynomial has real coefficients and α is a root, then its conjugate ᾱ is also a root.
---
## Key ideas

A **polynomial** in $z$ is an expression such as $P(z) = 2z^3 - z^2 + 5$: powers of $z$ with whole-number exponents, each times a constant **coefficient**. Its **degree** is the highest power with a non-zero coefficient, here 3. The coefficients may be real or complex. A **root** of $P$ is a number $a$ with $P(a) = 0$. Solving quadratics with complex roots is in [quadratic roots](/specialist/learn/spec.real-complex.quadratic-roots).

**Dividing by $z - a$.** As with whole numbers, dividing $P(z)$ by $z - a$ gives a quotient $Q(z)$ and a remainder $R$:
$$P(z) = (z - a)Q(z) + R.$$
The remainder has lower degree than the divisor $z - a$, which has degree 1, so $R$ is a constant.

**The remainder theorem.** Put $z = a$ in that equation. The first term becomes $0 \times Q(a) = 0$, so $P(a) = R$. This is the **remainder theorem**: the remainder when $P(z)$ is divided by $z - a$ is $P(a)$. No long division is needed.

For example, $P(z) = z^3 + 2z - 1$ divided by $z - 2$ leaves $P(2) = 8 + 4 - 1 = 11$. Dividing by $z + 3$ means $a = -3$.

**The factor theorem.** $z - a$ is a factor of $P(z)$ when the remainder is 0. By the remainder theorem, that happens exactly when $P(a) = 0$:
- if $P(a) = 0$, then $P(z) = (z - a)Q(z)$, so $z - a$ is a factor;
- if $z - a$ is a factor, then $P(z) = (z - a)Q(z)$, and $z = a$ gives $P(a) = 0$.

This is the **factor theorem**. It turns finding factors into finding roots. For a polynomial with integer coefficients and leading coefficient 1, any integer root divides the constant term, so try those first. For example, if $a$ is an integer root of $z^3 + bz^2 + cz + d$, then $d = -a(a^2 + ba + c)$, a multiple of $a$.

**How many roots.** Each root found removes a factor $z - a$ and lowers the degree by 1. Over the complex numbers every polynomial of degree $n \ge 1$ has a root, so it splits completely into $n$ linear factors: it has $n$ roots, counting repeats.

**The conjugate root theorem.** Suppose every coefficient of $P$ is real, and $P(\alpha) = 0$. Conjugates fit with arithmetic: the conjugate of a sum is the sum of the conjugates, the same for products, and a real coefficient is its own conjugate. So taking the conjugate of each term,
$$\overline{a_n\alpha^n + \dots + a_1\alpha + a_0} = a_n\bar{\alpha}^n + \dots + a_1\bar{\alpha} + a_0.$$
The left side is $\overline{P(\alpha)} = \bar{0} = 0$ and the right side is $P(\bar{\alpha})$. So $P(\bar{\alpha}) = 0$: **non-real roots of a real polynomial come in conjugate pairs**. This is the **conjugate root theorem**. It needs real coefficients; for example, $z - i$ has the root $i$ but not $-i$.

**A pair makes a real quadratic factor.** If $\alpha = p + qi$ and $\bar{\alpha}$ are roots, then
$$\begin{aligned}(z - \alpha)(z - \bar{\alpha}) &= z^2 - (\alpha + \bar{\alpha})z + \alpha\bar{\alpha} \\ &= z^2 - 2pz + (p^2 + q^2),\end{aligned}$$
using $\alpha + \bar{\alpha} = 2p$ and $\alpha\bar{\alpha} = |\alpha|^2$. Divide $P$ by this quadratic (or compare coefficients) to find the rest.

## Method

1. To find a remainder on dividing by $z - a$, evaluate $P(a)$.
2. To find a factor, look for a root: try divisors of the constant term, or use a given root.
3. With real coefficients, a non-real root $p + qi$ brings $p - qi$ and the factor $z^2 - 2pz + p^2 + q^2$.
4. Divide out known factors, then solve the remaining quadratic.

## Worked examples

### Example 1
Find $k$ if $z^3 - kz^2 + 2z + 8$ leaves remainder 4 when divided by $z - 2$.

1. By the remainder theorem, the remainder is $P(2) = 8 - 4k + 4 + 8 = 20 - 4k$.
2. Set $20 - 4k = 4$, so $k = 4$.

### Example 2
$2 - i$ is a root of $z^3 - 5z^2 + 9z - 5 = 0$. Solve the equation.

1. The coefficients are real, so $2 + i$ is a root too.
2. The pair gives the factor $z^2 - 2(2)z + (4 + 1) = z^2 - 4z + 5$.
3. Compare coefficients in $z^3 - 5z^2 + 9z - 5 = (z^2 - 4z + 5)(z + c)$. The constant terms give $5c = -5$, so $c = -1$. Check the $z^2$ term: $c - 4 = -5$. ✓
4. So the roots are $2 + i$, $2 - i$ and $1$.

## Watch out
- Dividing by $z + 3$ means evaluating $P(-3)$, not $P(3)$.
- The conjugate root theorem needs real coefficients.
- A polynomial of degree $n$ has $n$ roots; don't stop at the first ones you find.
