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

**The determinant.** Every $2 \times 2$ matrix has a number attached to it, its **determinant**. For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$,
$$\det A = ad - bc.$$
In words: the product of the leading diagonal (top left to bottom right) minus the product of the other diagonal. It is also written $|A|$. For example, $\det\begin{bmatrix} 5 & 3 \\ 4 & 2 \end{bmatrix} = 5(2) - 3(4) = -2$.

Two facts you can check by expanding both sides:
- $\det(AB) = \det A \times \det B$;
- $\det(kA) = k^2\det A$ for a $2 \times 2$ matrix, because $kA$ has entries $ka$, $kb$, $kc$, $kd$, so $\det(kA) = (ka)(kd) - (kb)(kc) = k^2(ad - bc)$.

**Where the inverse comes from.** Take $A$, swap its two leading-diagonal entries, and change the sign of the other two. Multiply $A$ by the result:
$$\begin{aligned}\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} &= \begin{bmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da \end{bmatrix} \\ &= \begin{bmatrix} ad - bc & 0 \\ 0 & ad - bc \end{bmatrix}.\end{aligned}$$
The answer is $\det A$ times the identity matrix. So dividing by $\det A$ gives exactly $I$, and that makes it the inverse matrix:
$$A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix},$$
provided $\det A \ne 0$.
Multiplying in the other order also gives $I$, so $A^{-1}A = I$ as well.

**Singular matrices.** The formula divides by $\det A$, so it fails when $\det A = 0$. In fact no inverse exists then. If some $B$ had $AB = I$, taking determinants would give $\det A \times \det B = \det I = 1$, which is impossible when $\det A = 0$. A matrix with determinant 0 is called a **singular matrix**. A matrix with an inverse is called non-singular.

Also, $\det A \times \det(A^{-1}) = \det(AA^{-1}) = \det I = 1$, so $\det(A^{-1}) = \dfrac{1}{\det A}$.

**The inverse of a product.** $(AB)^{-1} = B^{-1}A^{-1}$, with the order reversed. To see why, multiply $AB$ by $B^{-1}A^{-1}$ and group the middle pair: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$. Think of putting on socks then shoes: to undo it, you take off the shoes first.

**Solving matrix equations.** You can't divide by a matrix. Instead, multiply both sides by an inverse matrix, so that $A^{-1}A = I$ cancels $A$. Because order matters, the inverse must go on the same side as $A$:
- $AX = B$: $A$ is on the left of $X$, so multiply both sides on the **left** by $A^{-1}$. Then $A^{-1}AX = A^{-1}B$, so $X = A^{-1}B$.
- $XA = B$: $A$ is on the right of $X$, so multiply on the **right**: $XAA^{-1} = BA^{-1}$, so $X = BA^{-1}$.

Usually $A^{-1}B \ne BA^{-1}$, so choosing the wrong side gives a wrong answer.

**Collecting terms first.** If $X$ appears twice, factor it out before multiplying by an inverse. Remember that $X$ on its own is $IX$, so for example $AX - 2X = AX - 2IX = (A - 2I)X$. Writing $(A - 2)X$ makes no sense, because you can't subtract a number from a matrix.

## Method

1. Find $\det A = ad - bc$. If it is 0, there is no inverse.
2. Otherwise swap $a$ and $d$, change the signs of $b$ and $c$, and divide every entry by $\det A$.
3. For an equation, get the term with $X$ on its own (factor out $X$ if it appears twice), then multiply by the inverse on the side where its partner sits. Check by substituting.

## Worked examples

### Example 1
Find the inverse of $A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$.

1. $\det A = 5(2) - 3(3) = 1$. It isn't 0, so the inverse exists.
2. Swap 5 and 2, and change the signs of the two 3s: $\begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$.
3. Divide by $\det A = 1$: $A^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$.
4. Check: $AA^{-1} = \begin{bmatrix} 10 - 9 & -15 + 15 \\ 6 - 6 & -9 + 10 \end{bmatrix} = I$.

### Example 2
$A = \begin{bmatrix} 4 & 1 \\ 2 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 6 & 0 \\ 2 & 4 \end{bmatrix}$. Solve $XA = B$.

1. $\det A = 4(1) - 1(2) = 2$, so $A^{-1} = \dfrac{1}{2}\begin{bmatrix} 1 & -1 \\ -2 & 4 \end{bmatrix}$.
2. $A$ is on the right of $X$, so multiply both sides on the right by $A^{-1}$: $X = BA^{-1}$.
3. $BA^{-1} = \dfrac{1}{2}\begin{bmatrix} 6 & 0 \\ 2 & 4 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -2 & 4 \end{bmatrix} = \dfrac{1}{2}\begin{bmatrix} 6 & -6 \\ -6 & 14 \end{bmatrix} = \begin{bmatrix} 3 & -3 \\ -3 & 7 \end{bmatrix}$.
4. Check: $\begin{bmatrix} 3 & -3 \\ -3 & 7 \end{bmatrix}\begin{bmatrix} 4 & 1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 6 & 0 \\ 2 & 4 \end{bmatrix} = B$.

## Watch out
- $X = A^{-1}B$ and $X = BA^{-1}$ are different: multiply on the correct side.
- $(AB)^{-1}$ is $B^{-1}A^{-1}$, not $A^{-1}B^{-1}$.
- $AX - 3X$ is $(A - 3I)X$, never $(A - 3)X$.
