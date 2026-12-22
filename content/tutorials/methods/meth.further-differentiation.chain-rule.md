---
skill: meth.further-differentiation.chain-rule
status: draft
terms:
  - term: composite function
    definition: A function made by putting one function inside another, such as f(g(x)). The inside function g is applied first.
  - term: chain rule
    definition: The rule for differentiating a composite function, dy/dx = dy/du × du/dx, where u is the inside function.
---
## Key ideas

**Functions inside functions.** To work out $(3x + 1)^5$ for some value of $x$, you do two things in order: find $3x + 1$, then raise the result to the power 5. The output of the first function is the input of the second. This makes $(3x + 1)^5$ a **composite function**.

If $g(x) = 3x + 1$ and $f(x) = x^5$, then
$$f(g(x)) = f(3x + 1) = (3x + 1)^5.$$
Read $f(g(x))$ from the inside out: $g$ first, then $f$. We call $g$ the inside function and $f$ the outside function.

The order matters. With the same two functions, $g(f(x)) = 3x^5 + 1$, which is a different function.

To split a composite function, ask what you would calculate last. That is the outside function.

| Function | Inside | Outside |
|---|---|---|
| $(x^2 + 1)^4$ | $u = x^2 + 1$ | $u^4$ |
| $e^{x^2}$ | $u = x^2$ | $e^u$ |
| $\sin(5x - 2)$ | $u = 5x - 2$ | $\sin u$ |
| $\sin^3 x$, which means $(\sin x)^3$ | $u = \sin x$ | $u^3$ |

**Rates multiply.** Suppose that $y$ changes 4 times as fast as $u$, and $u$ changes 3 times as fast as $x$. Then $y$ changes $4 \times 3 = 12$ times as fast as $x$. The **chain rule** says the same thing about derivatives:
$$\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}.$$

**Why it is true.** A small change $\delta x$ causes a small change $\delta u$, which causes a small change $\delta y$. As long as $\delta u$ isn't 0,
$$\frac{\delta y}{\delta x} = \frac{\delta y}{\delta u} \times \frac{\delta u}{\delta x},$$
because these are ordinary fractions and $\delta u$ cancels. When $\delta x \to 0$, $\delta u \to 0$ too, and each fraction becomes a derivative.

Try it on something we can check. Let $y = (3x + 1)^2$, with $u = 3x + 1$ and $y = u^2$. Then
$$\frac{dy}{dx} = 2u \times 3 = 6u = 6(3x + 1) = 18x + 6.$$
Expanding first gives $y = 9x^2 + 6x + 1$, whose derivative is also $18x + 6$.

**In function notation.** If $y = f(g(x))$, then
$$\frac{dy}{dx} = f'(g(x)) \times g'(x).$$
In words: differentiate the outside function and leave the inside alone, then multiply by the derivative of the inside.

**Powers of functions.** When the outside function is a power, the rule becomes
$$\frac{d}{dx}\left(g(x)\right)^n = n\left(g(x)\right)^{n-1} \times g'(x).$$

For example, the derivative of $(x^2 + 1)^4$ is $4(x^2 + 1)^3 \times 2x = 8x(x^2 + 1)^3$. Expanding first would take much longer.

**Square roots.** The chain rule also shows how to differentiate $y = \sqrt{x}$ for $x > 0$. Square both sides: $y^2 = x$. Differentiate each side with respect to $x$. The left side is a power of a function, so
$$2y \times \frac{dy}{dx} = 1, \qquad \text{which gives} \qquad \frac{dy}{dx} = \frac{1}{2y} = \frac{1}{2\sqrt{x}}.$$

Since $\sqrt{x} = x^{\frac{1}{2}}$, this is $\frac{1}{2}x^{-\frac{1}{2}}$, so the power rule works for the index $\frac{1}{2}$ as well.

**Exponential and trigonometric functions.** Differentiate the outside as usual, keep the inside, and multiply by the derivative of the inside:
$$\frac{d}{dx}\left(e^{x^2}\right) = e^{x^2} \times 2x, \qquad \frac{d}{dx}\left(\sin(x^3)\right) = \cos(x^3) \times 3x^2.$$

The rule $\frac{d}{dx}(e^{kx}) = ke^{kx}$ is the chain rule with inside function $kx$.

**More than two layers.** Work from the outside in, one layer at a time. In $\left(1 + e^{2x}\right)^3$ the layers are the cube, then $1 + e^{2x}$, then $2x$:
$$3\left(1 + e^{2x}\right)^2 \times e^{2x} \times 2 = 6e^{2x}\left(1 + e^{2x}\right)^2.$$

**From tables and graphs.** To find the derivative of $f(g(x))$ at $x = a$, you need three numbers: $g(a)$, $g'(a)$ and $f'$ at the *output* $g(a)$. For example, if $g(1) = 4$, $g'(1) = 3$ and $f'(4) = 5$, the derivative at $x = 1$ is $f'(4) \times g'(1) = 15$. The value $f'(1)$ isn't used.

## Method

1. Name the inside function $u$, and write $y$ in terms of $u$.
2. Find $\dfrac{dy}{du}$ and $\dfrac{du}{dx}$.
3. Multiply them, and replace $u$ with its expression in $x$.
4. With practice, do it in one line: the derivative of the outside, with the inside unchanged, times the derivative of the inside.

## Worked examples

### Example 1
Differentiate $y = (4x - 3)^6$.

1. Let $u = 4x - 3$, so $y = u^6$.
2. $\dfrac{dy}{du} = 6u^5$ and $\dfrac{du}{dx} = 4$.
3. $\dfrac{dy}{dx} = 6u^5 \times 4 = 24(4x - 3)^5$.

### Example 2
Find the gradient of $y = \sqrt{x^2 + 16}$ at $x = 3$.

1. Let $u = x^2 + 16$, so $y = \sqrt{u}$.
2. $\dfrac{dy}{dx} = \dfrac{1}{2\sqrt{u}} \times 2x = \dfrac{x}{\sqrt{x^2 + 16}}$.
3. At $x = 3$, the gradient is $\dfrac{3}{\sqrt{25}} = \dfrac{3}{5}$.

### Example 3
Find the stationary points of $y = (x^2 - 2x)^4$.

1. The inside is $x^2 - 2x$, with derivative $2x - 2$. So $\dfrac{dy}{dx} = 4(x^2 - 2x)^3(2x - 2)$.
2. A product is 0 when one of its factors is 0. Either $x^2 - 2x = 0$, giving $x = 0$ or $x = 2$, or $2x - 2 = 0$, giving $x = 1$.
3. At $x = 0$ and $x = 2$, $y = 0$. At $x = 1$, $y = (1 - 2)^4 = 1$.
4. The stationary points are $(0, 0)$, $(1, 1)$ and $(2, 0)$.

## Watch out
- Don't stop after differentiating the outside. The derivative of $(x^2 + 1)^4$ is not just $4(x^2 + 1)^3$.
- Keep the inside unchanged in the first factor: $e^{x^2} \times 2x$, not $e^{2x} \times 2x$.
- $\sin^2 x$ means $(\sin x)^2$, but $\sin x^2$ means $\sin(x^2)$. Their inside functions are different.
