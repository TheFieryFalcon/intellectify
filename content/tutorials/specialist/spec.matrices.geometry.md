---
skill: spec.matrices.geometry
status: draft
terms:
  - term: area scale factor
    definition: The number every area is multiplied by under a transformation. For a matrix M it is |det M|.
  - term: orientation
    definition: The way round a shape's vertices go, anticlockwise or clockwise. A transformation reverses it exactly when its determinant is negative.
---
## Key ideas

**What the determinant measures.** Take $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. The columns of $M$ are the images of $(1, 0)$ and $(0, 1)$, so $M$ maps the unit square (area 1) to the parallelogram with sides $\begin{bmatrix} a \\ c \end{bmatrix}$ and $\begin{bmatrix} b \\ d \end{bmatrix}$. The area of that parallelogram turns out to be $|ad - bc|$, the size of the determinant.

```diagram
view: [-0.4, 4.6, -0.4, 3.5]
width: 240
points: { O: [0, 0], P: [3, 1], R: [4, 3], Q: [1, 2] }
alt: "The parallelogram with sides (3, 1) and (1, 2) inside the 4 by 3 rectangle around it; the corner pieces are cut away"
draw:
  - { type: polygon, points: [[0, 0], [4, 0], [4, 3], [0, 3]], dashed: true, color: muted }
  - { type: polygon, points: [O, P, R, Q], fill: true, color: accent }
  - { type: point, at: P, label: '(a, c)', pos: se }
  - { type: point, at: Q, label: '(b, d)', pos: nw }
  - { type: point, at: R, label: '(a + b, c + d)', pos: ne }
```

*Why.* Draw the rectangle around the parallelogram, as in the picture (shown for positive entries with $ad > bc$). It is $(a + b)$ wide and $(c + d)$ tall. The pieces outside the parallelogram are:
- two triangles with legs $a$ and $c$, together $ac$;
- two triangles with legs $b$ and $d$, together $bd$;
- two small rectangles, each $b$ by $c$, together $2bc$.

So the parallelogram's area is
$$\begin{aligned}&(a + b)(c + d) - ac - bd - 2bc \\ &\quad = ac + ad + bc + bd - ac - bd - 2bc \\ &\quad = ad - bc.\end{aligned}$$

**The area scale factor.** Any shape can be filled with tiny squares. Each tiny square is mapped to a parallelogram whose area is $|\det M|$ times its own. So every area is multiplied by the same number, $|\det M|$, called the **area scale factor**:
$$\text{area of image} = |\det M| \times \text{area of original}.$$

Three consequences:
- If $\det M = 0$, every shape is squashed flat onto a line or a point, with area 0. Points get merged, so there is no inverse transformation.
- Doing $A$ and then $B$ multiplies areas by $|\det A|$ and then by $|\det B|$. This matches $\det(BA) = \det B \det A$.
- The triangle with corners $O$, $(x_1, y_1)$ and $(x_2, y_2)$ is half of the parallelogram on those two vectors, so its area is $\dfrac{1}{2}|x_1y_2 - x_2y_1|$.

**The sign of the determinant: orientation.** Label a shape's corners in order going anticlockwise. After a transformation, the images of the corners, in the same order, go either anticlockwise or clockwise. That direction is the shape's **orientation**. If $\det M > 0$ the orientation is kept. If $\det M < 0$ it is reversed: the image is a mirror image.

The common transformations show this:

| Transformation | Determinant | Areas | Orientation |
|---|---|---|---|
| Rotation | $\cos^2\theta + \sin^2\theta = 1$ | kept | kept |
| Reflection | $-\cos^2 2\theta - \sin^2 2\theta = -1$ | kept | reversed |
| Dilation by $\lambda_1$, $\lambda_2$ | $\lambda_1\lambda_2$ | times $\lvert\lambda_1\lambda_2\rvert$ | kept if $\lambda_1\lambda_2 > 0$ |

**Proving results with matrices.** To prove a fact about transformations, write each one as a matrix, multiply them (the first on the right), and recognize the product. Here is the main example.

**Two reflections make a rotation.** Let $F_\alpha$ be the reflection in the line through the origin at angle $\alpha$, and $F_\beta$ the one at angle $\beta$. Reflect in the $\alpha$ line first, then in the $\beta$ line. The combined matrix is $F_\beta F_\alpha$:
$$F_\beta F_\alpha = \begin{bmatrix} \cos 2\beta & \sin 2\beta \\ \sin 2\beta & -\cos 2\beta \end{bmatrix}\begin{bmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{bmatrix}.$$
Multiply out each entry and recognize a compound angle formula. For example, the top-left entry is $\cos 2\beta\cos 2\alpha + \sin 2\beta\sin 2\alpha = \cos(2\beta - 2\alpha)$, and the bottom-left entry is $\sin 2\beta\cos 2\alpha - \cos 2\beta\sin 2\alpha = \sin(2\beta - 2\alpha)$. Doing all four:
$$F_\beta F_\alpha = \begin{bmatrix} \cos 2(\beta - \alpha) & -\sin 2(\beta - \alpha) \\ \sin 2(\beta - \alpha) & \cos 2(\beta - \alpha) \end{bmatrix}.$$
That is the rotation matrix for the angle $2(\beta - \alpha)$. So two reflections make a **rotation by twice the angle from the first mirror to the second**. The determinants agree: each reflection has determinant $-1$, and $(-1)(-1) = 1$, which is a rotation's determinant.

## Method

1. For an area, find the area of the original shape and multiply by $|\det M|$.
2. For orientation, look at the sign of $\det M$.
3. To identify a composition, multiply the matrices (first on the right) and match the product with a rotation, reflection or dilation.

## Worked examples

### Example 1
The triangle with vertices $(1, 0)$, $(3, 1)$ and $(2, 4)$ is transformed by $M = \begin{bmatrix} 2 & -1 \\ 1 & 3 \end{bmatrix}$. Find the area of the image, and whether its orientation is reversed.

1. Find the original area first. The sides from $(1, 0)$ to the other corners are $(3 - 1, 1 - 0) = (2, 1)$ and $(2 - 1, 4 - 0) = (1, 4)$.
2. Area $= \dfrac{1}{2}|2(4) - 1(1)| = \dfrac{7}{2}$.
3. $\det M = 2(3) - (-1)(1) = 7$, so areas are multiplied by 7. The image has area $7 \times \dfrac{7}{2} = \dfrac{49}{2}$.
4. $\det M > 0$, so the orientation is kept.

### Example 2
Describe the single transformation equivalent to reflecting in $y = x$ and then in the $y$-axis.

1. The first mirror, $y = x$, is at $\alpha = 45^\circ$. The second, the $y$-axis, is at $\beta = 90^\circ$.
2. Two reflections make a rotation by $2(\beta - \alpha) = 2(90^\circ - 45^\circ) = 90^\circ$, anticlockwise since $\beta > \alpha$.
3. Check with matrices, first on the right: $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, which is $R_{90^\circ}$. ✓

## Watch out
- The area scale factor is $|\det M|$: drop the sign.
- Two reflections rotate by **twice** the angle between the mirrors, in the direction from the first mirror to the second.
