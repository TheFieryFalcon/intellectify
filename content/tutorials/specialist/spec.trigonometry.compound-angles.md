---
skill: spec.trigonometry.compound-angles
status: draft
terms:
  - term: compound angle
    definition: An angle written as a sum or difference of two angles, such as A + B or A − B.
  - term: double-angle identity
    definition: An identity that writes sin 2A, cos 2A or tan 2A in terms of trig functions of A.
---
## Key ideas

**The question.** A **compound angle** is a sum or difference of two angles, such as $A + B$ or $A - B$. If you know the sin and cos of $A$ and of $B$, can you find $\cos(A - B)$? It is tempting to write $\cos A - \cos B$, but that is wrong: try $A = B$, where $\cos(A - A) = \cos 0 = 1$ but $\cos A - \cos A = 0$. The correct formula needs both sines and cosines.

**The difference formula for cosine.** For any angles $A$ and $B$,
$$\cos(A - B) = \cos A\cos B + \sin A\sin B.$$

*Proof.* Put two points on the unit circle (radius 1, center the origin $O$): $P = (\cos A, \sin A)$ at angle $A$, and $Q = (\cos B, \sin B)$ at angle $B$. The angle between $\overrightarrow{OP}$ and $\overrightarrow{OQ}$ is $A - B$ (or an angle with the same cosine, if $A - B$ is negative or more than $\pi$).

```diagram
view: [-1.3, 1.3, -0.3, 1.3]
width: 200
points: { O: [0, 0], P: [0.259, 0.966], Q: [0.906, 0.423] }
alt: "P at angle A and Q at angle B on the unit circle; the angle POQ is A - B"
draw:
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: vector, from: O, to: P, label: 'P(\cos A, \sin A)' }
  - { type: vector, from: O, to: Q, label: 'Q(\cos B, \sin B)', side: right }
  - { type: angle, at: O, from: Q, to: P, label: 'A - B', radius: 24 }
```

Work out the scalar product $\overrightarrow{OP}\cdot\overrightarrow{OQ}$ in two ways.
- From lengths and the angle between: both vectors have length 1, so $\overrightarrow{OP}\cdot\overrightarrow{OQ} = 1 \times 1 \times \cos(A - B) = \cos(A - B)$.
- From components: $\overrightarrow{OP}\cdot\overrightarrow{OQ} = \cos A\cos B + \sin A\sin B$.

The two answers are the same number, which proves the formula.

**Getting the other formulas.** Every other compound angle formula comes from that one.
- **$\cos(A + B)$.** Write $A + B = A - (-B)$ and use the formula with $-B$. Since $\cos(-B) = \cos B$ and $\sin(-B) = -\sin B$, this gives $\cos(A + B) = \cos A\cos B - \sin A\sin B$.
- **$\sin(A + B)$.** Sine is cosine of the complementary angle: $\sin\theta = \cos\left(\dfrac{\pi}{2} - \theta\right)$. So $\sin(A + B) = \cos\left(\left(\dfrac{\pi}{2} - A\right) - B\right)$. Expand with the difference formula, and use $\cos\left(\dfrac{\pi}{2} - A\right) = \sin A$ and $\sin\left(\dfrac{\pi}{2} - A\right) = \cos A$, to get $\sin(A + B) = \sin A\cos B + \cos A\sin B$. Replacing $B$ with $-B$ gives $\sin(A - B)$.
- **$\tan(A + B)$.** Divide: $\tan(A + B) = \dfrac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B}$. Divide every term, top and bottom, by $\cos A\cos B$, so that each $\dfrac{\sin}{\cos}$ becomes a tan.

All six together (read the top signs together, or the bottom signs together):
$$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$$
$$\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$$
$$\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$$
Notice that the sign flips in the cosine and tangent formulas: $\cos(A + B)$ has a minus.

