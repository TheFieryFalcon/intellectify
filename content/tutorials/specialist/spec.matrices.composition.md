---
skill: spec.matrices.composition
status: draft
terms:
  - term: composition
    definition: Doing one transformation and then another to the result. If S is done first and T second, the composition has matrix TS.
  - term: inverse transformation
    definition: The transformation that undoes a given one, returning every image to its original point. Its matrix is the inverse matrix.
---
## Key ideas

**Composition.** Doing a transformation $S$ (matrix $A$) and then $T$ (matrix $B$) is their **composition**. A point $X$ goes to $AX$, then to $B(AX) = (BA)X$, so
$$\text{first } A\text{, then } B \quad\longrightarrow\quad BA.$$
The matrix of the transformation done **first** is written on the **right**, next to $X$. Since usually $BA \ne AB$, the order matters: reflecting then rotating usually differs from rotating then reflecting.

Some compositions are easy to predict:
- two rotations about the origin add their angles: $R_\beta R_\alpha = R_{\alpha + \beta}$;
- two dilations multiply their factors in each direction.

**With translations.** A translation is not a matrix product, so work in steps: multiply by a matrix, add a vector, multiply again, in the order given.

**Inverse transformations.** The **inverse transformation** undoes a transformation: it takes every image back to where it came from. If $X' = MX$, then $X = M^{-1}X'$, so its matrix is $M^{-1}$. It exists exactly when $\det M \ne 0$. Undoing "first $A$, then $B$" means undoing $B$ first, so
$$(BA)^{-1} = A^{-1}B^{-1}.$$

| Transformation | Inverse |
|---|---|
| Rotation by $\theta$ | Rotation by $-\theta$ |
| Reflection in a line | The same reflection |
| Dilation by $\lambda_1$, $\lambda_2$ | Dilation by $\dfrac{1}{\lambda_1}$, $\dfrac{1}{\lambda_2}$ |
| Translation by $\mathbf{v}$ | Translation by $-\mathbf{v}$ |

**Finding a transformation from images.** If $M$ maps $P$ to $P'$ and $Q$ to $Q'$, put the points side by side as columns. Each column of a product is $M$ times that column, so
$$M\begin{bmatrix} P & Q \end{bmatrix} = \begin{bmatrix} P' & Q' \end{bmatrix}, \qquad M = \begin{bmatrix} P' & Q' \end{bmatrix}\begin{bmatrix} P & Q \end{bmatrix}^{-1},$$
as long as $P$ and $Q$ aren't on the same line through the origin.

## Method

1. Write each transformation's matrix.
2. Multiply them with the first one on the right.
3. To find where a point came from, multiply its image by the inverse matrix.

## Worked examples

### Example 1
Find the single matrix for: dilate by factor 2 in the $x$-direction, then reflect in $y = x$. Find the image of $(3, 1)$.

1. Dilation $D = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$, reflection $F = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
2. $D$ is first, so it goes on the right: $FD = \begin{bmatrix} 0 & 1 \\ 2 & 0 \end{bmatrix}$.
3. $FD\begin{bmatrix} 3 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 6 \end{bmatrix}$. Check in steps: $(3, 1) \to (6, 1) \to (1, 6)$.

### Example 2
The matrix $M = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}$ maps $P$ to $(4, 7)$. Find $P$.

1. $\det M = 1$, so $M^{-1} = \begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}$.
2. $P = M^{-1}\begin{bmatrix} 4 \\ 7 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, so $P = (1, 1)$.

## Watch out
- "$A$ then $B$" is $BA$, not $AB$.
- The inverse of a composition reverses the order: $(BA)^{-1} = A^{-1}B^{-1}$.
- Translations don't fit in a product: apply them as a separate step.
