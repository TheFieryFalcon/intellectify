---
skill: spec.vectors-3d.planes
status: draft
terms:
  - term: cross product
    definition: For vectors a and b in space, the vector a × b that is perpendicular to both, with length |a||b| sin θ. Also called the vector product.
  - term: normal vector
    definition: A non-zero vector perpendicular to a plane, that is, to every line in it.
---
## Key ideas

This tutorial uses [3D vectors](/specialist/learn/spec.vectors-3d.algebra) and [lines](/specialist/learn/spec.vectors-3d.lines-curves).

**The cross product.** Given $\mathbf{a} = (a_1, a_2, a_3)$ and $\mathbf{b} = (b_1, b_2, b_3)$, their **cross product** is the vector
$$\mathbf{a} \times \mathbf{b} = \begin{pmatrix} a_2b_3 - a_3b_2 \\ a_3b_1 - a_1b_3 \\ a_1b_2 - a_2b_1 \end{pmatrix}.$$
A way to remember it: for each component, cover that row and take the "cross" difference of the other two rows, with the middle one reversed. For example,
$$\begin{aligned}(1, 2, 3) \times (4, 5, 6) &= (12 - 15,\ 12 - 6,\ 5 - 8) \\ &= (-3, 6, -3).\end{aligned}$$

**Why it is useful: it is perpendicular to both.** Check with the scalar product:
$$\begin{aligned}\mathbf{a}\cdot(\mathbf{a} \times \mathbf{b}) &= a_1(a_2b_3 - a_3b_2) \\ &\quad + a_2(a_3b_1 - a_1b_3) \\ &\quad + a_3(a_1b_2 - a_2b_1) = 0,\end{aligned}$$
since every term cancels with another. The same holds for $\mathbf{b}$. In the example, $(1, 2, 3)\cdot(-3, 6, -3) = -3 + 12 - 9 = 0$.

**Its length and direction.** $|\mathbf{a} \times \mathbf{b}| = |\mathbf{a}||\mathbf{b}|\sin\theta$, where $\theta$ is the angle between them. That is the area of the parallelogram with sides $\mathbf{a}$ and $\mathbf{b}$ (base times height), so a triangle with those sides has area $\tfrac{1}{2}|\mathbf{a} \times \mathbf{b}|$. The direction follows the right-hand rule: fingers from $\mathbf{a}$ toward $\mathbf{b}$, thumb along $\mathbf{a} \times \mathbf{b}$. Swapping the order reverses it: $\mathbf{b} \times \mathbf{a} = -\mathbf{a} \times \mathbf{b}$. Parallel vectors give $\mathbf{0}$.

```diagram
projection: { azimuth: 30, elevation: 22 }
width: 260
alt: "Vectors a and b from one point span a shaded parallelogram; a × b points up, perpendicular to both"
draw:
  - { type: polygon, points: [[0, 0, 0], [3, 0, 0], [4, 2.5, 0], [1, 2.5, 0]], fill: true, color: muted }
  - { type: vector, from: [0, 0, 0], to: [3, 0, 0], label: '\mathbf{a}', side: right }
  - { type: vector, from: [0, 0, 0], to: [1, 2.5, 0], label: '\mathbf{b}' }
  - { type: vector, from: [0, 0, 0], to: [0, 0, 3], color: ink, label: '\mathbf{a} \times \mathbf{b}' }
```

**Planes and normals.** A plane is fixed by one point $A$ in it and a **normal vector** $\mathbf{n}$, a vector perpendicular to the plane. A point $R$ is in the plane exactly when $\overrightarrow{AR}$ is perpendicular to $\mathbf{n}$:
$$(\mathbf{r} - \mathbf{a})\cdot\mathbf{n} = 0, \quad\text{that is}\quad \mathbf{r}\cdot\mathbf{n} = \mathbf{a}\cdot\mathbf{n}.$$
With $\mathbf{n} = (a, b, c)$ and $\mathbf{r} = (x, y, z)$ this is the Cartesian equation $ax + by + cz = d$, where $d = \mathbf{a}\cdot\mathbf{n}$. So the coefficients of $x$, $y$, $z$ are a normal. For example, the plane through $(1, 2, 0)$ with normal $(2, -1, 3)$ is $2x - y + 3z = 0$.

