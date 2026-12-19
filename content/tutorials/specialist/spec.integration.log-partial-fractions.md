---
skill: spec.integration.log-partial-fractions
status: draft
terms:
  - term: partial fractions
    definition: A fraction written as a sum of simpler fractions, each with one factor of the original denominator.
---
## Key ideas

**The integral of 1/x.** For $x > 0$, the derivative of $\ln x$ is $\dfrac{1}{x}$, so $\ln x$ is an antiderivative of $\dfrac{1}{x}$. But $\dfrac{1}{x}$ is also defined for $x < 0$, where $\ln x$ is not. There, try $\ln(-x)$. By the chain rule,
$$\frac{d}{dx}\ln(-x) = \frac{1}{-x}\times(-1) = \frac{1}{x}.$$
So $\ln(-x)$ works for $x < 0$. Both cases are covered by the absolute value, $|x|$, which is $x$ for $x > 0$ and $-x$ for $x < 0$:
$$\int \frac{1}{x}\,dx = \ln|x| + c, \quad x \ne 0.$$

For example, $\displaystyle\int_{-3}^{-1} \frac{1}{x}\,dx = \ln|-1| - \ln|-3| = -\ln 3$. The answer is negative because the graph of $y = \dfrac{1}{x}$ is below the $x$-axis there.

```diagram
view: [-4, 4, -2.6, 2.6]
width: 280
axes: { ticks: [1, 4] }
alt: "The two branches of y = 1/x; the region between the graph and the x-axis from x = -3 to x = -1 is shaded, below the axis"
draw:
  - { type: region, fn: '1/x', from: -3, to: -1 }
  - { type: function, fn: '1/x', domain: [-4, -0.39] }
  - { type: function, fn: '1/x', domain: [0.39, 4] }
  - { type: text, at: [2.3, 1.4], text: 'y = \tfrac{1}{x}', pos: c }
```

A definite integral of $\dfrac{1}{x}$ must not cross $x = 0$, where $\dfrac{1}{x}$ is undefined.

**A linear denominator.** By the chain rule, the derivative of $\ln|ax + b|$ is $\dfrac{a}{ax + b}$. Dividing by $a$:
$$\int \frac{1}{ax + b}\,dx = \frac{1}{a}\ln|ax + b| + c.$$
For example, $\displaystyle\int \frac{1}{3x - 2}\,dx = \tfrac{1}{3}\ln|3x - 2| + c$.

**Integrals of the form f′(x)/f(x).** When the numerator is the derivative of the denominator, [substitute](/specialist/learn/spec.integration.substitution) $u = f(x)$, so $du = f'(x)\,dx$:
$$\int \frac{f'(x)}{f(x)}\,dx = \int \frac{1}{u}\,du = \ln|f(x)| + c.$$
For example, $\displaystyle\int \frac{2x}{x^2 + 1}\,dx = \ln(x^2 + 1) + c$. Here $x^2 + 1 > 0$, so the absolute value isn't needed. Likewise $\tan x = \dfrac{\sin x}{\cos x}$, and the numerator is minus the derivative of $\cos x$, so $\displaystyle\int \tan x\,dx = -\ln|\cos x| + c$.

**Partial fractions.** A fraction such as $\dfrac{5x + 1}{(x - 1)(x + 2)}$ has no rule of its own. But it is the sum of two fractions with linear denominators, each of which integrates to a logarithm. Writing it this way is called **partial fractions**:
$$\frac{5x + 1}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}.$$
This form is possible because adding $\dfrac{A}{x - 1} + \dfrac{B}{x + 2}$ over the common denominator gives a numerator $A(x + 2) + B(x - 1)$, which is linear, like $5x + 1$.

To find $A$ and $B$, multiply both sides by $(x - 1)(x + 2)$:
$$5x + 1 = A(x + 2) + B(x - 1).$$
This holds for every $x$, so choose values that remove one letter. At $x = 1$: $6 = 3A$, so $A = 2$. At $x = -2$: $-9 = -3B$, so $B = 3$. Check by adding back: $\dfrac{2(x + 2) + 3(x - 1)}{(x - 1)(x + 2)} = \dfrac{5x + 1}{(x - 1)(x + 2)}$. ✓

