---
skill: spec.functions.graph-relationships
status: draft
terms:
  - term: vertical asymptote
    definition: A vertical line x = a that a graph approaches but never meets, with y growing without bound (to ∞ or −∞) as x gets close to a.
---
## Key ideas

Three new graphs can be built from the graph of $y = f(x)$: $y = |f(x)|$, $y = f(|x|)$ and $y = \dfrac{1}{f(x)}$. The running example is $f(x) = x^2 - 2x - 3 = (x + 1)(x - 3)$, a parabola with zeros $-1$ and $3$ and minimum point $(1, -4)$.

**$y = |f(x)|$: reflect what is below.** Where $f(x) \ge 0$, $|f(x)| = f(x)$, so that part of the graph stays. Where $f(x) < 0$, $|f(x)| = -f(x)$, so that part is reflected in the $x$-axis. The result never goes below the axis. For the example, the dip between $-1$ and $3$ flips up into a hump with top $(1, 4)$.

```diagram
view: [-3, 5, -5, 6]
width: 300
axes: { ticks: 1 }
alt: "y = x² − 2x − 3 dashed, with its minimum (1, −4); y = |x² − 2x − 3| solid, the part between −1 and 3 flipped up to a hump with top (1, 4)"
draw:
  - { type: function, fn: 'x^2 - 2x - 3', dashed: true, color: muted }
  - { type: function, fn: 'abs(x^2 - 2x - 3)' }
  - { type: point, at: [1, -4], label: '(1, -4)', pos: e }
  - { type: point, at: [1, 4], label: '(1, 4)', pos: n }
```

**$y = f(|x|)$: copy the right half to the left.** For $x \ge 0$, $|x| = x$, so the graph is the same as $y = f(x)$. For $x < 0$, $f(|x|) = f(-x)$: the value at $-2$ is the value at $2$. So keep the part of $y = f(x)$ with $x \ge 0$, throw away the left part, and reflect the right part in the $y$-axis. The graph is symmetric about the $y$-axis. For the example, the right half has the minimum $(1, -4)$ and the zero $3$, so $y = f(|x|)$ has minima $(\pm 1, -4)$, zeros $\pm 3$, and a peak at $(0, -3)$.

**$y = \dfrac{1}{f(x)}$: reciprocals.** Here is how each feature of $f$ becomes a feature of $\dfrac{1}{f}$.
- **Zeros become vertical asymptotes.** Near a zero of $f$, $f(x)$ is a tiny number, so $\dfrac{1}{f(x)}$ is huge. A **vertical asymptote** is a vertical line $x = a$ that a graph approaches, with $y$ growing without bound, but never meets. So $\dfrac{1}{f}$ has vertical asymptotes $x = -1$ and $x = 3$.
- **Large values become small.** Where $f(x)$ grows without bound, $\dfrac{1}{f(x)}$ approaches 0: here the $x$-axis is a horizontal asymptote.
- **Signs stay the same**: $\dfrac{1}{f}$ is positive exactly where $f$ is.
- **Heights $\pm 1$ stay put**, since $\dfrac{1}{1} = 1$ and $\dfrac{1}{-1} = -1$.
- **Turning points swap kind, at the same $x$.** Where $f$ is smallest on an interval where $f$ is positive, $\dfrac{1}{f}$ is largest, and the same for intervals where $f$ is negative. The minimum $(1, -4)$ of $f$ becomes the local maximum $\left(1, -\dfrac{1}{4}\right)$ of $\dfrac{1}{f}$.
- **Increasing becomes decreasing** (where $f \ne 0$): as a number of one sign gets bigger, its reciprocal gets smaller, for example $\dfrac{1}{2} > \dfrac{1}{3}$.

```diagram
view: [-3, 5, -4.5, 4]
width: 300
axes: { ticks: 1 }
alt: "y = x² − 2x − 3 dashed and y = 1/(x² − 2x − 3) solid, with vertical asymptotes x = −1 and x = 3 and a local maximum at (1, −1/4)"
draw:
  - { type: function, fn: 'x^2 - 2x - 3', dashed: true, color: muted }
  - { type: function, fn: '1/(x^2 - 2x - 3)' }
  - { type: line, x: -1, dashed: true, color: muted }
  - { type: line, x: 3, dashed: true, color: muted }
  - { type: point, at: [1, -0.25] }
  - { type: text, at: [1, -1.4], text: '\left(1, -\tfrac{1}{4}\right)' }
```

## Method

For $y = |f(x)|$: reflect the parts below the $x$-axis upward.

For $y = f(|x|)$: delete the part left of the $y$-axis and reflect the right part across it.

For $y = \dfrac{1}{f(x)}$:
1. Mark vertical asymptotes at the zeros of $f$.
2. Where $f$ grows large, draw $\dfrac{1}{f}$ approaching the $x$-axis.
3. Mark the points where $f = \pm 1$ and the turning points (same $x$, reciprocal $y$).
4. Join them, keeping the same sign as $f$ in each piece.

## Worked examples

### Example 1
$f(x) = x^2 - 4x + 3$. Find the vertical asymptotes and turning point of $y = \dfrac{1}{f(x)}$, and its $y$-intercept.

1. $f(x) = (x - 1)(x - 3)$, so the vertical asymptotes are $x = 1$ and $x = 3$.
2. $f(x) = (x - 2)^2 - 1$ has its minimum at $(2, -1)$. So $\dfrac{1}{f}$ has a local maximum at $\left(2, \dfrac{1}{-1}\right) = (2, -1)$.
3. $f(0) = 3$, so the $y$-intercept is $\left(0, \dfrac{1}{3}\right)$.

### Example 2
$f(x) = x^2 - 4x$. Solve $f(|x|) = 5$.

1. Let $u = |x| \ge 0$: $u^2 - 4u - 5 = 0$, so $(u - 5)(u + 1) = 0$.
2. $u = -1$ is impossible, so $|x| = 5$ and $x = \pm 5$.

## Watch out
- $|f(x)|$ reflects the parts below the $x$-axis; $f(|x|)$ reflects the right half in the $y$-axis.
- $f(|x|)$ throws away the left half of $f$ before reflecting.
- $\dfrac{1}{f}$ keeps the sign of $f$, and has a vertical asymptote at every zero of $f$.
