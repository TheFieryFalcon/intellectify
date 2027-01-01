---
skill: meth.logarithms.ln-calculus
status: draft
---
## Key ideas

**The derivative of $\ln x$.** We know that $e^x$ is its own derivative. Since $\ln x$ is the inverse of $e^x$, we can use this to find the derivative of $\ln x$.

Let $y = \ln x$ for $x > 0$. In index form, $e^y = x$. Differentiate both sides with respect to $x$. On the left, $y$ depends on $x$, so use the [chain rule](/methods/learn/meth.further-differentiation.chain-rule):
$$e^y \times \frac{dy}{dx} = 1, \qquad \text{so} \qquad \frac{dy}{dx} = \frac{1}{e^y} = \frac{1}{x}.$$

So the derivative of a logarithm is a power of $x$:
$$\frac{d}{dx}(\ln x) = \frac{1}{x}, \qquad x > 0.$$

This fits the graph. At $x = 1$ the gradient is 1. At $x = 10$ it is only $\dfrac{1}{10}$, because the graph rises more and more slowly.

**The derivative of $\ln f(x)$.** Use the chain rule with $u = f(x)$. If $y = \ln u$, then
$$\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx} = \frac{1}{u} \times f'(x).$$

So, wherever $f(x) > 0$,
$$\frac{d}{dx}\big(\ln f(x)\big) = \frac{f'(x)}{f(x)}.$$

In words: the derivative of the inside, over the inside. For example,
$$\frac{d}{dx}\ln(x^2 + 3) = \frac{2x}{x^2 + 3}.$$

**Use the laws of logarithms first.** The laws turn products, quotients and powers into sums, which are much easier to differentiate. Compare two ways to differentiate $y = \ln \dfrac{x^4}{2x + 1}$. The chain rule would need the quotient rule inside it. But by the laws,
$$y = 4\ln x - \ln(2x + 1), \qquad \frac{dy}{dx} = \frac{4}{x} - \frac{2}{2x + 1}.$$

A constant multiple inside the logarithm makes no difference to the derivative. Since $\ln(5x) = \ln 5 + \ln x$, and $\ln 5$ is a constant, the derivative of $\ln(5x)$ is still $\dfrac{1}{x}$.

**Integrating $\dfrac{1}{x}$.** The rule $\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n + 1} + c$ fails for $n = -1$, because it would divide by 0. The derivative of $\ln x$ fills this gap:
$$\int \frac{1}{x}\,dx = \ln x + c, \qquad x > 0.$$

A number on top comes outside: $\displaystyle\int \frac{5}{x}\,dx = 5\ln x + c$.

For a definite integral, the laws of logarithms often tidy up the answer:
$$\int_2^6 \frac{1}{x}\,dx = \Big[\ln x\Big]_2^6 = \ln 6 - \ln 2 = \ln 3.$$

**Integrating $\dfrac{f'(x)}{f(x)}$.** Read the derivative of $\ln f(x)$ backward. Wherever $f(x) > 0$,
$$\int \frac{f'(x)}{f(x)}\,dx = \ln f(x) + c.$$

So when an integrand is a fraction, check whether the top is the derivative of the bottom. In $\displaystyle\int \frac{2x + 1}{x^2 + x + 4}\,dx$ it is, so the integral is $\ln(x^2 + x + 4) + c$.

Often the top is only a *constant multiple* of the derivative. Then adjust with a number. In $\displaystyle\int \frac{x}{x^2 + 3}\,dx$ the derivative of the bottom is $2x$, which is twice the top. So
$$\int \frac{x}{x^2 + 3}\,dx = \frac{1}{2}\int \frac{2x}{x^2 + 3}\,dx = \frac{1}{2}\ln(x^2 + 3) + c.$$

You can only adjust by a number, never by an expression with $x$ in it. A linear bottom always works, because its derivative is a constant:
$$\int \frac{1}{ax + b}\,dx = \frac{1}{a}\ln(ax + b) + c, \qquad ax + b > 0.$$

## Method

1. **To differentiate a logarithm:** split it up with the laws if you can. Then use $\dfrac{f'(x)}{f(x)}$ for each part.
2. **To integrate a fraction:** if the bottom is a single power of $x$, divide each term first. Otherwise find the derivative of the bottom, and compare it with the top.
3. **If the top is a multiple of that derivative:** put the multiple in front and write $\ln(\text{bottom})$.
4. **Check** an integral by differentiating it.

## Worked examples

### Example 1
Differentiate $y = x^3\ln x$.

1. This is a product, with $u = x^3$ and $v = \ln x$.
2. $\dfrac{dy}{dx} = 3x^2\ln x + x^3 \times \dfrac{1}{x} = 3x^2\ln x + x^2$.
3. Factorize: $\dfrac{dy}{dx} = x^2(3\ln x + 1)$.

### Example 2
Differentiate $y = \ln \dfrac{(3x + 1)^2}{x}$ for $x > 0$.

1. Use the laws: $y = 2\ln(3x + 1) - \ln x$.
2. Differentiate each part: $\dfrac{dy}{dx} = 2 \times \dfrac{3}{3x + 1} - \dfrac{1}{x} = \dfrac{6}{3x + 1} - \dfrac{1}{x}$.

### Example 3
Find the exact value of $\displaystyle\int_0^3 \frac{4x}{x^2 + 1}\,dx$.

1. The derivative of the bottom is $2x$, and the top is twice this.
2. So an antiderivative is $2\ln(x^2 + 1)$.
3. $\Big[2\ln(x^2 + 1)\Big]_0^3 = 2\ln 10 - 2\ln 1 = 2\ln 10$.

## Watch out
- $\displaystyle\int \frac{1}{x^2}\,dx$ is $-\dfrac{1}{x} + c$, not $\ln(x^2) + c$. The logarithm needs the derivative of the bottom on top.
- The derivative of $\ln(3x + 1)$ is $\dfrac{3}{3x + 1}$, not $\dfrac{1}{3x + 1}$.
- $\ln x \times \ln x$ is $(\ln x)^2$, not $2\ln x$, so the power law doesn't apply to it.
