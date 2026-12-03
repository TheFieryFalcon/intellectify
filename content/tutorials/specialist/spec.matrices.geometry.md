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

**Determinant as an area scale factor.** $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ maps the unit square to the parallelogram with sides $\begin{bmatrix} a \\ c \end{bmatrix}$ and $\begin{bmatrix} b \\ d \end{bmatrix}$ (the columns of $M$). Its area is $|ad - bc|$: enclose it in a rectangle and subtract the corner triangles and rectangles.

Every shape can be filled with tiny squares, and each one is mapped to a parallelogram $|\det M|$ times as big. So $|\det M|$ is the **area scale factor**:
$$\text{area of image} = |\det M| \times \text{area of shape}.$$

Consequences:
- $\det M = 0$ squashes the plane onto a line or a point, so no inverse transformation exists.
- Composing multiplies the factors, since $\det(BA) = \det B\det A$.
- The triangle with vertices $O$, $(x_1, y_1)$ and $(x_2, y_2)$ is half the parallelogram on those two vectors, so its area is $\tfrac{1}{2}|x_1y_2 - x_2y_1|$.

**Orientation.** If $\det M < 0$, the image is a mirror image: a shape labeled anticlockwise has an image labeled clockwise. Its **orientation** is reversed.

| Transformation | Determinant |
|---|---|
| Rotation | $\cos^2\theta + \sin^2\theta = 1$ |
| Reflection | $-\cos^2 2\theta - \sin^2 2\theta = -1$ |
| Dilation by $\lambda_1$, $\lambda_2$ | $\lambda_1\lambda_2$ |

Rotations and reflections keep areas; only reflections flip.

**Two reflections make a rotation.** Let $F_\alpha$ be the reflection in the line through the origin at angle $\alpha$. Reflecting in that line first and then in the line at $\beta$:
$$F_\beta F_\alpha = \begin{bmatrix} \cos 2\beta & \sin 2\beta \\ \sin 2\beta & -\cos 2\beta \end{bmatrix}\begin{bmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{bmatrix} = \begin{bmatrix} \cos 2(\beta - \alpha) & -\sin 2(\beta - \alpha) \\ \sin 2(\beta - \alpha) & \cos 2(\beta - \alpha) \end{bmatrix},$$
using $\cos 2\beta\cos 2\alpha + \sin 2\beta\sin 2\alpha = \cos(2\beta - 2\alpha)$ and $\sin 2\beta\cos 2\alpha - \cos 2\beta\sin 2\alpha = \sin(2\beta - 2\alpha)$. So the composition is the **rotation by $2(\beta - \alpha)$**: twice the angle from the first mirror to the second. The determinants agree: $(-1)(-1) = 1$.

The same method proves other results: write each transformation as a matrix, multiply, and recognize the product.

## Method

1. For an area, find the area of the original shape and multiply by $|\det M|$.
2. For orientation, look at the sign of $\det M$.
3. To identify a composition, multiply the matrices (first on the right) and match the product with a rotation, reflection or dilation.

## Worked examples

### Example 1
The triangle with vertices $(1, 0)$, $(3, 1)$ and $(2, 4)$ is transformed by $M = \begin{bmatrix} 2 & -1 \\ 1 & 3 \end{bmatrix}$. Find the area of the image, and whether its orientation is reversed.

1. Shift so $(1, 0)$ is at the origin: the sides from it are $(2, 1)$ and $(1, 4)$, so the area is $\tfrac{1}{2}|2(4) - 1(1)| = \tfrac{7}{2}$.
2. $\det M = 6 + 1 = 7$, so the image has area $7 \times \tfrac{7}{2} = \tfrac{49}{2}$.
3. $\det M > 0$, so the orientation is kept.

### Example 2
Describe the single transformation equivalent to reflecting in $y = x$ and then in the $y$-axis.

1. $y = x$ is at $\alpha = 45^\circ$ and the $y$-axis at $\beta = 90^\circ$.
2. The result is the rotation by $2(90^\circ - 45^\circ) = 90^\circ$ anticlockwise.
3. Check: $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.

## Watch out
- The area scale factor is $|\det M|$: drop the sign.
- Two reflections rotate by **twice** the angle between the mirrors, in the direction from the first mirror to the second.
