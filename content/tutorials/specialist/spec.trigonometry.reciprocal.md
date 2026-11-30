---
skill: spec.trigonometry.reciprocal
status: draft
terms:
  - term: reciprocal trig function
    definition: One of sec x = 1/cos x, cosec x = 1/sin x and cot x = cos x / sin x.
  - term: asymptote
    definition: A line that a graph gets closer and closer to without reaching it.
---
## Key ideas

**Definitions.** The three **reciprocal trig functions** are
$$\sec x = \frac{1}{\cos x}, \qquad \operatorname{cosec} x = \frac{1}{\sin x}, \qquad \cot x = \frac{\cos x}{\sin x} = \frac{1}{\tan x}.$$
Each is undefined where its denominator is 0: $\sec x$ where $\cos x = 0$ ($x = \dfrac{\pi}{2} + n\pi$), and $\operatorname{cosec} x$ and $\cot x$ where $\sin x = 0$ ($x = n\pi$). Each has the same sign as the function it is the reciprocal of, so the quadrant rules for sin, cos and tan still apply. Note that $\cot x = 0$ where $\cos x = 0$.

**Exact values** come from taking reciprocals:

| $x$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ |
|---|---|---|---|
| $\sec x$ | $\dfrac{2}{\sqrt{3}}$ | $\sqrt{2}$ | $2$ |
| $\operatorname{cosec} x$ | $2$ | $\sqrt{2}$ | $\dfrac{2}{\sqrt{3}}$ |
| $\cot x$ | $\sqrt{3}$ | $1$ | $\dfrac{1}{\sqrt{3}}$ |

**Graphs.** Take the reciprocal of each height of the matching graph:
- where $\cos x = \pm 1$, $\sec x = \pm 1$ too, giving turning points;
- as $\cos x$ shrinks toward 0, $\sec x$ grows without bound, so each zero of $\cos x$ becomes a vertical **asymptote** of $\sec x$;
- $\sec x$ is never between $-1$ and $1$.

```diagram
view: [-4.2, 4.2, -3.4, 3.4]
width: 300
axes: { ticks: ['pi/2', 1] }
alt: "y = sec x with branches opening up from (0, 1) and down from (pi, -1), asymptotes at x = plus or minus pi/2, and y = cos x dashed"
draw:
  - { type: function, fn: 'cos(x)', dashed: true, color: muted }
  - { type: function, fn: '1/cos(x)', label: 'y = \sec x', labelAt: 0.9 }
  - { type: line, x: 'pi/2', dashed: true, color: muted }
  - { type: line, x: '-pi/2', dashed: true, color: muted }
```

| | $y = \sec x$ | $y = \operatorname{cosec} x$ | $y = \cot x$ |
|---|---|---|---|
| Period | $2\pi$ | $2\pi$ | $\pi$ |
| Asymptotes | $x = \dfrac{\pi}{2} + n\pi$ | $x = n\pi$ | $x = n\pi$ |
| Range | $y \le -1$ or $y \ge 1$ | $y \le -1$ or $y \ge 1$ | all real $y$ |
| Turning points | $(2n\pi, 1)$, $((2n + 1)\pi, -1)$ | $\left(\dfrac{\pi}{2} + 2n\pi, 1\right)$, $\left(\dfrac{3\pi}{2} + 2n\pi, -1\right)$ | none |

**Transformations** work exactly as for sin, cos and tan (trig graphs). For $y = A\sec(a(x - b)) + c$ with $a > 0$ and $A > 0$: the period is $\dfrac{2\pi}{a}$, the asymptotes are where $a(x - b) = \dfrac{\pi}{2} + n\pi$, the turning points are at heights $c + A$ (minimums) and $c - A$ (maximums), and the range is $y \le c - A$ or $y \ge c + A$.

## Method

1. **Evaluate:** find sin, cos or tan of the angle, then take the reciprocal.
2. **Solve:** turn the equation around: $\sec x = k$ becomes $\cos x = \dfrac{1}{k}$, and so on. Then solve as usual.
3. **Sketch a transformed graph:** lightly sketch the matching transformed cos or sin graph. Its zeros give the asymptotes, and its maximums and minimums give the turning points.

## Worked examples

### Example 1
Find the exact values of $\sec\dfrac{5\pi}{6}$ and $\cot\dfrac{4\pi}{3}$.

1. $\cos\dfrac{5\pi}{6} = -\dfrac{\sqrt{3}}{2}$, so $\sec\dfrac{5\pi}{6} = -\dfrac{2}{\sqrt{3}} = -\dfrac{2\sqrt{3}}{3}$.
2. $\tan\dfrac{4\pi}{3} = \tan\dfrac{\pi}{3} = \sqrt{3}$ (third quadrant, positive), so $\cot\dfrac{4\pi}{3} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$.

### Example 2
Solve $\operatorname{cosec} x = -2$ for $0 \le x \le 2\pi$.

1. $\sin x = -\dfrac{1}{2}$. The base angle is $\dfrac{\pi}{6}$, and sine is negative in the third and fourth quadrants.
2. $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$ or $x = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.

### Example 3
For $y = 2\sec\left(x - \dfrac{\pi}{4}\right) + 1$, $0 \le x \le 2\pi$, find the asymptotes, the turning points and the range.

1. Asymptotes where $x - \dfrac{\pi}{4} = \dfrac{\pi}{2} + n\pi$: $x = \dfrac{3\pi}{4}$ and $x = \dfrac{7\pi}{4}$.
2. Turning points where $\cos\left(x - \dfrac{\pi}{4}\right) = \pm 1$: a minimum at $\left(\dfrac{\pi}{4}, 3\right)$ and a maximum at $\left(\dfrac{5\pi}{4}, -1\right)$.
3. Range: $y \le -1$ or $y \ge 3$.

## Watch out
- $\sec x$ is $\dfrac{1}{\cos x}$, not $\cos^{-1} x$ (the inverse, which gives an angle).
- cosec goes with sin, and sec goes with cos.
- A turning point that points up on $\sec x$ is a minimum, because the branch opens upward.
