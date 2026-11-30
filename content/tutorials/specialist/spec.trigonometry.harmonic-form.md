---
skill: spec.trigonometry.harmonic-form
status: draft
terms:
  - term: harmonic form
    definition: A sum a cos x + b sin x written as a single wave, R cos(x ± α) or R sin(x ± α), with R > 0.
---
## Key ideas

**The idea.** Adding a cosine wave and a sine wave with the same period gives another wave with that period. Writing $a\cos x + b\sin x$ as one wave, its **harmonic form**, shows its amplitude and shift at a glance.

**Finding $R$ and $\alpha$.** Expand the target with the compound angle formulas and match coefficients. For $R\cos(x - \alpha)$:
$$a\cos x + b\sin x = R\cos(x - \alpha) = R\cos\alpha\cos x + R\sin\alpha\sin x,$$
so $R\cos\alpha = a$ and $R\sin\alpha = b$. Squaring and adding (since $\cos^2\alpha + \sin^2\alpha = 1$), and dividing:
$$R = \sqrt{a^2 + b^2}, \qquad \cos\alpha = \frac{a}{R}, \quad \sin\alpha = \frac{b}{R}, \quad \tan\alpha = \frac{b}{a}.$$
The signs of $\cos\alpha$ and $\sin\alpha$ fix the quadrant of $\alpha$. Usually you choose the form that makes $\alpha$ acute.

In every row below, match so that $R\cos\alpha = a$ and $R\sin\alpha = b$:

| Target | Expands to | Use for |
|---|---|---|
| $R\cos(x - \alpha)$ | $R\cos\alpha\cos x + R\sin\alpha\sin x$ | $a\cos x + b\sin x$ |
| $R\cos(x + \alpha)$ | $R\cos\alpha\cos x - R\sin\alpha\sin x$ | $a\cos x - b\sin x$ |
| $R\sin(x + \alpha)$ | $R\cos\alpha\sin x + R\sin\alpha\cos x$ | $a\sin x + b\cos x$ |
| $R\sin(x - \alpha)$ | $R\cos\alpha\sin x - R\sin\alpha\cos x$ | $a\sin x - b\cos x$ |

**What it gives you.**
- **Maximum and minimum:** $R\cos(x - \alpha)$ runs from $-R$ to $R$. The maximum is where $x - \alpha = 2n\pi$, and the minimum where $x - \alpha = \pi + 2n\pi$.
- **Graph:** $y = a\cos x + b\sin x$ is the graph of $y = R\cos x$ moved right by $\alpha$: amplitude $R$, period $2\pi$.
- **Equations:** $a\cos x + b\sin x = c$ becomes $\cos(x - \alpha) = \dfrac{c}{R}$. It has solutions exactly when $|c| \le R$.
- The same works with $kx$ in place of $x$: $a\cos kx + b\sin kx = R\cos(kx - \alpha)$.

## Method

1. Choose the form, write $R\cos\alpha$ and $R\sin\alpha$ from the matching row, and find $R$ and $\alpha$. Check that the signs of $R\cos\alpha$ and $R\sin\alpha$ match the quadrant of $\alpha$.
2. To solve $a\cos x + b\sin x = c$, rewrite it, put $u = x - \alpha$, shift the interval for $x$ to one for $u$, and solve as a transformed equation.
3. For a maximum or minimum, set the angle inside to where cos (or sin) is $1$ or $-1$.

## Worked examples

### Example 1
Write $\sqrt{3}\cos x + \sin x$ in the form $R\cos(x - \alpha)$, with $R > 0$ and $0 < \alpha < \dfrac{\pi}{2}$.

1. Match: $R\cos\alpha = \sqrt{3}$ and $R\sin\alpha = 1$.
2. $R = \sqrt{3 + 1} = 2$, so $\cos\alpha = \dfrac{\sqrt{3}}{2}$ and $\sin\alpha = \dfrac{1}{2}$, giving $\alpha = \dfrac{\pi}{6}$.
3. $\sqrt{3}\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{6}\right)$.

### Example 2
Solve $\sqrt{3}\cos x + \sin x = \sqrt{2}$ for $0 \le x \le 2\pi$.

1. From Example 1, $\cos\left(x - \dfrac{\pi}{6}\right) = \dfrac{\sqrt{2}}{2}$.
2. Let $u = x - \dfrac{\pi}{6}$, which runs from $-\dfrac{\pi}{6}$ to $\dfrac{11\pi}{6}$. In that interval, $\cos u = \dfrac{\sqrt{2}}{2}$ at $u = \dfrac{\pi}{4}$ and $u = \dfrac{7\pi}{4}$ ($-\dfrac{\pi}{4}$ is too small).
3. $x = u + \dfrac{\pi}{6}$, so $x = \dfrac{5\pi}{12}$ or $x = \dfrac{23\pi}{12}$.

### Example 3
Find the maximum value of $3\sin x - 4\cos x$, and the smallest positive $x$ where it occurs, to 3 decimal places.

1. Use the $R\sin(x - \alpha)$ row: $R\cos\alpha = 3$ and $R\sin\alpha = 4$.
2. $R = 5$ and $\alpha = \tan^{-1}\dfrac{4}{3} \approx 0.927$, so $3\sin x - 4\cos x = 5\sin(x - 0.927)$.
3. The maximum is 5, where $x - 0.927 = \dfrac{\pi}{2}$, so $x \approx 2.498$.

## Watch out
- $R$ is $\sqrt{a^2 + b^2}$, never $a + b$.
- $\tan\alpha = \dfrac{b}{a}$ alone can put $\alpha$ in the wrong quadrant: check the signs of $\cos\alpha$ and $\sin\alpha$.
- Shift the interval for $x$ by $\alpha$ before solving.
