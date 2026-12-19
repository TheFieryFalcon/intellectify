---
skill: spec.integration.substitution
status: draft
terms:
  - term: integrand
    definition: The function being integrated, written between the integral sign and dx.
---
## Key ideas

**The chain rule backwards.** Suppose $F$ is an [antiderivative](/specialist/learn/spec.integration.trig-identities) of $f$, so $F'(u) = f(u)$. The chain rule says
$$\frac{d}{dx}F\big(g(x)\big) = f\big(g(x)\big)\,g'(x).$$
Reading this backwards gives the rule that substitution rests on:
$$\int f\big(g(x)\big)\,g'(x)\,dx = F\big(g(x)\big) + c.$$
In words: when the **integrand**, the function being integrated, is a function of some inner expression $g(x)$, multiplied by the derivative of that inner expression, the integral is the antiderivative of the outer function, evaluated at $g(x)$.

For example, in $\displaystyle\int 2x\cos(x^2)\,dx$ the inner expression is $x^2$ and its derivative $2x$ is the other factor. The outer function is $\cos$, with antiderivative $\sin$. So the integral is $\sin(x^2) + c$. Differentiating $\sin(x^2)$ by the chain rule gives back $2x\cos(x^2)$.

**Substitution as a change of variable.** Give the inner expression its own name, $u = g(x)$. Then $\dfrac{du}{dx} = g'(x)$, which is written as $du = g'(x)\,dx$: a shorthand for "replace $g'(x)\,dx$ by $du$". Replacing $g(x)$ by $u$ and $g'(x)\,dx$ by $du$ turns the integral into $\displaystyle\int f(u)\,du$, which is $F(u) + c$. This is the same rule as above, written so that the bookkeeping is done for you.

For example, find $\displaystyle\int x(x^2 + 1)^4\,dx$. Let $u = x^2 + 1$. Then $du = 2x\,dx$, so $x\,dx = \tfrac{1}{2}\,du$:
$$\begin{aligned} \int x(x^2 + 1)^4\,dx &= \int \tfrac{1}{2}u^4\,du \\ &= \tfrac{1}{10}u^5 + c \\ &= \tfrac{1}{10}(x^2 + 1)^5 + c. \end{aligned}$$
The derivative $2x$ was only there up to a constant factor, and a constant factor is easy to fix. A leftover factor containing $x$ is not: after the substitution, no $x$ may remain.

**Choosing $u$.** Look for an expression sitting inside another function (inside a power, a root, sin, cos or an exponential), whose derivative, up to a constant, is multiplied outside. Common choices:
- $u$ = the inside of a power or root, as in $x(x^2 + 1)^4$;
- $u = \sin x$ when $\cos x$ is a factor, or $u = \cos x$ when $\sin x$ is;
- $u = \tan x$ when $\sec^2 x$ is a factor;
- $u = \ln x$ when $\dfrac{1}{x}$ is a factor.

**Odd powers of sin or cos.** In $\displaystyle\int \sin^3 x\,dx$, no $\cos x$ factor is visible. Keep one $\sin x$ for $du$ and write the rest in terms of $\cos x$ using $\sin^2 x = 1 - \cos^2 x$:
$$\int \sin^3 x\,dx = \int \left(1 - \cos^2 x\right)\sin x\,dx.$$
Now let $u = \cos x$, so $\sin x\,dx = -du$:
$$\begin{aligned}-\int \left(1 - u^2\right)du &= -u + \frac{u^3}{3} + c \\ &= -\cos x + \frac{\cos^3 x}{3} + c.\end{aligned}$$
The same works for an odd power of $\cos x$, keeping one $\cos x$ and letting $u = \sin x$.

**Substitutions that replace $x$.** Sometimes the derivative of $u$ is there but an extra $x$ is left over. Write that $x$ in terms of $u$ too. For example, in $\displaystyle\int x\sqrt{x + 3}\,dx$, let $u = x + 3$, so $du = dx$ and $x = u - 3$:
$$\int (u - 3)\sqrt{u}\,du = \int \left(u^{3/2} - 3u^{1/2}\right)du.$$
Each power integrates directly, giving $\tfrac{2}{5}u^{5/2} - 2u^{3/2} + c$, and then $u = x + 3$.

**Definite integrals: change the limits.** The limits of $\displaystyle\int_a^b$ are values of $x$. After substituting $u = g(x)$, the integral runs over values of $u$, from $g(a)$ to $g(b)$. Change the limits and finish in $u$; there is no need to go back to $x$. For example, with $u = x^2$:
$$\int_0^1 2x e^{x^2}\,dx = \int_0^1 e^u\,du = e - 1.$$
Here $x = 0$ gives $u = 0$ and $x = 1$ gives $u = 1$.

## Method

1. Choose $u$: an inside expression whose derivative is a factor, up to a constant.
2. Find $\dfrac{du}{dx}$ and rewrite: replace the factor and $dx$ with $du$.
3. Write every remaining $x$ in terms of $u$. Check that no $x$ is left.
4. Integrate with respect to $u$.
5. Indefinite: replace $u$ by $g(x)$ and add $c$. Definite: use the new limits $g(a)$ and $g(b)$.

## Worked examples

### Example 1
Find $\displaystyle\int x^2(x^3 + 2)^5\,dx$.

1. The inside of the power is $x^3 + 2$, and its derivative $3x^2$ matches the factor $x^2$ up to a constant. Let $u = x^3 + 2$.
2. $du = 3x^2\,dx$, so $x^2\,dx = \tfrac{1}{3}\,du$.
3. $\displaystyle\int \tfrac{1}{3}u^5\,du = \tfrac{1}{18}u^6 + c = \tfrac{1}{18}(x^3 + 2)^6 + c$.

### Example 2
Find $\displaystyle\int_0^{\pi/2} \sin x\cos^3 x\,dx$.

1. $\cos x$ sits inside the cube, and its derivative $-\sin x$ is a factor. Let $u = \cos x$, so $du = -\sin x\,dx$.
2. New limits: $x = 0$ gives $u = 1$, and $x = \dfrac{\pi}{2}$ gives $u = 0$.
3. $$\int_1^0 -u^3\,du = \int_0^1 u^3\,du = \frac{1}{4}.$$
Swapping the limits changes the sign, which cancels the minus.

### Example 3
Find $\displaystyle\int \frac{x}{\sqrt{x + 3}}\,dx$.

1. Let $u = x + 3$, so $du = dx$ and $x = u - 3$.
2. $$\int \frac{u - 3}{\sqrt{u}}\,du = \int \left(u^{1/2} - 3u^{-1/2}\right)du.$$
3. Integrate: $\tfrac{2}{3}u^{3/2} - 6u^{1/2} + c$.
4. So the integral is $\tfrac{2}{3}(x + 3)^{3/2} - 6\sqrt{x + 3} + c$.

## Watch out
- Replace $dx$ as well as $g(x)$: $dx = \dfrac{du}{g'(x)}$, not $du$.
- No $x$ may be left once you integrate with respect to $u$.
- For a definite integral, change the limits to values of $u$, or go back to $x$ first; never mix the two.
