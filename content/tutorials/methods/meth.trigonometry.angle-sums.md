---
skill: meth.trigonometry.angle-sums
status: draft
terms:
  - term: identity
    definition: An equation that is true for every value of its variables for which both sides are defined.
  - term: angle sum identities
    definition: The formulas for sin, cos and tan of A + B in terms of the sines, cosines and tangents of A and B.
---
## Key ideas

**A sum isn't what it seems.** $\sin(A + B)$ is not $\sin A + \sin B$. Try $A = 30°$ and $B = 60°$: $\sin 90° = 1$, but $\sin 30° + \sin 60° \approx 1.37$. The correct formulas mix sines and cosines. They are identities: an **identity** is an equation that is true for every value of its variables.

**The first identity, $\cos(A - B)$.** Put two points on the [unit circle](/methods/learn/meth.trigonometry.unit-circle), at the angles $A$ and $B$:

$$P(\cos A, \sin A) \qquad \text{and} \qquad Q(\cos B, \sin B).$$

```diagram
view: [-0.5, 1.5, -0.35, 1.3]
width: 280
axes: { x: x, y: y }
alt: "Points P and Q on the unit circle at angles A and B, joined to the origin and to each other. The angle between the two radii is A minus B"
points: { O: [0, 0], P: [0.342, 0.940], Q: [0.906, 0.423] }
draw:
  - { type: parametric, x: 'cos(t)', y: 'sin(t)', t: [-0.25, 1.95], color: muted }
  - { type: segment, from: O, to: P, label: '1' }
  - { type: segment, from: O, to: Q, label: '1', side: right }
  - { type: segment, from: P, to: Q, color: accent }
  - { type: angle, at: O, from: Q, to: P, label: 'A - B', radius: 18 }
  - { type: point, at: P, label: P, pos: n }
  - { type: point, at: Q, label: Q, pos: e }
```

Find $PQ^2$ in two ways.

*With coordinates.* Expand the squares, and use $\cos^2\theta + \sin^2\theta = 1$ for each angle:

$$\begin{aligned} PQ^2 &= (\cos A - \cos B)^2 + (\sin A - \sin B)^2 \\ &= 2 - 2(\cos A\cos B + \sin A\sin B). \end{aligned}$$

*With the cosine rule.* $OP = OQ = 1$, and the angle between them is $A - B$:

$$PQ^2 = 1^2 + 1^2 - 2\cos(A - B) = 2 - 2\cos(A - B).$$

The two results are equal, so

$$\cos(A - B) = \cos A\cos B + \sin A\sin B.$$

This works for all angles. If the angle inside the triangle isn't $A - B$ itself, it differs from it only by a sign or by full turns, and neither changes a cosine. If $O$, $P$ and $Q$ are in a line, there is no triangle, but $PQ$ is 0 or 2 and the result still fits.

**The other three.** We don't need a new picture. Each one comes from the first.

*For $\cos(A + B)$,* replace $B$ with $-B$. Since $\cos(-B) = \cos B$ and $\sin(-B) = -\sin B$,

$$\cos(A + B) = \cos A\cos B - \sin A\sin B.$$

*For $\sin(A + B)$,* use the fact that a sine is the cosine of the complementary angle:

$$\begin{aligned} \sin(A + B) &= \cos\left(\left(\frac{\pi}{2} - A\right) - B\right) \\ &= \cos\left(\frac{\pi}{2} - A\right)\cos B + \sin\left(\frac{\pi}{2} - A\right)\sin B \\ &= \sin A\cos B + \cos A\sin B. \end{aligned}$$

*For $\sin(A - B)$,* replace $B$ with $-B$ again:

$$\sin(A - B) = \sin A\cos B - \cos A\sin B.$$

**The tangent.** Divide the sine identity by the cosine identity, then divide the top and bottom by $\cos A\cos B$:

$$\tan(A + B) = \frac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B} = \frac{\tan A + \tan B}{1 - \tan A\tan B}.$$

In the same way,

$$\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A\tan B}.$$

These need $\tan A$, $\tan B$ and the tangent on the left all to be defined.

