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
    definition: A transformation (x, y) → (λ₁x, λ₂y) that scales by factor λ₁ in the x-direction and λ₂ in the y-direction, with matrix [[λ₁, 0], [0, λ₂]].
  - term: rotation
    definition: A transformation that turns every point about a fixed center through the same angle; positive angles are anticlockwise.
  - term: reflection
    definition: A transformation that maps each point to its mirror image in a fixed line, the mirror line.
---
## Key ideas

**Points as columns.** A transformation moves every point of the plane to a new position. To use matrices, write the point $(x, y)$ as a column vector $\begin{bmatrix} x \\ y \end{bmatrix}$. The point a transformation moves $P$ to is called the **image** of $P$, written $P'$.

**Translations.** A **translation** slides every point by the same amount. Translating by $\begin{bmatrix} h \\ k \end{bmatrix}$ means adding that vector: $(x, y)$ goes to $(x + h, y + k)$. A translation moves the origin, so it can't be done by multiplying by a matrix (a matrix times $\begin{bmatrix} 0 \\ 0 \end{bmatrix}$ is always $\begin{bmatrix} 0 \\ 0 \end{bmatrix}$).

**Linear transformations.** A **linear transformation** moves each point $X$ to $MX$, for a fixed $2 \times 2$ matrix $M$. Dilations, rotations about the origin and reflections in lines through the origin are all of this kind. They keep the origin where it is, and they map straight lines to straight lines (or, if $\det M = 0$, possibly to a single point).

**The key fact: the columns are the images.** Multiply $M$ by the two unit vectors $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$:
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} a \\ c \end{bmatrix}, \qquad \begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} b \\ d \end{bmatrix}.$$
So the first column of $M$ is where $(1, 0)$ goes, and the second column is where $(0, 1)$ goes. To build the matrix of any linear transformation, work out those two images and write them in as columns.

```diagram
view: [-2.4, 3.4, -0.5, 2.4]
width: 240
points: { O: [0, 0], E1: [1, 0], E2: [0, 1], S: [1, 1], P: [2, 1], Q: [-1, 1], R: [1, 2] }
alt: "The unit square and its image under the matrix with columns (2, 1) and (-1, 1): (1, 0) goes to (2, 1) and (0, 1) goes to (-1, 1)"
draw:
  - { type: line, x: 0, color: muted }
  - { type: line, y: 0, color: muted }
  - { type: polygon, points: [O, E1, S, E2], dashed: true, color: muted }
  - { type: polygon, points: [O, P, R, Q], color: accent }
  - { type: vector, from: O, to: P, color: accent }
  - { type: vector, from: O, to: Q, color: accent }
  - { type: text, at: P, text: '(2, 1)', pos: e }
  - { type: text, at: Q, text: '(-1, 1)', pos: w }
```

In the picture, the dashed unit square is mapped by $\begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}$ to the parallelogram. Its sides along the axes go to the two columns, $(2, 1)$ and $(-1, 1)$.

**Dilations.** A **dilation** scales by factor $\lambda_1$ in the $x$-direction and $\lambda_2$ in the $y$-direction: $(x, y) \to (\lambda_1 x, \lambda_2 y)$. The unit vectors go to $(\lambda_1, 0)$ and $(0, \lambda_2)$, so the matrix is $\begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix}$. With $\lambda_1 = \lambda_2 = k$, every distance from the origin is multiplied by $k$.

**Rotations about the origin.** A **rotation** by $\theta$ turns every point anticlockwise through $\theta$ about the origin (a clockwise rotation uses a negative $\theta$). The point $(1, 0)$ turns to $(\cos\theta, \sin\theta)$. The point $(0, 1)$, at $90^\circ$, turns to the angle $90^\circ + \theta$, which is the point $(\cos(90^\circ + \theta), \sin(90^\circ + \theta))$. Expanding with the compound angle formulas, $\cos(90^\circ + \theta) = -\sin\theta$ and $\sin(90^\circ + \theta) = \cos\theta$, so the image is $(-\sin\theta, \cos\theta)$. Those are the columns:
$$R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$
For example, $R_{90^\circ} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.

