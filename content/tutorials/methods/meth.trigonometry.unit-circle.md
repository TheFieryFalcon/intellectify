---
skill: meth.trigonometry.unit-circle
status: draft
terms:
  - term: unit circle
    definition: The circle with center (0, 0) and radius 1.
  - term: quadrant
    definition: One of the four parts of the plane made by the axes, numbered 1 to 4 counterclockwise from the top right.
  - term: periodic function
    definition: A function whose values repeat at regular intervals of its input.
  - term: complementary angles
    definition: Two angles that add to 90°, or π/2 radians.
---
## Key ideas

**From triangles to a circle.** In a right-angled triangle, an angle must be less than $90°$. To give sine and cosine a meaning for every angle, use the **unit circle**: center $(0, 0)$, radius 1.

Start at $(1, 0)$ and turn counterclockwise through an angle $\theta$. This takes you to a point $P$. For an acute angle, the right-angled triangle under $P$ has hypotenuse 1, so its horizontal side is $\cos\theta$ and its vertical side is $\sin\theta$. That gives the coordinates of $P$. We use the same idea for every angle:

$$P = (\cos\theta, \sin\theta).$$

So $\cos\theta$ is the $x$-coordinate and $\sin\theta$ is the height. A negative angle means a clockwise turn.

```diagram
view: [-1.45, 1.55, -1.35, 1.35]
width: 300
axes: { x: x, y: y }
alt: "The unit circle with a point P at an angle theta. The horizontal distance to P is cos theta and its height is sin theta"
points: { O: [0, 0], P: [0.766, 0.643], F: [0.766, 0], A: [1, 0] }
draw:
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: segment, from: O, to: P, label: '1' }
  - { type: segment, from: P, to: F, dashed: true, label: '\sin\theta' }
  - { type: segment, from: O, to: F, color: accent, label: '\cos\theta', side: right }
  - { type: angle, at: O, from: A, to: P, label: '\theta', radius: 16 }
  - { type: point, at: P, label: 'P(\cos\theta, \sin\theta)', pos: ne }
```

The tangent is the gradient of the line $OP$:

$$\tan\theta = \frac{\sin\theta}{\cos\theta}.$$

It isn't defined when $\cos\theta = 0$, at $90°$, $270°$ and so on, because $OP$ is then vertical.

**A link between sine and cosine.** $P$ is on the circle $x^2 + y^2 = 1$, so for every angle

$$\cos^2\theta + \sin^2\theta = 1.$$

Here $\sin^2\theta$ means $(\sin\theta)^2$. If you know one of the two, this gives the size of the other. The position of $P$ gives the sign.

**Signs in the four quadrants.** The axes cut the plane into four parts called **quadrants**.

| Quadrant | Angles | $\cos\theta$ | $\sin\theta$ | $\tan\theta$ |
|---|---|---|---|---|
| 1 | $0$ to $\frac{\pi}{2}$ | + | + | + |
| 2 | $\frac{\pi}{2}$ to $\pi$ | − | + | − |
| 3 | $\pi$ to $\frac{3\pi}{2}$ | − | − | + |
| 4 | $\frac{3\pi}{2}$ to $2\pi$ | + | − | − |

**Exact values.** Two triangles give the exact values for the most common angles.

- Cut a square with sides of 1 along its diagonal. The triangle has angles of $45°$ and a hypotenuse of $\sqrt{2}$.
- Cut an equilateral triangle with sides of 2 in half. The triangle has angles of $30°$ and $60°$, and sides of 1, $\sqrt{3}$ and 2.

Read the ratios from these triangles:

| $\theta$ | $0$ | $\frac{\pi}{6} = 30°$ | $\frac{\pi}{4} = 45°$ | $\frac{\pi}{3} = 60°$ | $\frac{\pi}{2} = 90°$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | not defined |

**Angles in every quadrant.** Take an acute angle $\theta$ and its point $P(x, y)$. Reflecting $P$ in the axes gives three more points, at the angles $\pi - \theta$, $\pi + \theta$ and $2\pi - \theta$. Their coordinates have the same sizes and different signs.

```diagram
view: [-1.75, 1.75, -1.3, 1.3]
width: 340
axes: { x: x, y: y }
alt: "Four points on the unit circle, one in each quadrant, at the corners of a rectangle: theta, pi minus theta, pi plus theta and 2 pi minus theta"
points: { O: [0, 0], P: [0.82, 0.572], Q: [-0.82, 0.572], R: [-0.82, -0.572], S: [0.82, -0.572] }
draw:
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: polygon, points: [P, Q, R, S], dashed: true }
  - { type: segment, from: O, to: P }
  - { type: segment, from: O, to: Q }
  - { type: segment, from: O, to: R }
  - { type: segment, from: O, to: S }
  - { type: point, at: P, label: '\theta', pos: ne }
  - { type: point, at: Q, label: '\pi - \theta', pos: nw }
  - { type: point, at: R, label: '\pi + \theta', pos: sw }
  - { type: point, at: S, label: '2\pi - \theta', pos: se }
```

