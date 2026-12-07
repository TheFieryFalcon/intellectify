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

**Three new functions.** The **reciprocal trig functions** are one over cos, sin and tan:
$$\sec x = \frac{1}{\cos x}, \qquad \operatorname{cosec} x = \frac{1}{\sin x},$$
$$\cot x = \frac{1}{\tan x} = \frac{\cos x}{\sin x}.$$
Read them as "secant", "cosecant" and "cotangent". The pairing is easy to mix up: sec goes with cos and cosec goes with sin. One way to remember it is that each pair has exactly one "co".

**Where they are undefined.** You can't divide by 0, so each one is undefined where the function underneath it is 0.
- $\sec x$ is undefined where $\cos x = 0$, that is at $x = \dfrac{\pi}{2} + n\pi$ for any integer $n$.
- $\operatorname{cosec} x$ is undefined where $\sin x = 0$, at $x = n\pi$.
- $\cot x = \dfrac{\cos x}{\sin x}$ is undefined where $\sin x = 0$, also at $x = n\pi$. It equals 0 where $\cos x = 0$.

**Signs.** One over a positive number is positive and one over a negative number is negative. So $\sec x$ has the same sign as $\cos x$, $\operatorname{cosec} x$ the same sign as $\sin x$, and $\cot x$ the same sign as $\tan x$. The quadrant rules you already use for sin, cos and tan still apply.

**Exact values.** Find the sin, cos or tan value you know, then take its reciprocal. For example, $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, so $\sec\dfrac{\pi}{3} = 2$.

| $x$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ |
|---|---|---|---|
| $\sec x$ | $\dfrac{2}{\sqrt{3}}$ | $\sqrt{2}$ | $2$ |
| $\operatorname{cosec} x$ | $2$ | $\sqrt{2}$ | $\dfrac{2}{\sqrt{3}}$ |
| $\cot x$ | $\sqrt{3}$ | $1$ | $\dfrac{1}{\sqrt{3}}$ |

**Graphing by taking reciprocals.** To draw $y = \sec x$, start from $y = \cos x$ and replace each height by one over it. Three things happen.
- Where $\cos x = 1$, $\sec x = 1$ as well, and where $\cos x = -1$, $\sec x = -1$. These become the turning points of $\sec x$.
- As $\cos x$ gets closer to 0, one over it gets very large: $\dfrac{1}{0.1} = 10$, $\dfrac{1}{0.01} = 100$. So $\sec x$ shoots up (or down) without bound, and each zero of $\cos x$ becomes a vertical **asymptote** of $\sec x$.
- Since $\cos x$ is always between $-1$ and $1$, its reciprocal is never between $-1$ and $1$. There is a gap in the range.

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

In the picture, the dashed curve is $y = \cos x$. Each hump of the cosine graph becomes a U-shaped branch of $\sec x$ touching it at the top or bottom, and the branches are separated by the asymptotes.

The graph of $\operatorname{cosec} x$ is made the same way from $\sin x$, so it is the $\sec x$ graph shifted right by $\dfrac{\pi}{2}$. The graph of $\cot x$ comes from $\tan x$: where $\tan x = 0$, $\cot x$ has an asymptote, and where $\tan x$ has an asymptote, $\cot x = 0$.

| | $y = \sec x$ | $y = \operatorname{cosec} x$ | $y = \cot x$ |
|---|---|---|---|
| Period | $2\pi$ | $2\pi$ | $\pi$ |
| Asymptotes | $x = \dfrac{\pi}{2} + n\pi$ | $x = n\pi$ | $x = n\pi$ |
| Range | $y \le -1$ or $y \ge 1$ | $y \le -1$ or $y \ge 1$ | all real $y$ |
| Turning points | $(2n\pi, 1)$, $((2n + 1)\pi, -1)$ | $\left(\dfrac{\pi}{2} + 2n\pi, 1\right)$, $\left(\dfrac{3\pi}{2} + 2n\pi, -1\right)$ | none |

Notice that a branch opening upward has its lowest point at height 1. That point is a local **minimum** of $\sec x$, even though it comes from a maximum of $\cos x$.

**Transformed graphs.** The letters in $y = A\sec(a(x - b)) + c$ (with $a > 0$ and $A > 0$) do the same jobs as for sin and cos.
- The period is $\dfrac{2\pi}{a}$.
- The asymptotes are where the matching cosine is 0, that is where $a(x - b) = \dfrac{\pi}{2} + n\pi$.
- The upward branches bottom out at height $c + A$ and the downward branches top out at height $c - A$.
- So the range is $y \le c - A$ or $y \ge c + A$.

## Method

1. **Evaluate:** find sin, cos or tan of the angle, then take the reciprocal.
2. **Solve:** turn the equation into one about sin, cos or tan. For example $\sec x = k$ becomes $\cos x = \dfrac{1}{k}$. Then solve as usual.
3. **Sketch a transformed graph:** lightly sketch the matching transformed cos or sin graph first. Its zeros give the asymptotes, and its highest and lowest points give the turning points.

## Worked examples

### Example 1
Find the exact values of $\sec\dfrac{5\pi}{6}$ and $\cot\dfrac{4\pi}{3}$.

1. $\dfrac{5\pi}{6}$ is in the second quadrant, where cosine is negative, with reference angle $\dfrac{\pi}{6}$. So $\cos\dfrac{5\pi}{6} = -\dfrac{\sqrt{3}}{2}$.
2. Take the reciprocal: $\sec\dfrac{5\pi}{6} = -\dfrac{2}{\sqrt{3}} = -\dfrac{2\sqrt{3}}{3}$.
3. $\dfrac{4\pi}{3}$ is in the third quadrant, where tangent is positive, with reference angle $\dfrac{\pi}{3}$. So $\tan\dfrac{4\pi}{3} = \sqrt{3}$.
4. Take the reciprocal: $\cot\dfrac{4\pi}{3} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$.

### Example 2
Solve $\operatorname{cosec} x = -2$ for $0 \le x \le 2\pi$.

1. Take the reciprocal of both sides: $\sin x = -\dfrac{1}{2}$.
2. The reference angle is $\dfrac{\pi}{6}$, and sine is negative in the third and fourth quadrants.
3. Third quadrant: $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$. Fourth quadrant: $x = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.

### Example 3
For $y = 2\sec\left(x - \dfrac{\pi}{4}\right) + 1$, $0 \le x \le 2\pi$, find the asymptotes, the turning points and the range.

1. The matching graph is $y = 2\cos\left(x - \dfrac{\pi}{4}\right) + 1$. The asymptotes are where $\cos\left(x - \dfrac{\pi}{4}\right) = 0$, that is $x - \dfrac{\pi}{4} = \dfrac{\pi}{2} + n\pi$. In the interval this gives $x = \dfrac{3\pi}{4}$ and $x = \dfrac{7\pi}{4}$.
2. The turning points are where $\cos\left(x - \dfrac{\pi}{4}\right) = \pm 1$. At $x = \dfrac{\pi}{4}$ the cosine is 1, so $y = 2 + 1 = 3$: a minimum at $\left(\dfrac{\pi}{4}, 3\right)$. At $x = \dfrac{5\pi}{4}$ the cosine is $-1$, so $y = -2 + 1 = -1$: a maximum at $\left(\dfrac{5\pi}{4}, -1\right)$.
3. Range: $y \le -1$ or $y \ge 3$.

## Watch out
- $\sec x$ is $\dfrac{1}{\cos x}$, not $\cos^{-1} x$ (the inverse, which gives an angle).
- cosec goes with sin, and sec goes with cos.
- A turning point that points up on $\sec x$ is a minimum, because the branch opens upward.