**Reflections in lines through the origin.** A **reflection** maps each point to its mirror image in a line, the mirror line. Take the mirror line through the origin at angle $\theta$ to the positive $x$-axis, that is $y = x\tan\theta$. A reflection keeps each point's distance from the origin, and puts it as far past the mirror as it was before it.
- $(1, 0)$ is at angle $0$, which is $\theta$ before the mirror. Its image is $\theta$ past the mirror, at angle $2\theta$: the point $(\cos 2\theta, \sin 2\theta)$.
- $(0, 1)$ is at angle $90^\circ$, which is $90^\circ - \theta$ past the mirror. Its image is $90^\circ - \theta$ before the mirror, at angle $2\theta - 90^\circ$. By the compound angle formulas, $\cos(2\theta - 90^\circ) = \sin 2\theta$ and $\sin(2\theta - 90^\circ) = -\cos 2\theta$, so the image is $(\sin 2\theta, -\cos 2\theta)$.

So
$$F_\theta = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}.$$
The four mirror lines you meet most often are worth knowing directly:

| Mirror line | $x$-axis | $y$-axis | $y = x$ | $y = -x$ |
|---|---|---|---|---|
| Matrix | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ | $\begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$ |

**Transforming shapes.** For a polygon, transform each vertex and join the images in the same order.

**Transforming curves.** Call the image of $(x, y)$ the point $(x', y')$. Write $x$ and $y$ in terms of $x'$ and $y'$, substitute into the curve's equation, and simplify. The result is an equation in $x'$ and $y'$ that every image point satisfies. Finally drop the dashes.

## Method

1. To find a matrix, find the images of $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ and use them as the columns.
2. To transform a point, multiply its column vector by the matrix (or add the vector, for a translation).
3. To transform a curve, write $x$ and $y$ in terms of the image coordinates and substitute.

## Worked examples

### Example 1
Find the image of $P(4, -2)$ under the rotation by $90^\circ$ anticlockwise about the origin.

1. With $\theta = 90^\circ$: $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, so $R_{90^\circ} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.
2. $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 4 \\ -2 \end{bmatrix} = \begin{bmatrix} 0(4) - 1(-2) \\ 1(4) + 0(-2) \end{bmatrix} = \begin{bmatrix} 2 \\ 4 \end{bmatrix}$, so $P' = (2, 4)$.

### Example 2
Find the matrix of the reflection in $y = \sqrt{3}\,x$, and the image of $(2, 0)$.

1. The gradient is $\sqrt{3} = \tan 60^\circ$, so the mirror line is at $\theta = 60^\circ$ and $2\theta = 120^\circ$.
2. $\cos 120^\circ = -\tfrac{1}{2}$ and $\sin 120^\circ = \tfrac{\sqrt{3}}{2}$, so $F = \begin{bmatrix} -\tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \\ \tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \end{bmatrix}$.
3. $F\begin{bmatrix} 2 \\ 0 \end{bmatrix} = \begin{bmatrix} -1 \\ \sqrt{3} \end{bmatrix}$.
4. Check: the midpoint of $(2, 0)$ and its image is $\left(\tfrac{1}{2}, \tfrac{\sqrt{3}}{2}\right)$, which lies on $y = \sqrt{3}\,x$, as it should.

### Example 3
Find the image of the line $y = x + 1$ under the dilation $(x, y) \to (2x, 3y)$.

1. The image point is $x' = 2x$, $y' = 3y$. Turn these around: $x = \dfrac{x'}{2}$ and $y = \dfrac{y'}{3}$.
2. The original point satisfies $y = x + 1$. Substitute: $\dfrac{y'}{3} = \dfrac{x'}{2} + 1$.
3. Multiply by 3: $y' = \dfrac{3}{2}x' + 3$. Dropping the dashes, the image is the line $y = \dfrac{3}{2}x + 3$.

## Watch out
- The reflection matrix uses $2\theta$, the rotation matrix uses $\theta$.
- The images of the two unit vectors go in as columns, not rows.
- A translation adds a vector; it isn't a matrix product.
