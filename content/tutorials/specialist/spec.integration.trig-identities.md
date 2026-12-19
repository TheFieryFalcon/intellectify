---
skill: spec.integration.trig-identities
status: draft
terms:
  - term: antiderivative
    definition: A function whose derivative is the given function; the integral of f(x) stands for every antiderivative of f(x).
---
## Key ideas

**Antiderivatives.** An **antiderivative** of $f(x)$ is a function whose derivative is $f(x)$. The integral $\displaystyle\int f(x)\,dx$ stands for all of them at once: one antiderivative plus any constant $c$. Reversing the derivatives of sin and cos gives, for any constant $a \ne 0$:
$$\int \cos ax\,dx = \frac{1}{a}\sin ax + c$$
$$\int \sin ax\,dx = -\frac{1}{a}\cos ax + c$$
Check either one by differentiating the right side: the chain rule brings out a factor $a$, which cancels the $\dfrac{1}{a}$.

**Why squares need an identity.** No rule above covers $\displaystyle\int \sin^2 x\,dx$. A guess such as $\tfrac{1}{3}\sin^3 x$ fails, because its derivative is $\sin^2 x\cos x$, not $\sin^2 x$. The way round is to rewrite $\sin^2 x$ as an expression with no squares, whose terms the rules do cover.

**Squares of sin and cos.** The [double-angle identity](/specialist/learn/spec.trigonometry.compound-angles) for cosine has two forms that each contain one square:
$$\cos 2x = 1 - 2\sin^2 x$$
$$\cos 2x = 2\cos^2 x - 1$$
Solve the first for $\sin^2 x$ and the second for $\cos^2 x$:
$$\sin^2 x = \tfrac{1}{2}(1 - \cos 2x)$$
$$\cos^2 x = \tfrac{1}{2}(1 + \cos 2x)$$
The right sides have no squares. For example,
$$\begin{aligned} \int \cos^2 x\,dx &= \int \left(\tfrac{1}{2} + \tfrac{1}{2}\cos 2x\right)dx \\ &= \tfrac{1}{2}x + \tfrac{1}{4}\sin 2x + c. \end{aligned}$$

**The same idea as a picture.** The identity says $\sin^2 x$ is the constant $\tfrac{1}{2}$ minus a cosine wave of amplitude $\tfrac{1}{2}$. So the graph of $y = \sin^2 x$ has mean line $y = \tfrac{1}{2}$ and period $\pi$. Over one whole period, the wave has as much area above its mean line as below it, so those parts cancel. The area under $y = \sin^2 x$ from $0$ to $\pi$ therefore equals the area of a rectangle of width $\pi$ and height $\tfrac{1}{2}$, which is $\tfrac{\pi}{2}$.

```diagram
view: [-0.3, 3.7, -0.3, 1.35]
width: 300
axes: { ticks: ['pi/2', 1] }
alt: "The graph of y = sin squared x from 0 to pi, shaded underneath, with the dashed mean line y = 1/2"
draw:
  - { type: region, fn: 'sin(x)^2', from: 0, to: 'pi' }
  - { type: function, fn: 'sin(x)^2', domain: [0, 'pi'] }
  - { type: line, y: 0.5, dashed: true, color: muted }
  - { type: text, at: [2.85, 0.95], text: 'y = \sin^2 x', pos: c }
  - { type: text, at: [3.4, 0.68], text: 'y = \tfrac{1}{2}', pos: c }
```

