---
skill: spec.vectors-3d.linear-systems
status: draft
terms:
  - term: augmented matrix
    definition: The coefficient matrix of a system of linear equations with the right-hand sides added as an extra column.
  - term: Gaussian elimination
    definition: Solving a system by row operations that clear the unknowns below a staircase, then back substitution.
  - term: row-echelon form
    definition: A matrix in which each row starts with more zeros than the row above, giving a staircase shape.
---
## Key ideas

In [Unit 2](/specialist/learn/spec.matrices.linear-systems) you solved two equations in two unknowns. With three unknowns, an inverse matrix still works when it exists, but elimination is quicker by hand, and it also handles the cases with no solution or infinitely many.

**The augmented matrix.** Write only the numbers. The system
$$\begin{aligned} x + y + z &= 6 \\ 2x - y + z &= 3 \\ x + 2y - z &= 2 \end{aligned}$$
becomes the **augmented matrix**
$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right].$$

**Row operations.** These change the equations but not their solutions, since any solution of the old equations satisfies the new ones, and each operation can be undone:
- swap two rows;
- multiply a row by a non-zero number;
- add a multiple of one row to another.

**Gaussian elimination.** Use the first row to clear $x$ from the rows below, then the new second row to clear $y$ from the third. The result is in **row-echelon form**: a staircase, with each row starting further right. Then solve from the bottom up (back substitution).

**Three possible outcomes.** Look at the last row after elimination.
- $[\,0\ \ 0\ \ a \mid b\,]$ with $a \ne 0$: one value of $z$, then $y$, then $x$. A **unique solution**.
- $[\,0\ \ 0\ \ 0 \mid b\,]$ with $b \ne 0$: it says $0 = b$, which is impossible. **No solution** (the system is inconsistent).
- $[\,0\ \ 0\ \ 0 \mid 0\,]$: it says nothing. Set $z = t$ and solve for $y$ and $x$ in terms of $t$. **Infinitely many solutions**, one for each real $t$.

**What it means in space.** Each equation in $x$, $y$, $z$ is a [plane](/specialist/learn/spec.vectors-3d.planes). A solution is a point on all three.
- Unique solution: the three planes meet at one point.
- Infinitely many: they share a whole line (or all three are the same plane). The solution $(x, y, z) = \mathbf{p} + t\mathbf{d}$ is that line.
- No solution: two planes are parallel, or each pair meets in a line and the three lines are parallel, like the sides of a triangular prism.

```diagram
projection: { azimuth: 35, elevation: 20 }
width: 280
alt: "Three vertical planes; each pair meets in a vertical line, and the three lines are parallel, so no point is on all three"
draw:
  - { type: polygon, points: [[0, -0.8, 0], [0, 2.8, 0], [0, 2.8, 2], [0, -0.8, 2]], fill: true, color: muted }
  - { type: polygon, points: [[-0.8, 0, 0], [2.8, 0, 0], [2.8, 0, 2], [-0.8, 0, 2]], fill: true, color: muted }
  - { type: polygon, points: [[2.8, -0.8, 0], [-0.8, 2.8, 0], [-0.8, 2.8, 2], [2.8, -0.8, 2]], fill: true, color: muted }
  - { type: segment, from: [0, 0, 0], to: [0, 0, 2], color: ink }
  - { type: segment, from: [2, 0, 0], to: [2, 0, 2], color: ink }
  - { type: segment, from: [0, 2, 0], to: [0, 2, 2], color: ink }
```

The prism case: every pair of planes meets, but no point is on all three. You can spot it from the normals: no two are parallel, yet the system has no solution.

**Two equations, three unknowns.** Two non-parallel planes meet in a line, so there are infinitely many solutions with one parameter. Parallel planes give none, unless they are the same plane.

**Systems with a parameter.** Eliminate as usual, keeping $k$ in the entries. The values of $k$ that make the last row's coefficient zero are the special ones. For each, look at the right-hand side: zero gives infinitely many solutions, non-zero gives none. Every other $k$ gives a unique solution. (Avoid dividing by an expression in $k$ that could be zero.)

## Method

1. Write the augmented matrix.
2. Clear $x$ below row 1, then $y$ below row 2.
3. Read the last row: unique, none or infinitely many.
4. Back substitute, with $z = t$ if a row of zeros appeared.
5. Check your solution in every original equation.

## Worked examples

### Example 1
Solve the system above.

1. $R_2 - 2R_1$ and $R_3 - R_1$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right]$.
2. Swap $R_2$ and $R_3$, so the row starting with 1 is second. Then $R_3 + 3R_2$ clears $y$ from the last row: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$.
3. The last row says $-7z = -21$, so $z = 3$. The second row says $y - 2z = -4$, so $y = 2$. The first says $x + y + z = 6$, so $x = 1$.
4. The planes meet at the point $(1, 2, 3)$.

### Example 2
For which $k$ does this system have no solution, and what happens otherwise?
$$\begin{aligned} x + 2y + z &= 3 \\ 2x + y - z &= 3 \\ x - y - 2z &= k \end{aligned}$$

1. $R_2 - 2R_1$ gives $[\,0\ \ {-3}\ \ {-3} \mid {-3}\,]$, and $R_3 - R_1$ gives $[\,0\ \ {-3}\ \ {-3} \mid k - 3\,]$.
2. Subtracting these two leaves $[\,0\ \ 0\ \ 0 \mid k\,]$.
3. $k \ne 0$: no solution. No two normals are parallel, so this is the prism case.
4. $k = 0$: infinitely many. The second row says $-3y - 3z = -3$, that is $y + z = 1$. With $z = t$: $y = 1 - t$ and $x = 3 - 2(1 - t) - t = 1 + t$. The planes share the line $(1, 1, 0) + t(1, -1, 1)$.

## Watch out
- A row of zeros on the left means "no solution" or "infinitely many": check the right-hand side before deciding.
- No parallel planes does not mean a solution exists (the prism).
- Infinitely many solutions need a parameter in the answer, not one point.
