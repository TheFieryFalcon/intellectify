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
  - term: mean line
    definition: The horizontal line halfway between the maximum and minimum of a sine or cosine graph.
---
## Key ideas

**Angles on the unit circle.** Draw the circle of radius 1 centered at the origin. Start at the point $(1, 0)$ and turn anticlockwise through an angle $\theta$ (in radians; a negative angle turns clockwise). Call the point you reach $P$. Then:
- $\cos\theta$ is the $x$-coordinate of $P$,
- $\sin\theta$ is the $y$-coordinate of $P$ (its height),
- $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$ is the gradient of the line from the origin to $P$.

For example, turning through $\dfrac{\pi}{6}$ reaches $\left(\dfrac{\sqrt{3}}{2}, \dfrac{1}{2}\right)$, so $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ and $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$.

**Why an equation has more than one solution.** Solving $\sin x = \dfrac{1}{2}$ means finding every angle whose point is at height $\dfrac{1}{2}$. The horizontal line at that height crosses the circle twice: at the angle $\dfrac{\pi}{6}$, and at its mirror image across the $y$-axis, the angle $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.

```diagram
view: [-1.6, 1.6, -1.25, 1.35]
width: 260
points: { O: [0, 0], P: [0.866, 0.5], Q: [-0.866, 0.5] }
alt: "Unit circle: the line at height 1/2 meets the circle at the angles pi/6 and 5pi/6, mirror images across the y-axis"
draw:
  - { type: line, x: 0, color: muted }
  - { type: line, y: 0, color: muted }
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: line, y: 0.5, dashed: true, color: accent }
  - { type: segment, from: O, to: P }
  - { type: segment, from: O, to: Q }
  - { type: point, at: P, label: '\tfrac{\pi}{6}', pos: ne }
  - { type: point, at: Q, label: '\tfrac{5\pi}{6}', pos: nw }
  - { type: text, at: [1.32, 0.34], text: 'y = \tfrac{1}{2}', pos: c }
```

Turning a further full turn, $2\pi$, brings you back to the same two points. So $\dfrac{\pi}{6} + 2\pi$, $\dfrac{5\pi}{6} + 2\pi$, $\dfrac{\pi}{6} - 2\pi$ and so on are solutions too: there are infinitely many, two in every turn.

**The second solution in each turn** always comes from a mirror image. Let $\alpha$ be the first solution: an exact value you know, or the calculator's $\sin^{-1}$, $\cos^{-1}$ or $\tan^{-1}$ value.

| Equation | What is fixed | The two points | Solutions in one turn |
|---|---|---|---|
| $\sin x = k$ | the height | mirror images across the $y$-axis | $\alpha$ and $\pi - \alpha$ |
| $\cos x = k$ | the $x$-coordinate | mirror images across the $x$-axis | $\alpha$ and $-\alpha$ |
| $\tan x = k$ | the gradient of the line through $O$ | opposite ends of a diameter | $\alpha$ and $\alpha + \pi$ |

Because the two tan points are half a turn apart, tan repeats every $\pi$, not every $2\pi$. Heights and $x$-coordinates on the unit circle lie between $-1$ and $1$, so $\sin x = k$ and $\cos x = k$ have no solutions when $k > 1$ or $k < -1$.

**The general solution.** Adding any whole number of periods to these gives a formula for every solution at once, the **general solution**. Here $n$ stands for any integer ($0, \pm 1, \pm 2, \dots$):
- $\sin x = k$: $x = \alpha + 2n\pi$ or $x = \pi - \alpha + 2n\pi$
- $\cos x = k$: $x = \pm\alpha + 2n\pi$
- $\tan x = k$: $x = \alpha + n\pi$


For example, $\sin x = \dfrac{1}{2}$ has general solution $x = \dfrac{\pi}{6} + 2n\pi$ or $x = \dfrac{5\pi}{6} + 2n\pi$.

**Equations with a transformed angle.** In $\sin 2x = \dfrac{1}{2}$, the angle inside the sine is $2x$, not $x$. Give it a name, $u = 2x$, and solve for $u$ first.

If $x$ runs from $0$ to $2\pi$, then $u = 2x$ runs from $0$ to $4\pi$: two full turns, so there are twice as many solutions. In the first turn $u = \dfrac{\pi}{6}$ or $\dfrac{5\pi}{6}$, and in the second turn $u = \dfrac{13\pi}{6}$ or $\dfrac{17\pi}{6}$ (add $2\pi$). Halving each gives $x = \dfrac{\pi}{12}, \dfrac{5\pi}{12}, \dfrac{13\pi}{12}, \dfrac{17\pi}{12}$.

The same steps work for any $f(a(x - b)) = c$, where $f$ is sin, cos or tan and $a > 0$. Put $u = a(x - b)$. When $x$ runs from $p$ to $q$, $u$ runs from $a(p - b)$ to $a(q - b)$. Solve $f(u) = c$ for every $u$ in that range, then convert back with $x = \dfrac{u}{a} + b$.

**Transformed graphs.** The graph of $y = A\sin(a(x - b)) + c$ is the graph of $y = \sin x$ changed in four ways, one for each letter ($a > 0$):
- **$a$ dilates it horizontally, by factor $\dfrac{1}{a}$.** The angle $a(x - b)$ goes through a full turn, $2\pi$, when $x$ grows by $\dfrac{2\pi}{a}$. So the **period**, the length of one full cycle, is $\dfrac{2\pi}{a}$ (for tan, $\dfrac{\pi}{a}$).
- **$b$ moves it right by $b$.** At $x = b$ the angle is 0, so the graph does at $x = b$ what $y = \sin x$ does at $x = 0$: it starts a cycle there.
- **$A$ dilates it vertically, by factor $|A|$.** The sine part now runs from $-|A|$ to $|A|$, so the **amplitude**, half the distance from the lowest to the highest point, is $|A|$. A negative $A$ also reflects the graph in the $x$-axis.
- **$c$ lifts everything by $c$.** The **mean line**, the horizontal line halfway between the highest and lowest points, is $y = c$. The maximum is $c + |A|$ and the minimum is $c - |A|$.

