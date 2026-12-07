---
skill: spec.trigonometry.harmonic-form
status: draft
terms:
  - term: auxiliary angle form
    definition: A sum a cos x + b sin x written as a single wave, R cos(x ± α) or R sin(x ± α), with R > 0. The angle α is the auxiliary angle.
---
## Key ideas

**The idea.** Add a cosine wave and a sine wave with the same period, such as $y = \sqrt{3}\cos x + \sin x$, and the result is again a single smooth wave with that period. It is just taller than either one and shifted sideways.

```diagram
view: [-0.5, 6.8, -2.4, 2.6]
width: 300
axes: { ticks: ['pi/2', 1] }
alt: "y = sqrt(3) cos x and y = sin x dashed, and their sum, a single wave of amplitude 2 with its maximum at x = pi/6"
draw:
  - { type: function, fn: 'sqrt(3)cos(x)', domain: [0, 6.6], dashed: true, color: muted }
  - { type: function, fn: 'sin(x)', domain: [0, 6.6], dashed: true, color: muted }
  - { type: function, fn: 'sqrt(3)cos(x) + sin(x)', domain: [0, 6.6] }
```

In the picture, the two dashed curves are $y = \sqrt{3}\cos x$ and $y = \sin x$. Their sum, the solid curve, has amplitude 2 and reaches its maximum at $x = \dfrac{\pi}{6}$. So it is the graph of $y = 2\cos\left(x - \dfrac{\pi}{6}\right)$.

Writing $a\cos x + b\sin x$ as one wave like this is called its **auxiliary angle form**, and $\alpha$ is the auxiliary angle. This is the auxiliary angle method. In that form you can read off the maximum and minimum, sketch the graph, and solve equations, none of which is easy with two separate terms.

**Finding $R$ and $\alpha$.** Suppose we want $a\cos x + b\sin x = R\cos(x - \alpha)$, with $R > 0$. Expand the right side with the compound angle formula:
$$R\cos(x - \alpha) = R\cos\alpha\cos x + R\sin\alpha\sin x.$$
For this to equal $a\cos x + b\sin x$ for every $x$, the numbers in front of $\cos x$ must match, and so must the numbers in front of $\sin x$:
$$R\cos\alpha = a, \qquad R\sin\alpha = b.$$
Now solve these two equations for $R$ and $\alpha$.
- **$R$:** square both and add. Since $\cos^2\alpha + \sin^2\alpha = 1$, the left sides add to $R^2$, so $R^2 = a^2 + b^2$ and $R = \sqrt{a^2 + b^2}$.
- **$\alpha$:** divide by $R$: $\cos\alpha = \dfrac{a}{R}$ and $\sin\alpha = \dfrac{b}{R}$. Dividing one by the other also gives $\tan\alpha = \dfrac{b}{a}$.

The signs of $\cos\alpha$ and $\sin\alpha$ tell you which quadrant $\alpha$ is in. $\tan\alpha$ alone can't, because it is positive in two quadrants.

**Choosing the form.** There are four targets. Each expands differently, so each suits a different pattern of signs. In every row, match so that $R\cos\alpha = a$ and $R\sin\alpha = b$ with $a$ and $b$ positive, and $\alpha$ comes out acute.

| Target | Expands to | Use for |
|---|---|---|
| $R\cos(x - \alpha)$ | $R\cos\alpha\cos x + R\sin\alpha\sin x$ | $a\cos x + b\sin x$ |
| $R\cos(x + \alpha)$ | $R\cos\alpha\cos x - R\sin\alpha\sin x$ | $a\cos x - b\sin x$ |
| $R\sin(x + \alpha)$ | $R\cos\alpha\sin x + R\sin\alpha\cos x$ | $a\sin x + b\cos x$ |
| $R\sin(x - \alpha)$ | $R\cos\alpha\sin x - R\sin\alpha\cos x$ | $a\sin x - b\cos x$ |

If a question names the form, use it, even if $\alpha$ then comes out in another quadrant.

