---
skill: spec.functions.inverses
status: draft
terms:
  - term: one-to-one
    definition: A function is one-to-one when different inputs always give different outputs, so each output comes from exactly one input.
  - term: inverse function
    definition: For a one-to-one function f, the function f⁻¹ that undoes it, f⁻¹(f(x)) = x. Its domain is the range of f and its range is the domain of f.
---
## Key ideas

**One-to-one functions.** A function is **one-to-one** when different inputs always give different outputs. Then every output comes from exactly one input. For example, $f(x) = 2x + 1$ is one-to-one, but $g(x) = x^2$ is not, because $g(3) = g(-3) = 9$.

**The horizontal line test.** On a graph, two inputs with the same output are two points at the same height. So a function is one-to-one exactly when **no horizontal line meets its graph more than once**. A function that is always increasing, or always decreasing, passes the test.

**Inverse functions.** A one-to-one function $f$ can be undone: for each output $y$ there is exactly one input $x$ with $f(x) = y$. The **inverse function** $f^{-1}$ sends $y$ back to that $x$. So
$$f^{-1}(f(x)) = x \quad\text{and}\quad f(f^{-1}(x)) = x.$$
The inputs and outputs swap roles: the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$. Note that $f^{-1}(x)$ is not $\dfrac{1}{f(x)}$.

A function that is not one-to-one has no inverse: for $g(x) = x^2$, the output 9 would have to go back to both 3 and $-3$.

**Finding the rule.** Write $y = f(x)$. The inverse takes $y$ back to $x$, so solving for $x$ gives its rule. Swapping $x$ and $y$ first, then solving for $y$, does the same thing and leaves the answer with input $x$, as usual. For example, for $f(x) = 3x - 5$: $x = 3y - 5$ gives $y = \dfrac{x + 5}{3}$, so $f^{-1}(x) = \dfrac{x + 5}{3}$. Check: $f^{-1}(f(2)) = f^{-1}(1) = 2$. ✓

**Restricting the domain.** A function that fails the test can be made one-to-one by keeping only part of its domain. For $x^2$, keep $x \ge 0$: then $y = x^2$ swaps to $x = y^2$, and taking the non-negative root (since the range of the inverse is $x \ge 0$) gives $\sqrt{x}$. Keeping $x \le 0$ instead would give $-\sqrt{x}$. Choose the sign that matches the restricted domain.

**Reflection in $y = x$.** If $(a, b)$ is on the graph of $f$, then $f(a) = b$, so $f^{-1}(b) = a$ and $(b, a)$ is on the graph of $f^{-1}$. Swapping the coordinates of a point reflects it in the line $y = x$. So **the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y = x$**.

```diagram
view: [-0.6, 4.6, -0.6, 4.6]
width: 260
axes: { ticks: 1 }
alt: "y = x² for x ≥ 0 and its inverse y = √x, mirror images in the dashed line y = x; the point (1.5, 2.25) reflects to (2.25, 1.5)"
draw:
  - { type: line, slope: 1, intercept: 0, dashed: true, color: muted }
  - { type: function, fn: 'x^2', domain: [0, 2.1], label: 'y = x^2', labelAt: 2 }
  - { type: function, fn: 'sqrt(x)', domain: [0, 4.5], color: ink, label: 'y = \sqrt{x}', labelAt: 3.8 }
  - { type: point, at: [1.5, 2.25], label: '(a, b)', pos: w }
  - { type: point, at: [2.25, 1.5], label: '(b, a)', pos: se }
```

**Where $f$ meets $f^{-1}$.** Points of the line $y = x$ reflect to themselves, so a point of $f$ on that line is also on $f^{-1}$. For an **increasing** function, these are the only meeting points. To see why, suppose the graphs meet at $(a, b)$ with $b > a$, so $f(a) = b$ and $f^{-1}(a) = b$.
- $f^{-1}(a) = b$ means $f(b) = a$.
- But $f$ is increasing and $b > a$, so $f(b) > f(a) = b$, which is bigger than $a$.

So $f(b)$ would equal $a$ and be bigger than $a$, which is impossible. The case $b < a$ fails the same way, so $b = a$: the meeting point is on $y = x$. So for increasing $f$, solve $f(x) = x$ instead of $f(x) = f^{-1}(x)$. A decreasing function can also meet its inverse off the line.

## Method

1. Check one-to-one: the horizontal line test, or show the function is increasing or decreasing on its domain.
2. Write $x = f(y)$ and solve for $y$; when there is a choice of sign, use the range the inverse must have.
3. State the domain of $f^{-1}$: the range of $f$.
4. Sketch $f^{-1}$ by reflecting $f$ in $y = x$.

## Worked examples

### Example 1
$f(x) = \dfrac{x + 4}{x - 1}$, $x \ne 1$. Find $f^{-1}(x)$ and its domain.

1. Swap: $x = \dfrac{y + 4}{y - 1}$.
2. Solve: $x(y - 1) = y + 4$, so $xy - y = x + 4$, so $y(x - 1) = x + 4$ and $y = \dfrac{x + 4}{x - 1}$.
3. So $f^{-1}(x) = \dfrac{x + 4}{x - 1}$: this $f$ is its own inverse.
4. The domain of $f^{-1}$ is the range of $f$. Writing $x + 4 = (x - 1) + 5$ gives $f(x) = 1 + \dfrac{5}{x - 1}$. The fraction is never 0, so $f(x)$ never equals 1, and every other value is reached. So the domain of $f^{-1}$ is $x \ne 1$.

### Example 2
$f(x) = (x + 1)^2 - 3$ with domain $x \le -1$. Find $f^{-1}(x)$ and its domain.

1. On $x \le -1$, $f$ is decreasing (left of the vertex), so it is one-to-one. Its range is $y \ge -3$.
2. Swap: $x = (y + 1)^2 - 3$, so $(y + 1)^2 = x + 3$ and $y + 1 = \pm\sqrt{x + 3}$.
3. The range of $f^{-1}$ is the domain of $f$, $y \le -1$, so $y + 1 \le 0$: take the minus sign. $f^{-1}(x) = -1 - \sqrt{x + 3}$, with domain $x \ge -3$.

## Watch out
- $f^{-1}(x)$ is the inverse function, not $\dfrac{1}{f(x)}$.
- Choose the square-root sign from the range the inverse must have.
- For an increasing $f$, $f$ and $f^{-1}$ meet only on $y = x$; for a decreasing $f$ they may not.
