---
skill: meth.functions.hyperbolas-powers
status: draft
terms:
  - term: inverse proportion
    definition: A relationship in which two quantities have a constant product, so that doubling one halves the other. It has the form y = k/x.
  - term: hyperbola
    definition: The graph of an inverse proportion such as y = 1/x, or a translation of one. It has two separate branches.
  - term: asymptote
    definition: A line that a graph gets as close as you like to, but doesn't reach, as it goes farther and farther out.
  - term: power function
    definition: A function of the form y = xⁿ, where n is a constant.
---
## Key ideas

**Inverse proportion.** You have 24 lollies to share equally. With 2 people each gets 12, with 4 people each gets 6, and with 8 people each gets 3. When the number of people doubles, the share halves. The product (people × share) is always 24.

Two quantities $x$ and $y$ are in **inverse proportion** if their product is a constant $k$:

$$xy = k, \qquad \text{or} \qquad y = \frac{k}{x}.$$

To test a table of values, multiply each $x$ by its $y$. If the products are all equal, $y$ is inversely proportional to $x$. Compare **direct proportion**, $y = kx$, where the quotient $\dfrac{y}{x}$ is constant instead.

**The graph of $y = \dfrac{1}{x}$.** You can't divide by 0, so there is no point with $x = 0$. The graph has two separate branches.

- As $x$ gets large, $\frac{1}{x}$ gets close to 0. For example, $\frac{1}{1000} = 0.001$. But it never equals 0.
- As $x$ gets close to 0 from the right, $\frac{1}{x}$ gets very large: $\frac{1}{0.001} = 1000$.
- For negative $x$, the same happens with negative values.

This curve is a **hyperbola**. The axes are its **asymptotes**, the lines that it gets as close as you like to but never reaches: $x = 0$ (vertical) and $y = 0$ (horizontal).

**The graph of $y = \dfrac{a}{x - b}$.** The bottom is 0 when $x = b$, so there is no point there, and the vertical asymptote is $x = b$. This is the graph of $y = \dfrac{a}{x}$ moved $b$ units to the right. As $x$ becomes very large, positive or negative, the fraction gets close to 0, so the horizontal asymptote is still $y = 0$.

```diagram
view: [-3.4, 7.4, -4.4, 4.4]
width: 340
axes: { x: x, y: y, ticks: 1 }
alt: "The hyperbola y = 3/(x - 2) with vertical asymptote x = 2 dashed, one branch below left and one above right"
points: { A: [3, 3], B: [1, -3], C: [5, 1] }
draw:
  - { type: function, fn: '3/(x-2)', domain: [-3.4, 1.99], color: accent }
  - { type: function, fn: '3/(x-2)', domain: [2.01, 7.4], color: accent }
  - { type: line, x: 2, dashed: true, color: muted }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: point, at: C }
  - { type: text, at: [2.8, -3.6], text: 'x = 2', pos: c }
```

This is $y = \dfrac{3}{x - 2}$. The number $a$ does two things.

- Its **sign** says which branches there are. If $a > 0$, the curve is above the $x$-axis to the right of the vertical asymptote and below it to the left. If $a < 0$, it is the other way around.
- Its **size** says how far the curve is from the asymptotes. One unit to the right of the vertical asymptote, the height is exactly $a$.

There is no $x$-intercept, because a fraction is 0 only when its top is 0. For the $y$-intercept, put $x = 0$.

**Graphs of $y = x^n$ for positive whole numbers $n$.** These are **power functions**. All of them pass through $(1, 1)$, because $1^n = 1$, and through $(0, 0)$.

- **$n$ even** ($x^2, x^4, x^6, \ldots$): a negative number to an even power is positive, so $(-x)^n = x^n$. The graph is never below the $x$-axis and is symmetrical about the $y$-axis. It passes through $(-1, 1)$.
- **$n$ odd** ($x, x^3, x^5, \ldots$): a negative number to an odd power is negative, so $(-x)^n = -x^n$. The left half is the right half turned $180°$ about the origin. It passes through $(-1, -1)$.