**What the auxiliary angle form tells you.** Take $R\cos(x - \alpha)$ as the example.
- **Maximum and minimum.** Cosine runs from $-1$ to $1$, so $R\cos(x - \alpha)$ runs from $-R$ to $R$. The maximum $R$ is where $x - \alpha = 2n\pi$, and the minimum $-R$ is where $x - \alpha = \pi + 2n\pi$.
- **Graph.** $y = a\cos x + b\sin x$ is the graph of $y = R\cos x$ moved right by $\alpha$. Its amplitude is $R$ and its period is $2\pi$.
- **Equations.** $a\cos x + b\sin x = c$ becomes $\cos(x - \alpha) = \dfrac{c}{R}$, which you solve as an equation with a transformed angle. It has solutions only when $\dfrac{c}{R}$ is between $-1$ and $1$, that is when $|c| \le R$.
- **Other periods.** The same works with $kx$ in place of $x$: $a\cos kx + b\sin kx = R\cos(kx - \alpha)$.

## Method

1. Choose the form, write $R\cos\alpha$ and $R\sin\alpha$ from the matching row, and find $R$ and $\alpha$. Check that the signs of $R\cos\alpha$ and $R\sin\alpha$ match the quadrant of $\alpha$.
2. To solve $a\cos x + b\sin x = c$: rewrite it in auxiliary angle form, put $u = x - \alpha$, shift the interval for $x$ to one for $u$, solve for $u$, then convert back.
3. For a maximum or minimum, set the angle inside to where cos (or sin) is $1$ or $-1$.

## Worked examples

### Example 1
Write $\sqrt{3}\cos x + \sin x$ in the form $R\cos(x - \alpha)$, with $R > 0$ and $0 < \alpha < \dfrac{\pi}{2}$.

1. Expand: $R\cos(x - \alpha) = R\cos\alpha\cos x + R\sin\alpha\sin x$. Match with $\sqrt{3}\cos x + \sin x$: $R\cos\alpha = \sqrt{3}$ and $R\sin\alpha = 1$.
2. $R = \sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{4} = 2$.
3. $\cos\alpha = \dfrac{\sqrt{3}}{2}$ and $\sin\alpha = \dfrac{1}{2}$, both positive, so $\alpha$ is in the first quadrant: $\alpha = \dfrac{\pi}{6}$.
4. $\sqrt{3}\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{6}\right)$.

### Example 2
Solve $\sqrt{3}\cos x + \sin x = \sqrt{2}$ for $0 \le x \le 2\pi$.

1. By Example 1, the equation is $2\cos\left(x - \dfrac{\pi}{6}\right) = \sqrt{2}$, so $\cos\left(x - \dfrac{\pi}{6}\right) = \dfrac{\sqrt{2}}{2}$.
2. Let $u = x - \dfrac{\pi}{6}$. As $x$ runs from $0$ to $2\pi$, $u$ runs from $-\dfrac{\pi}{6}$ to $\dfrac{11\pi}{6}$.
3. $\cos u = \dfrac{\sqrt{2}}{2}$ at $u = \pm\dfrac{\pi}{4} + 2n\pi$. In the interval for $u$ that is $u = \dfrac{\pi}{4}$ and $u = \dfrac{7\pi}{4}$. ($u = -\dfrac{\pi}{4}$ is below $-\dfrac{\pi}{6}$, so it is outside.)
4. Convert back with $x = u + \dfrac{\pi}{6}$: $x = \dfrac{5\pi}{12}$ or $x = \dfrac{23\pi}{12}$.

### Example 3
Find the maximum value of $3\sin x - 4\cos x$, and the smallest positive $x$ where it occurs, to 3 decimal places.

1. The pattern is $a\sin x - b\cos x$, so use $R\sin(x - \alpha) = R\cos\alpha\sin x - R\sin\alpha\cos x$. Match: $R\cos\alpha = 3$ and $R\sin\alpha = 4$.
2. $R = \sqrt{9 + 16} = 5$. Both are positive, so $\alpha$ is acute: $\alpha = \tan^{-1}\dfrac{4}{3} \approx 0.927$.
3. So $3\sin x - 4\cos x = 5\sin(x - 0.927)$. The largest value of sine is 1, so the maximum is 5.
4. It occurs where $x - 0.927 = \dfrac{\pi}{2}$, so $x \approx 1.571 + 0.927 = 2.498$.

## Watch out
- $R$ is $\sqrt{a^2 + b^2}$, never $a + b$.
- $\tan\alpha = \dfrac{b}{a}$ alone can put $\alpha$ in the wrong quadrant: check the signs of $\cos\alpha$ and $\sin\alpha$.
- Shift the interval for $x$ by $\alpha$ before solving.
