---
skill: spec.trigonometry.equations-graphs
status: draft
terms:
  - term: general solution
    definition: A formula that lists every solution of an equation, using an integer n (n = 0, ±1, ±2, …).
  - term: amplitude
    definition: Half the distance between the maximum and minimum values of a periodic graph.
  - term: period
    definition: The length of one full cycle; the graph repeats every period.
  - term: midline
    definition: The horizontal line halfway between the maximum and minimum of a sine or cosine graph.
---
## Key ideas

**The unit circle.** For the point at angle $\theta$ (radians, measured counterclockwise from the positive $x$-axis) on the circle of radius 1, $\cos\theta$ is its $x$-coordinate, $\sin\theta$ its $y$-coordinate, and $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$. Reflecting the point in the axes gives the symmetries used to find every solution:
$$\sin(\pi - \theta) = \sin\theta, \qquad \cos(-\theta) = \cos\theta, \qquad \tan(\pi + \theta) = \tan\theta.$$

**Basic equations.** Let $\alpha$ be the calculator (inverse) value. One full turn changes nothing, so adding $2\pi$ (or $\pi$ for tan) gives every other solution. The **general solution**, with $n$ any integer:

| Equation | Solutions in one cycle | General solution |
|---|---|---|
| $\sin x = k$, $-1 \le k \le 1$ | $\alpha$ and $\pi - \alpha$ | $x = \alpha + 2n\pi$ or $x = \pi - \alpha + 2n\pi$ |
| $\cos x = k$, $-1 \le k \le 1$ | $\alpha$ and $-\alpha$ | $x = \pm\alpha + 2n\pi$ |
| $\tan x = k$, any $k$ | $\alpha$ | $x = \alpha + n\pi$ |

If $|k| > 1$, $\sin x = k$ and $\cos x = k$ have no solutions.

**Transformed angles.** To solve $f(a(x - b)) = c$, where $f$ is sin, cos or tan, put $u = a(x - b)$. Solve $f(u) = c$, then convert back with $x = \dfrac{u}{a} + b$. If $x$ lies in an interval, first find the interval for $u$: for $a > 0$, $x$ from $p$ to $q$ gives $u$ from $a(p - b)$ to $a(q - b)$. Multiplying by $a$ stretches the interval, so there are about $a$ times as many solutions.

**Transformed graphs.** For $y = A\sin(a(x - b)) + c$ or $y = A\cos(a(x - b)) + c$, with $a > 0$:

| Feature | Value | Why |
|---|---|---|
| **Amplitude** | $\lvert A\rvert$ | sin and cos run from $-1$ to $1$, so $A$ scales that |
| **Period** | $\dfrac{2\pi}{a}$ (tan: $\dfrac{\pi}{a}$) | the angle $a(x - b)$ grows by $2\pi$ when $x$ grows by $\dfrac{2\pi}{a}$ |
| Horizontal shift | right by $b$ | the graph does at $x = b$ what $y = \sin x$ does at $0$ |
| **Midline** | $y = c$ | every height is raised by $c$ |

A negative $A$ also reflects the graph in its midline. For $y = A\tan(a(x - b)) + c$, the vertical asymptotes are where $a(x - b) = \dfrac{\pi}{2} + n\pi$.

```diagram
view: [-0.5, 6.8, -1.6, 3.6]
width: 300
axes: { ticks: ['pi/2', 1] }
alt: "y = 2 sin(2(x - pi/6)) + 1: midline y = 1, amplitude 2, period pi, starting a cycle at x = pi/6"
draw:
  - { type: function, fn: '2sin(2(x - pi/6)) + 1', domain: [0, 6.6], label: 'y = 2\sin\left(2\left(x - \tfrac{\pi}{6}\right)\right) + 1', labelAt: 4.4 }
  - { type: line, y: 1, dashed: true, color: muted }
```

## Method

1. Rearrange to $f(u) = c$ with $u = a(x - b)$, and find the interval for $u$.
2. Find the first value $\alpha$, use the symmetry for the other solution in the cycle, then add or subtract periods until you leave the interval.
3. Convert each $u$ back to $x$.
4. To sketch, draw the midline, mark the maximum and minimum heights $c \pm A$, start a cycle at $x = b$, and mark every quarter period.

## Worked examples

### Example 1
Solve $2\cos x + \sqrt{3} = 0$ for $0 \le x \le 2\pi$.

1. Rearrange: $\cos x = -\dfrac{\sqrt{3}}{2}$.
2. The base angle (for $+\dfrac{\sqrt{3}}{2}$) is $\dfrac{\pi}{6}$. Cosine is negative in the second and third quadrants.
3. So $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ or $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$.

### Example 2
Solve $\sin\left(2\left(x - \dfrac{\pi}{6}\right)\right) = \dfrac{1}{2}$ for $0 \le x \le \pi$.

1. Let $u = 2\left(x - \dfrac{\pi}{6}\right)$. As $x$ runs from $0$ to $\pi$, $u$ runs from $-\dfrac{\pi}{3}$ to $\dfrac{5\pi}{3}$.
2. $\sin u = \dfrac{1}{2}$ gives $u = \dfrac{\pi}{6}$ or $u = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$. Adding $2\pi$ to either leaves the interval, and subtracting $2\pi$ does too.
3. $x = \dfrac{u}{2} + \dfrac{\pi}{6}$, so $x = \dfrac{\pi}{4}$ or $x = \dfrac{7\pi}{12}$.

### Example 3
Find the general solution of $\tan 3x = -1$.

1. $\tan u = -1$ gives $u = -\dfrac{\pi}{4} + n\pi$.
2. Divide everything by 3, including $n\pi$: $x = -\dfrac{\pi}{12} + \dfrac{n\pi}{3}$, $n$ an integer.

## Watch out
- Change the interval to one for $u$ before solving, or you will lose solutions.
- tan repeats every $\pi$, not $2\pi$.
- When converting back, divide the whole general solution by $a$, including the $2n\pi$ or $n\pi$.
