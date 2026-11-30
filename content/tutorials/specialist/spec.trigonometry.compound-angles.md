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

**The difference formula for cosine.** For any angles $A$ and $B$,
$$\cos(A - B) = \cos A\cos B + \sin A\sin B.$$
*Proof.* Let $P = (\cos A, \sin A)$ and $Q = (\cos B, \sin B)$ on the unit circle, with $O$ the origin. The angle between $\overrightarrow{OP}$ and $\overrightarrow{OQ}$ is $A - B$ (or a value with the same cosine), and both have length 1. Using the scalar product two ways,
$$\overrightarrow{OP}\cdot\overrightarrow{OQ} = 1 \times 1 \times \cos(A - B) \quad\text{and}\quad \overrightarrow{OP}\cdot\overrightarrow{OQ} = \cos A\cos B + \sin A\sin B.$$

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

**Other compound angle formulas** follow from that one.
- Replace $B$ with $-B$, using $\cos(-B) = \cos B$ and $\sin(-B) = -\sin B$: $\cos(A + B) = \cos A\cos B - \sin A\sin B$.
- Use $\sin\theta = \cos\left(\dfrac{\pi}{2} - \theta\right)$: $\sin(A + B) = \cos\left(\left(\dfrac{\pi}{2} - A\right) - B\right) = \sin A\cos B + \cos A\sin B$. Replacing $B$ with $-B$ gives $\sin(A - B)$.
- Divide $\sin(A \pm B)$ by $\cos(A \pm B)$, then divide top and bottom by $\cos A\cos B$:

$$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B, \qquad \cos(A \pm B) = \cos A\cos B \mp \sin A\sin B, \qquad \tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}.$$

**Double-angle identities.** Put $B = A$, and use $\sin^2 A + \cos^2 A = 1$ for the other forms of $\cos 2A$:
$$\sin 2A = 2\sin A\cos A, \qquad \cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A, \qquad \tan 2A = \frac{2\tan A}{1 - \tan^2 A}.$$
Rearranging the cosine forms turns squares into single powers:
$$\cos^2 A = \frac{1 + \cos 2A}{2}, \qquad \sin^2 A = \frac{1 - \cos 2A}{2}.$$

## Method

1. **Exact values:** write the angle as a sum or difference of $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$ (for example $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$), then expand.
2. **Given one ratio and a quadrant:** find the other ratio with $\sin^2 A + \cos^2 A = 1$ (or a right triangle), and take its sign from the quadrant.
3. **Equations with $\sin 2x$ or $\cos 2x$:** pick the double-angle form that leaves a single function of $x$, collect everything on one side and factorize. Don't divide by a factor such as $\sin x$, which might be 0.

## Worked examples

### Example 1
Find the exact value of $\cos 15^\circ$.

1. Write $15^\circ = 45^\circ - 30^\circ$.
2. Expand: $\cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ = \dfrac{\sqrt{2}}{2}\cdot\dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2}\cdot\dfrac{1}{2}$.
3. So $\cos 15^\circ = \dfrac{\sqrt{6} + \sqrt{2}}{4}$.

### Example 2
$\sin A = \dfrac{3}{5}$ and $\dfrac{\pi}{2} < A < \pi$. Find $\sin 2A$ and $\cos 2A$.

1. $\cos^2 A = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, and cosine is negative in the second quadrant, so $\cos A = -\dfrac{4}{5}$.
2. $\sin 2A = 2 \cdot \dfrac{3}{5} \cdot \left(-\dfrac{4}{5}\right) = -\dfrac{24}{25}$.
3. $\cos 2A = 1 - 2\sin^2 A = 1 - \dfrac{18}{25} = \dfrac{7}{25}$.

### Example 3
Solve $\cos 2x = \sin x$ for $0 \le x \le 2\pi$.

1. Use the form with only $\sin x$: $1 - 2\sin^2 x = \sin x$, so $2\sin^2 x + \sin x - 1 = 0$.
2. Factorize: $(2\sin x - 1)(\sin x + 1) = 0$, so $\sin x = \dfrac{1}{2}$ or $\sin x = -1$.
3. $x = \dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$ or $\dfrac{3\pi}{2}$.

## Watch out
- $\sin(A + B)$ is not $\sin A + \sin B$, and $\sin 2A$ is not $2\sin A$.
- Take the sign of the second ratio from the quadrant, not from the square root.
- Match the form of $\cos 2A$ to the rest of the equation.
