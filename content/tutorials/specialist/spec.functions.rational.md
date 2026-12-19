---
skill: spec.functions.rational
status: draft
terms:
  - term: rational function
    definition: A function that is one polynomial divided by another, such as (x + 1)/(x² − 4).
  - term: horizontal asymptote
    definition: A horizontal line y = c that a graph approaches as x grows without bound in either direction.
  - term: oblique asymptote
    definition: A line y = mx + c that is neither horizontal nor vertical, which a graph approaches as x grows without bound in either direction.
---
## Key ideas

A **rational function** is one polynomial divided by another: $y = \dfrac{P(x)}{Q(x)}$. To sketch one, find its asymptotes, intercepts and turning points, and decide its sign between them.

**Vertical asymptotes and holes.** Factor top and bottom. Where the bottom is 0 and the top is not, $y$ grows without bound: a vertical asymptote. If a factor cancels, such as $\dfrac{(x - 2)(x + 2)}{x - 2}$, the graph is the simpler $y = x + 2$ with one point missing at $x = 2$, called a **hole** (an open circle at $(2, 4)$), not an asymptote.

**Horizontal asymptotes.** For large $x$ only the highest powers matter. A **horizontal asymptote** is a horizontal line $y = c$ that the graph approaches as $x$ grows without bound. Compare the degrees of top and bottom:
- top lower: $y \to 0$. For example $\dfrac{x + 1}{x^2 + 3}$ approaches $y = 0$.
- equal: $y \to$ the ratio of the leading coefficients. For example $\dfrac{3x^2 - 1}{x^2 + 4} \approx \dfrac{3x^2}{x^2} = 3$, so $y = 3$.
- top higher by one: divide (next paragraph).

A graph may cross its horizontal asymptote at moderate $x$; it only approaches it far out. Solve $y = c$ to check.

**Oblique asymptotes.** If the top's degree is one more than the bottom's, divide to write $y = mx + c + \dfrac{R(x)}{Q(x)}$, where the remainder $R$ has lower degree than $Q$. As $x$ grows, the fraction approaches 0, so the graph approaches the line $y = mx + c$, an **oblique asymptote**. For example, to divide $x^2 + 1$ by $x - 1$, build the top from multiples of $x - 1$, one term at a time:
- $x(x - 1) = x^2 - x$ matches the $x^2$. What is left is $(x^2 + 1) - (x^2 - x) = x + 1$.
- $1(x - 1) = x - 1$ matches the $x$. What is left is $(x + 1) - (x - 1) = 2$.

So $x^2 + 1 = (x - 1)(x + 1) + 2$, and dividing by $x - 1$,
$$\frac{x^2 + 1}{x - 1} = x + 1 + \frac{2}{x - 1}.$$ So the oblique asymptote is $y = x + 1$, and the vertical asymptote is $x = 1$.

```diagram
view: [-5, 7, -7, 9]
width: 300
axes: { ticks: 2 }
alt: "y = (x² + 1)/(x − 1) with vertical asymptote x = 1 and oblique asymptote y = x + 1; local maximum near (−0.41, −0.83) and local minimum near (2.41, 4.83)"
draw:
  - { type: line, x: 1, dashed: true, color: muted }
  - { type: line, slope: 1, intercept: 1, dashed: true, color: muted }
  - { type: function, fn: '(x^2 + 1)/(x - 1)' }
  - { type: text, at: [5.2, 4.3], text: 'y = x + 1', pos: c }
```

The extra term $\dfrac{2}{x - 1}$ also says where the graph is: above the asymptote for $x > 1$ (the term is positive) and below it for $x < 1$.

**Intercepts.** The $y$-intercept is $y$ at $x = 0$. The $x$-intercepts are the zeros of the top (that don't cancel).

**Sign.** $y$ can change sign only at a zero of the top or a vertical asymptote. Mark these on a number line and test one value in each interval. Solving a rational inequality uses the same sign diagram. For example, for $\dfrac{x + 1}{x - 2} \le 0$, the key values are $x = -1$ (a zero, so included) and $x = 2$ (an asymptote, so excluded). Testing $x = -2$, $0$ and $3$ gives $\dfrac{-1}{-4} > 0$, $\dfrac{1}{-2} < 0$ and $\dfrac{4}{1} > 0$, so the solution is $-1 \le x < 2$. Don't multiply both sides by the bottom, whose sign you don't know.

**Turning points.** Use calculus: differentiate (the quotient rule, or the divided form) and solve $y' = 0$. For $y = x + 1 + \dfrac{2}{x - 1}$: $y' = 1 - \dfrac{2}{(x - 1)^2} = 0$ gives $(x - 1)^2 = 2$, so $x = 1 \pm \sqrt{2}$.

## Method

1. Factor; cancel common factors, noting any holes.
2. Vertical asymptotes: zeros of the bottom that remain.
3. Horizontal or oblique asymptote: compare degrees, dividing if the top is one degree higher.
4. Intercepts, then signs between the key $x$-values.
5. Turning points with calculus if asked; then sketch, approaching every asymptote.

## Worked examples

### Example 1
Find the asymptotes and intercepts of $y = \dfrac{2x - 6}{x + 1}$.

1. The bottom is 0 at $x = -1$, and the top is $-8$ there: vertical asymptote $x = -1$.
2. Equal degrees: $y \to \dfrac{2}{1} = 2$, so the horizontal asymptote is $y = 2$.
3. $x$-intercept: $2x - 6 = 0$ at $(3, 0)$. $y$-intercept: $\dfrac{-6}{1}$, at $(0, -6)$.

### Example 2
Find the oblique asymptote of $y = \dfrac{2x^2 - x + 3}{x + 1}$.

1. Divide by $x + 1$, one term at a time. $2x(x + 1) = 2x^2 + 2x$ leaves $(2x^2 - x + 3) - (2x^2 + 2x) = -3x + 3$. Then $-3(x + 1) = -3x - 3$ leaves $6$. So $2x^2 - x + 3 = (x + 1)(2x - 3) + 6$.
2. So $y = 2x - 3 + \dfrac{6}{x + 1}$, and the oblique asymptote is $y = 2x - 3$.

## Watch out
- A factor that cancels gives a hole, not an asymptote.
- A graph can cross a horizontal asymptote.
- Never multiply an inequality by an expression whose sign you don't know.
