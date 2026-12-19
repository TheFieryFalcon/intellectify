---
skill: spec.vectors-3d.algebra
status: draft
terms:
  - term: sphere
    definition: The set of points in space at a fixed distance (the radius) from a fixed point (the center).
---
## Key ideas

Everything from [vectors in the plane](/specialist/learn/spec.vectors-2d.components) carries over to space, with one more coordinate.

**Coordinates in 3D.** Space needs three axes, $x$, $y$ and $z$, each at right angles to the other two, meeting at the origin $O$. They are arranged **right-handed**: curl the fingers of your right hand from the positive $x$-axis toward the positive $y$-axis, and your thumb points along the positive $z$-axis. A point $P(2, 3, 4)$ is reached by moving 2 along $x$, 3 along $y$ and 4 up $z$.

```diagram
projection: { azimuth: 30, elevation: 20 }
width: 260
axes: { length: 4.5 }
alt: "3D axes with the point P(2, 3, 4); dashed lines drop from P to (2, 3, 0) in the xy-plane and from there to the axes"
draw:
  - { type: vector, from: [0, 0, 0], to: [2, 3, 4] }
  - { type: segment, from: [2, 3, 4], to: [2, 3, 0], dashed: true, color: muted }
  - { type: segment, from: [2, 3, 0], to: [2, 0, 0], dashed: true, color: muted }
  - { type: segment, from: [2, 3, 0], to: [0, 3, 0], dashed: true, color: muted }
  - { type: point, at: [2, 3, 4], label: 'P(2, 3, 4)', pos: e }
```

**Vectors in 3D.** The unit vectors along the axes are $\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$. The position vector of $P(2, 3, 4)$ is
$$\overrightarrow{OP} = 2\mathbf{i} + 3\mathbf{j} + 4\mathbf{k} = \begin{pmatrix} 2 \\ 3 \\ 4 \end{pmatrix}.$$
Vectors add, subtract and scale component by component, exactly as in 2D. The vector from $A$ to $B$ is $\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, and the midpoint of $AB$ has position vector $\dfrac{\mathbf{a} + \mathbf{b}}{2}$.

**Magnitude and distance.** For $\mathbf{a} = a_1\mathbf{i} + a_2\mathbf{j} + a_3\mathbf{k}$, Pythagoras twice gives $|\mathbf{a}|$. The point $(a_1, a_2, 0)$ is $\sqrt{a_1^2 + a_2^2}$ from $O$ in the floor, and then the height $a_3$ is at right angles to that, so
$$|\mathbf{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}.$$
For example, $|2\mathbf{i} - \mathbf{j} + 2\mathbf{k}| = \sqrt{4 + 1 + 4} = 3$. The distance between two points is $|\overrightarrow{AB}|$.

**The scalar product.** As in the plane ([scalar product](/specialist/learn/spec.vectors-2d.scalar-product)), $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta$, where $\theta$ is the angle between them. In components it gains a third term:
$$\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3.$$
The same proof works: expand $|\mathbf{a} - \mathbf{b}|^2$ in components and compare with the cosine rule. For example, the angle between $\mathbf{i} + \mathbf{j}$ and $\mathbf{j} + \mathbf{k}$ has $\cos\theta = \dfrac{0 + 1 + 0}{\sqrt{2}\sqrt{2}} = \dfrac{1}{2}$, so $\theta = 60^\circ$.

**Parallel and perpendicular.**
- $\mathbf{a}$ and $\mathbf{b}$ are parallel when one is a scalar multiple of the other: $\mathbf{a} = \lambda\mathbf{b}$. All three components must be in the same ratio.
- Non-zero $\mathbf{a}$ and $\mathbf{b}$ are perpendicular exactly when $\mathbf{a}\cdot\mathbf{b} = 0$.

For example, $2\mathbf{i} - 4\mathbf{j} + 6\mathbf{k}$ is parallel to $-\mathbf{i} + 2\mathbf{j} - 3\mathbf{k}$ ($\lambda = -2$), and $\mathbf{i} + \mathbf{j} + \mathbf{k}$ is perpendicular to $\mathbf{i} - \mathbf{j}$, since $1 - 1 + 0 = 0$.

**Spheres.** A **sphere** is the set of points at a fixed distance $r$ (the radius) from a fixed point $C$ (the center). With $\mathbf{c} = \overrightarrow{OC}$, a point with position vector $\mathbf{r}$ is on it when $|\mathbf{r} - \mathbf{c}| = r$. With $C = (a, b, c)$ and squaring:
$$(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2.$$
Given an expanded equation such as $x^2 + y^2 + z^2 - 2x + 4z = 4$, complete the square in each variable to find the center and radius. Add 1 to complete $x^2 - 2x$ and 4 to complete $z^2 + 4z$, on both sides: $(x^2 - 2x + 1) + y^2 + (z^2 + 4z + 4) = 4 + 1 + 4$, that is $(x - 1)^2 + y^2 + (z + 2)^2 = 9$, so the center is $(1, 0, -2)$ and the radius 3.

## Method

1. Write each vector in components.
2. Lengths: $\sqrt{\text{sum of squares}}$. Angles: $\cos\theta = \dfrac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$.
3. Parallel: compare ratios of components. Perpendicular: set the scalar product to 0.
4. Spheres: complete the square in $x$, $y$ and $z$.

## Worked examples

### Example 1
$A(1, -2, 3)$ and $B(4, 2, 3)$. Find $|\overrightarrow{AB}|$ and the midpoint of $AB$.

1. $\overrightarrow{AB} = (4 - 1)\mathbf{i} + (2 + 2)\mathbf{j} + (3 - 3)\mathbf{k} = 3\mathbf{i} + 4\mathbf{j}$.
2. $|\overrightarrow{AB}| = \sqrt{9 + 16 + 0} = 5$.
3. The midpoint is $\left(\dfrac{1 + 4}{2}, \dfrac{-2 + 2}{2}, \dfrac{3 + 3}{2}\right) = \left(\dfrac{5}{2}, 0, 3\right)$.

### Example 2
Find $m$ so that $\mathbf{a} = m\mathbf{i} + 2\mathbf{j} - \mathbf{k}$ is perpendicular to $\mathbf{b} = 3\mathbf{i} - m\mathbf{j} + 4\mathbf{k}$.

1. $\mathbf{a}\cdot\mathbf{b} = 3m - 2m - 4 = m - 4$.
2. Perpendicular: $m - 4 = 0$, so $m = 4$.

## Watch out
- The third component counts in every length and scalar product.
- Parallel needs all three ratios equal, not just two.
- When completing the square, add the same numbers to both sides.