**Tan squared.** Differentiate $\tan x = \dfrac{\sin x}{\cos x}$ with the quotient rule:
$$\begin{aligned} \frac{d}{dx}\tan x &= \frac{\cos x\cos x + \sin x\sin x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x. \end{aligned}$$
So $\displaystyle\int \sec^2 ax\,dx = \frac{1}{a}\tan ax + c$.

Dividing $\sin^2 x + \cos^2 x = 1$ through by $\cos^2 x$ gives $\tan^2 x + 1 = \sec^2 x$. So $\tan^2 x = \sec^2 x - 1$, and
$$\int \tan^2 x\,dx = \tan x - x + c.$$

**Products.** The double-angle identity for sine, $\sin 2x = 2\sin x\cos x$, turns a product into a single term: $\sin x\cos x = \tfrac{1}{2}\sin 2x$. For example,
$$\begin{aligned}\int \sin x\cos x\,dx &= \int \tfrac{1}{2}\sin 2x\,dx \\ &= \tfrac{1}{2} \times \left(-\tfrac{1}{2}\cos 2x\right) + c \\ &= -\tfrac{1}{4}\cos 2x + c.\end{aligned}$$

**Higher powers.** A fourth power is the square of a square, $\sin^4 x = (\sin^2 x)^2$. Use the identity once, expand, and a $\cos^2 2x$ appears. Use the identity again on that, with angle $2x$: $\cos^2 2x = \tfrac{1}{2}(1 + \cos 4x)$.

**Definite integrals.** Rewrite with the identity, find an antiderivative, then substitute the limits. Angles are in radians.

## Method

1. Look for $\sin^2$, $\cos^2$ or $\tan^2$, or a product $\sin ax\cos ax$.
2. Replace it using an identity with no squares or products. The angle doubles: $\sin^2 ax = \tfrac{1}{2}(1 - \cos 2ax)$.
3. Expand, and repeat step 2 on any square that appears.
4. Integrate term by term, remembering the factor $\dfrac{1}{a}$ for an angle $ax$.
5. Add $c$, or substitute the limits.

## Worked examples

### Example 1
Find $\displaystyle\int \sin^2 \frac{x}{2}\,dx$.

1. The angle is $\dfrac{x}{2}$, so its double is $x$: $\sin^2\dfrac{x}{2} = \tfrac{1}{2}(1 - \cos x)$.
2. Integrate term by term: $\displaystyle\int \left(\tfrac{1}{2} - \tfrac{1}{2}\cos x\right)dx = \frac{x}{2} - \frac{\sin x}{2} + c$.

### Example 2
Find $\displaystyle\int_0^{\pi/3} \tan^2 x\,dx$ exactly.

1. Rewrite: $\tan^2 x = \sec^2 x - 1$.
2. An antiderivative is $\tan x - x$.
3. Substitute the limits: $\left(\tan\dfrac{\pi}{3} - \dfrac{\pi}{3}\right) - (0 - 0) = \sqrt{3} - \dfrac{\pi}{3}$.

### Example 3
Find $\displaystyle\int \sin^4 x\,dx$.

1. Square the identity for $\sin^2 x$:
$$\begin{aligned} \sin^4 x &= \tfrac{1}{4}(1 - \cos 2x)^2 \\ &= \tfrac{1}{4}(1 - 2\cos 2x + \cos^2 2x). \end{aligned}$$
2. Use the identity again, with angle $2x$: $\cos^2 2x = \tfrac{1}{2} + \tfrac{1}{2}\cos 4x$. Collect terms:
$$\begin{aligned} \sin^4 x &= \tfrac{1}{4}\left(1 - 2\cos 2x + \tfrac{1}{2} + \tfrac{1}{2}\cos 4x\right) \\ &= \tfrac{3}{8} - \tfrac{1}{2}\cos 2x + \tfrac{1}{8}\cos 4x. \end{aligned}$$
3. Integrate term by term:
$$\int \sin^4 x\,dx = \frac{3x}{8} - \frac{\sin 2x}{4} + \frac{\sin 4x}{32} + c.$$

## Watch out
- The angle doubles: $\cos^2 3x = \tfrac{1}{2}(1 + \cos 6x)$, not $\tfrac{1}{2}(1 + \cos 2x)$.
- $\displaystyle\int \tan^2 x\,dx = \tan x - x + c$: don't drop the $-x$.
- Divide by the coefficient of $x$ in the angle: $\displaystyle\int \cos 4x\,dx = \tfrac{1}{4}\sin 4x + c$.