**A plane through three points.** Two directions in the plane are $\overrightarrow{AB}$ and $\overrightarrow{AC}$, so $\mathbf{n} = \overrightarrow{AB} \times \overrightarrow{AC}$ is a normal. Then use $\mathbf{r}\cdot\mathbf{n} = \mathbf{a}\cdot\mathbf{n}$.

**Vector form.** Points of the plane through $A$ containing the directions $\mathbf{b}$ and $\mathbf{c}$ are $\mathbf{r} = \mathbf{a} + \lambda\mathbf{b} + \mu\mathbf{c}$ for all real $\lambda$, $\mu$. To get the Cartesian form, use $\mathbf{n} = \mathbf{b} \times \mathbf{c}$.

**Regions in a plane.** Restricting $\lambda$ and $\mu$ gives part of the plane:
- $0 \le \lambda \le 1$ and $0 \le \mu \le 1$: the parallelogram with corner $A$ and sides $\mathbf{b}$, $\mathbf{c}$;
- $\lambda, \mu \ge 0$ and $\lambda + \mu \le 1$: the triangle with corners $\mathbf{a}$, $\mathbf{a} + \mathbf{b}$, $\mathbf{a} + \mathbf{c}$.

**Lines meeting planes.** Substitute the line's $\mathbf{r} = \mathbf{p} + t\mathbf{d}$ into the plane's equation and solve for $t$. If $\mathbf{d}\cdot\mathbf{n} = 0$, the line is parallel to the plane: it lies in it or never meets it.

**Angles and distances.**
- Between two planes: the angle between their normals (take the acute one).
- Between a line and a plane: $\sin\varphi = \dfrac{|\mathbf{d}\cdot\mathbf{n}|}{|\mathbf{d}||\mathbf{n}|}$, since the normal is at $90^\circ - \varphi$ to the line.
- From a point $P$ to the plane $ax + by + cz = d$: go along the normal. The distance is $\dfrac{|ax_P + by_P + cz_P - d|}{\sqrt{a^2 + b^2 + c^2}}$.

## Method

1. A normal: the coefficients of $x, y, z$, or the cross product of two directions in the plane.
2. The equation: $\mathbf{r}\cdot\mathbf{n} = \mathbf{a}\cdot\mathbf{n}$ for a known point $A$.
3. Check your normal: its scalar product with each direction in the plane must be 0.
4. Meeting points: substitute the line into the plane.

## Worked examples

### Example 1
Find the Cartesian equation of the plane through $A(1, 0, 2)$, $B(3, 1, 0)$ and $C(0, 2, 1)$.

1. $\overrightarrow{AB} = (2, 1, -2)$ and $\overrightarrow{AC} = (-1, 2, -1)$.
2. $\mathbf{n} = \overrightarrow{AB} \times \overrightarrow{AC} = (1\cdot(-1) - (-2)\cdot 2,\ (-2)(-1) - 2(-1),\ 2 \cdot 2 - 1\cdot(-1)) = (3, 4, 5)$.
3. $\mathbf{a}\cdot\mathbf{n} = 3 + 0 + 10 = 13$, so the plane is $3x + 4y + 5z = 13$.
4. Check $B$: $9 + 4 + 0 = 13$ ✓; $C$: $0 + 8 + 5 = 13$ ✓.

### Example 2
Find the distance from $P(1, 2, -1)$ to the plane $2x - 2y + z = 5$.

1. $|2 - 4 - 1 - 5| = 8$ and $\sqrt{4 + 4 + 1} = 3$.
2. The distance is $\dfrac{8}{3}$.

## Watch out
- $\mathbf{b} \times \mathbf{a}$ is the negative of $\mathbf{a} \times \mathbf{b}$; mind the middle component's sign.
- A plane's equation is not unique: any multiple of it is the same plane.
- The angle between a line and a plane uses sine, not cosine.
