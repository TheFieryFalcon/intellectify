---
skill: spec.trigonometry.equations-graphs
status: draft
terms:
  - term: period
    definition: The length of one full cycle of a repeating graph. For y = sin(bx) and y = cos(bx) it is 2π/b, and for y = tan(bx) it is π/b.
  - term: amplitude
    definition: Half the distance from the least value to the greatest value of a sine or cosine graph. For y = a sin x it is |a|.
  - term: midline
    definition: The horizontal line halfway between the greatest and least values of a sine or cosine graph.
  - term: periodic function
    definition: A function whose graph repeats exactly after a fixed horizontal distance, its period.
---
## Key ideas

**Basic solutions.** On the unit circle, $\cos\theta$ is the $x$-coordinate and $\sin\theta$ the $y$-coordinate of the point at angle $\theta$. Equal $y$-values give two angles, mirror images in the $y$-axis, and equal $x$-values give two angles, mirror images in the $x$-axis. The exact values come from the $30^\circ$–$60^\circ$ and $45^\circ$ triangles:

| $\theta$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | undefined |

Let $\alpha$ be the acute angle with the same size of value (the reference angle).

- $\sin\theta = c$: $\theta = \alpha$ or $\pi - \alpha$ (for $c > 0$), or $\pi + \alpha$ or $2\pi - \alpha$ (for $c < 0$).
- $\cos\theta = c$: $\theta = \alpha$ or $2\pi - \alpha$ (for $c > 0$), or $\pi - \alpha$ or $\pi + \alpha$ (for $c < 0$).
- $\tan\theta = c$: one solution per half turn, $\theta = \alpha$ or $\pi + \alpha$ (for $c > 0$), or $\pi - \alpha$ or $2\pi - \alpha$ (for $c < 0$).

**All solutions.** Sine and cosine repeat every $2\pi$ and tangent every $\pi$, so add whole cycles, with $n$ an integer:
$$\sin\theta = \sin\alpha \iff \theta = \alpha + 2n\pi \text{ or } \theta = \pi - \alpha + 2n\pi,$$
$$\cos\theta = \cos\alpha \iff \theta = \pm\alpha + 2n\pi,\qquad \tan\theta = \tan\alpha \iff \theta = \alpha + n\pi.$$

**Transformed graphs.** The graph of $y = a\,f(b(x - h)) + k$ is the graph of $y = f(x)$ after:

- a stretch by factor $|a|$ away from the $x$-axis (reflected in the $x$-axis if $a < 0$);
- a stretch by factor $1/|b|$ along the $x$-axis (reflected in the $y$-axis if $b < 0$);
- a shift $h$ to the right and $k$ up.

For sine and cosine, the **amplitude** is $|a|$, the **period** is $2\pi/|b|$ and the **midline** is $y = k$. The greatest and least values are $k \pm |a|$. For tangent the period is $\pi/|b|$, and the vertical asymptotes shift with the graph.

```diagram
view: [-0.4, 6.7, -1.6, 4.4]
width: 300
axes: { ticks: [pi/2, 1] }
grid: true
alt: "Graph of y = 2 sin(2(x - pi/4)) + 1 with midline y = 1"
draw:
  - { type: line, y: 1, dashed: true, color: muted }
  - { type: function, fn: '2sin(2(x - pi/4)) + 1' }
```

This graph is $y = 2\sin\bigl(2(x - \tfrac{\pi}{4})\bigr) + 1$: amplitude 2, period $\pi$, midline $y = 1$, shifted $\tfrac{\pi}{4}$ right.

## Method

1. For an equation with an inside expression such as $\sin(2x - \tfrac{\pi}{3})$, treat the inside as one angle $\theta$.
2. Convert the interval for $x$ into the interval for $\theta$ (multiply and shift the end points). A wider interval for $\theta$ means more cycles and more solutions.
3. List every $\theta$ in that interval, then solve back for $x$.
4. To read an equation from a graph: amplitude is half the height, $k$ is the midline, $b$ comes from the period, and $h$ from where a cycle starts or peaks.

## Worked examples

### Example 1
Solve $2\sin x = -\sqrt{3}$ for $0 \le x \le 2\pi$.

1. Rearrange: $\sin x = -\dfrac{\sqrt3}{2}$. The reference angle is $\dfrac{\pi}{3}$.
2. Sine is negative in the third and fourth quadrants: $x = \pi + \dfrac{\pi}{3}$ or $x = 2\pi - \dfrac{\pi}{3}$.
3. So $x = \dfrac{4\pi}{3}$ or $x = \dfrac{5\pi}{3}$.

### Example 2
Solve $\tan\bigl(2x - \tfrac{\pi}{4}\bigr) = 1$ for $0 \le x \le \pi$.

1. Let $\theta = 2x - \tfrac{\pi}{4}$. Then $-\tfrac{\pi}{4} \le \theta \le \tfrac{7\pi}{4}$.
2. $\tan\theta = 1$ gives $\theta = \tfrac{\pi}{4} + n\pi$. In the interval: $\theta = \tfrac{\pi}{4}$ or $\tfrac{5\pi}{4}$.
3. Solve for $x$: $2x = \theta + \tfrac{\pi}{4}$, so $x = \dfrac{\theta}{2} + \dfrac{\pi}{8}$, giving $x = \dfrac{\pi}{4}$ or $x = \dfrac{3\pi}{4}$.

### Example 3
A graph has greatest value 5 at $x = \tfrac{\pi}{12}$, and its next least value $-1$ at $x = \tfrac{7\pi}{12}$. Find an equation.

1. Midline $k = \dfrac{5 + (-1)}{2} = 2$ and amplitude $a = \dfrac{5 - (-1)}{2} = 3$.
2. Greatest to least is half a period, so the period is $2\left(\tfrac{7\pi}{12} - \tfrac{\pi}{12}\right) = \pi$ and $b = \dfrac{2\pi}{\pi} = 2$.
3. A cosine graph peaks at its start, so shift it to $x = \tfrac{\pi}{12}$: $y = 3\cos\bigl(2(x - \tfrac{\pi}{12})\bigr) + 2$.

## Watch out
- Widen the interval before listing solutions: for $\sin 2x$ on $0 \le x \le 2\pi$, the angle $2x$ runs over $0$ to $4\pi$, so there are twice as many solutions.
- Find $\theta$ first, then undo the shift and the stretch. In $\sin(2x - \tfrac{\pi}{3})$, the shift is $\tfrac{\pi}{6}$, not $\tfrac{\pi}{3}$.
- Tangent has solutions every $\pi$, not every $2\pi$.
