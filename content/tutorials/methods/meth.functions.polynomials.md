---
skill: meth.functions.polynomials
status: draft
terms:
  - term: polynomial
    definition: A sum of terms, each a number times a whole-number power of x, such as 2x³ − 5x + 1.
  - term: degree of a polynomial
    definition: The highest power of x in the polynomial.
  - term: leading coefficient
    definition: The number multiplying the highest power of x in a polynomial.
  - term: constant term
    definition: The term of a polynomial with no x in it.
  - term: cubic
    definition: A polynomial of degree 3, such as x³ − 4x.
---
## Key ideas

**Polynomials.** A **polynomial** in $x$ is a sum of terms, each a number times a whole-number power of $x$. For example,

$$2x^3 - 5x^2 + 7$$

is a polynomial. Its **degree** is 3, the highest power of $x$. The number in front of a power is its coefficient: the coefficient of $x^3$ is 2, of $x^2$ is $-5$, and of $x$ is 0, because there is no $x$ term. The **leading coefficient** is the coefficient of the highest power, here 2. The **constant term** is 7.

Expressions such as $\dfrac{1}{x}$ and $\sqrt{x}$ are not polynomials, because their powers aren't whole numbers.

A quadratic has degree 2. A **cubic** has degree 3: $ax^3 + bx^2 + cx + d$, with $a \ne 0$.

**Expanding brackets.** Multiply every term in one bracket by every term in the other. With three brackets, multiply two of them first:

$$\begin{aligned} (x + 1)(x - 2)(x + 4) &= (x^2 - x - 2)(x + 4) \\ &= x^3 + 4x^2 - x^2 - 4x - 2x - 8 \\ &= x^3 + 3x^2 - 6x - 8. \end{aligned}$$

Two quick checks: the leading coefficient is the product of the numbers in front of each $x$, and the constant term is the product of the constants, $1 \times (-2) \times 4 = -8$.

**Graphs of the form $y = a(x - b)^3 + c$.** This is $y = x^3$ moved so that its center is at $(b, c)$. The curve flattens out there, but doesn't turn: it rises on both sides if $a > 0$, or falls on both sides if $a < 0$. It is symmetrical in the sense that turning it $180°$ about $(b, c)$ leaves it unchanged. It crosses the $x$-axis exactly once.

**Graphs in factored form, $y = a(x - p)(x - q)(x - r)$.** The $x$-intercepts are $p$, $q$ and $r$, where a factor is 0. The $y$-intercept comes from $x = 0$. For the shape:

- **The ends.** Far from the origin the $x^3$ term is much larger than the rest. So if $a > 0$ the graph comes from below on the left and goes up on the right. If $a < 0$ it is the other way around.
- **Single factors.** At an intercept from a factor that appears once, the graph crosses the axis.
- **Repeated factors.** If a factor is squared, as in $y = (x + 1)(x - 2)^2$, it doesn't change sign there. So the graph touches the axis at $x = 2$ and turns back.

```diagram
view: [-3, 4, -2.6, 5.4]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The cubic y = (x + 1)(x - 2)^2, crossing the x-axis at -1, meeting the y-axis at 4, and touching the x-axis at 2"
points: { A: [-1, 0], B: [2, 0], C: [0, 4] }
draw:
  - { type: function, fn: '(x+1)(x-2)^2', color: accent }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: point, at: C }
```

**Factorizing cubics.** Suppose you can find one zero of a cubic $P(x)$, that is, a number $k$ with $P(k) = 0$. Then $x - k$ is a factor. Here is why. Write $P(x) = ax^3 + bx^2 + cx + d$. Since $P(k) = 0$,

$$P(x) = P(x) - P(k) = a(x^3 - k^3) + b(x^2 - k^2) + c(x - k).$$

Each bracket has $x - k$ as a factor, because $x^2 - k^2 = (x - k)(x + k)$ and $x^3 - k^3 = (x - k)(x^2 + kx + k^2)$. So $x - k$ divides the whole cubic.

**Finding the first zero.** If the coefficients are integers, any integer zero $k$ must divide the constant term $d$: rearranging $P(k) = 0$ gives $d = -k(ak^2 + bk + c)$. So for $x^3 - 2x^2 - 5x + 6$, try $\pm 1, \pm 2, \pm 3, \pm 6$. With $x = 1$: $1 - 2 - 5 + 6 = 0$, so $x - 1$ is a factor.

**Finding the other factor.** It is a quadratic, so write

$$x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 + mx - 6).$$

The first term must be $x^2$ to give $x^3$, and the last must be $-6$, because $(-1) \times (-6) = 6$. To find $m$, compare the $x^2$ terms: the right side gives $mx^2 - x^2$, so $m - 1 = -2$ and $m = -1$. Then

$$(x - 1)(x^2 - x - 6) = (x - 1)(x - 3)(x + 2).$$

**Solving cubic equations.** Move everything to one side, factorize, and set each factor equal to 0. If the quadratic factor has a negative discriminant, it gives no more real solutions. Every cubic equation has at least one real solution, because the graph goes from one side of the $x$-axis to the other. It has at most three.

## Method

To factorize or solve a cubic:

1. Take out any common factor. If every term has an $x$, take out $x$.
2. Otherwise test the integers that divide the constant term until one gives 0.
3. Write the cubic as (linear factor) × (quadratic), and compare coefficients to find the quadratic.
4. Factorize the quadratic, or use the quadratic formula.
5. Expand to check.

To sketch a cubic in factored form: mark the $x$-intercepts and the $y$-intercept, decide what the ends do from the sign of the leading coefficient, and draw a smooth curve that crosses at single factors and touches at squared ones.

## Worked examples

### Example 1
Expand $(2x - 1)(x + 3)^2$ and state its degree and leading coefficient.

1. Square first: $(x + 3)^2 = x^2 + 6x + 9$.
2. Multiply: $(2x - 1)(x^2 + 6x + 9) = 2x^3 + 12x^2 + 18x - x^2 - 6x - 9$.
3. Collect like terms: $2x^3 + 11x^2 + 12x - 9$.
4. The degree is 3 and the leading coefficient is 2.

### Example 2
Solve $x^3 + 3x^2 - 4x - 12 = 0$.

1. Try numbers that divide 12. With $x = 2$: $8 + 12 - 8 - 12 = 0$, so $x - 2$ is a factor.
2. Write $x^3 + 3x^2 - 4x - 12 = (x - 2)(x^2 + mx + 6)$. The $x^2$ terms give $m - 2 = 3$, so $m = 5$.
3. Factorize: $(x - 2)(x^2 + 5x + 6) = (x - 2)(x + 2)(x + 3)$.
4. So $x = 2$, $x = -2$ or $x = -3$.

### Example 3
A cubic graph touches the $x$-axis at $(3, 0)$, crosses it at $(-2, 0)$ and passes through $(1, -24)$. Find its equation.

1. Touching at $x = 3$ means a squared factor, so $y = a(x + 2)(x - 3)^2$.
2. Substitute $(1, -24)$: $-24 = a \times 3 \times 4 = 12a$, so $a = -2$.
3. The equation is $y = -2(x + 2)(x - 3)^2$.

## Watch out
- If $P(2) = 0$, the factor is $x - 2$, not $x + 2$.
- A missing term has coefficient 0. Keep a place for it when you compare coefficients.
- Don't forget the number in front. The $x$-intercepts alone don't give $a$.
