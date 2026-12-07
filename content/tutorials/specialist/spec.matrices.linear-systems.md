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

**Writing a system as one matrix equation.** Take two linear equations in $x$ and $y$:
$$\begin{aligned} 2x + 3y &= 8 \\ x - y &= -1 \end{aligned}$$
Put the numbers in front of the unknowns (the coefficients) into a matrix, one row per equation, and the unknowns into a column:
$$\begin{bmatrix} 2 & 3 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 8 \\ -1 \end{bmatrix}.$$
Multiplying out the left side gives $\begin{bmatrix} 2x + 3y \\ x - y \end{bmatrix}$, so this one matrix equation says exactly the same as the two equations. We write it as $AX = B$. The matrix $A$ is called the **coefficient matrix**.

Two things to get right when writing $A$:
- keep the unknowns in the same order in every equation ($x$ first, then $y$);
- if an unknown is missing from an equation, its coefficient is 0. For example $3y = 6$ is $0x + 3y = 6$.

**Solving with the inverse.** If $\det A \ne 0$, then $A$ has an inverse. Multiply both sides of $AX = B$ on the left by $A^{-1}$:
$$A^{-1}AX = A^{-1}B, \quad\text{so}\quad X = A^{-1}B.$$
This gives exactly one solution, whatever the numbers in $B$ are.

**The picture.** Each equation is a straight line, and a solution is a point on both lines. Two lines with different gradients cross at exactly one point, which is the unique solution.

**When $\det A = 0$.** For $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, $\det A = 0$ means $ad = bc$, so $\dfrac{c}{a} = \dfrac{d}{b}$ (when these are defined). That says the left side of the second equation is a multiple of the left side of the first. The two lines have the same gradient: they are parallel. Two things can then happen, depending on the right sides.
- **No solution.** The lines are parallel but different. For example $x + 2y = 3$ and $2x + 4y = 5$: doubling the first gives $2x + 4y = 6$, which can't also equal 5. The equations contradict each other.
- **Infinitely many solutions.** The second equation is exactly a multiple of the first, right side included, so both describe the same line. For example $x + 2y = 3$ and $2x + 4y = 6$. Every point on that line is a solution.

A system with at least one solution is called **consistent**, and one with no solution is called inconsistent.

| $\det A$ | The lines | Solutions |
|---|---|---|
| not 0 | cross once | exactly one |
| 0, right sides in the same ratio | the same line | infinitely many |
| 0, right sides not in that ratio | parallel, different | none |

**Problems in context.** Name each unknown with its units (for example "$a$ = number of adult tickets"). Write one equation for each fact given, solve, and check that the answers make sense: whole numbers of tickets, positive amounts.

## Method

1. Write the system as $AX = B$, with the unknowns in the same order in every row.
2. Find $\det A$. If it isn't 0, the solution is $X = A^{-1}B$.
3. If $\det A = 0$ (or to find when it is), compare the equations: if one is a multiple of the other, right side included, there are infinitely many solutions; otherwise there are none.

## Worked examples

### Example 1
Solve $5x + 2y = 1$ and $3x + y = 2$ using matrices.

1. In matrix form: $\begin{bmatrix} 5 & 2 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.
2. $\det A = 5(1) - 2(3) = -1$, which isn't 0, so there is exactly one solution.
3. $A^{-1} = \dfrac{1}{-1}\begin{bmatrix} 1 & -2 \\ -3 & 5 \end{bmatrix} = \begin{bmatrix} -1 & 2 \\ 3 & -5 \end{bmatrix}$.
4. $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -1 & 2 \\ 3 & -5 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} -1 + 4 \\ 3 - 10 \end{bmatrix} = \begin{bmatrix} 3 \\ -7 \end{bmatrix}$, so $x = 3$ and $y = -7$.
5. Check in the original equations: $5(3) + 2(-7) = 1$ and $3(3) + (-7) = 2$. ✓

### Example 2
For the system $x + 3y = 2$ and $2x + ky = m$, find the values of $k$ and $m$ that give no solution, and those that give infinitely many.

1. The coefficient matrix is $\begin{bmatrix} 1 & 3 \\ 2 & k \end{bmatrix}$, with determinant $k - 6$. If $k \ne 6$ there is exactly one solution, so the interesting case is $k = 6$.
2. With $k = 6$, the second equation is $2x + 6y = m$. Its left side is double the first equation's, so compare it with double the first equation: $2x + 6y = 4$.
3. If $m = 4$, the two equations are the same line: infinitely many solutions.
4. If $m \ne 4$, the lines are parallel and different: no solution.
5. So $k = 6$, $m = 4$ gives infinitely many solutions, and $k = 6$, $m \ne 4$ gives none.

## Watch out
- $X = A^{-1}B$, not $BA^{-1}$: $B$ is a column, so $BA^{-1}$ isn't even defined.
- $\det A = 0$ alone doesn't tell you "no solution": check the right sides.
- Line up the unknowns in the same order in every equation before writing $A$.
