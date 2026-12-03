---
skill: spec.matrices.arithmetic
status: draft
terms:
  - term: matrix
    definition: A rectangular array of numbers in rows and columns, written in square brackets and named by a capital letter.
  - term: order of a matrix
    definition: The size of a matrix, m × n for m rows and n columns.
  - term: square matrix
    definition: A matrix with as many rows as columns.
  - term: zero matrix
    definition: A matrix whose entries are all 0, written O. Adding it changes nothing.
  - term: identity matrix
    definition: The square matrix I with 1s down the leading diagonal and 0s elsewhere. AI = IA = A whenever the products are defined.
  - term: inverse matrix
    definition: For a square matrix A, the matrix A⁻¹ with AA⁻¹ = A⁻¹A = I, when one exists.
---
## Key ideas

**Notation.** A **matrix** is a rectangular array of numbers. Its **order** is rows × columns, so
$$A = \begin{bmatrix} 3 & -1 & 4 \\ 0 & 2 & 5 \end{bmatrix}$$
is $2 \times 3$. The entry in row $i$, column $j$ is $a_{ij}$; here $a_{13} = 4$ and $a_{21} = 0$. A **square matrix** has as many rows as columns. Two matrices are equal when they have the same order and every pair of matching entries is equal, so one matrix equation gives one ordinary equation per entry.

**Adding, subtracting, scalar multiples.** Matrices of the same order are added or subtracted entry by entry. A scalar multiple $kA$ multiplies every entry by $k$. Matrices of different orders can't be added. The **zero matrix** $O$ has every entry 0, so $A + O = A$.

**Multiplication.** $AB$ is defined when the number of columns of $A$ equals the number of rows of $B$:
$$(m \times n)(n \times p) \to m \times p.$$
The entry in row $i$, column $j$ of $AB$ is row $i$ of $A$ times column $j$ of $B$: multiply matching entries and add.
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} p & q \\ r & s \end{bmatrix} = \begin{bmatrix} ap + br & aq + bs \\ cp + dr & cq + ds \end{bmatrix}$$
Each entry pairs a row with a column, so their lengths (the inner orders) must match. Because rows and columns play different roles, **order matters**: usually $AB \ne BA$, and $BA$ may not even be defined. Multiplication is associative, $(AB)C = A(BC)$, and distributes over addition. Powers mean repeated products: $A^2 = AA$, $A^3 = AAA$.

Some algebra changes. $(A + B)^2 = A^2 + AB + BA + B^2$, which is $A^2 + 2AB + B^2$ only when $AB = BA$. And $AB = O$ is possible with neither $A$ nor $B$ equal to $O$.

**Identity and inverse.** The **identity matrix** has 1s on the leading diagonal (top left to bottom right) and 0s elsewhere:
$$I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
It acts like the number 1: $AI = IA = A$. For a square matrix $A$, an **inverse matrix** $A^{-1}$ satisfies $AA^{-1} = A^{-1}A = I$. To check that $B$ is the inverse of $A$, multiply and see whether you get $I$. Not every square matrix has an inverse; the next skill shows how to find one.

## Method

1. Check the orders first: same order to add, inner orders equal to multiply.
2. To multiply, work out one entry at a time: row of the first times column of the second.
3. To find unknowns, simplify both sides to a single matrix, then equate matching entries and solve. Check every entry, not just the ones you used.

## Worked examples

### Example 1
$A = \begin{bmatrix} 2 & 1 \\ 0 & -3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$. Find $AB$ and $BA$.

1. $AB = \begin{bmatrix} 2(1) + 1(-2) & 2(4) + 1(5) \\ 0(1) - 3(-2) & 0(4) - 3(5) \end{bmatrix} = \begin{bmatrix} 0 & 13 \\ 6 & -15 \end{bmatrix}$.
2. $BA = \begin{bmatrix} 1(2) + 4(0) & 1(1) + 4(-3) \\ -2(2) + 5(0) & -2(1) + 5(-3) \end{bmatrix} = \begin{bmatrix} 2 & -11 \\ -4 & -17 \end{bmatrix}$, so $AB \ne BA$.

### Example 2
$A = \begin{bmatrix} 1 & x \\ 2 & 3 \end{bmatrix}$. Find $x$ so that $A^2 = \begin{bmatrix} 7 & 12 \\ 8 & 15 \end{bmatrix}$.

1. $A^2 = \begin{bmatrix} 1 + 2x & x + 3x \\ 2 + 6 & 2x + 9 \end{bmatrix} = \begin{bmatrix} 1 + 2x & 4x \\ 8 & 2x + 9 \end{bmatrix}$.
2. Equate the top-right entries: $4x = 12$, so $x = 3$.
3. Check the rest: $1 + 2(3) = 7$ and $2(3) + 9 = 15$. So $x = 3$.

## Watch out
- Multiply rows by columns, never entry by entry.
- $AB$ and $BA$ are usually different: keep products in order.
- Equating one entry isn't enough; every entry must match.
