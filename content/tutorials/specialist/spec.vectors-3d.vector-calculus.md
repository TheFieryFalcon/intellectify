---
skill: spec.vectors-3d.vector-calculus
status: draft
terms:
  - term: ellipse
    definition: A circle dilated by different factors horizontally and vertically, with equation (x − h)²/a² + (y − k)²/b² = 1.
  - term: hyperbola
    definition: A curve with equation x²/a² − y²/b² = 1 (or a shift of it). It has two branches, which approach the asymptotes y = ±(b/a)x.
  - term: velocity
    definition: The rate of change of position, the derivative of the position vector. Its length is the speed and its direction is the direction of motion.
  - term: acceleration
    definition: The rate of change of velocity, the second derivative of the position vector.
---
## Key ideas

In [lines and curves](/specialist/learn/spec.vectors-3d.lines-curves) a parameter traced out a curve. Now the parameter is time $t$, and we use calculus on the position vector
$$\mathbf{r}(t) = x(t)\,\mathbf{i} + y(t)\,\mathbf{j} + z(t)\,\mathbf{k}.$$
As $t$ runs, the tip of $\mathbf{r}(t)$ traces the particle's path.

**Cartesian equations with sine and cosine.** To eliminate $t$, isolate $\cos t$ and $\sin t$ and use $\cos^2 t + \sin^2 t = 1$. For $x = 3\cos t$, $y = 2\sin t$:
$$\frac{x^2}{9} + \frac{y^2}{4} = \cos^2 t + \sin^2 t = 1.$$
This is an **ellipse**: center $O$, crossing the $x$-axis at $\pm 3$ and the $y$-axis at $\pm 2$. In general $x = h + a\cos t$, $y = k + b\sin t$ gives the ellipse with center $(h, k)$:
$$\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1.$$
When $a = b$ it is a circle.

**Hyperbolas.** With $x = a\sec t$ and $y = b\tan t$, use $1 + \tan^2 t = \sec^2 t$ from the [trigonometric identities](/specialist/learn/spec.trigonometry.identities):
$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = \sec^2 t - \tan^2 t = 1.$$
This **hyperbola** has two branches, $x \ge a$ and $x \le -a$ (since $|\sec t| \ge 1$). For large $|x|$ the $1$ hardly matters, so the curve hugs the asymptotes $y = \pm\dfrac{b}{a}x$.

```diagram
view: [-5, 5, -3, 3]
width: 280
axes: { ticks: 1 }
alt: "The hyperbola x²/4 − y² = 1 with branches through (2, 0) and (−2, 0), between the dashed asymptotes y = x/2 and y = −x/2"
draw:
  - { type: line, slope: 0.5, intercept: 0, dashed: true, color: muted }
  - { type: line, slope: -0.5, intercept: 0, dashed: true, color: muted }
  - { type: parametric, x: '2/cos(t)', y: 'tan(t)', t: [-1.3, 1.3] }
  - { type: parametric, x: '2/cos(t)', y: 'tan(t)', t: [1.84, 4.44] }
  - { type: point, at: [2, 0] }
  - { type: point, at: [-2, 0] }
```

**Only part of a curve?** Check which values $x$ and $y$ can take. For $x = \cos^2 t$, $y = \sin^2 t$ the Cartesian equation is $x + y = 1$, but $x = \cos^2 t$ is never negative or more than 1, so $0 \le x \le 1$, so the path is only the segment from $(1, 0)$ to $(0, 1)$.

**Differentiating.** Differentiate each component:
$$\dot{\mathbf{r}}(t) = x'(t)\,\mathbf{i} + y'(t)\,\mathbf{j} + z'(t)\,\mathbf{k}.$$
This is the **velocity**. It points along the tangent to the path, in the direction of motion, and its length $|\dot{\mathbf{r}}(t)|$ is the speed. Differentiating again gives the **acceleration** $\ddot{\mathbf{r}}(t)$. The usual rules (chain, product, quotient) work in each component.

For the ellipse above, $\dot{\mathbf{r}}(t) = -3\sin t\,\mathbf{i} + 2\cos t\,\mathbf{j}$. At $t = \tfrac{\pi}{4}$ the particle is at $\left(\tfrac{3}{\sqrt{2}}, \tfrac{2}{\sqrt{2}}\right)$ with velocity $-\tfrac{3}{\sqrt{2}}\mathbf{i} + \tfrac{2}{\sqrt{2}}\mathbf{j}$: the $x$-component is negative and the $y$-component positive, so it is moving up and to the left, counterclockwise.

```diagram
view: [-4, 4, -3, 3]
width: 280
axes: { ticks: 1 }
alt: "The ellipse x = 3 cos t, y = 2 sin t, with the velocity vector at t = π/4 drawn as a tangent arrow pointing up and to the left"
draw:
  - { type: parametric, x: '3cos(t)', y: '2sin(t)', t: [0, 6.2832] }
  - { type: vector, from: [2.121, 1.414], to: [0.849, 2.263], label: '\dot{\mathbf{r}}', side: right }
  - { type: point, at: [2.121, 1.414], label: 't = \tfrac{\pi}{4}', pos: ne }
```

**Integrating.** Integrate each component, with a constant vector $\mathbf{c}$:
$$\begin{aligned}\int \mathbf{v}(t)\,dt = {} & \left(\int v_1\,dt\right)\mathbf{i} + \left(\int v_2\,dt\right)\mathbf{j} \\ & + \left(\int v_3\,dt\right)\mathbf{k} + \mathbf{c}.\end{aligned}$$
A known position (often at $t = 0$) fixes $\mathbf{c}$.

## Method

1. Path: eliminate $t$, using $\cos^2 t + \sin^2 t = 1$ or $1 + \tan^2 t = \sec^2 t$ for trig components. State any restriction on $x$ or $y$.
2. Velocity and acceleration: differentiate each component.
3. Speed: $|\dot{\mathbf{r}}(t)|$. Direction of motion: $\dot{\mathbf{r}}(t)$.
4. From velocity to position: integrate each component, then use the starting point for $\mathbf{c}$.

## Worked examples

### Example 1
Find the Cartesian equation of the path $x = 1 + 2\cos t$, $y = 3\sin t - 1$.

1. $\cos t = \dfrac{x - 1}{2}$ and $\sin t = \dfrac{y + 1}{3}$.
2. Squaring and adding: $\dfrac{(x - 1)^2}{4} + \dfrac{(y + 1)^2}{9} = 1$.
3. An ellipse with center $(1, -1)$, reaching 2 either side horizontally and 3 vertically.

### Example 2
A particle has velocity $\mathbf{v}(t) = 2t\,\mathbf{i} + \cos t\,\mathbf{j} + e^{-t}\,\mathbf{k}$ and starts at $(1, 0, 0)$. Find $\mathbf{r}(t)$.

1. Integrate: $\mathbf{r}(t) = t^2\,\mathbf{i} + \sin t\,\mathbf{j} - e^{-t}\,\mathbf{k} + \mathbf{c}$.
2. At $t = 0$: $-\mathbf{k} + \mathbf{c} = \mathbf{i}$, so $\mathbf{c} = \mathbf{i} + \mathbf{k}$.
3. $\mathbf{r}(t) = (t^2 + 1)\,\mathbf{i} + \sin t\,\mathbf{j} + (1 - e^{-t})\,\mathbf{k}$.

## Watch out
- The constant of integration is a vector: one constant per component.
- Speed is the length of the velocity, not the sum of its components.
- A Cartesian equation can describe more than the path: check the range of $x$ and $y$.