The same holds for $y = A\cos(a(x - b)) + c$, except that a cosine cycle starts at its maximum rather than on the mean line. For $y = A\tan(a(x - b)) + c$, the vertical asymptotes are where the angle is $\dfrac{\pi}{2} + n\pi$, that is where $a(x - b) = \dfrac{\pi}{2} + n\pi$.

For example, $y = 2\sin\left(2\left(x - \dfrac{\pi}{6}\right)\right) + 1$ has period $\dfrac{2\pi}{2} = \pi$, amplitude 2 and mean line $y = 1$. It starts a cycle on the mean line at $x = \dfrac{\pi}{6}$, reaches its maximum, 3, a quarter period later at $x = \dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$, and its minimum, $-1$, three quarters of a period after the start.

```diagram
view: [-0.5, 6.8, -1.6, 3.6]
width: 300
axes: { ticks: ['pi/2', 1] }
alt: "y = 2 sin(2(x - pi/6)) + 1: mean line y = 1, amplitude 2, period pi, starting a cycle at x = pi/6"
draw:
  - { type: function, fn: '2sin(2(x - pi/6)) + 1', domain: [0, 6.6] }
  - { type: line, y: 1, dashed: true, color: muted }```

## Method

To solve an equation:
1. Rearrange so the trig function is on its own: $f(u) = k$, where $u$ is the angle inside.
2. If $u$ isn't just $x$, write down the interval $u$ runs over.
3. Find the first solution $\alpha$, then the second one in the same turn from the table above.
4. Add or subtract whole periods ($2\pi$ for sin and cos, $\pi$ for tan) to list every $u$ in its interval.
5. Convert each $u$ back to $x$.

To sketch a transformed graph: draw the mean line, mark the maximum and minimum heights $c \pm |A|$, start a cycle at $x = b$, and mark every quarter period.

## Worked examples

### Example 1
Solve $2\cos x + \sqrt{3} = 0$ for $0 \le x \le 2\pi$.

1. Get the cosine on its own: $\cos x = -\dfrac{\sqrt{3}}{2}$.
2. Ignore the sign for a moment to find the reference angle: $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$, so the reference angle is $\dfrac{\pi}{6}$.
3. Cosine is the $x$-coordinate, which is negative on the left half of the circle: the second and third quadrants. The angles there with reference angle $\dfrac{\pi}{6}$ are $\pi - \dfrac{\pi}{6}$ and $\pi + \dfrac{\pi}{6}$.
4. So $x = \dfrac{5\pi}{6}$ or $x = \dfrac{7\pi}{6}$. Both lie between $0$ and $2\pi$, and one more turn would take either past $2\pi$.

### Example 2
Solve $\sin\left(2\left(x - \dfrac{\pi}{6}\right)\right) = \dfrac{1}{2}$ for $0 \le x \le \pi$.

1. Name the angle: $u = 2\left(x - \dfrac{\pi}{6}\right)$.
2. Find its interval. At $x = 0$, $u = 2\left(-\dfrac{\pi}{6}\right) = -\dfrac{\pi}{3}$. At $x = \pi$, $u = 2 \cdot \dfrac{5\pi}{6} = \dfrac{5\pi}{3}$. So $u$ runs from $-\dfrac{\pi}{3}$ to $\dfrac{5\pi}{3}$, exactly one turn.
3. Solve $\sin u = \dfrac{1}{2}$: $u = \dfrac{\pi}{6}$ or $u = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$. Both are inside the interval. Adding $2\pi$ to either goes past $\dfrac{5\pi}{3}$, and subtracting $2\pi$ goes below $-\dfrac{\pi}{3}$, so these are the only two.
4. Convert back with $x = \dfrac{u}{2} + \dfrac{\pi}{6}$: $u = \dfrac{\pi}{6}$ gives $x = \dfrac{\pi}{12} + \dfrac{\pi}{6} = \dfrac{\pi}{4}$, and $u = \dfrac{5\pi}{6}$ gives $x = \dfrac{5\pi}{12} + \dfrac{\pi}{6} = \dfrac{7\pi}{12}$.

### Example 3
Find the general solution of $\tan 3x = -1$.

1. Name the angle $u = 3x$ and solve $\tan u = -1$. Since $\tan\dfrac{\pi}{4} = 1$ and tan is negative in the fourth quadrant, one solution is $u = -\dfrac{\pi}{4}$.
2. Tan repeats every $\pi$, so every solution is $u = -\dfrac{\pi}{4} + n\pi$, with $n$ an integer.
3. Now $x = \dfrac{u}{3}$. Divide every term by 3, including $n\pi$: $x = -\dfrac{\pi}{12} + \dfrac{n\pi}{3}$.
4. Check with $n = 1$: $x = -\dfrac{\pi}{12} + \dfrac{4\pi}{12} = \dfrac{\pi}{4}$, and $\tan\dfrac{3\pi}{4} = -1$. ✓

## Watch out
- Find the interval for $u$ before solving, or you will miss solutions in the extra turns.
- Tan repeats every $\pi$, not $2\pi$.
- When converting back, divide the whole general solution by $a$, including the $2n\pi$ or $n\pi$.
