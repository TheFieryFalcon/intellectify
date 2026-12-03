---
skill: spec.matrices.transformations
status: draft
terms:
  - term: image
    definition: The point or shape a transformation produces from a given one. The image of P is usually written P′.
  - term: translation
    definition: A transformation that moves every point by the same column vector, (x, y) → (x + h, y + k).
  - term: linear transformation
    definition: A transformation of the plane given by multiplying each point's column vector by a fixed 2×2 matrix. It always keeps the origin fixed.
  - term: dilation
    definition: A transformation (x, y) → (λ₁x, λ₂y) that stretches by factor λ₁ in the x-direction and λ₂ in the y-direction, with matrix [[λ₁, 0], [0, λ₂]].
  - term: rotation
    definition: A transformation that turns every point about a fixed center through the same angle; positive angles are anticlockwise.
  - term: reflection
    definition: A transformation that maps each point to its mirror image in a fixed line, the mirror line.
---
## Key ideas

Points are written as column vectors, $\begin{bmatrix} x \\ y \end{bmatrix}$, and the **image** of $P$ is $P'$.

**Translations.** A **translation** by $\begin{bmatrix} h \\ k \end{bmatrix}$ adds that vector to every point: $P' = P + \begin{bmatrix} h \\ k \end{bmatrix}$. It moves the origin, so it can't be a matrix product.

**Linear transformations.** A **linear transformation** maps $X$ to $MX$ for a fixed $2 \times 2$ matrix $M$. Since
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} a \\ c \end{bmatrix} \quad\text{and}\quad \begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} b \\ d \end{bmatrix},$$
**the columns of $M$ are the images of $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$.** That is how to build any matrix below. Lines map to lines (or to a single point), and the origin stays fixed.

**Dilations.** A **dilation** $(x, y) \to (\lambda_1 x, \lambda_2 y)$ has matrix $\begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix}$. With $\lambda_1 = \lambda_2 = k$ it enlarges by factor $k$ from the origin.

**Rotations about the origin.** A **rotation** by $\theta$ (anticlockwise) takes the point at distance $r$ and angle $\alpha$, $(r\cos\alpha, r\sin\alpha)$, to $(r\cos(\alpha + \theta), r\sin(\alpha + \theta))$. Expanding with the compound angle formulas gives $(x\cos\theta - y\sin\theta,\ x\sin\theta + y\cos\theta)$, so
$$R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$
Clockwise rotations use a negative $\theta$.

**Reflections in lines through the origin.** For the **reflection** in the line at angle $\theta$ to the positive $x$-axis ($y = x\tan\theta$), $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ (angle $0$) goes to angle $2\theta$, and $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ (angle $90^\circ$) goes to angle $2\theta - 90^\circ$. So
$$F_\theta = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}.$$

| Mirror line | $x$-axis | $y$-axis | $y = x$ | $y = -x$ |
|---|---|---|---|---|
| Matrix | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ | $\begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$ |

**Shapes and curves.** For a polygon, transform each vertex and join the images in the same order. For a curve, write the image point as $(x', y')$, express $x$ and $y$ in terms of $x'$ and $y'$, substitute into the curve's equation, then drop the dashes.

## Method

1. To find a matrix, find the images of $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ and use them as the columns.
2. To transform a point, multiply its column vector by the matrix (or add the vector, for a translation).
3. To transform a curve, solve for $x$ and $y$ in terms of the image coordinates and substitute.

## Worked examples

### Example 1
Find the image of $P(4, -2)$ under the rotation by $90^\circ$ anticlockwise about the origin.

1. $R_{90^\circ} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.
2. $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 4 \\ -2 \end{bmatrix} = \begin{bmatrix} 2 \\ 4 \end{bmatrix}$, so $P' = (2, 4)$.

### Example 2
Find the matrix of the reflection in $y = \sqrt{3}\,x$, and the image of $(2, 0)$.

1. The mirror line makes $\theta = 60^\circ$ with the $x$-axis, so $2\theta = 120^\circ$.
2. $F = \begin{bmatrix} \cos 120^\circ & \sin 120^\circ \\ \sin 120^\circ & -\cos 120^\circ \end{bmatrix} = \begin{bmatrix} -\tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \\ \tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \end{bmatrix}$.
3. $F\begin{bmatrix} 2 \\ 0 \end{bmatrix} = \begin{bmatrix} -1 \\ \sqrt{3} \end{bmatrix}$. Check: the midpoint $\left(\tfrac{1}{2}, \tfrac{\sqrt{3}}{2}\right)$ lies on $y = \sqrt{3}\,x$.

### Example 3
Find the image of the line $y = x + 1$ under the dilation $(x, y) \to (2x, 3y)$.

1. $x' = 2x$ and $y' = 3y$, so $x = \dfrac{x'}{2}$ and $y = \dfrac{y'}{3}$.
2. Substitute: $\dfrac{y'}{3} = \dfrac{x'}{2} + 1$, so the image is $y = \dfrac{3}{2}x + 3$.

## Watch out
- The reflection matrix uses $2\theta$, the rotation matrix uses $\theta$.
- The images of the two unit vectors go in as columns, not rows.
- A translation adds a vector; it isn't a matrix product.
