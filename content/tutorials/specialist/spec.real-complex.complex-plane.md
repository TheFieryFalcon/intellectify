---
skill: spec.real-complex.complex-plane
status: draft
terms:
  - term: complex plane
    definition: The plane in which z = a + bi is drawn as the point (a, b), with real parts along the horizontal (real) axis and imaginary parts up the vertical (imaginary) axis. Also called an Argand diagram.
---
## Key ideas

**Complex numbers as points.** A complex number $z = a + bi$ is fixed by two real numbers, $a$ and $b$, just as a point in the plane is fixed by two coordinates. So draw $z$ as the point $(a, b)$. The plane used this way is called the **complex plane**, or an Argand diagram.
- The horizontal axis is the **real axis**. Real numbers ($b = 0$) lie on it.
- The vertical axis is the **imaginary axis**. Purely imaginary numbers ($a = 0$) lie on it.

For example, $3 + i$ is the point $(3, 1)$, and $-2i$ is the point $(0, -2)$. You can also think of $z$ as the vector from the origin to that point, $\begin{pmatrix} a \\ b \end{pmatrix}$. That view makes the arithmetic visual.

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

**Adding is vector addition.** $(a + bi) + (c + di) = (a + c) + (b + d)i$ adds the two coordinates separately, which is exactly how vectors add. So $z + w$ is found by the parallelogram rule: it is the fourth corner of the parallelogram with corners $0$, $z$ and $w$. In the picture, $z = 3 + i$ and $w = 1 + 3i$ give $z + w = 4 + 4i$.

**Subtracting gives the vector between two points.** Since $w + (z - w) = z$, the number $z - w$ is the vector that takes you from the point $w$ to the point $z$. Two uses:
- **Distance.** The distance between the points $z$ and $w$ is the length of $z - w$. If $z - w = p + qi$, the distance is $\sqrt{p^2 + q^2}$.
- **Midpoint.** The midpoint of $z$ and $w$ is $\dfrac{z + w}{2}$, the average of the two, just as for coordinates.

**Real multiples stretch.** For a real number $k$, $kz = ka + kbi$ is the vector $z$ stretched by factor $k$, and reversed if $k < 0$. So three points $z_1$, $z_2$ and $z_3$ lie on one line exactly when $z_3 - z_1$ is a real multiple of $z_2 - z_1$.

**The conjugate is a reflection.** $\bar{z} = a - bi$ is the point $(a, -b)$, the mirror image of $(a, b)$ in the real axis. The picture shows $\bar{z}$ for $z = 3 + i$. Two related moves:
- $-z = -a - bi$ is the point $(-a, -b)$: $z$ rotated $180^\circ$ about the origin;
- $-\bar{z} = -a + bi$ is the point $(-a, b)$: the reflection of $z$ in the imaginary axis.

**$z\bar{z}$ is a squared length.** $z\bar{z} = a^2 + b^2$, which by Pythagoras is the square of the distance from $0$ to $z$. In the same way, the square of the distance between $z$ and $w$ is $(z - w)\overline{(z - w)}$.

**Multiplying by $i$ is a quarter turn.** $i(a + bi) = ai + bi^2 = -b + ai$. So the point $(a, b)$ moves to $(-b, a)$, which is the rotation by $90^\circ$ anticlockwise about the origin. (Its matrix is $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, from the matrices section.) So $i(z - w)$ is the vector $z - w$ turned a quarter turn anticlockwise. This makes squares and right angles easy to build: if one side of a square is the vector $z - w$, the next side is $i(z - w)$.

## Method

1. Plot each number as a point, or think of it as a vector from the origin.
2. Use sums for parallelograms, differences for sides and distances, and half the sum for a midpoint.
3. For reflections use conjugates; for quarter turns multiply by $i$ or $-i$.

## Worked examples

### Example 1
$A$, $B$ and $C$ represent $2 + i$, $6 + 2i$ and $5 + 6i$. Find $D$ so that $ABCD$ is a parallelogram.

1. In parallelogram $ABCD$, the side $AD$ is the same vector as the side $BC$ (same length, same direction). As complex numbers: $d - a = c - b$.
2. Solve for $d$: $d = a + c - b$.
3. $d = (2 + i) + (5 + 6i) - (6 + 2i) = 1 + 5i$.

### Example 2
Find the distance between the points representing $z = 4 + 3i$ and $w = 1 - i$, and their midpoint.

1. The vector from $w$ to $z$ is $z - w = (4 - 1) + (3 - (-1))i = 3 + 4i$.
2. Its length is $\sqrt{3^2 + 4^2} = 5$, so the distance is 5.
3. The midpoint is $\dfrac{z + w}{2} = \dfrac{5 + 2i}{2} = \dfrac{5}{2} + i$.

## Watch out
- $z$ is the point $(a, b)$, not $(a, bi)$.
- $\bar{z}$ reflects in the real axis; the imaginary-axis reflection is $-\bar{z}$.
- The vector from $w$ to $z$ is $z - w$, not $w - z$.