**Double-angle identities.** Setting $B = A$ in the formulas for $A + B$ gives the **double-angle identities**:
$$\sin 2A = 2\sin A\cos A, \qquad \tan 2A = \frac{2\tan A}{1 - \tan^2 A},$$
$$\cos 2A = \cos^2 A - \sin^2 A.$$
Cosine has two more forms. Replace $\sin^2 A$ with $1 - \cos^2 A$ to get $\cos 2A = 2\cos^2 A - 1$. Or replace $\cos^2 A$ with $1 - \sin^2 A$ to get $\cos 2A = 1 - 2\sin^2 A$. Choose whichever form matches the rest of the problem.

**Removing squares.** Rearranging the last two forms writes a square as a single power of $\cos 2A$:
$$\cos^2 A = \frac{1 + \cos 2A}{2}, \qquad \sin^2 A = \frac{1 - \cos 2A}{2}.$$
For example, $\cos^2\dfrac{\pi}{8} = \dfrac{1 + \cos\frac{\pi}{4}}{2} = \dfrac{2 + \sqrt{2}}{4}$.

## Method

1. **Exact values:** write the angle as a sum or difference of angles you know, such as $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$ or $\dfrac{\pi}{2}$ (for example $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$), then expand.
2. **Given one ratio and a quadrant:** find the other ratio with $\sin^2 A + \cos^2 A = 1$ (or a right triangle), and take its sign from the quadrant.
3. **Equations with $\sin 2x$ or $\cos 2x$:** pick the double-angle form that leaves a single trig function of $x$, collect everything on one side and factorize. Don't divide by a factor such as $\sin x$, which might be 0 and would lose solutions.

## Worked examples

### Example 1
Find the exact value of $\cos 15^\circ$.

1. $15^\circ$ is not a standard angle, but $15^\circ = 45^\circ - 30^\circ$, and both of those are.
2. Expand with the difference formula: $\cos 15^\circ = \cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ$.
3. Substitute: $\dfrac{\sqrt{2}}{2}\cdot\dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2}\cdot\dfrac{1}{2} = \dfrac{\sqrt{6}}{4} + \dfrac{\sqrt{2}}{4} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$.

### Example 2
$\sin A = \dfrac{3}{5}$ and $\dfrac{\pi}{2} < A < \pi$. Find $\sin 2A$ and $\cos 2A$.

1. $\sin 2A = 2\sin A\cos A$ needs $\cos A$. From $\sin^2 A + \cos^2 A = 1$: $\cos^2 A = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, so $\cos A = \pm\dfrac{4}{5}$.
2. $A$ is in the second quadrant, where cosine is negative, so $\cos A = -\dfrac{4}{5}$.
3. $\sin 2A = 2 \cdot \dfrac{3}{5} \cdot \left(-\dfrac{4}{5}\right) = -\dfrac{24}{25}$.
4. For $\cos 2A$, the form with $\sin A$ is quickest: $\cos 2A = 1 - 2\sin^2 A = 1 - \dfrac{18}{25} = \dfrac{7}{25}$.

### Example 3
Solve $\cos 2x = \sin x$ for $0 \le x \le 2\pi$.

1. The right side has only $\sin x$, so use the form of $\cos 2x$ with only $\sin x$: $1 - 2\sin^2 x = \sin x$.
2. Collect on one side: $2\sin^2 x + \sin x - 1 = 0$. This is a quadratic in $\sin x$.
3. Factorize: $(2\sin x - 1)(\sin x + 1) = 0$, so $\sin x = \dfrac{1}{2}$ or $\sin x = -1$.
4. $\sin x = \dfrac{1}{2}$ gives $x = \dfrac{\pi}{6}$ or $\dfrac{5\pi}{6}$, and $\sin x = -1$ gives $x = \dfrac{3\pi}{2}$.

## Watch out
- $\sin(A + B)$ is not $\sin A + \sin B$, and $\sin 2A$ is not $2\sin A$.
- Take the sign of the second ratio from the quadrant, not from the square root.
- Match the form of $\cos 2A$ to the rest of the equation.
