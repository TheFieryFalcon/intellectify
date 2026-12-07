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

**Doing two transformations in a row.** Doing one transformation and then a second one to the result is called their **composition**. Suppose the first has matrix $A$ and the second has matrix $B$. Follow a point $X$ through:
- the first transformation takes $X$ to $AX$;
- the second takes that point to $B(AX)$.

Matrix multiplication is associative, so $B(AX) = (BA)X$. The two transformations together act like the single matrix $BA$:
$$\text{first } A\text{, then } B \quad\longrightarrow\quad BA.$$
The transformation done **first** is written on the **right**, closest to the point $X$. This looks backward, because we read left to right, but it is how the products line up.

**Order matters.** Usually $BA \ne AB$, so doing the same two transformations in the other order usually gives a different result. For example, reflecting in the $x$-axis then rotating $90^\circ$ is not the same as rotating $90^\circ$ then reflecting in the $x$-axis. Try it with the point $(1, 0)$: the first order gives $(1, 0) \to (1, 0) \to (0, 1)$, and the second gives $(1, 0) \to (0, 1) \to (0, -1)$.

**Compositions you can predict.** Some compositions are easy to describe without multiplying.
- Two rotations about the origin add their angles: rotating by $\alpha$ and then by $\beta$ is rotating by $\alpha + \beta$. In matrices, $R_\beta R_\alpha = R_{\alpha + \beta}$.
- Two dilations multiply their factors in each direction: a dilation by factor 2 in the $x$-direction, then one by factor 3, is a dilation by factor 6.

**Including a translation.** A translation adds a vector instead of multiplying by a matrix, so it can't be folded into a single matrix product. Work in steps in the order given: multiply by a matrix, add a vector, multiply by the next matrix, and so on.

**Undoing a transformation.** The **inverse transformation** undoes a transformation: it takes every image back to the point it came from. If $X' = MX$, multiply both sides on the left by $M^{-1}$ to get $X = M^{-1}X'$. So the matrix of the inverse transformation is the inverse matrix $M^{-1}$. It exists exactly when $\det M \ne 0$.

Most inverses can also be seen directly:

| Transformation | Inverse |
|---|---|
| Rotation by $\theta$ | Rotation by $-\theta$ |
| Reflection in a line | The same reflection |
| Dilation by $\lambda_1$, $\lambda_2$ | Dilation by $\dfrac{1}{\lambda_1}$, $\dfrac{1}{\lambda_2}$ |
| Translation by $\mathbf{v}$ | Translation by $-\mathbf{v}$ |

A reflection is its own inverse because reflecting twice in the same line puts every point back where it started.

**Undoing a composition.** To undo "first $A$, then $B$", you must undo $B$ first and then undo $A$. So
$$(BA)^{-1} = A^{-1}B^{-1}.$$
This matches the rule for the inverse of a matrix product.

**Finding a transformation from two images.** Suppose you know that $M$ maps $P$ to $P'$ and $Q$ to $Q'$, and you want $M$. Write $P$ and $Q$ side by side as the two columns of one matrix. Each column of a product is $M$ times that column, so
$$M\begin{bmatrix} P & Q \end{bmatrix} = \begin{bmatrix} P' & Q' \end{bmatrix}.$$
Now multiply on the right by the inverse of $\begin{bmatrix} P & Q \end{bmatrix}$:
$$M = \begin{bmatrix} P' & Q' \end{bmatrix}\begin{bmatrix} P & Q \end{bmatrix}^{-1}.$$
This works as long as $\begin{bmatrix} P & Q \end{bmatrix}$ has an inverse, that is, as long as $P$ and $Q$ aren't on the same line through the origin.

## Method

1. Write the matrix of each transformation.
2. Multiply them with the first one on the right.
3. To find where a point came from, multiply its image by the inverse matrix.
4. To find a matrix from two points and their images, use $M = \begin{bmatrix} P' & Q' \end{bmatrix}\begin{bmatrix} P & Q \end{bmatrix}^{-1}$.

## Worked examples

### Example 1
Find the single matrix for: dilate by factor 2 in the $x$-direction, then reflect in $y = x$. Find the image of $(3, 1)$.

1. The dilation is $D = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$ and the reflection is $F = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
2. $D$ is done first, so it goes on the right: $FD = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 2 & 0 \end{bmatrix}$.
3. $FD\begin{bmatrix} 3 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 6 \end{bmatrix}$, so the image is $(1, 6)$.
4. Check in steps: the dilation takes $(3, 1)$ to $(6, 1)$, and reflecting in $y = x$ swaps the coordinates to give $(1, 6)$. ✓

### Example 2
The matrix $M = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}$ maps $P$ to $(4, 7)$. Find $P$.

1. We need to undo $M$, so we need $M^{-1}$. $\det M = 3(2) - 1(5) = 1$, so $M^{-1} = \begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}$.
2. $P = M^{-1}\begin{bmatrix} 4 \\ 7 \end{bmatrix} = \begin{bmatrix} 8 - 7 \\ -20 + 21 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, so $P = (1, 1)$.
3. Check: $M\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 7 \end{bmatrix}$. ✓

## Watch out
- "$A$ then $B$" is $BA$, not $AB$.
- The inverse of a composition reverses the order: $(BA)^{-1} = A^{-1}B^{-1}$.
- Translations don't fit in a product: apply them as a separate step.
