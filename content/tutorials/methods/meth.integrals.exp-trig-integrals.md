---
skill: meth.integrals.exp-trig-integrals
status: draft
---
## Key ideas

**Integrating $e^x$.** The derivative of $e^x$ is $e^x$. Read this backward to get an [indefinite integral](/methods/learn/meth.integrals.antidifferentiation):
$$\int e^x\,dx = e^x + c.$$

**Integrating sine and cosine.** We know two derivatives:
$$\frac{d}{dx}(\sin x) = \cos x, \qquad \frac{d}{dx}(\cos x) = -\sin x.$$

The first one says that $\int \cos x\,dx = \sin x + c$. In the second, multiply both sides by $-1$: the derivative of $-\cos x$ is $\sin x$. So
$$\int \cos x\,dx = \sin x + c, \qquad \int \sin x\,dx = -\cos x + c.$$

The minus sign goes with the integral of *sine*. As with the derivatives, $x$ must be in radians.

**Integrals of $f(ax - b)$.** What is $\int \cos(3x - 2)\,dx$? A good first guess is $\sin(3x - 2)$. Differentiate it to check:
$$\frac{d}{dx}\sin(3x - 2) = 3\cos(3x - 2).$$

This is 3 times too big, because the chain rule multiplies by the derivative of the inside. So divide the guess by 3:
$$\int \cos(3x - 2)\,dx = \frac{1}{3}\sin(3x - 2) + c.$$

The same thing works for any function. Suppose that $F$ is an antiderivative of $f$. The derivative of $F(ax - b)$ is $a f(ax - b)$, so
$$\int f(ax - b)\,dx = \frac{1}{a}F(ax - b) + c, \qquad a \ne 0.$$

In words: integrate as usual, leave the inside alone, and divide by the number in front of $x$. Here are the most useful cases.

| Integrand | Integral |
|---|---|
| $e^{ax - b}$ | $\dfrac{1}{a}e^{ax - b} + c$ |
| $\sin(ax - b)$ | $-\dfrac{1}{a}\cos(ax - b) + c$ |
| $\cos(ax - b)$ | $\dfrac{1}{a}\sin(ax - b) + c$ |
| $(ax - b)^n$, $n \ne -1$ | $\dfrac{(ax - b)^{n+1}}{a(n + 1)} + c$ |

For example, $\int (2x - 5)^3\,dx = \dfrac{(2x - 5)^4}{2 \times 4} + c = \dfrac{(2x - 5)^4}{8} + c$.

**The inside must be a straight line.** Dividing by $a$ works because $a$ is a constant. It doesn't work for an inside such as $x^2$. The function $\dfrac{1}{2x}e^{x^2}$ is *not* an integral of $e^{x^2}$: to differentiate it you need the quotient rule, and that gives an extra term.

**Integrating by recognizing a derivative.** Sometimes a question gives you a function to differentiate, and the result is close to the integral you want. There are two common patterns.

*The derivative is a multiple of the integrand.* The derivative of $e^{x^2}$ is $2xe^{x^2}$. So $\int xe^{x^2}\,dx = \dfrac{1}{2}e^{x^2} + c$.

*The derivative contains the integrand as one of its terms.* The derivative of $xe^x$ is $e^x + xe^x$. Integrate both sides:
$$xe^x = \int e^x\,dx + \int xe^x\,dx.$$
We can find the first integral, so rearrange for the second:
$$\int xe^x\,dx = xe^x - e^x + c.$$

## Method

1. Rewrite the integrand as a sum of terms you can integrate. Expand brackets, or divide each term.
2. For each term, name the outside function and check that the inside is $ax - b$.
3. Integrate the outside function, leave the inside alone, and divide by $a$.
4. Add $c$, and check by differentiating.

If the question tells you to differentiate something first:

1. Write the derivative as a sum of terms.
2. Integrate both sides. The left side is the function you started with.
3. Rearrange for the integral you want.

## Worked examples

### Example 1
Find $\displaystyle\int \left(6e^{2x} - 5\sin x\right)dx$.

1. $6e^{2x}$ integrates to $\dfrac{6}{2}e^{2x} = 3e^{2x}$.
2. $\sin x$ integrates to $-\cos x$, so $-5\sin x$ integrates to $5\cos x$.
3. The integral is $3e^{2x} + 5\cos x + c$.

### Example 2
Find $\displaystyle\int \frac{1}{\sqrt{4x - 7}}\,dx$.

1. Write it as a power: $(4x - 7)^{-\frac{1}{2}}$.
2. Raise the index to $\dfrac{1}{2}$, divide by $\dfrac{1}{2}$, and divide by 4: $\dfrac{(4x - 7)^{\frac{1}{2}}}{4 \times \frac{1}{2}}$.
3. The integral is $\dfrac{1}{2}\sqrt{4x - 7} + c$.

### Example 3
Differentiate $x\cos 2x$, and use the result to find $\displaystyle\int x\sin 2x\,dx$.

1. By the product and chain rules, $\dfrac{d}{dx}(x\cos 2x) = \cos 2x - 2x\sin 2x$.
2. Integrate both sides: $x\cos 2x = \displaystyle\int \cos 2x\,dx - 2\int x\sin 2x\,dx$.
3. The first integral is $\dfrac{1}{2}\sin 2x$. So $2\displaystyle\int x\sin 2x\,dx = \frac{1}{2}\sin 2x - x\cos 2x$, plus a constant.
4. Divide by 2: $\displaystyle\int x\sin 2x\,dx = \frac{1}{4}\sin 2x - \frac{1}{2}x\cos 2x + c$.

## Watch out
- Integrating *divides* by $a$. Differentiating multiplies by it.
- $\int \sin x\,dx = -\cos x + c$, with a minus sign.
- $\int f(ax - b)\,dx$ has a shortcut only when the inside is linear.
