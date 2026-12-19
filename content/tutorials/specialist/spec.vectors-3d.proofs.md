---
skill: spec.vectors-3d.proofs
status: draft
terms:
  - term: tetrahedron
    definition: A solid with four triangular faces, four corners (vertices) and six edges. Each edge has one opposite edge that it does not meet.
---
## Key ideas

Vector proofs in the plane were met in [vector proofs](/specialist/learn/spec.vectors-2d.proofs). The same tools work in space, where pictures are harder to trust and vectors do the work.

**Set up with position vectors.** Choose an origin $O$ (often one of the points) and call the position vectors of the points $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$, …. Then $\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, and every fact becomes a statement about vectors.

**Points dividing a segment.** The point $P$ on $AB$ with $AP : PB = m : n$ is $\dfrac{m}{m + n}$ of the way from $A$ to $B$. So
$$\mathbf{p} = \mathbf{a} + \frac{m}{m + n}(\mathbf{b} - \mathbf{a}) = \frac{n\mathbf{a} + m\mathbf{b}}{m + n}.$$
The midpoint is the case $m = n$: $\dfrac{\mathbf{a} + \mathbf{b}}{2}$. For example, the point one third of the way from $A(1, 2, 3)$ to $B(4, 8, 0)$ is $\mathbf{a} + \tfrac{1}{3}(3, 6, -3) = (2, 4, 2)$.

**What to show for each kind of result.**
- **Parallel**: $\overrightarrow{PQ} = \lambda\overrightarrow{RS}$ for a scalar $\lambda$. If also $\lambda = 1$, the segments are equal and parallel.
- **Collinear** ($P$, $Q$, $R$ on one line): $\overrightarrow{PR} = \lambda\overrightarrow{PQ}$. They share the point $P$, so they are on one line, not just parallel lines.
- **Same point**: two descriptions give the same position vector.
- **Perpendicular**: the scalar product is 0.
- **Lengths**: use $|\mathbf{v}|^2 = \mathbf{v}\cdot\mathbf{v}$ and expand like brackets.

**Expanding scalar products.** The scalar product follows the usual bracket rules: $(\mathbf{a} - \mathbf{b})\cdot(\mathbf{c} - \mathbf{d}) = \mathbf{a}\cdot\mathbf{c} - \mathbf{a}\cdot\mathbf{d} - \mathbf{b}\cdot\mathbf{c} + \mathbf{b}\cdot\mathbf{d}$, and $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$. So
$$|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 - 2\mathbf{a}\cdot\mathbf{b} + |\mathbf{b}|^2.$$

**Comparing coefficients.** If $\mathbf{a}$ and $\mathbf{b}$ are non-zero and not parallel, then $\lambda\mathbf{a} + \mu\mathbf{b} = \lambda'\mathbf{a} + \mu'\mathbf{b}$ forces $\lambda = \lambda'$ and $\mu = \mu'$. (Otherwise $(\lambda - \lambda')\mathbf{a} = (\mu' - \mu)\mathbf{b}$ would make them parallel.) In space the same holds for three vectors not in one plane. This is how two paths to the same point give equations.

For example, in triangle $OAB$, let $M$ be the midpoint of $AB$ and $N$ the midpoint of $OB$; the lines $OM$ and $AN$ meet at $P$. Describe $P$ in two ways:
- $P$ is on $OM$, so $\mathbf{p} = \lambda\mathbf{m} = \dfrac{\lambda}{2}\mathbf{a} + \dfrac{\lambda}{2}\mathbf{b}$ for some $\lambda$.
- $P$ is on $AN$, so $\mathbf{p} = \mathbf{a} + \mu(\mathbf{n} - \mathbf{a}) = (1 - \mu)\mathbf{a} + \dfrac{\mu}{2}\mathbf{b}$ for some $\mu$.

