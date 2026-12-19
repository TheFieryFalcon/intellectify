---
skill: spec.complex.polar-form
status: draft
terms:
  - term: modulus
    definition: The distance from 0 to z in the complex plane, written |z|. For z = a + bi, |z| = √(a² + b²).
  - term: argument
    definition: An angle from the positive real axis to the line from 0 to z, measured anticlockwise. Any two arguments of z differ by a multiple of 2π.
  - term: principal argument
    definition: The one argument of z ≠ 0 with −π < θ ≤ π, written Arg(z).
  - term: polar form
    definition: z written as r cis θ = r(cos θ + i sin θ), where r = |z| and θ is an argument of z.
---
## Key ideas

Plot $z = a + bi$ as the point $(a, b)$ in the [complex plane](/specialist/learn/spec.real-complex.complex-plane). Instead of saying how far across and how far up the point is, you can say how far it is from $0$ and in which direction. Those two numbers are the modulus and the argument.

```diagram
view: [-1, 4.4, -1, 3.6]
width: 260
axes: { x: '\text{Re}', y: '\text{Im}' }
points: { O: [0, 0], Z: [3, 2.6], A: [3, 0] }
alt: "z = a + bi drawn as a vector from 0 of length r, at angle theta above the positive real axis; dashed lines show a across and b up"
draw:
  - { type: vector, from: O, to: Z, label: 'r', side: left }
  - { type: segment, from: Z, to: A, dashed: true, color: muted }
  - { type: angle, at: O, from: A, to: Z, label: '\theta', radius: 26 }
  - { type: point, at: Z, label: 'z = a + bi', pos: ne }
  - { type: text, at: [1.5, -0.05], text: 'a', pos: s }
  - { type: text, at: [3.05, 1.3], text: 'b', pos: e }
```

**The modulus.** The **modulus** of $z$, written $|z|$, is the distance from $0$ to $z$. The point is $a$ across and $b$ up, so by Pythagoras
$$|z| = \sqrt{a^2 + b^2}.$$
For example, $|6 - 8i| = \sqrt{36 + 64} = 10$. The modulus is never negative, and $|z| = 0$ only when $z = 0$. Since $z\bar{z} = (a + bi)(a - bi) = a^2 - b^2i^2 = a^2 + b^2$, we also have $|z|^2 = z\bar{z}$. The distance between two points $z$ and $w$ is $|z - w|$.

**The argument.** An **argument** of $z \ne 0$ is the angle $\theta$ that the line from $0$ to $z$ makes with the positive real axis, measured anticlockwise (clockwise counts as negative). Adding $2\pi$ rotates the line through a full revolution and lands back on it, so $z$ has many arguments, $2\pi$ apart. The number $0$ has no argument.

To pick one, use the **principal argument**, $\operatorname{Arg}(z)$: the argument with $-\pi < \theta \le \pi$. Points above the real axis have $\operatorname{Arg}(z)$ between $0$ and $\pi$; points below have it between $-\pi$ and $0$. For example, $\operatorname{Arg}(5i) = \dfrac{\pi}{2}$, $\operatorname{Arg}(-3i) = -\dfrac{\pi}{2}$ and $\operatorname{Arg}(-4) = \pi$.

**Finding $\operatorname{Arg}(z)$.** From the picture, $\tan\theta = \dfrac{b}{a}$. But $\tan$ repeats every $\pi$, so $\tan\theta$ alone can't tell $z$ from $-z$. Always locate the point first:
1. Find the acute angle $\alpha$ with $\tan\alpha = \left|\dfrac{b}{a}\right|$. This is the angle between the line and the real axis.
2. Use the quadrant: first $\alpha$, second $\pi - \alpha$, third $-(\pi - \alpha)$, fourth $-\alpha$.

For example, $z = -1 - i\sqrt{3}$ is in the third quadrant with $\tan\alpha = \sqrt{3}$, so $\alpha = \dfrac{\pi}{3}$ and $\operatorname{Arg}(z) = -\left(\pi - \dfrac{\pi}{3}\right) = -\dfrac{2\pi}{3}$.

**Polar form.** In the picture, the point at distance $r$ in direction $\theta$ has $a = r\cos\theta$ and $b = r\sin\theta$. So
$$z = r\cos\theta + ir\sin\theta = r(\cos\theta + i\sin\theta).$$
We shorten $\cos\theta + i\sin\theta$ to $\operatorname{cis}\theta$ ("cos plus $i$ sin"). Writing $z = r\operatorname{cis}\theta$, with $r = |z|$ and $\theta$ an argument, is the **polar form** of $z$. Unless a question says otherwise, give $r > 0$ and $\theta = \operatorname{Arg}(z)$.

