---
skill: spec.complex.loci
status: draft
terms:
  - term: locus
    definition: The set of all points that satisfy a condition, such as |z − 2| = 3. Plural loci.
  - term: perpendicular bisector
    definition: The line through the midpoint of a segment at right angles to it. Its points are exactly those equally far from the two ends.
  - term: ray
    definition: A half-line that starts at a point and goes on forever in one direction.
---
## Key ideas

A condition on $z$, such as $|z - 2| = 3$, picks out some points of the complex plane. The set of all points that satisfy it is called its **locus**. To find a locus, read the condition as geometry: $|z - a|$ is the distance from $z$ to $a$ (see [modulus](/specialist/learn/spec.complex.polar-form)), and $\operatorname{Arg}(z - a)$ is the direction from $a$ to $z$. When you need an equation, write $z = x + yi$.

**Circles.** $|z - c| = r$ says that $z$ is at distance $r$ from the point $c$. So the locus is the circle with center $c$ and radius $r$. With $z = x + yi$ and $c = p + qi$, squaring both sides gives the Cartesian equation
$$(x - p)^2 + (y - q)^2 = r^2.$$
For example, $|z + 1 - 2i| = 3$ is $|z - (-1 + 2i)| = 3$: center $-1 + 2i$, radius 3. Watch the signs: write the condition as $|z - c|$ first.

**Discs.** $|z - c| \le r$ is the circle and everything inside it, a filled disc. $|z - c| < r$ leaves out the circle itself, drawn dashed. $|z - c| > r$ is everything outside.

```diagram
view: [-1.5, 5.5, -1.6, 4.4]
width: 280
axes: { x: '\text{Re}', y: '\text{Im}', ticks: 1 }
alt: "The disc |z − (2 + i)| ≤ 2 shaded, with its center 2 + i and a radius of length 2"
draw:
  - { type: circle, center: [2, 1], radius: 2, fill: true, color: accent }
  - { type: point, at: [2, 1], label: '2 + i', pos: s }
  - { type: segment, from: [2, 1], to: [4, 1], label: '2' }
```

**Equal distances: a line.** $|z - a| = |z - b|$ says $z$ is as far from $a$ as from $b$. The points equally far from two points are exactly the points of their **perpendicular bisector**, the line through the midpoint of $a$ and $b$ at right angles to the segment between them. For example, $|z| = |z - 4|$ is the vertical line $\operatorname{Re}(z) = 2$, halfway between $0$ and $4$.

To get its equation, square both sides and expand. The $x^2$ and $y^2$ terms cancel, leaving a straight line. For example, for $|z - 2i| = |z - 2|$: with $z = x + yi$, $z - 2i = x + (y - 2)i$ and $z - 2 = (x - 2) + yi$. Squaring both moduli,
$$x^2 + (y - 2)^2 = (x - 2)^2 + y^2.$$
Expanding, $x^2 + y^2 - 4y + 4 = x^2 - 4x + 4 + y^2$,
so $-4y = -4x$, that is $y = x$.

**Inequalities give half-planes.** $|z - a| < |z - b|$ is the side of the bisector closer to $a$. Conditions on $\operatorname{Re}(z) = x$ and $\operatorname{Im}(z) = y$ also give lines and half-planes: $\operatorname{Re}(z) > \operatorname{Im}(z)$ is $x > y$, the region below the line $y = x$.

**Arguments: rays.** $\operatorname{Arg}(z - a) = \theta$ says the direction from $a$ to $z$ is $\theta$. So the locus is a **ray**: a half-line that starts at $a$ and goes off in direction $\theta$. The point $a$ itself is left out, since $\operatorname{Arg}(0)$ is undefined; draw it as an open circle.

Two such conditions make a sector. For example, $\dfrac{\pi}{4} \le \operatorname{Arg}(z) \le \dfrac{3\pi}{4}$ is the wedge between the rays at $45^\circ$ and $135^\circ$ from $0$.

```diagram
view: [-3.5, 3.5, -1, 3.6]
width: 280
axes: { x: '\text{Re}', y: '\text{Im}' }
alt: "The rays Arg z = pi/4 and Arg z = 3pi/4 from an open circle at 0; the wedge between them is shaded"
draw:
  - { type: region, fn: 'abs(x)', fn2: '3.6', from: -3.6, to: 3.6 }
  - { type: ray, from: [0, 0], angle: 45, open: true, color: accent }
  - { type: ray, from: [0, 0], angle: 135, open: true, color: accent }
  - { type: text, at: [2.3, 1.6], text: '\tfrac{\pi}{4}', pos: c }
  - { type: text, at: [-2.4, 1.6], text: '\tfrac{3\pi}{4}', pos: c }
```

**Unequal distances: another circle.** $|z - a| = k|z - b|$ with $k \ne 1$ says $z$ is $k$ times as far from $a$ as from $b$. Squaring and expanding no longer cancels the $x^2$ and $y^2$ terms, because one side is multiplied by $k^2$. The result is a circle, found by completing the square (Example 2).

**Largest and smallest distances.** For $z$ on a circle with center $c$ and radius $r$, the distance from a point $p$ outside it is largest and smallest along the line through $p$ and $c$: $|p - c| + r$ and $|p - c| - r$. Going from $p$ to $c$ and then $r$ further reaches the farthest point; stopping $r$ short of $c$ reaches the nearest.

## Method

1. Rewrite the condition in the form $|z - a|$ or $\operatorname{Arg}(z - a)$, so you can read off the points involved.
2. Name the shape: circle, disc, line, half-plane, ray or sector.
3. If an equation is needed, substitute $z = x + yi$, square to remove moduli, and simplify (completing the square for a circle).
4. For a region, decide whether each boundary is included (solid) or not (dashed).

## Worked examples

### Example 1
Find the Cartesian equation of $|z + 3| = |z - 1 - 2i|$.

1. It says $z$ is equally far from $-3$ and $1 + 2i$, so it is a perpendicular bisector: a line.
2. Square both sides with $z = x + yi$: $(x + 3)^2 + y^2 = (x - 1)^2 + (y - 2)^2$.
3. Expand: $x^2 + 6x + 9 + y^2 = x^2 - 2x + 1 + y^2 - 4y + 4$.
4. Cancel and collect: $8x + 4y + 4 = 0$, that is $y = -2x - 1$.

### Example 2
Describe the locus $|z - 1| = 2|z - i|$.

1. Square with $z = x + yi$: $(x - 1)^2 + y^2 = 4\left(x^2 + (y - 1)^2\right)$.
2. Expand: $x^2 - 2x + 1 + y^2 = 4x^2 + 4y^2 - 8y + 4$.
3. Move everything to the right: $0 = 3x^2 + 3y^2 + 2x - 8y + 3$. Divide by 3: $x^2 + y^2 + \dfrac{2}{3}x - \dfrac{8}{3}y + 1 = 0$.
4. Complete the squares:
$$\left(x + \tfrac{1}{3}\right)^2 + \left(y - \tfrac{4}{3}\right)^2 = \tfrac{1}{9} + \tfrac{16}{9} - 1 = \tfrac{8}{9}.$$
5. The locus is the circle with center $-\dfrac{1}{3} + \dfrac{4}{3}i$ and radius $\dfrac{2\sqrt{2}}{3}$.

## Watch out
- $|z + 2 - i|$ is the distance from $-2 + i$, not from $2 - i$.
- A ray $\operatorname{Arg}(z - a) = \theta$ starts at $a$, excludes $a$, and goes one way only.
- Strict inequalities ($<$, $>$) leave out the boundary.
