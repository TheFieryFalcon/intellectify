---
skill: spec.matrices.linear-systems
status: draft
terms:
  - term: coefficient matrix
    definition: The matrix of the coefficients of the unknowns in a system of linear equations, one row per equation.
  - term: consistent
    definition: A system of equations is consistent if it has at least one solution, and inconsistent if it has none.
---
## Key ideas

**Matrix form.** Two linear equations in $x$ and $y$,
$$\begin{aligned} ax + by &= p \\ cx + dy &= q \end{aligned} \quad\text{become}\quad \begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} p \\ q \end{bmatrix},$$
written $AX = B$. Multiplying out the left side gives back the two equations, one per row. $A$ is the **coefficient matrix**; keep the unknowns in the same order in every equation, and write a missing term as a coefficient 0.

**Unique solution.** If $\det A \ne 0$, multiply on the left by $A^{-1}$:
$$X = A^{-1}B.$$
There is exactly one solution, whatever $B$ is. Geometrically, each equation is a line, and two lines with different gradients meet at one point.

**When $\det A = 0$.** Then $ad = bc$, so the two left sides are multiples of each other: the lines are parallel. Two things can happen.
- **Inconsistent:** the right sides don't match the same multiple, so the lines are parallel and distinct, with no solution. For example $x + 2y = 3$ and $2x + 4y = 5$: doubling the first gives $2x + 4y = 6$, which contradicts $2x + 4y = 5$.
- **Infinitely many solutions:** the second equation is exactly a multiple of the first (right side included), so both are the same line. Every point on it is a solution.

A system with at least one solution is **consistent**.

**Context problems.** Name the unknowns with units, write one equation per fact, then solve. Check the answers make sense (whole numbers of tickets, positive amounts).

## Method

1. Write the system as $AX = B$.
2. Find $\det A$. If it isn't 0, $X = A^{-1}B$.
3. If $\det A = 0$ (or to find when it is), compare the equations: a multiple of one, right side included, means infinitely many solutions; otherwise there are none.

## Worked examples

### Example 1
Solve $5x + 2y = 1$ and $3x + y = 2$ using matrices.

1. $\begin{bmatrix} 5 & 2 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, and $\det A = 5 - 6 = -1$.
2. $A^{-1} = -\begin{bmatrix} 1 & -2 \\ -3 & 5 \end{bmatrix} = \begin{bmatrix} -1 & 2 \\ 3 & -5 \end{bmatrix}$.
3. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -1 & 2 \\ 3 & -5 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ -7 \end{bmatrix}$. Check: $15 - 14 = 1$ and $9 - 7 = 2$.

### Example 2
For the system $x + 3y = 2$ and $2x + ky = m$, find the values of $k$ and $m$ that give no solution, and those that give infinitely many.

1. $\det\begin{bmatrix} 1 & 3 \\ 2 & k \end{bmatrix} = k - 6$, so there is a unique solution unless $k = 6$.
2. With $k = 6$, the second equation is $2x + 6y = m$. Doubling the first gives $2x + 6y = 4$.
3. So $k = 6$ and $m = 4$ give infinitely many solutions (the same line), and $k = 6$ with $m \ne 4$ gives none (parallel lines).

## Watch out
- $X = A^{-1}B$, not $BA^{-1}$: $B$ is a column, so $BA^{-1}$ isn't even defined.
- $\det A = 0$ alone doesn't tell you "no solution": check the right sides.
- Line up the unknowns in the same order in every equation before writing $A$.
