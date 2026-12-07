---
skill: spec.complex.de-moivre
status: draft
terms:
  - term: de Moivre's theorem
    definition: For every integer n, (r cis θ)ⁿ = rⁿ cis(nθ).
---
## Key ideas

This tutorial uses [polar form](/specialist/learn/spec.complex.polar-form), $z = r\operatorname{cis}\theta$, and the [compound-angle formulas](/specialist/learn/spec.trigonometry.compound-angles).

**Multiplying in polar form.** Take two numbers in polar form, $z = r\operatorname{cis}\alpha$ and $w = s\operatorname{cis}\beta$. Expand their product as usual, replacing $i^2$ with $-1$:
$$\begin{aligned}\operatorname{cis}\alpha\operatorname{cis}\beta &= (\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta) \\ &= (\cos\alpha\cos\beta - \sin\alpha\sin\beta) \\ &\quad + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta).\end{aligned}$$
The two brackets are the compound-angle formulas for $\cos(\alpha + \beta)$ and $\sin(\alpha + \beta)$. So $\operatorname{cis}\alpha\operatorname{cis}\beta = \operatorname{cis}(\alpha + \beta)$, and
$$zw = rs\operatorname{cis}(\alpha + \beta).$$
**To multiply, multiply the moduli and add the arguments.** For example,
$$3\operatorname{cis}\frac{\pi}{4} \times 2\operatorname{cis}\frac{\pi}{3} = 6\operatorname{cis}\frac{7\pi}{12}.$$

**What it means in the plane.** Multiplying $z$ by $w = s\operatorname{cis}\beta$ dilates the distance from $0$ by the factor $s$ and rotates the point anticlockwise about $0$ through $\beta$. For example, multiplying by $i = \operatorname{cis}\dfrac{\pi}{2}$ is a rotation through $\tfrac{\pi}{2}$, as in the [complex plane](/specialist/learn/spec.real-complex.complex-plane) tutorial.

```diagram
view: [-1.2, 3.6, -0.6, 3.4]
width: 260
axes: { x: '\text{Re}', y: '\text{Im}' }
points: { O: [0, 0], Z: [2, 0.8], W: [0.7, 3] }
alt: "z and zw drawn from 0: zw is z rotated anticlockwise through beta and dilated"
draw:
  - { type: vector, from: O, to: Z }
  - { type: vector, from: O, to: W, color: ink }
  - { type: angle, at: O, from: Z, to: W, label: '\beta', radius: 30 }
  - { type: point, at: Z, label: 'z', pos: e }
  - { type: point, at: W, label: 'zw', pos: e }
```

**Dividing.** Dividing undoes multiplying, so **divide the moduli and subtract the arguments**:
$$\frac{r\operatorname{cis}\alpha}{s\operatorname{cis}\beta} = \frac{r}{s}\operatorname{cis}(\alpha - \beta).$$
To check, multiply the right side by $s\operatorname{cis}\beta$: the moduli give $r$ and the arguments give $\alpha$. In particular, $\dfrac{1}{\operatorname{cis}\beta} = \operatorname{cis}(-\beta)$.

**Keep the argument principal.** Adding or subtracting arguments can leave $(-\pi, \pi]$. Then add or subtract $2\pi$. For example, $\operatorname{cis}\dfrac{3\pi}{4} \times \operatorname{cis}\dfrac{\pi}{2} = \operatorname{cis}\dfrac{5\pi}{4} = \operatorname{cis}\left(-\dfrac{3\pi}{4}\right)$.

**Powers: de Moivre's theorem.** Multiplying $z = r\operatorname{cis}\theta$ by itself $n$ times multiplies the modulus by $r$ each time and adds $\theta$ each time. This is **de Moivre's theorem**: for every integer $n$,
$$\left(r\operatorname{cis}\theta\right)^n = r^n\operatorname{cis}(n\theta).$$

**Proof for positive integers.** Use [induction](/specialist/learn/spec.real-complex.induction) on $n$, for $\operatorname{cis}\theta$ (the factor $r^n$ follows from $|z^n| = |z|^n$).
1. **Initial statement**, $n = 1$: $(\operatorname{cis}\theta)^1 = \operatorname{cis}(1 \cdot \theta)$. True.
2. **Inductive step.** Assume $(\operatorname{cis}\theta)^k = \operatorname{cis}(k\theta)$ for some positive integer $k$. Then
$$\begin{aligned}(\operatorname{cis}\theta)^{k + 1} &= (\operatorname{cis}\theta)^k\operatorname{cis}\theta \\ &= \operatorname{cis}(k\theta)\operatorname{cis}\theta \\ &= \operatorname{cis}((k + 1)\theta),\end{aligned}$$
using the assumption and then the product rule above. So the statement for $k$ implies the one for $k + 1$.
3. By induction, it holds for every positive integer $n$.