- $\sin(\pi - \theta) = \sin\theta$ and $\cos(\pi - \theta) = -\cos\theta$
- $\sin(\pi + \theta) = -\sin\theta$ and $\cos(\pi + \theta) = -\cos\theta$
- $\sin(2\pi - \theta) = -\sin\theta$ and $\cos(2\pi - \theta) = \cos\theta$

The reflections work in the same way wherever $P$ is, so these are true for every angle. The angle $-\theta$ ends at the same point as $2\pi - \theta$, so $\sin(-\theta) = -\sin\theta$ and $\cos(-\theta) = \cos\theta$.

So to find a sine or cosine for any angle, you need only the acute angle that $OP$ makes with the $x$-axis, and the signs for the quadrant.

**Repeating.** A full turn, $2\pi$, brings $P$ back to the same place. So

$$\sin(\theta + 2\pi) = \sin\theta \qquad \text{and} \qquad \cos(\theta + 2\pi) = \cos\theta.$$

A function that repeats like this is a **periodic function**. For the tangent, half a turn is enough. It changes the sign of both coordinates, so their ratio stays the same: $\tan(\theta + \pi) = \tan\theta$.

**Quarter turns.** Turn $P(x, y)$ counterclockwise through $\dfrac{\pi}{2}$. What was the distance to the right becomes the height, and what was the height becomes the distance to the left. So $P$ goes to $(-y, x)$. Compare coordinates:

$$\sin\left(\theta + \frac{\pi}{2}\right) = \cos\theta, \qquad \cos\left(\theta + \frac{\pi}{2}\right) = -\sin\theta.$$

**Complementary angles** add to $\dfrac{\pi}{2}$. In a right-angled triangle the two acute angles are complementary, and the side opposite one is adjacent to the other. So

$$\sin\left(\frac{\pi}{2} - \theta\right) = \cos\theta, \qquad \cos\left(\frac{\pi}{2} - \theta\right) = \sin\theta.$$

These are true for every angle, not only acute ones. To see why, put $-\theta$ in place of $\theta$ in the two quarter-turn rules.

## Method

To find an exact value:

1. Add or take away full turns to get an angle from $0$ to $2\pi$.
2. Find the quadrant, and decide the sign.
3. Find the acute angle with the $x$-axis: how far the angle is from $\pi$ or $2\pi$.
4. Use the exact value for the acute angle, with the sign.

To find one ratio from another, use $\sin^2\theta + \cos^2\theta = 1$ for the size and the quadrant for the sign.

## Worked examples

### Example 1
Find the exact value of $\cos\dfrac{7\pi}{6}$.

1. $\dfrac{7\pi}{6}$ is a little more than $\pi$, so it is in the third quadrant, where cosine is negative.
2. The acute angle with the $x$-axis is $\dfrac{7\pi}{6} - \pi = \dfrac{\pi}{6}$.
3. So $\cos\dfrac{7\pi}{6} = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$.

### Example 2
$\cos\theta = \dfrac{7}{25}$ and $\theta$ is in the fourth quadrant. Find $\sin\theta$ and $\tan\theta$.

1. $\sin^2\theta = 1 - \left(\dfrac{7}{25}\right)^2 = \dfrac{576}{625}$.
2. Heights are negative in the fourth quadrant, so $\sin\theta = -\dfrac{24}{25}$.
3. $\tan\theta = \dfrac{\sin\theta}{\cos\theta} = -\dfrac{24}{7}$.

### Example 3
Find the exact value of $\tan\left(-\dfrac{10\pi}{3}\right)$.

1. Add two full turns, $4\pi = \dfrac{12\pi}{3}$: the angle is in the same place as $\dfrac{2\pi}{3}$.
2. This is in the second quadrant, where tangent is negative. The acute angle with the $x$-axis is $\pi - \dfrac{2\pi}{3} = \dfrac{\pi}{3}$.
3. So the value is $-\tan\dfrac{\pi}{3} = -\sqrt{3}$.

## Watch out
- Measure the acute angle from the $x$-axis, never from the $y$-axis.
- $\cos\theta$ is the first coordinate and $\sin\theta$ is the second.
- When you take a square root in $\sin^2\theta = 1 - \cos^2\theta$, choose the sign from the quadrant.
