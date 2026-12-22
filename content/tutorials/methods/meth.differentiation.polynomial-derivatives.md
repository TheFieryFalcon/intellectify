---
skill: meth.differentiation.polynomial-derivatives
status: draft
terms:
  - term: linearity of the derivative
    definition: The rule that you can differentiate a sum term by term and keep any number that multiplies a term.
---
## Key ideas

We know that the derivative of $x^n$ is $nx^{n-1}$ for every positive whole number $n$. Two more rules let us differentiate every [polynomial](/methods/learn/meth.functions.polynomials), without going back to [first principles](/methods/learn/meth.differentiation.first-principles) each time.

**A number in front stays in front.** Compare $y = x^2$ with $y = 5x^2$. Every height on the second graph is 5 times the height on the first. So every rise is 5 times as large for the same run, and every gradient is 5 times as steep. The derivative of $5x^2$ is $5 \times 2x = 10x$.

The same is true for any function $f$ and any number $k$:
$$\frac{d}{dx}\left(k f(x)\right) = k f'(x).$$

To prove it, take $k$ out of the difference quotient:
$$\frac{kf(x + h) - kf(x)}{h} = k \times \frac{f(x + h) - f(x)}{h} \to k f'(x) \quad \text{as } h \to 0.$$

**Sums are differentiated term by term.** Suppose one tap fills a tank at 3 liters per minute and another at 4 liters per minute. Together they fill it at 7 liters per minute: the rates add. For any functions $f$ and $g$,
$$\frac{d}{dx}\left(f(x) + g(x)\right) = f'(x) + g'(x).$$

Again the difference quotient shows why, because it splits into two:
$$\frac{f(x + h) + g(x + h) - f(x) - g(x)}{h} = \frac{f(x + h) - f(x)}{h} + \frac{g(x + h) - g(x)}{h}.$$

As $h \to 0$, the first part approaches $f'(x)$ and the second approaches $g'(x)$. Subtraction works in the same way.

Together, these two rules are called the **linearity of the derivative**.

**Constants.** The graph of $y = 7$ is a horizontal line, so its gradient is 0 everywhere. The derivative of any constant is 0. This fits with an earlier idea: adding a constant moves a graph up or down, and that doesn't change its gradient.

The graph of $y = kx$ is a line with gradient $k$, so the derivative of $kx$ is $k$.

**Differentiating a polynomial.** Use the rules on each term. For $f(x) = 4x^3 - 5x^2 + 6x - 9$:

| Term | Derivative |
|---|---|
| $4x^3$ | $4 \times 3x^2 = 12x^2$ |
| $-5x^2$ | $-5 \times 2x = -10x$ |
| $6x$ | $6$ |
| $-9$ | $0$ |

So $f'(x) = 12x^2 - 10x + 6$. Each power drops by 1, so the derivative of a cubic is a quadratic, and the derivative of a quadratic is linear.

**Products must be expanded first.** The rules cover sums, not products. For $y = x(x + 3)$, multiplying the derivatives of the two factors would give $1 \times 1 = 1$. But $y = x^2 + 3x$, so really $\dfrac{dy}{dx} = 2x + 3$. Expand the brackets, then differentiate.

In the same way, $\dfrac{6x^3 + 2x^2}{2x}$ isn't written as a polynomial yet. For $x \ne 0$, divide each term on the top by $2x$ to get $3x^2 + x$. The derivative is $6x + 1$.

**Rates of change at a point.** The derivative gives the instantaneous rate of change at every $x$. Differentiate first, *then* substitute. If a tank holds $V(t) = 200 - 12t + t^2$ liters after $t$ minutes, then $V'(t) = -12 + 2t$. When $t = 2$, $V'(2) = -8$, so the tank is losing 8 liters per minute at that moment.

**Finding where a gradient occurs.** This is the same calculation backward. You know the gradient and want $x$, so put $f'(x)$ equal to it and solve. A cubic can have the same gradient at two different points, because $f'(x)$ is a quadratic.

## Method

1. **Differentiating:** expand any brackets and divide through, so that the function is a sum of terms. Then bring each index to the front, multiply, and lower the index by 1.
2. **Rate or gradient at a point:** find $f'(x)$, then substitute the value of $x$.
3. **Where the gradient is $m$:** solve $f'(x) = m$. If you need the points, substitute each $x$ into $f(x)$, not into $f'(x)$.
4. **Unknown coefficients:** differentiate with the letters left in. Each fact about $f$ or $f'$ gives one equation.

## Worked examples

### Example 1
Differentiate $y = 2x^5 - \dfrac{x^4}{2} + 7x - 3$.

1. Write the second term as $\dfrac{1}{2}x^4$. Its derivative is $\dfrac{1}{2} \times 4x^3 = 2x^3$.
2. $\dfrac{dy}{dx} = 10x^4 - 2x^3 + 7$.

### Example 2
Find the gradient of $y = (x - 4)(2x + 1)$ at $x = 3$.

1. Expand: $y = 2x^2 - 7x - 4$.
2. Differentiate: $\dfrac{dy}{dx} = 4x - 7$.
3. At $x = 3$ the gradient is $12 - 7 = 5$.

### Example 3
Find the points on $y = x^3 - 6x^2 + 5x + 1$ where the gradient is $-4$.

1. Differentiate: $\dfrac{dy}{dx} = 3x^2 - 12x + 5$.
2. Set it equal to $-4$: $3x^2 - 12x + 9 = 0$, so $x^2 - 4x + 3 = 0$.
3. Factorize: $(x - 1)(x - 3) = 0$, so $x = 1$ or $x = 3$.
4. Find the heights from the curve. At $x = 1$, $y = 1 - 6 + 5 + 1 = 1$. At $x = 3$, $y = 27 - 54 + 15 + 1 = -11$.
5. The points are $(1, 1)$ and $(3, -11)$.

## Watch out
- Substitute after differentiating, not before. Once a number replaces $x$, there is nothing left to differentiate.
- The derivative of a product isn't the product of the derivatives. Expand first.
- $f(3)$ is a height and $f'(3)$ is a gradient. Check which one the question asks for.
