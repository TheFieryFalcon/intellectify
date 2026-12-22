---
skill: meth.further-differentiation.combined-rules
status: draft
---
## Key ideas

**Read the last step first.** Most functions need more than one rule. To see which rule to start with, imagine working out a value of the function, and ask what you would do *last*.

| Function | Last step | Start with |
|---|---|---|
| $x\sin 2x$ | multiply $x$ by $\sin 2x$ | product rule |
| $\dfrac{e^{3x}}{x + 1}$ | divide $e^{3x}$ by $x + 1$ | quotient rule |
| $\left(x + e^{2x}\right)^4$ | raise to the power 4 | chain rule |

The other rules come in while you carry out the first one. In $x\sin 2x$, the product rule asks for the derivative of $\sin 2x$, and finding that takes the chain rule.

**Functions of $ax - b$.** When the inside function is a straight line $ax - b$, its derivative is the constant $a$. So the chain rule becomes
$$\frac{d}{dx}f(ax - b) = a\,f'(ax - b).$$

For example, the derivative of $\sin(3x - 2)$ is $3\cos(3x - 2)$, and the derivative of $e^{5 - 2x}$ is $-2e^{5 - 2x}$.

**Exponentials with the rules.** Let $y = xe^x$. This is a product with $u = x$ and $v = e^x$, so $u' = 1$ and $v' = e^x$:
$$\frac{dy}{dx} = 1 \times e^x + x \times e^x = (1 + x)e^x.$$

Take the exponential out as a common factor whenever you can. An exponential is never 0, and it is always positive. So $(1 + x)e^x$ is 0 only when $1 + x = 0$, and its sign is the sign of $1 + x$.

**Trigonometric functions with the rules.** Let $y = e^{-x}\sin x$. Here $u = e^{-x}$ and $v = \sin x$, so $u' = -e^{-x}$ and $v' = \cos x$:
$$\frac{dy}{dx} = -e^{-x}\sin x + e^{-x}\cos x = e^{-x}(\cos x - \sin x).$$

The curve is a wave whose height shrinks. It is flat where $\cos x = \sin x$, which means $\tan x = 1$. These points are at $x = \dfrac{\pi}{4}$, $\dfrac{5\pi}{4}$ and so on, a little before the points where $\sin x$ itself is flat.

```diagram
view: [-0.4, 7, -0.5, 1.2]
width: 420
axes: { x: x, y: y }
alt: "The graph of y = e^(-x) sin x, a wave that dies away, with its maximum marked at x = pi/4, before the dashed line x = pi/2"
points: { M: ['pi/4', '0.3224'], N: ['pi/4', 0], P: ['pi/2', 0], Q: ['pi/2', 1] }
draw:
  - { type: segment, from: M, to: N, dashed: true, color: muted }
  - { type: segment, from: P, to: Q, dashed: true, color: muted }
  - { type: function, fn: 'sin(x)', domain: [0, 3.1416], color: muted, label: 'y = \sin x', labelAt: 2.3 }
  - { type: function, fn: 'e^(-x)sin(x)', domain: [0, 7], color: accent, label: 'y = e^{-x}\sin x', labelAt: 4.4 }
  - { type: point, at: M }
```

**The derivative of $\tan x$.** We know the derivatives of $\sin x$ and $\cos x$, and $\tan x = \dfrac{\sin x}{\cos x}$. So use the quotient rule with $u = \sin x$ and $v = \cos x$:
$$\begin{aligned} \frac{d}{dx}(\tan x) &= \frac{\cos x \times \cos x - \sin x \times (-\sin x)}{(\cos x)^2} \\ &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x}. \end{aligned}$$

The top is always 1, because $\sin^2 x + \cos^2 x = 1$. So
$$\frac{d}{dx}(\tan x) = \frac{1}{\cos^2 x}.$$

This is always positive, which matches the graph: every branch of $y = \tan x$ goes up from left to right. At $x = 0$ the gradient is $\dfrac{1}{1^2} = 1$. As $x$ gets near $\dfrac{\pi}{2}$, $\cos x$ gets near 0 and the gradient grows without limit.

With an inside function, use the chain rule as usual. For a constant $k$,
$$\frac{d}{dx}(\tan kx) = \frac{k}{\cos^2 kx}.$$

**Negative powers.** Let $y = \dfrac{1}{x^n}$, where $n$ is a positive integer. The quotient rule with $u = 1$ and $v = x^n$ gives
$$\frac{dy}{dx} = \frac{0 \times x^n - 1 \times nx^{n-1}}{x^{2n}} = -\frac{n}{x^{n+1}}.$$