```diagram
view: [-2.2, 2.2, -2.4, 2.6]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The graphs of y = x^2, y = x^3 and y = x^4, all through (0, 0) and (1, 1)"
points: { A: [1, 1] }
draw:
  - { type: function, fn: 'x^2', color: accent, label: 'x^2', labelAt: -1.5 }
  - { type: function, fn: 'x^3', color: good, label: 'x^3', labelAt: -1.25 }
  - { type: function, fn: 'x^4', color: muted, label: 'x^4', labelAt: -1.1 }
  - { type: point, at: A }
```

Which is larger, $x^2$ or $x^4$? Multiplying by $x$ makes a positive number larger only if $x > 1$. So for $x > 1$ a higher power is larger, but between 0 and 1 a higher power is **smaller**: $0.5^2 = 0.25$, while $0.5^4 = 0.0625$.

**The graph of $y = \sqrt{x}$.** This is the power function with $n = \frac{1}{2}$, since $x^{\frac{1}{2}}$ means $\sqrt{x}$. It is defined only for $x \ge 0$. It starts at $(0, 0)$ and passes through $(1, 1)$ and $(4, 2)$. It keeps rising, but more and more slowly. The power $n = -1$ gives the hyperbola, since $x^{-1}$ means $\frac{1}{x}$.

**Behavior as $x$ grows.** We write $x \to \infty$ for "$x$ increases without limit", and $x \to -\infty$ for "$x$ decreases without limit".

| Function | As $x \to \infty$ | As $x \to -\infty$ |
|---|---|---|
| $x^n$, $n$ even | $y \to \infty$ | $y \to \infty$ |
| $x^n$, $n$ odd | $y \to \infty$ | $y \to -\infty$ |
| $\frac{1}{x}$ | $y \to 0$ from above | $y \to 0$ from below |
| $\sqrt{x}$ | $y \to \infty$, slowly | not defined |

## Method

To sketch $y = \dfrac{a}{x - b}$:

1. Draw the asymptotes $x = b$ and $y = 0$ as dashed lines.
2. Use the sign of $a$ to decide where the branches go.
3. Mark the $y$-intercept and one point on each branch, such as those with $x = b + 1$ and $x = b - 1$.

To find the equation of a hyperbola from its graph, read $b$ from the vertical asymptote, then substitute a point to find $a$.

For an inverse proportion problem, use one pair of values to find $k = xy$, then write $y = \dfrac{k}{x}$.

## Worked examples

### Example 1
$y$ is inversely proportional to $x$, and $y = 15$ when $x = 4$. Find $y$ when $x = 10$.

1. The product is constant: $k = 4 \times 15 = 60$. So $y = \dfrac{60}{x}$.
2. When $x = 10$, $y = \dfrac{60}{10} = 6$.

### Example 2
A hyperbola $y = \dfrac{a}{x - b}$ has a vertical asymptote $x = -3$ and passes through $(1, 2)$. Find $a$ and $b$, and the $y$-intercept.

1. The vertical asymptote is where the bottom is 0, so $b = -3$ and $y = \dfrac{a}{x + 3}$.
2. Substitute $(1, 2)$: $2 = \dfrac{a}{4}$, so $a = 8$.
3. At $x = 0$, $y = \dfrac{8}{3}$. The $y$-intercept is $\left(0, \dfrac{8}{3}\right)$.

### Example 3
For which values of $x$ is $x^5 > x^3$?

1. Move everything to one side and factorize: $x^5 - x^3 = x^3(x^2 - 1) = x^3(x - 1)(x + 1)$. This is 0 at $x = -1$, $0$ and $1$.
2. Compare the graphs between these values. For $x > 1$, the higher power is larger, so $x^5 > x^3$.
3. For $0 < x < 1$, the higher power is smaller, so $x^5 < x^3$.
4. For negative $x$ both graphs are turned $180°$, so the results swap: $x^5 > x^3$ for $-1 < x < 0$, and $x^5 < x^3$ for $x < -1$.
5. So $x^5 > x^3$ when $-1 < x < 0$ or $x > 1$.

## Watch out
- $y = \dfrac{a}{x + 4}$ has its vertical asymptote at $x = -4$, not $x = 4$.
- A quantity that goes down as another goes up isn't always in inverse proportion. Check that the product is constant.
- Asymptotes are lines, so give equations such as $x = 2$, not just the number.
