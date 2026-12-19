---
skill: spec.complex.argand-transformations
status: draft
terms:
  - term: fixed point
    definition: A point that a transformation sends to itself.
---
## Key ideas

A rule such as $z \mapsto 2z$ or $z \mapsto z + 3i$ sends every point of the complex plane to a new point, so it is a transformation of the plane (see [transformations](/specialist/learn/spec.matrices.transformations)). Each basic operation on complex numbers is one of these transformations, and has a simple geometric meaning.

**Adding $b$ is a translation.** $z + b$ adds the real parts and the imaginary parts, exactly as vectors add. So $z \mapsto z + b$ moves every point by the vector $b$. For example, $z \mapsto z + (3 - 2i)$ moves every point 3 right and 2 down, and sends $1 + 4i$ to $4 + 2i$.

**Multiplying by a real $k > 0$ is a dilation.** $kz$ points the same way as $z$ and is $k$ times as far from $0$. So $z \mapsto kz$ is a dilation from $0$ with factor $k$.

**Multiplying by $\operatorname{cis}\beta$ is a rotation.** For $z = r\operatorname{cis}\theta$, the product is $z\operatorname{cis}\beta = r\operatorname{cis}(\theta + \beta)$: the same distance from $0$, with the angle increased by $\beta$. So $z \mapsto z\operatorname{cis}\beta$ rotates every point anticlockwise about $0$ through $\beta$. For example, multiplying by $i = \operatorname{cis}\dfrac{\pi}{2}$ is a rotation through $\tfrac{\pi}{2}$, and multiplying by $-1 = \operatorname{cis}\pi$ is a rotation through $\pi$.

**Multiplying by any $w = s\operatorname{cis}\beta$** does both: it rotates through $\beta = \operatorname{Arg}(w)$ and dilates by $s = |w|$, both about $0$. For example, $w = 1 + i = \sqrt{2}\operatorname{cis}\dfrac{\pi}{4}$ rotates every point $45^\circ$ anticlockwise and dilates its distance from $0$ by the factor $\sqrt{2}$.

```diagram
view: [-2.6, 3.4, -0.8, 3.6]
width: 280
axes: { x: '\text{Re}', y: '\text{Im}', ticks: 1 }
alt: "The triangle with vertices 0, 2 and 2 + i, and its image under multiplication by 1 + i: vertices 0, 2 + 2i and 1 + 3i, rotated 45 degrees and dilated"
draw:
  - { type: polygon, points: [[0, 0], [2, 0], [2, 1]], color: muted }
  - { type: polygon, points: [[0, 0], [2, 2], [1, 3]], color: accent }
  - { type: point, at: [2, 1], label: '2 + i', pos: e }
  - { type: point, at: [1, 3], label: '1 + 3i', pos: e }
  - { type: point, at: [2, 2], label: '2 + 2i', pos: e }
```

The picture shows the triangle $0$, $2$, $2 + i$ and its image $0$, $2 + 2i$, $1 + 3i$. The image has the same shape, rotated and dilated. Every length grows by $|w| = \sqrt{2}$, so every area grows by $|w|^2 = 2$.

**Multiplication is a linear transformation.** Write $w = a + bi$ and $z = x + yi$. Then
$$wz = (ax - by) + (bx + ay)i.$$
So the point $(x, y)$ goes to $(ax - by,\ bx + ay)$, which is the matrix product
$$\begin{bmatrix} a & -b \\ b & a \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$
Multiplying by $w$ is the linear transformation with this matrix. Its determinant is $a^2 + b^2 = |w|^2$, the area scale factor, as found above. For example, multiplying by $i$ ($a = 0$, $b = 1$) has the matrix $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, the rotation through $\tfrac{\pi}{2}$.

**The conjugate is different.** $z \mapsto \bar{z}$ is the reflection in the real axis. It reverses orientation (its matrix has determinant $-1$), so no multiplication can do it.

**Rotating about a point $c$.** Multiplication always rotates about $0$. To rotate about another point $c$ through $\beta$:
1. translate so $c$ moves to $0$: $z - c$;
2. rotate about $0$: $(z - c)\operatorname{cis}\beta$;
3. translate back: add $c$.

So the image is $c + (z - c)\operatorname{cis}\beta$. The point $c$ goes to itself: it is a **fixed point** of the transformation, a point sent to itself.

**Combining.** A map $z \mapsto az + b$ first rotates and dilates about $0$ (multiply by $a$), then translates (add $b$). To combine two maps, put the first one's output into the second.

Two points and their images are enough to find $a$ and $b$. For example, if a map $z \mapsto az + b$ sends $0$ to $1 + i$ and $1$ to $1 + 3i$, then $a(0) + b = 1 + i$, so $b = 1 + i$; and $a(1) + b = 1 + 3i$, so $a = 2i$. Since $2i = 2\operatorname{cis}\dfrac{\pi}{2}$, the map rotates through $\tfrac{\pi}{2}$ and dilates by 2 about $0$, then translates by $1 + i$.

## Method

1. Translation by $b$: add $b$.
2. Rotation through $\beta$ and dilation by $s$, about $0$: multiply by $s\operatorname{cis}\beta$.
3. About another point $c$: subtract $c$, multiply, add $c$ back.
4. To find a map from points and their images, write it as $z \mapsto az + b$ and solve for $a$ and $b$.

## Worked examples

### Example 1
Find the image of $5 + 2i$ under the rotation through $\dfrac{\pi}{3}$ anticlockwise about $1 + 2i$.

1. Move the center to $0$: $(5 + 2i) - (1 + 2i) = 4$.
2. Rotate: $4\operatorname{cis}\dfrac{\pi}{3} = 4\left(\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i\right) = 2 + 2\sqrt{3}i$.
3. Move back: $(2 + 2\sqrt{3}i) + (1 + 2i) = 3 + (2 + 2\sqrt{3})i$.

### Example 2
Describe $z \mapsto (1 - i)z + 3$, and find the image of $2i$.

1. $1 - i = \sqrt{2}\operatorname{cis}\left(-\dfrac{\pi}{4}\right)$. So the map rotates $\dfrac{\pi}{4}$ clockwise about $0$ and dilates by $\sqrt{2}$, then translates 3 to the right.
2. The image of $2i$ is $(1 - i)(2i) + 3 = 2i - 2i^2 + 3 = 5 + 2i$.

## Watch out
- Multiplication rotates about $0$, not about the point itself. To rotate about $c$, subtract $c$ first.
- Multiplying by $w$ scales lengths by $|w|$ but areas by $|w|^2$.
- $\bar{z}$ is a reflection; it can't be written as $wz$.