**Repeated factors.** A squared factor $(x - a)^2$ needs two terms, $\dfrac{B}{x - a} + \dfrac{C}{(x - a)^2}$. The second integrates by the power rule, not to a logarithm: $\displaystyle\int \frac{C}{(x - a)^2}\,dx = -\frac{C}{x - a} + c$. For example,
$$\frac{x + 5}{(x + 1)(x - 1)^2} = \frac{A}{x + 1} + \frac{B}{x - 1} + \frac{C}{(x - 1)^2}.$$
Multiply through by $(x + 1)(x - 1)^2$:
$$\begin{aligned}x + 5 = {}&A(x - 1)^2 + B(x + 1)(x - 1) \\ &+ C(x + 1).\end{aligned}$$
At $x = 1$: $6 = 2C$, so $C = 3$. At $x = -1$: $4 = 4A$, so $A = 1$. No value of $x$ removes both $A$ and $C$ to leave $B$, so compare the $x^2$ terms instead: the left side has none, and the right side has $A + B$, so $A + B = 0$ and $B = -1$. Then
$$\begin{aligned}&\int \frac{x + 5}{(x + 1)(x - 1)^2}\,dx \\ &\quad = \ln|x + 1| - \ln|x - 1| - \frac{3}{x - 1} + c.\end{aligned}$$

**Divide first.** Partial fractions need the numerator's degree to be less than the denominator's. If it isn't, divide first. For example, $x^2 = (x^2 - 1) + 1$, so
$$\frac{x^2}{x^2 - 1} = 1 + \frac{1}{x^2 - 1}.$$

## Method

1. If the numerator is a multiple of the denominator's derivative, the answer is a multiple of $\ln|f(x)|$.
2. Otherwise, if the numerator's degree isn't less than the denominator's, divide.
3. Factor the denominator and write the partial fractions, with two terms for a squared factor.
4. Multiply through, then choose values of $x$ (the roots) to find each constant.
5. Integrate each term: $\dfrac{A}{x - a}$ gives $A\ln|x - a|$.

## Worked examples

### Example 1
Find $\displaystyle\int \frac{3}{2x - 5}\,dx$.

1. The denominator is linear with $a = 2$.
2. $\displaystyle\int \frac{3}{2x - 5}\,dx = \frac{3}{2}\ln|2x - 5| + c$.

### Example 2
Find $\displaystyle\int \frac{x + 7}{(x - 1)(x + 3)}\,dx$.

1. Write $\dfrac{x + 7}{(x - 1)(x + 3)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 3}$, so $x + 7 = A(x + 3) + B(x - 1)$.
2. At $x = 1$: $8 = 4A$, so $A = 2$. At $x = -3$: $4 = -4B$, so $B = -1$.
3. Integrate: $2\ln|x - 1| - \ln|x + 3| + c$.

### Example 3
Find $\displaystyle\int_0^1 \frac{x^2}{x + 1}\,dx$ exactly.

1. The numerator's degree is higher, so divide: $x^2 = (x + 1)(x - 1) + 1$, so $\dfrac{x^2}{x + 1} = x - 1 + \dfrac{1}{x + 1}$.
2. An antiderivative is $\dfrac{x^2}{2} - x + \ln|x + 1|$.
3. Substitute the limits: $\left(\tfrac{1}{2} - 1 + \ln 2\right) - 0 = \ln 2 - \tfrac{1}{2}$.

## Watch out
- $\displaystyle\int \frac{1}{x}\,dx = \ln|x| + c$: keep the absolute value unless the inside is always positive.
- Divide by the coefficient of $x$: $\displaystyle\int \frac{1}{2x + 1}\,dx = \tfrac{1}{2}\ln|2x + 1| + c$.
- $\displaystyle\int \frac{1}{(x - a)^2}\,dx$ is $-\dfrac{1}{x - a} + c$, not a logarithm.
