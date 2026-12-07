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

**What a matrix is.** A **matrix** is a rectangular array of numbers, written in square brackets and named with a capital letter. For example
$$A = \begin{bmatrix} 3 & -1 & 4 \\ 0 & 2 & 5 \end{bmatrix}$$
has 2 rows (across) and 3 columns (down). Its **order** is written rows × columns, so $A$ is a $2 \times 3$ matrix. Always give rows first.

**Naming entries.** The number in row $i$ and column $j$ is called $a_{ij}$, again row first. In $A$ above, $a_{13} = 4$ (row 1, column 3) and $a_{21} = 0$ (row 2, column 1). A **square matrix** has as many rows as columns, such as $2 \times 2$.

**Equal matrices.** Two matrices are equal when they have the same order and every pair of matching entries is equal. So one matrix equation between $2 \times 2$ matrices is really four ordinary equations, one for each position.

**Adding and subtracting.** Matrices of the same order are added or subtracted entry by entry:
$$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} + \begin{bmatrix} 5 & 0 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 2 & 6 \end{bmatrix}.$$
Matrices of different orders can't be added, because some entries would have no partner. The **zero matrix** $O$ has every entry 0, so $A + O = A$.

**Scalar multiples.** A plain number is called a scalar. The scalar multiple $kA$ multiplies every entry of $A$ by $k$. For example, $3\begin{bmatrix} 1 & -2 \\ 0 & 4 \end{bmatrix} = \begin{bmatrix} 3 & -6 \\ 0 & 12 \end{bmatrix}$.

**Multiplying two matrices.** This is not done entry by entry. Each entry of the product $AB$ comes from a row of $A$ and a column of $B$: multiply their matching numbers in pairs, then add. The entry in row $i$, column $j$ of $AB$ uses row $i$ of $A$ and column $j$ of $B$. For $2 \times 2$ matrices:
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} p & q \\ r & s \end{bmatrix} = \begin{bmatrix} ap + br & aq + bs \\ cp + dr & cq + ds \end{bmatrix}$$
For example, the top-left entry $ap + br$ is row 1, $(a, b)$, times column 1, $(p, r)$.

**When a product exists.** A row of $A$ is paired with a column of $B$, so they must have the same length: the number of columns of $A$ must equal the number of rows of $B$. The outer numbers give the order of the answer:
$$(m \times n)(n \times p) \to m \times p.$$
For example, a $2 \times 3$ matrix times a $3 \times 1$ matrix is $2 \times 1$, but a $2 \times 3$ times a $2 \times 3$ isn't defined.

**Order matters.** Usually $AB \ne BA$, as Example 1 shows, and $BA$ may not even be defined when $AB$ is. So keep products in the order written. Some rules from ordinary algebra do still hold:
- $(AB)C = A(BC)$, so you can multiply three matrices in either grouping;
- $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$;
- powers mean repeated products: $A^2 = AA$ and $A^3 = AAA$.

Others need care. Expanding $(A + B)^2 = (A + B)(A + B)$ gives $A^2 + AB + BA + B^2$. That equals $A^2 + 2AB + B^2$ only when $AB = BA$. Also, $AB = O$ can happen with neither $A$ nor $B$ equal to $O$.

**The identity matrix.** The **identity matrix** has 1s on the leading diagonal (top left to bottom right) and 0s everywhere else:
$$I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
It acts like the number 1: $AI = A$ and $IA = A$. Check one: $\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

**Inverse matrices.** For numbers, $\dfrac{1}{5}$ is the inverse of 5 because $5 \times \dfrac{1}{5} = 1$. For a square matrix $A$, an **inverse matrix** $A^{-1}$ is one with $AA^{-1} = A^{-1}A = I$. To check whether $B$ is the inverse of $A$, multiply them and see whether you get $I$. Not every square matrix has an inverse; the next skill shows how to find one when it exists.

## Method

1. Check the orders first: the same order to add or subtract, and inner numbers equal to multiply.
2. To multiply, work out one entry at a time: a row of the first matrix times a column of the second.
3. To find unknowns, simplify each side to a single matrix, then equate matching entries and solve. Check every entry, not just the ones you used.

## Worked examples

### Example 1
$A = \begin{bmatrix} 2 & 1 \\ 0 & -3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$. Find $AB$ and $BA$.

1. Top left of $AB$: row 1 of $A$ times column 1 of $B$, $2(1) + 1(-2) = 0$.
2. The other entries the same way: $AB = \begin{bmatrix} 2(1) + 1(-2) & 2(4) + 1(5) \\ 0(1) - 3(-2) & 0(4) - 3(5) \end{bmatrix} = \begin{bmatrix} 0 & 13 \\ 6 & -15 \end{bmatrix}$.
3. Now with $B$ first: $BA = \begin{bmatrix} 1(2) + 4(0) & 1(1) + 4(-3) \\ -2(2) + 5(0) & -2(1) + 5(-3) \end{bmatrix} = \begin{bmatrix} 2 & -11 \\ -4 & -17 \end{bmatrix}$.
4. The two products are different, so $AB \ne BA$.

### Example 2
$A = \begin{bmatrix} 1 & x \\ 2 & 3 \end{bmatrix}$. Find $x$ so that $A^2 = \begin{bmatrix} 7 & 12 \\ 8 & 15 \end{bmatrix}$.

1. $A^2 = AA = \begin{bmatrix} 1 + 2x & x + 3x \\ 2 + 6 & 2x + 9 \end{bmatrix} = \begin{bmatrix} 1 + 2x & 4x \\ 8 & 2x + 9 \end{bmatrix}$.
2. Equate the top-right entries: $4x = 12$, so $x = 3$.
3. Check the other entries with $x = 3$: $1 + 2(3) = 7$, the bottom left is 8, and $2(3) + 9 = 15$. All match, so $x = 3$.

## Watch out
- Multiply rows by columns, never entry by entry.
- $AB$ and $BA$ are usually different: keep products in order.
- Equating one entry isn't enough; every entry must match.
