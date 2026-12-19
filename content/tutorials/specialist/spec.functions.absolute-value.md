---
skill: spec.functions.absolute-value
status: draft
terms:
  - term: absolute value
    definition: The size of a real number without its sign, written |x|. It equals x if x ≥ 0 and −x if x < 0, and is the distance from x to 0 on the number line.
---
## Key ideas

**What $|x|$ means.** The **absolute value** of a real number $x$, written $|x|$, is its size without its sign: $|5| = 5$ and $|-5| = 5$. As a rule in two pieces:
$$|x| = \begin{cases} x & \text{if } x \ge 0, \\ -x & \text{if } x < 0. \end{cases}$$
The second line is not negative: if $x = -5$, then $-x = 5$. On the number line, $|x|$ is the distance from $x$ to $0$. More generally, $|x - a|$ is the distance between $x$ and $a$. For example, $|x - 3| = 2$ says "$x$ is 2 away from 3", so $x = 1$ or $x = 5$.

**The graph of $y = |x|$.** For $x \ge 0$ it is the line $y = x$, and for $x < 0$ it is $y = -x$. Together they make a V with its corner, the **vertex**, at the origin, and gradients $1$ and $-1$.

**Transformed graphs.** The graph of $y = a|x - h| + k$ is the V moved so its vertex is at $(h, k)$, with arms of gradient $\pm a$. If $a < 0$ it opens downward. These are the usual translations and dilations of graphs from Mathematics Methods.

```diagram
view: [-3.5, 5.5, -3, 4]
width: 300
axes: { ticks: 1 }
alt: "y = |x − 1| − 2: a V with vertex (1, −2), crossing the x-axis at −1 and 3; the dashed line y = 1 meets it at x = −2 and x = 4"
draw:
  - { type: function, fn: 'abs(x - 1) - 2' }
  - { type: text, at: [2.3, 3.3], text: 'y = |x - 1| - 2', pos: c }
  - { type: line, y: 1, dashed: true, color: muted }
  - { type: point, at: [1, -2], label: '(1, -2)', pos: se }
  - { type: point, at: [-2, 1], label: '(-2, 1)', pos: nw }
  - { type: point, at: [4, 1], label: '(4, 1)', pos: ne }
```

**Equations $|A| = c$.** If $c > 0$, then $A = c$ or $A = -c$: two linear equations. If $c = 0$, then $A = 0$. If $c < 0$, there are no solutions, since an absolute value is never negative. For example, $|x - 1| - 2 = 1$ means $|x - 1| = 3$, so $x = 4$ or $x = -2$: the points where the V meets the dashed line in the picture.

**Equations $|A| = |B|$.** Two numbers with the same size are equal or opposite: $A = B$ or $A = -B$. Alternatively, square both sides (both are non-negative, so nothing is gained or lost): $A^2 = B^2$.

**Equations $|A| = B$, with $B$ an expression.** Split into $A = B$ or $A = -B$, but now **check each answer**: $B$ must be $\ge 0$, because it equals an absolute value. For example, $|x - 2| = 2x + 1$: the case $x - 2 = 2x + 1$ gives $x = -3$, but then $2x + 1 = -5 < 0$, so reject it. The case $-(x - 2) = 2x + 1$ gives $x = \frac{1}{3}$, which checks. So $x = \dfrac{1}{3}$ only.

**Inequalities.** Use the distance meaning. For $r > 0$:
- $|x - a| < r$: within $r$ of $a$, so $a - r < x < a + r$;
- $|x - a| > r$: more than $r$ from $a$, so $x < a - r$ or $x > a + r$.

For example, $|2x - 1| \le 7$ means $-7 \le 2x - 1 \le 7$. Add 1 to each part, $-6 \le 2x \le 8$, then halve: $-3 \le x \le 4$.

**Several absolute values.** Each $|x - a|$ changes its rule at $x = a$. Split the number line at these points, write each piece without bars, solve in each piece, and keep only the answers that lie in that piece.

For example, to solve $|x - 1| + |x + 2| = 5$, split at $x = -2$ and $x = 1$:
- For $x < -2$, both insides are negative: $-(x - 1) - (x + 2) = 5$, so $-2x - 1 = 5$ and $x = -3$. This is less than $-2$, so keep it.
- For $-2 \le x < 1$: $-(x - 1) + (x + 2) = 5$, so $3 = 5$. No solutions here.
- For $x \ge 1$, both insides are non-negative: $(x - 1) + (x + 2) = 5$, so $2x + 1 = 5$ and $x = 2$. Keep it.

So $x = -3$ or $x = 2$.

## Method

1. Isolate the absolute value.
2. Split into cases: $A = \pm c$, or, with several bars, one case per interval between the switching points.
3. Solve each case and check it: in its interval, and with the side equal to an absolute value non-negative.
4. For an inequality, read $|x - a|$ as a distance, or sketch both sides and read off where one is above the other.

## Worked examples

### Example 1
Solve $|3x + 2| = |x - 4|$.

1. The two insides are equal or opposite.
2. $3x + 2 = x - 4$ gives $x = -3$.
3. $3x + 2 = -(x - 4)$ gives $4x = 2$, so $x = \dfrac{1}{2}$.
4. Check: $|-7| = |-7|$ and $\left|\dfrac{7}{2}\right| = \left|-\dfrac{7}{2}\right|$. ✓ So $x = -3$ or $x = \dfrac{1}{2}$.

### Example 2
Solve $|x + 1| > 2x - 4$.

1. The bars switch at $x = -1$.
2. For $x \ge -1$: $x + 1 > 2x - 4$, so $x < 5$. With $x \ge -1$: $-1 \le x < 5$.
3. For $x < -1$: $-(x + 1) > 2x - 4$, so $-3x > -3$ and $x < 1$. Every $x < -1$ qualifies.
4. Together: $x < 5$.

## Watch out
- $|A| = B$ needs $B \ge 0$; check every answer.
- $|x - a| < r$ is one interval; $|x - a| > r$ is two.
- With several bars, solve on each piece and keep only answers inside it.
