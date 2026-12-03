---
skill: spec.real-complex.complex-plane
status: draft
terms:
  - term: complex plane
    definition: The plane in which z = a + bi is drawn as the point (a, b), with real parts along the horizontal (real) axis and imaginary parts up the vertical (imaginary) axis. Also called an Argand diagram.
---
## Key ideas

**Complex numbers as points.** Draw $z = a + bi$ as the point $(a, b)$, or as the vector from the origin to that point, $\begin{pmatrix} a \\ b \end{pmatrix}$. This is the **complex plane** (or Argand diagram). Real numbers lie on the horizontal real axis, and purely imaginary numbers on the vertical imaginary axis.

```diagram
view: [-3.5, 5, -3, 4.5]
width: 300
axes: { x: '\text{Re}', y: '\text{Im}', ticks: 1 }
alt: "z = 3 + i, w = 1 + 3i and z + w = 4 + 4i, completing a parallelogram; the conjugate of z is 3 − i, a reflection in the real axis"
draw:
  - { type: vector, from: [0, 0], to: [3, 1], label: 'z', side: right }
  - { type: vector, from: [0, 0], to: [1, 3], label: 'w' }
  - { type: segment, from: [3, 1], to: [4, 4], dashed: true, color: muted }
  - { type: segment, from: [1, 3], to: [4, 4], dashed: true, color: muted }
  - { type: vector, from: [0, 0], to: [4, 4], label: 'z + w', color: ink }
  - { type: point, at: [3, -1], label: '\bar{z}', pos: e }
  - { type: segment, from: [3, 1], to: [3, -1], dashed: true, color: muted }
```

**Addition is vector addition.** $(a + bi) + (c + di) = (a + c) + (b + d)i$ adds the components, exactly as vectors add. So $z + w$ is the fourth vertex of the parallelogram with vertices $0$, $z$ and $w$ (the parallelogram rule).

**Subtraction.** $z - w$ is the vector from the point $w$ to the point $z$. So the distance between the points is the length of that vector: for $z - w = p + qi$, the distance is $\sqrt{p^2 + q^2}$. The midpoint of $z$ and $w$ is $\dfrac{z + w}{2}$.

**Real multiples.** For real $k$, $kz$ stretches the vector by factor $k$ (reversing it if $k < 0$). Points $z_1$, $z_2$, $z_3$ are collinear when $z_3 - z_1$ is a real multiple of $z_2 - z_1$.

**Conjugates are reflections.** $\bar{z} = a - bi$ is the point $(a, -b)$: the reflection of $z$ in the real axis. Similarly $-z$ is the rotation of $z$ by $180^\circ$ about the origin, and $-\bar{z}$ is the reflection in the imaginary axis.

**$z\bar{z}$ is a squared length.** $z\bar{z} = a^2 + b^2$, the square of the distance from $0$ to $z$. More generally, the squared distance between $z$ and $w$ is $(z - w)\overline{(z - w)}$.

**Multiplying by $i$.** $i(a + bi) = -b + ai$: the point $(a, b)$ goes to $(-b, a)$. That is the rotation by $90^\circ$ anticlockwise about the origin (its matrix is $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$). So $i(z - w)$ is the vector $z - w$ turned a quarter turn, which makes squares and right angles easy to build.

## Method

1. Plot each number as a point, or think of it as a vector from the origin.
2. Use sums for parallelograms, differences for sides and distances, and halves of sums for midpoints.
3. For reflections use conjugates; for quarter turns multiply by $\pm i$.

## Worked examples

### Example 1
$A$, $B$ and $C$ represent $2 + i$, $6 + 2i$ and $5 + 6i$. Find $D$ so that $ABCD$ is a parallelogram.

1. In parallelogram $ABCD$, $\overrightarrow{AD} = \overrightarrow{BC}$, so $d - a = c - b$.
2. $d = a + c - b = (2 + i) + (5 + 6i) - (6 + 2i) = 1 + 5i$.

### Example 2
Find the distance between the points representing $z = 4 + 3i$ and $w = 1 - i$, and their midpoint.

1. $z - w = 3 + 4i$, so the distance is $\sqrt{3^2 + 4^2} = 5$.
2. The midpoint is $\dfrac{z + w}{2} = \dfrac{5 + 2i}{2} = \dfrac{5}{2} + i$.

## Watch out
- $z$ is the point $(a, b)$, not $(a, bi)$.
- $\bar{z}$ reflects in the real axis; the imaginary-axis reflection is $-\bar{z}$.
- The vector from $w$ to $z$ is $z - w$, not $w - z$.
