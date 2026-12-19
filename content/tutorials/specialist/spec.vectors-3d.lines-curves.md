---
skill: spec.vectors-3d.lines-curves
status: draft
terms:
  - term: parameter
    definition: A variable, such as t or λ, whose values pick out the points of a curve or line one at a time.
  - term: skew lines
    definition: Two lines in space that are not parallel and never meet.
---
## Key ideas

**Curves from a parameter.** A rule such as
$$\mathbf{r}(t) = (t^2 - 1)\mathbf{i} + 2t\,\mathbf{j}$$
gives a position vector for each value of $t$. As $t$ changes, the point moves and traces a curve. The variable $t$ is called a **parameter**: each value picks out one point. For example, $t = 0$ gives $(-1, 0)$, $t = 1$ gives $(0, 2)$ and $t = -1$ gives $(0, -2)$.

```diagram
view: [-2, 5, -4.5, 4.5]
width: 280
axes: { ticks: 1 }
alt: "The curve r(t) = (t² − 1)i + 2t j, a parabola opening right with vertex (−1, 0); points marked at t = −1, 0, 1, 2"
draw:
  - { type: parametric, x: 't^2 - 1', y: '2t', t: [-2.4, 2.4] }
  - { type: point, at: [-1, 0], label: 't = 0', pos: nw }
  - { type: point, at: [0, 2], label: 't = 1', pos: nw }
  - { type: point, at: [0, -2], label: 't = -1', pos: sw }
  - { type: point, at: [3, 4], label: 't = 2', pos: se }
```

**The Cartesian equation (2D).** To find the ordinary equation linking $x$ and $y$, eliminate the parameter. Here $x = t^2 - 1$ and $y = 2t$, so $t = \dfrac{y}{2}$ and
$$x = \frac{y^2}{4} - 1.$$
That is a parabola opening to the right, as in the picture. If $t$ is restricted, so is the curve: with $t \ge 0$ only the top half ($y \ge 0$) is traced.

**Vector equation of a line.** A line is fixed by one point $A$ on it and a direction $\mathbf{d}$ (any non-zero vector along it). Starting at $A$ and moving any multiple $\lambda$ of $\mathbf{d}$ reaches every point:
$$\mathbf{r} = \mathbf{a} + \lambda\mathbf{d}.$$
Through two points $A$ and $B$, use $\mathbf{d} = \mathbf{b} - \mathbf{a}$. For example, through $A(1, 2, 3)$ and $B(3, 1, 5)$:
$$\mathbf{r} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}.$$
The equation is not unique: any point of the line and any multiple of $\mathbf{d}$ work.

```diagram
projection: { azimuth: 60, elevation: 20 }
width: 260
axes: { length: 4 }
alt: "A line through A with direction d; the point a + λd is reached from A by λ steps of d"
draw:
  - { type: line, through: [[1, 2, 3], [3, 1, 5]], color: muted }
  - { type: vector, from: [1, 2, 3], to: [3, 1, 5], label: '\mathbf{d}', side: right }
  - { type: point, at: [1, 2, 3], label: 'A', pos: e }
```

**Line segments.** Restricting $\lambda$ gives part of the line. With $\mathbf{d} = \mathbf{b} - \mathbf{a}$, $\lambda = 0$ is $A$ and $\lambda = 1$ is $B$, so the segment $AB$ is $\mathbf{r} = \mathbf{a} + \lambda(\mathbf{b} - \mathbf{a})$ with $0 \le \lambda \le 1$.

**Is a point on the line?** Set $\mathbf{a} + \lambda\mathbf{d}$ equal to the point. Each component gives a value of $\lambda$; the point is on the line exactly when all of them agree.

**In 2D: back to $y = mx + c$.** For $\mathbf{r} = (1, 2) + \lambda(3, 1)$: $x = 1 + 3\lambda$ and $y = 2 + \lambda$. Eliminating $\lambda = y - 2$ gives $x = 1 + 3(y - 2)$, that is $x - 3y + 5 = 0$.

**Two lines in space.** Lines in 3D can meet, be parallel, or do neither. Lines that are not parallel and never meet are called **skew lines**: think of a road and a bridge crossing over it. To decide, give each line its own parameter, say $s$ and $t$, and set the position vectors equal. That gives three equations in two unknowns:
- solve two of them; if the third also holds, the lines meet there;
- if not, and the directions are not parallel, the lines are skew.

**The angle between two lines** is the angle between their directions. Reversing a direction gives the same line but the supplementary angle, so take the acute one by using the absolute value: $\cos\theta = \dfrac{|\mathbf{d}_1\cdot\mathbf{d}_2|}{|\mathbf{d}_1||\mathbf{d}_2|}$.

**The nearest point of a line.** The shortest distance from a point $P$ to a line is along the perpendicular. If $Q$ is the foot of the perpendicular and $R$ is any other point of the line, then $PQR$ is right-angled at $Q$, so $PR$ is the hypotenuse and longer than $PQ$. So the nearest point $Q = \mathbf{a} + \lambda\mathbf{d}$ is the one with $\overrightarrow{QP}\cdot\mathbf{d} = 0$, an equation for $\lambda$ (Example 2).

## Method

1. A line: a point and a direction, $\mathbf{r} = \mathbf{a} + \lambda\mathbf{d}$; a segment adds $0 \le \lambda \le 1$.
2. A curve's Cartesian equation: make the parameter the subject of one equation and substitute into the other.
3. Meeting lines: separate parameters, equate components, solve two equations and check the third.
4. The nearest point of a line to $P$: choose $\lambda$ so that $\mathbf{p} - (\mathbf{a} + \lambda\mathbf{d})$ is perpendicular to $\mathbf{d}$.

## Worked examples

### Example 1
Do the lines $\mathbf{r} = (1, 0, 2) + s(1, 1, 0)$ and $\mathbf{r} = (2, 3, 0) + t(0, 1, 1)$ meet?

1. Equate components: $1 + s = 2$, $s = 3 + t$, $2 = t$.
2. The first gives $s = 1$, the third $t = 2$.
3. Check the second: $1 = 3 + 2$? No. The directions $(1, 1, 0)$ and $(0, 1, 1)$ are not parallel, so the lines are skew.

### Example 2
Find the point of the line $\mathbf{r} = (1, 2, 0) + \lambda(1, 0, 1)$ nearest to $P(3, 1, 4)$.

1. A point of the line is $Q = (1 + \lambda, 2, \lambda)$, and $\overrightarrow{QP} = (2 - \lambda, -1, 4 - \lambda)$.
2. Nearest when $\overrightarrow{QP} \perp \mathbf{d}$: $(2 - \lambda) + (4 - \lambda) = 0$, so $\lambda = 3$.
3. The nearest point is $(4, 2, 3)$, at distance $|(-1, -1, 1)| = \sqrt{3}$.

## Watch out
- Use different parameters for different lines.
- Check all three components before saying two lines meet.
- A restricted parameter (a segment, $t \ge 0$) restricts the curve too.