Written with negative indices, this says that the derivative of $x^{-n}$ is $-nx^{-n-1}$. It is the power rule again: bring the index down and subtract 1 from it. So the power rule works for negative indices too, and you can skip the quotient rule. For example, $\dfrac{5}{x^2} = 5x^{-2}$ has derivative $-10x^{-3} = -\dfrac{10}{x^3}$.

The same idea helps with one function over a power. To differentiate $\dfrac{1}{(2x + 1)^3}$, write it as $(2x + 1)^{-3}$ and use the chain rule:
$$-3(2x + 1)^{-4} \times 2 = -\frac{6}{(2x + 1)^4}.$$

**Rules inside rules.** Sometimes the inside function is itself a product. Take $y = e^{x\sin x}$. The last step is the exponential, so start with the chain rule. The inside function $x\sin x$ needs the product rule, and its derivative is $\sin x + x\cos x$. So
$$\frac{dy}{dx} = e^{x\sin x} \times (\sin x + x\cos x).$$

Put the whole derivative of the inside in brackets, so that every term is multiplied.

**Derivatives of unknown functions.** The rules work even when you have no formula for a function. If $y = x^2f(x)$, the product rule gives $2xf(x) + x^2f'(x)$. If $y = e^{f(x)}$, the chain rule gives $f'(x)e^{f(x)}$. To find the gradient at a point, you then need only the values of $f$ and $f'$ there.

For $y = f(3x)$, the derivative is $3f'(3x)$. At $x = 2$ that is $3f'(6)$, so the value you need is $f'(6)$, not $f'(2)$.

## Method

1. Rewrite first if it helps: $\dfrac{1}{x^n}$ as $x^{-n}$, a root as a power, or $\dfrac{u}{e^{kx}}$ as $ue^{-kx}$.
2. Decide what the last step is. Start with that rule.
3. Write down $u$, $v$ and their derivatives on separate lines. Use the chain rule on these where needed.
4. Put them together, then take out common factors, especially exponentials and powers of brackets.
5. To solve $\dfrac{dy}{dx} = 0$, set each factor to 0 and leave out the factors that can't be 0.

## Worked examples

### Example 1
Differentiate $y = x^2e^{5x}$ and factorize the result.

1. The last step is a multiplication. Let $u = x^2$ and $v = e^{5x}$.
2. Then $u' = 2x$, and by the chain rule $v' = 5e^{5x}$.
3. $\dfrac{dy}{dx} = 2xe^{5x} + 5x^2e^{5x} = x(2 + 5x)e^{5x}$.

### Example 2
Find the gradient of $y = \dfrac{\cos 2x}{1 + \sin x}$ at $x = 0$.

1. Use the quotient rule with $u = \cos 2x$ and $v = 1 + \sin x$. Then $u' = -2\sin 2x$ and $v' = \cos x$.
2. We need a gradient at one point, so substitute $x = 0$ straight away: $u = 1$, $u' = 0$, $v = 1$ and $v' = 1$.
3. The gradient is $\dfrac{u'v - uv'}{v^2} = \dfrac{0 \times 1 - 1 \times 1}{1^2} = -1$.

### Example 3
Find the exact coordinates of the stationary points of $y = x(x - 5)^4$.

1. Use the product rule with $u = x$ and $v = (x - 5)^4$. Then $u' = 1$, and by the chain rule $v' = 4(x - 5)^3$.
2. $\dfrac{dy}{dx} = (x - 5)^4 + 4x(x - 5)^3$.
3. Both terms contain $(x - 5)^3$, so take it out: $\dfrac{dy}{dx} = (x - 5)^3\left((x - 5) + 4x\right) = 5(x - 5)^3(x - 1)$.
4. This is 0 when $x = 5$ or $x = 1$. The heights are $0$ and $1 \times (-4)^4 = 256$.
5. The stationary points are $(1, 256)$ and $(5, 0)$.

## Watch out
- A product needs the product rule even inside another rule. The derivative of $x\sin 2x$ is not $2\cos 2x$.
- $\dfrac{1}{x^3}$ is $x^{-3}$, and subtracting 1 from $-3$ gives $-4$, not $-2$.
- The derivative of $\tan 3x$ is $\dfrac{3}{\cos^2 3x}$. The 3 stays inside as well.