For example, $-1 - i\sqrt{3}$ has $r = \sqrt{1 + 3} = 2$ and principal argument $-\dfrac{2\pi}{3}$, so it is $2\operatorname{cis}\left(-\dfrac{2\pi}{3}\right)$.

**Back to Cartesian form.** Evaluate the cosine and sine, then multiply by $r$. For example,
$$\begin{aligned}2\operatorname{cis}\frac{\pi}{4} &= 2\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}i\right) \\ &= \sqrt{2} + \sqrt{2}i.\end{aligned}$$

**Modulus of a product.** For any complex $z$ and $w$, $|zw| = |z||w|$. Here is why. Using $|u|^2 = u\bar{u}$ and $\overline{zw} = \bar{z}\,\bar{w}$:
$$|zw|^2 = zw\,\overline{zw} = z\bar{z}\,w\bar{w} = |z|^2|w|^2.$$
Both moduli are positive or zero, so taking square roots gives $|zw| = |z||w|$. Applying this again and again gives $|z^n| = |z|^n$. For example, $|(1 + i)^6| = \left(\sqrt{2}\right)^6 = 8$, with no expanding.

**Two more identities.**
- $|\bar{z}| = |z|$ and $|-z| = |z|$: reflecting or rotating a point about $0$ doesn't change its distance from $0$.
- $\left|\dfrac{z}{w}\right| = \dfrac{|z|}{|w|}$ for $w \ne 0$, since $\left|\dfrac{z}{w}\right||w| = \left|\dfrac{z}{w} \cdot w\right| = |z|$.

**Arguments of $\bar{z}$ and $-z$.** $\bar{z}$ is the reflection of $z$ in the real axis, so its angle is reversed: $\operatorname{Arg}(\bar{z}) = -\operatorname{Arg}(z)$. (The exception is a negative real number, where both are $\pi$.) The point $-z$ is $z$ rotated through $\pi$, so its argument is $\operatorname{Arg}(z) \pm \pi$, choosing the sign that lands between $-\pi$ and $\pi$.

## Method

1. Plot the point roughly, so you know its quadrant.
2. Modulus: $r = \sqrt{a^2 + b^2}$.
3. Argument: the acute angle from $\tan\alpha = \left|\dfrac{b}{a}\right|$, then adjust for the quadrant.
4. Moduli of products, quotients and powers: use $|zw| = |z||w|$ and its relatives instead of expanding.

## Worked examples

### Example 1
Write $z = -2 + 2i$ in polar form.

1. The point $(-2, 2)$ is in the second quadrant.
2. $r = \sqrt{(-2)^2 + 2^2} = \sqrt{8} = 2\sqrt{2}$.
3. $\tan\alpha = \left|\dfrac{2}{-2}\right| = 1$, so $\alpha = \dfrac{\pi}{4}$. In the second quadrant, $\operatorname{Arg}(z) = \pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$.
4. So $z = 2\sqrt{2}\operatorname{cis}\dfrac{3\pi}{4}$.

### Example 2
Write $5\operatorname{cis}\left(-\dfrac{5\pi}{6}\right)$ in Cartesian form.

1. $\cos\left(-\dfrac{5\pi}{6}\right) = -\dfrac{\sqrt{3}}{2}$ and $\sin\left(-\dfrac{5\pi}{6}\right) = -\dfrac{1}{2}$ (third quadrant: both negative).
2. Multiply by 5: $z = -\dfrac{5\sqrt{3}}{2} - \dfrac{5}{2}i$.

### Example 3
Find $\left|\dfrac{(2 - i)^4}{3 + i}\right|$.

1. $|2 - i| = \sqrt{5}$, so $|(2 - i)^4| = \left(\sqrt{5}\right)^4 = 25$.
2. $|3 + i| = \sqrt{10}$.
3. The modulus of a quotient is the quotient of the moduli: $\dfrac{25}{\sqrt{10}} = \dfrac{25\sqrt{10}}{10} = \dfrac{5\sqrt{10}}{2}$.

## Watch out
- $\tan^{-1}\left(\dfrac{b}{a}\right)$ alone gives the wrong argument in the second and third quadrants. Plot the point first.
- The principal argument lies in $(-\pi, \pi]$, so $\dfrac{5\pi}{3}$ should be written $-\dfrac{\pi}{3}$.
- $|z + w|$ is usually not $|z| + |w|$. Only products and quotients split.