**All six together.** These are the **angle sum identities**, with the matching ones for differences:

| | Sum | Difference |
|---|---|---|
| sin | $\sin A\cos B + \cos A\sin B$ | $\sin A\cos B - \cos A\sin B$ |
| cos | $\cos A\cos B - \sin A\sin B$ | $\cos A\cos B + \sin A\sin B$ |
| tan | $\frac{\tan A + \tan B}{1 - \tan A\tan B}$ | $\frac{\tan A - \tan B}{1 + \tan A\tan B}$ |

For sine, the sign in the middle matches the sign in the angle. For cosine, it is the opposite.

**Using them in both directions.** From left to right, they split an angle. This gives new exact values, such as $75° = 45° + 30°$. From right to left, they join a long expression into one ratio. For example,

$$\sin 70°\cos 10° - \cos 70°\sin 10° = \sin(70° - 10°) = \sin 60° = \frac{\sqrt{3}}{2}.$$

## Method

To find an exact value:

1. Write the angle as a sum or difference of angles from $30°$, $45°$, $60°$ and their relatives in other quadrants.
2. Expand with the identity.
3. Put in the exact values, with signs from the quadrants.

If you are given $\sin A$ and $\cos B$ instead of the angles, find $\cos A$ and $\sin B$ first, using $\sin^2\theta + \cos^2\theta = 1$ and the quadrant.

To prove another identity:

1. Start with the more complicated side.
2. Expand every sum or difference of angles.
3. Look for terms that cancel, for a difference of two squares, and for $\sin^2\theta + \cos^2\theta$.
4. Work until you reach the other side. Don't assume the result along the way.

## Worked examples

### Example 1
Find the exact value of $\tan 105°$.

1. Split the angle: $105° = 60° + 45°$, with $\tan 60° = \sqrt{3}$ and $\tan 45° = 1$.
2. Expand: $\tan 105° = \dfrac{\sqrt{3} + 1}{1 - \sqrt{3}}$.
3. Multiply the top and bottom by $1 + \sqrt{3}$: $\dfrac{(\sqrt{3} + 1)^2}{1 - 3} = \dfrac{4 + 2\sqrt{3}}{-2} = -2 - \sqrt{3}$.

### Example 2
$\sin A = \dfrac{3}{5}$, where $A$ is acute, and $\cos B = -\dfrac{5}{13}$, where $\dfrac{\pi}{2} < B < \pi$. Find $\sin(A + B)$.

1. $A$ is acute, so $\cos A = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$.
2. $B$ is in the second quadrant, where sine is positive, so $\sin B = \sqrt{1 - \dfrac{25}{169}} = \dfrac{12}{13}$.
3. $\sin(A + B) = \sin A\cos B + \cos A\sin B = \dfrac{3}{5} \times \left(-\dfrac{5}{13}\right) + \dfrac{4}{5} \times \dfrac{12}{13} = -\dfrac{15}{65} + \dfrac{48}{65} = \dfrac{33}{65}$.

### Example 3
Prove that $\sin\left(x + \dfrac{\pi}{6}\right) - \cos\left(x + \dfrac{\pi}{3}\right) = \sqrt{3}\sin x$.

1. Expand the left side: $\sin x\cos\dfrac{\pi}{6} + \cos x\sin\dfrac{\pi}{6} - \left(\cos x\cos\dfrac{\pi}{3} - \sin x\sin\dfrac{\pi}{3}\right)$.
2. Put in the exact values: $\dfrac{\sqrt{3}}{2}\sin x + \dfrac{1}{2}\cos x - \dfrac{1}{2}\cos x + \dfrac{\sqrt{3}}{2}\sin x$.
3. The $\cos x$ terms cancel, and the $\sin x$ terms add to $\sqrt{3}\sin x$, which is the right side.

## Watch out
- $\sin(A + B) \ne \sin A + \sin B$.
- In the cosine identities the sign changes: $\cos(A + B)$ has a minus.
- $\sin A$ alone doesn't tell you the sign of $\cos A$. Use the quadrant.
