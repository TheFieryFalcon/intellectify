---
skill: meth.functions.transformations
status: draft
terms:
  - term: translation
    definition: A move that slides every point of a graph the same distance in the same direction.
  - term: dilation
    definition: A change that multiplies every point's distance from an axis by the same factor.
  - term: reflection in an axis
    definition: Turning a graph over an axis, so that each point goes to the same distance on the other side.
---
## Key ideas

**Changing the output or the input.** In $y = f(x)$, $x$ is the input and $f(x)$ is the output, which is the height of the graph. A small change to the equation changes the whole graph:

- A change **outside** the bracket acts on the output, so it changes heights.
- A change **inside** the bracket acts on the input, so it changes the graph sideways.

**Vertical translations, $y = f(x) + a$.** A **translation** slides a graph without changing its shape. In $y = f(x) + a$, every height goes up by $a$. So the graph moves up $a$ units, or down if $a$ is negative.

**Horizontal translations, $y = f(x - b)$.** This moves the graph $b$ units to the **right**. To see why, take $f(x) = x^2$ and $y = (x - 3)^2$. The first graph has height 0 at $x = 0$. The second has height 0 when $x - 3 = 0$, which is at $x = 3$. In general, $f(x - 3)$ gives at $x = 3$ what $f$ gave at 0, and at $x = 5$ what $f$ gave at 2. Every height appears 3 units further to the right.

In the same way, $y = f(x + 3)$ moves the graph 3 units to the left, because $x + 3 = x - (-3)$.

```diagram
view: [-2.6, 6, -1, 5.4]
width: 320
axes: { x: x, y: y, ticks: 1 }
alt: "The parabola y = x squared and the same parabola moved 3 units right, y = (x - 3) squared"
points: { A: [0, 0], B: [3, 0] }
draw:
  - { type: function, fn: 'x^2', domain: [-2.2, 2.2], color: accent }
  - { type: function, fn: '(x-3)^2', domain: [0.8, 5.2], dashed: true, color: ink }
  - { type: point, at: A }
  - { type: point, at: B }
```

**Vertical dilations, $y = cf(x)$.** A **dilation** multiplies every distance from an axis by the same factor. In $y = cf(x)$, every height is multiplied by $c$. This is a vertical dilation by a factor of $c$.

- If $c > 1$, the graph gets taller.
- If $0 < c < 1$, the graph gets flatter.
- Points on the $x$-axis have height 0, so they don't move.
- If $c = -1$, every height changes sign. The graph is turned over the $x$-axis: a **reflection in an axis**. A factor of $-2$ does both, a reflection in the $x$-axis and a dilation by a factor of 2.

**Horizontal dilations, $y = f(dx)$.** Here the input is multiplied by $d$ before $f$ acts. For $y = f(2x)$, the height that $f$ had at $x = 6$ now appears where $2x = 6$, at $x = 3$. Every distance from the $y$-axis is halved.

So $y = f(dx)$ is a horizontal dilation by a factor of $\dfrac{1}{d}$. If $d > 1$ the graph gets narrower, and if $0 < d < 1$ it gets wider. Points on the $y$-axis don't move. If $d = -1$, the graph of $y = f(-x)$ is a reflection in the $y$-axis.

```diagram
view: [-0.6, 7, -1, 4.6]
width: 320
axes: { x: x, y: y, ticks: 1 }
alt: "An arch from 0 to 6 with its highest point at (3, 2.25), a narrower arch of the same height from 0 to 3, and a taller arch from 0 to 6"
points: { A: [3, 2.25], B: [1.5, 2.25], C: [3, 4.05] }
draw:
  - { type: function, fn: '0.25x(6-x)', domain: [0, 6], color: accent, label: 'y = f(x)', labelAt: 5.4 }
  - { type: function, fn: '0.5x(6-2x)', domain: [0, 3], dashed: true, color: ink }
  - { type: function, fn: '0.45x(6-x)', domain: [0, 6], dashed: true, color: muted }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: point, at: C }
```

The narrow dashed arch is $y = f(2x)$. It is as tall as $y = f(x)$ but half as wide. The tall dashed arch is $y = 1.8f(x)$. It is just as wide but taller.

| Equation | What happens to the graph | Where $(p, q)$ goes |
|---|---|---|
| $y = f(x) + a$ | up $a$ | $(p, q + a)$ |
| $y = f(x - b)$ | right $b$ | $(p + b, q)$ |
| $y = cf(x)$ | vertical dilation by a factor of $c$ | $(p, cq)$ |
| $y = f(dx)$ | horizontal dilation by a factor of $\frac{1}{d}$ | $\left(\frac{p}{d}, q\right)$ |

**Combining changes.** Do them one at a time. A vertical change and a horizontal change don't affect each other, so their order doesn't matter. But two vertical changes, or two horizontal changes, can give different results in a different order.

In $y = 2f(x) + 3$, the height is doubled first and then raised by 3. If you raised it first, you would get $2(f(x) + 3) = 2f(x) + 6$.

A single point is often the safest way to work. If $(p, q)$ is on $y = f(x)$, then $f(p) = q$. To find the matching point on $y = 2f(3x - 1) + 5$, make the input equal $p$ by solving $3x - 1 = p$. The new height is $2q + 5$.

## Method

To find the new equation after a translation or a dilation:

1. For a move of $b$ to the right, replace **every** $x$ with $x - b$.
2. For a horizontal dilation by a factor of $k$, replace every $x$ with $\dfrac{x}{k}$.
3. For a move of $a$ up, add $a$ to the whole right side.
4. For a vertical dilation by a factor of $c$, multiply the whole right side by $c$.

To find a new domain or range, follow the ends. A horizontal change affects only the domain, and a vertical change affects only the range.

## Worked examples

### Example 1
The point $(4, 7)$ is on the graph of $y = f(x)$. Find the matching point on $y = f(x + 1) - 3$.

1. Make the input equal 4: $x + 1 = 4$, so $x = 3$.
2. The height was 7. It goes down by 3, to 4.
3. The point is $(3, 4)$.

### Example 2
The graph of $y = x^2 - 2x$ is dilated horizontally by a factor of 2, then moved 5 units up. Find the new equation.

1. A horizontal dilation by a factor of 2 replaces every $x$ with $\dfrac{x}{2}$:
$$y = \left(\frac{x}{2}\right)^2 - 2 \times \frac{x}{2} = \frac{x^2}{4} - x.$$
2. Moving up 5 adds 5 to every height: $y = \dfrac{x^2}{4} - x + 5$.

### Example 3
$y = f(x)$ has domain $0 \le x \le 6$ and range $-1 \le y \le 4$. Find the domain and range of $y = 3f(2x) - 1$.

1. The input of $f$ is $2x$, which must be from 0 to 6. So $0 \le 2x \le 6$, and the domain is $0 \le x \le 3$.
2. Each height is multiplied by 3, giving values from $-3$ to 12, and then lowered by 1.
3. The range is $-4 \le y \le 11$.

## Watch out
- $f(x - 2)$ moves the graph right, not left. Check with one point.
- $f(2x)$ makes the graph narrower, not wider.
- Replace every $x$. Moving $y = x^2 + 3x$ right by 1 gives $y = (x - 1)^2 + 3(x - 1)$.
