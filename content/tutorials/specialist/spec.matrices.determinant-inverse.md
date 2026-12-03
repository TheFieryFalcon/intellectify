---
skill: spec.matrices.determinant-inverse
status: draft
terms:
  - term: determinant
    definition: For A = [[a, b], [c, d]], the number det A = ad − bc. A has an inverse matrix exactly when det A ≠ 0.
  - term: singular matrix
    definition: A square matrix with determinant 0, so with no inverse matrix. A matrix with an inverse is non-singular.
---
## Key ideas

**Determinant.** For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the **determinant** is
$$\det A = |A| = ad - bc.$$
Two facts you can check by expanding: $\det(AB) = \det A \det B$, and $\det(kA) = k^2\det A$ for a $2 \times 2$ matrix (each of the two rows is multiplied by $k$).

**Inverse.** Swap the leading-diagonal entries and negate the other two:
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} = \begin{bmatrix} ad - bc & 0 \\ 0 & ad - bc \end{bmatrix} = (\det A)\,I.$$
Dividing by $\det A$ gives the inverse matrix:
$$A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}, \qquad \det A \ne 0.$$
The product works the same way in the other order, so $A^{-1}A = I$ too.

**Singular matrices.** If $\det A = 0$, $A$ has no inverse: $AB = I$ would give $\det A \det B = \det I = 1$, impossible when $\det A = 0$. Such a matrix is a **singular matrix**; one with an inverse is non-singular. Since $\det A \det A^{-1} = 1$, $\det(A^{-1}) = \dfrac{1}{\det A}$.

**Inverse of a product.** $(AB)^{-1} = B^{-1}A^{-1}$, in reverse order, because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$.

**Solving matrix equations.** There is no dividing by a matrix: multiply by an inverse matrix on the correct side.
- $AX = B$: multiply on the **left** by $A^{-1}$, so $X = A^{-1}B$.
- $XA = B$: multiply on the **right**, so $X = BA^{-1}$.

Since usually $A^{-1}B \ne BA^{-1}$, the side matters. Collect terms in $X$ first when they appear more than once, remembering that $X$ itself is $IX$: for example $AX - 2X = (A - 2I)X$.

## Method

1. Find $\det A$. If it is 0, there is no inverse.
2. Swap $a$ and $d$, negate $b$ and $c$, and divide by $\det A$.
3. For an equation, isolate the term with $X$, then multiply by the inverse on the side where its partner sits. Check by substituting.

## Worked examples

### Example 1
Find the inverse of $A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$.

1. $\det A = 5(2) - 3(3) = 1$.
2. $A^{-1} = \dfrac{1}{1}\begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$.

### Example 2
$A = \begin{bmatrix} 4 & 1 \\ 2 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 6 & 0 \\ 2 & 4 \end{bmatrix}$. Solve $XA = B$.

1. $\det A = 4 - 2 = 2$, so $A^{-1} = \dfrac{1}{2}\begin{bmatrix} 1 & -1 \\ -2 & 4 \end{bmatrix}$.
2. $X$ is on the left of $A$, so multiply on the right: $X = BA^{-1} = \dfrac{1}{2}\begin{bmatrix} 6 & -6 \\ -6 & 14 \end{bmatrix} = \begin{bmatrix} 3 & -3 \\ -3 & 7 \end{bmatrix}$.
3. Check: $\begin{bmatrix} 3 & -3 \\ -3 & 7 \end{bmatrix}\begin{bmatrix} 4 & 1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 6 & 0 \\ 2 & 4 \end{bmatrix}$.

## Watch out
- $X = A^{-1}B$ and $X = BA^{-1}$ are different: multiply on the correct side.
- $(AB)^{-1}$ is $B^{-1}A^{-1}$, not $A^{-1}B^{-1}$.
- $AX - 3X$ is $(A - 3I)X$, never $(A - 3)X$.
