---
skill: spec.complex.roots
status: draft
terms:
  - term: nth root
    definition: A solution of zⁿ = w. Every non-zero complex number w has exactly n nth roots.
  - term: root of unity
    definition: A solution of zⁿ = 1 for some positive integer n. The nth roots of unity are cis(2kπ/n) for k = 0, 1, …, n − 1.
---
## Key ideas

This tutorial uses [polar form](/specialist/learn/spec.complex.polar-form) and [de Moivre's theorem](/specialist/learn/spec.complex.de-moivre).

**Roots.** An **$n$th root** of a complex number $w$ is a solution of $z^n = w$. Over the real numbers, $x^4 = 16$ has only two solutions, $\pm 2$. Over the complex numbers it has four: $2$, $2i$, $-2$ and $-2i$, since $(2i)^4 = 16i^4 = 16$. In general, every non-zero $w$ has exactly $n$ $n$th roots.

**Finding them.** Write $w = R\operatorname{cis}\varphi$ and look for $z = r\operatorname{cis}\theta$. By de Moivre, $z^n = r^n\operatorname{cis}(n\theta)$, so $z^n = w$ needs two things:
- **equal moduli:** $r^n = R$, so $r = \sqrt[n]{R}$ (the positive real root);
- **equal directions:** $n\theta$ and $\varphi$ must point the same way. They need not be equal, only differ by whole revolutions: $n\theta = \varphi + 2k\pi$ for an integer $k$.

So
$$\theta = \frac{\varphi + 2k\pi}{n}, \qquad k = 0, 1, \dots, n - 1.$$
Why stop at $n - 1$? Taking $k = n$ adds $\dfrac{2n\pi}{n} = 2\pi$ to the angle, a full revolution, which gives the $k = 0$ root again. So there are exactly $n$ different roots. In practice, choose the $n$ values of $k$ that put every $\theta$ in $(-\pi, \pi]$.

For example, for $z^4 = 16$: $R = 16$ and $\varphi = 0$, so $r = 2$ and $\theta = \dfrac{2k\pi}{4} = 0, \dfrac{\pi}{2}, \pi, \dfrac{3\pi}{2}$. These give $2, 2i, -2, -2i$, as above.

**The picture: a regular polygon.** All $n$ roots have the same modulus, so they lie on a circle of radius $\sqrt[n]{R}$ centered at $0$. Consecutive arguments differ by $\dfrac{2\pi}{n}$, so the roots are equally spaced around the circle. For $n \ge 3$ they are the corners of a regular $n$-sided polygon centered at $0$. Once one root is known, the others come from rotating it repeatedly through $\dfrac{2\pi}{n}$, that is, multiplying by $\operatorname{cis}\dfrac{2\pi}{n}$.

```diagram
view: [-1.6, 1.6, -1.45, 1.45]
width: 260
axes: { x: '\text{Re}', y: '\text{Im}' }
alt: "The five fifth roots of unity on the unit circle: 1 and cis of 2pi/5, 4pi/5, −4pi/5, −2pi/5, joined as a regular pentagon"
draw:
  - { type: circle, center: [0, 0], radius: 1, dashed: true, color: muted }
  - { type: polygon, points: [[1, 0], ['cos(2pi/5)', 'sin(2pi/5)'], ['cos(4pi/5)', 'sin(4pi/5)'], ['cos(4pi/5)', '-sin(4pi/5)'], ['cos(2pi/5)', '-sin(2pi/5)']], color: accent }
  - { type: point, at: [1, 0], label: '1', pos: ne }
  - { type: point, at: ['cos(2pi/5)', 'sin(2pi/5)'], label: '\omega', pos: ne }
  - { type: point, at: ['cos(4pi/5)', 'sin(4pi/5)'], label: '\omega^2', pos: nw }
  - { type: point, at: ['cos(4pi/5)', '-sin(4pi/5)'], label: '\omega^3', pos: sw }
  - { type: point, at: ['cos(2pi/5)', '-sin(2pi/5)'], label: '\omega^4', pos: se }
```

**Roots of unity.** The solutions of $z^n = 1$ are the **$n$th roots of unity**. Here $R = 1$ and $\varphi = 0$, so they are
$$\operatorname{cis}\frac{2k\pi}{n}, \qquad k = 0, 1, \dots, n - 1.$$
Let $\omega = \operatorname{cis}\dfrac{2\pi}{n}$, the one with the smallest positive argument. By de Moivre, $\omega^k = \operatorname{cis}\dfrac{2k\pi}{n}$, so the roots are $1, \omega, \omega^2, \dots, \omega^{n-1}$. The picture shows $n = 5$.

**They add to zero.** For $n \ge 2$, let $S = 1 + \omega + \omega^2 + \dots + \omega^{n-1}$. Multiplying by $\omega$ moves each term to the next one, and the last, $\omega^{n-1}$, becomes $\omega^n = 1$, the first. So $\omega S = S$, that is $(\omega - 1)S = 0$. Since $\omega \ne 1$, $S = 0$. For example, for $n = 4$: $1 + i - 1 - i = 0$.

**Roots of $w$ from roots of unity.** If $z_0$ is one $n$th root of $w$, then so is $z_0\omega^k$, since $(z_0\omega^k)^n = z_0^n(\omega^n)^k = w$. These are all $n$ of them.

**Conjugate pairs.** If $w$ is real, the roots come in conjugate pairs: the polygon is symmetric in the real axis.

## Method

1. Write $w$ in polar form, $R\operatorname{cis}\varphi$.
2. The roots have modulus $\sqrt[n]{R}$ and arguments $\dfrac{\varphi + 2k\pi}{n}$.
3. Choose $n$ consecutive values of $k$ so every argument lies in $(-\pi, \pi]$.
4. Convert to Cartesian form if asked, and check the roots form a regular polygon.

## Worked examples

### Example 1
Solve $z^6 = 1$, giving the roots in Cartesian form.

1. $R = 1$ and $\varphi = 0$, so $r = 1$ and $\theta = \dfrac{2k\pi}{6} = \dfrac{k\pi}{3}$.
2. Choose $k = -2, -1, 0, 1, 2, 3$, giving $\theta = -\dfrac{2\pi}{3}, -\dfrac{\pi}{3}, 0, \dfrac{\pi}{3}, \dfrac{2\pi}{3}, \pi$.
3. In Cartesian form the roots are $\pm 1$, $\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}i$ and $-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}i$: a regular hexagon.

### Example 2
Solve $z^3 = -4\sqrt{2} + 4\sqrt{2}i$ in polar form.

1. $|w| = \sqrt{32 + 32} = 8$, and $w$ is in the second quadrant with reference angle $\dfrac{\pi}{4}$, so $w = 8\operatorname{cis}\dfrac{3\pi}{4}$.
2. Modulus: $r = \sqrt[3]{8} = 2$.
3. Arguments: $\theta = \dfrac{\frac{3\pi}{4} + 2k\pi}{3} = \dfrac{\pi}{4} + \dfrac{2k\pi}{3}$. For $k = 0, 1, -1$: $\dfrac{\pi}{4}$, $\dfrac{11\pi}{12}$ and $-\dfrac{5\pi}{12}$.
4. So $z = 2\operatorname{cis}\dfrac{\pi}{4}$, $2\operatorname{cis}\dfrac{11\pi}{12}$ or $2\operatorname{cis}\left(-\dfrac{5\pi}{12}\right)$.

## Watch out
- Add $2k\pi$ before dividing by $n$, or you will find only one root.
- The modulus of every root is the positive real $\sqrt[n]{R}$.
- There are exactly $n$ roots; more values of $k$ only repeat them.