$\mathbf{a}$ and $\mathbf{b}$ are not parallel, so compare coefficients. From $\mathbf{b}$: $\dfrac{\lambda}{2} = \dfrac{\mu}{2}$, so $\lambda = \mu$. From $\mathbf{a}$: $\dfrac{\lambda}{2} = 1 - \lambda$, so $\lambda = \dfrac{2}{3}$. So $\mathbf{p} = \dfrac{\mathbf{a} + \mathbf{b}}{3}$, two thirds of the way from $O$ to $M$.

**Solids in space.** A **tetrahedron** has four triangular faces, four vertices and six edges. Each edge has an opposite edge, the one it doesn't meet. A cube or box can be described by three edge vectors from one corner.

```diagram
projection: { azimuth: 35, elevation: 18 }
width: 260
alt: "A tetrahedron OABC with vertices O, A, B, C; the midpoints of the opposite edges OA and BC are joined by a dashed segment"
draw:
  - { type: segment, from: [0, 0, 0], to: [3, 0, 0] }
  - { type: segment, from: [0, 0, 0], to: [0, 3, 0] }
  - { type: segment, from: [0, 0, 0], to: [0.5, 1, 3] }
  - { type: segment, from: [3, 0, 0], to: [0, 3, 0] }
  - { type: segment, from: [3, 0, 0], to: [0.5, 1, 3] }
  - { type: segment, from: [0, 3, 0], to: [0.5, 1, 3] }
  - { type: segment, from: [1.5, 0, 0], to: [0.25, 2, 1.5], dashed: true, color: accent }
  - { type: point, at: [0, 0, 0], label: 'O', pos: se }
  - { type: point, at: [3, 0, 0], label: 'A', pos: sw }
  - { type: point, at: [0, 3, 0], label: 'B', pos: e }
  - { type: point, at: [0.5, 1, 3], label: 'C', pos: n }
```

## Method

1. Choose an origin and name the position vectors.
2. Write every point you need in terms of them, using the dividing-point formula.
3. Translate the claim (parallel, collinear, perpendicular, same point, equal length) into a vector equation.
4. Show the equation holds, expanding scalar products if needed, and state the conclusion in words.

## Worked examples

### Example 1
Prove that the midpoints of the sides of any quadrilateral $ABCD$ (whose four corners need not lie in one plane) are the corners of a parallelogram.

1. Let the midpoints of $AB$, $BC$, $CD$, $DA$ be $P$, $Q$, $R$, $S$. Then $\mathbf{p} = \dfrac{\mathbf{a} + \mathbf{b}}{2}$, $\mathbf{q} = \dfrac{\mathbf{b} + \mathbf{c}}{2}$, $\mathbf{r} = \dfrac{\mathbf{c} + \mathbf{d}}{2}$ and $\mathbf{s} = \dfrac{\mathbf{d} + \mathbf{a}}{2}$.
2. $\overrightarrow{PQ} = \mathbf{q} - \mathbf{p} = \dfrac{\mathbf{c} - \mathbf{a}}{2}$, and $\overrightarrow{SR} = \mathbf{r} - \mathbf{s} = \dfrac{\mathbf{c} - \mathbf{a}}{2}$.
3. So $\overrightarrow{PQ} = \overrightarrow{SR}$: the sides $PQ$ and $SR$ are equal and parallel, so $PQRS$ is a parallelogram (and in particular lies in one plane).

### Example 2
In the picture, the edges $OA$ and $BC$ of tetrahedron $OABC$ are opposite. Find the midpoint of the segment joining their midpoints, in terms of $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$.

1. The midpoint of $OA$ is $\dfrac{\mathbf{a}}{2}$, and of $BC$ is $\dfrac{\mathbf{b} + \mathbf{c}}{2}$.
2. The midpoint between these is $\dfrac{1}{2}\left(\dfrac{\mathbf{a}}{2} + \dfrac{\mathbf{b} + \mathbf{c}}{2}\right) = \dfrac{\mathbf{a} + \mathbf{b} + \mathbf{c}}{4}$.

## Watch out
- Collinear needs a shared point as well as parallel vectors.
- Expand scalar products term by term; $\mathbf{a}\cdot\mathbf{b}$ is a number, not a vector.
- Comparing coefficients needs vectors that are not parallel (in space: not in one plane).