For $n = 0$ both sides are 1. For a negative integer $n = -m$, use $\dfrac{1}{\operatorname{cis}\beta} = \operatorname{cis}(-\beta)$:
$$(\operatorname{cis}\theta)^{-m} = \frac{1}{\operatorname{cis}(m\theta)} = \operatorname{cis}(-m\theta).$$

**Using it.** To find a power of $a + bi$, convert to polar form, apply the theorem, make the argument principal, then convert back if asked. For example,
$$\begin{aligned}(1 + i)^8 &= \left(\sqrt{2}\operatorname{cis}\frac{\pi}{4}\right)^8 \\ &= 16\operatorname{cis}(2\pi) = 16.\end{aligned}$$

**Identities from the theorem.** $(\cos\theta + i\sin\theta)^n$ can be expanded in two ways: by de Moivre, as $\cos n\theta + i\sin n\theta$, and by the binomial expansion. Equating real parts, and then imaginary parts, gives formulas for $\cos n\theta$ and $\sin n\theta$ in powers of $\cos\theta$ and $\sin\theta$ (Example 3).

## Method

1. Put each number in polar form.
2. Multiply moduli and add arguments; divide moduli and subtract arguments; for a power $n$, raise the modulus to $n$ and multiply the argument by $n$.
3. Add or subtract multiples of $2\pi$ to make the argument principal.
4. For an identity, expand $(c + is)^n$ binomially, with $c = \cos\theta$ and $s = \sin\theta$, and equate parts with $\cos n\theta + i\sin n\theta$.

## Worked examples

### Example 1
Write $\dfrac{4\operatorname{cis}\frac{5\pi}{6}}{2\operatorname{cis}\left(-\frac{\pi}{2}\right)}$ in polar form with the principal argument.

1. Divide the moduli: $\dfrac{4}{2} = 2$.
2. Subtract the arguments: $\dfrac{5\pi}{6} - \left(-\dfrac{\pi}{2}\right) = \dfrac{8\pi}{6} = \dfrac{4\pi}{3}$.
3. $\dfrac{4\pi}{3} > \pi$, so subtract $2\pi$: $-\dfrac{2\pi}{3}$.
4. The answer is $2\operatorname{cis}\left(-\dfrac{2\pi}{3}\right)$.

### Example 2
Find $\left(-\sqrt{3} + i\right)^5$ in Cartesian form.

1. $\left|-\sqrt{3} + i\right| = 2$, and the point is in the second quadrant with $\tan\alpha = \dfrac{1}{\sqrt{3}}$, so $-\sqrt{3} + i = 2\operatorname{cis}\dfrac{5\pi}{6}$.
2. By de Moivre: $2^5\operatorname{cis}\dfrac{25\pi}{6} = 32\operatorname{cis}\dfrac{25\pi}{6}$.
3. Subtract $4\pi = \dfrac{24\pi}{6}$: $32\operatorname{cis}\dfrac{\pi}{6}$.
4. So the answer is $32\left(\dfrac{\sqrt{3}}{2} + \dfrac{1}{2}i\right) = 16\sqrt{3} + 16i$.

### Example 3
Express $\sin 3\theta$ in terms of $\sin\theta$.

1. By de Moivre, $\cos 3\theta + i\sin 3\theta = (c + is)^3$, where $c = \cos\theta$ and $s = \sin\theta$.
2. Expand binomially, using $i^2 = -1$ and $i^3 = -i$:
$$(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3.$$
3. Equate imaginary parts: $\sin 3\theta = 3c^2s - s^3$.
4. Replace $c^2$ with $1 - s^2$: $\sin 3\theta = 3(1 - s^2)s - s^3 = 3\sin\theta - 4\sin^3\theta$.

## Watch out
- Add arguments when multiplying; never multiply them.
- After using de Moivre, reduce $n\theta$ to the principal argument.
- Put the number in polar form first: $(a + bi)^n$ is not $a^n + b^ni$.
