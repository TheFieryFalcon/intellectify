---
skill: meth.integrals.antidifferentiation
status: draft
terms:
  - term: indefinite integral
    definition: The general antiderivative of a function, written ∫ f(x) dx. It always includes a constant of integration.
  - term: integrand
    definition: The function being integrated. In ∫ f(x) dx it is f(x).
---
## Key ideas

**Reversing differentiation.** In Year 11 you went backward from a derivative to a function, for polynomials. The function you get is an [antiderivative](/methods/learn/meth.differentiation.antiderivatives). Now we use the same idea for many more functions, and we need a notation for it.

Every fact about derivatives can be read backward. By the chain rule,
$$\frac{d}{dx}(x^2 + 1)^3 = 6x(x^2 + 1)^2.$$
So $(x^2 + 1)^3$ is an antiderivative of $6x(x^2 + 1)^2$, although we had no rule for finding it.

**The notation.** The general antiderivative of $f(x)$ is called the **indefinite integral** of $f(x)$. It is written
$$\int f(x)\,dx.$$

The sign $\int$ means "find the antiderivative of", and $dx$ says that the variable is $x$. The function in between, $f(x)$, is the **integrand**. So
$$\int f(x)\,dx = F(x) + c \qquad \text{means} \qquad F'(x) = f(x).$$

For example, $\int 6x(x^2 + 1)^2\,dx = (x^2 + 1)^3 + c$. The constant $c$ is always there, because adding a constant doesn't change a derivative. Finding an integral is called **integrating**.

The $dx$ matters when there are other letters. In $\int kx\,dx$ the variable is $x$ and $k$ is a constant, so the answer is $\dfrac{kx^2}{2} + c$. In $\int kx\,dk$ the variable is $k$, and the answer is $\dfrac{k^2x}{2} + c$.

**Integrals and derivatives undo each other.**
$$\frac{d}{dx}\int f(x)\,dx = f(x), \qquad \int f'(x)\,dx = f(x) + c.$$

Going in one direction we get back exactly what we started with. In the other direction, the constant is unknown.

**Integrating powers.** The power rule for derivatives also works for negative and fractional indices, so we can reverse it for those too. The rule is to raise the index by 1 and divide by the new index:
$$\int x^n\,dx = \frac{x^{n+1}}{n + 1} + c, \qquad n \ne -1.$$

To check it, differentiate the right side: $\dfrac{(n + 1)x^n}{n + 1} = x^n$. Here are two examples.

- $\displaystyle\int x^{-3}\,dx = \frac{x^{-2}}{-2} + c = -\frac{1}{2x^2} + c$
- $\displaystyle\int x^{\frac{1}{2}}\,dx = \frac{x^{\frac{3}{2}}}{\frac{3}{2}} + c = \frac{2}{3}x^{\frac{3}{2}} + c$

Dividing by a fraction is the same as multiplying by its reciprocal, so dividing by $\dfrac{3}{2}$ gives $\dfrac{2}{3}$.

The rule fails for $n = -1$, because it would divide by 0. So it can't integrate $\dfrac{1}{x}$. That function does have an antiderivative, which you will meet in Unit 4.

**Linearity.** Derivatives work term by term, and constant factors stay in front. So integrals do too:
$$\int \left(f(x) + g(x)\right)dx = \int f(x)\,dx + \int g(x)\,dx, \qquad \int kf(x)\,dx = k\int f(x)\,dx.$$

In the second rule $k$ must be a constant. You can't take a variable outside an integral.

There is no rule like this for a product or a quotient. For example, $\int x \times x\,dx = \dfrac{x^3}{3} + c$, but multiplying the integrals of $x$ and $x$ gives $\dfrac{x^4}{4}$.

**Rewriting before integrating.** Since there is no product or quotient rule for integrals, first turn the integrand into a sum of powers.

| Integrand | Rewrite it as | How |
|---|---|---|
| $\dfrac{5}{x^4}$ | $5x^{-4}$ | negative index |
| $x\sqrt{x}$ | $x^{\frac{3}{2}}$ | add the indices |
| $(x^2 - 3)^2$ | $x^4 - 6x^2 + 9$ | expand |
| $\dfrac{x^5 + 2}{x^3}$ | $x^2 + 2x^{-3}$ | divide each term |

## Method

1. Rewrite the integrand as a sum of terms of the form $kx^n$.
2. For each term, raise the index by 1 and divide by the new index.
3. Add $c$ once.
4. Differentiate your answer to check that you get the integrand.

If a question gives you a derivative first, read it backward. Then multiply or divide by a constant to match the integral you need.

## Worked examples

### Example 1
Find $\displaystyle\int \left(6x^2 - \frac{4}{x^3}\right)dx$.

1. Rewrite: $6x^2 - 4x^{-3}$.
2. Integrate each term: $6 \times \dfrac{x^3}{3} - 4 \times \dfrac{x^{-2}}{-2} = 2x^3 + 2x^{-2}$.
3. The integral is $2x^3 + \dfrac{2}{x^2} + c$.

### Example 2
Find $\displaystyle\int \frac{x + 3}{\sqrt{x}}\,dx$.

1. Divide each term by $x^{\frac{1}{2}}$: the integrand is $x^{\frac{1}{2}} + 3x^{-\frac{1}{2}}$.
2. Integrate: $\dfrac{2}{3}x^{\frac{3}{2}} + 3 \times 2x^{\frac{1}{2}}$.
3. The integral is $\dfrac{2}{3}x^{\frac{3}{2}} + 6\sqrt{x} + c$.

### Example 3
Differentiate $(x^3 - 2)^5$, and use the result to find $\displaystyle\int x^2(x^3 - 2)^4\,dx$.

1. By the chain rule, $\dfrac{d}{dx}(x^3 - 2)^5 = 5(x^3 - 2)^4 \times 3x^2 = 15x^2(x^3 - 2)^4$.
2. Read this backward: $\displaystyle\int 15x^2(x^3 - 2)^4\,dx = (x^3 - 2)^5 + c$.
3. The integral we want has no factor of 15, so divide by 15: $\displaystyle\int x^2(x^3 - 2)^4\,dx = \frac{1}{15}(x^3 - 2)^5 + c$.

## Watch out
- Going from $x^{-3}$, the new index is $-2$, not $-4$.
- Don't integrate the top and bottom of a fraction separately. Divide first.
- Include $+\,c$ in every indefinite integral.
