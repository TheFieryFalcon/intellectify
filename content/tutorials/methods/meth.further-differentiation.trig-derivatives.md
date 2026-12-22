---
skill: meth.further-differentiation.trig-derivatives
status: draft
terms:
  - term: small-angle limits
    definition: The two limits (sin h)/h → 1 and (1 − cos h)/h → 0 as h → 0, with h in radians.
---
## Key ideas

Every angle here is in [radians](/methods/learn/meth.trigonometry.radians). The results are not true in degrees, and the reason appears below.

**What the graph suggests.** Follow the gradient of $y = \sin x$ from left to right.

```diagram
view: [-0.4, 6.8, -1.5, 1.5]
width: 420
axes: { x: x, y: y, ticks: ['pi/2', 1] }
alt: "The graphs of y = sin x and y = cos x from 0 to 2 pi. Where sin x has a turning point, cos x is zero"
points: { A: ['pi/2', 1], B: ['3pi/2', -1], C: ['pi/2', 0], D: ['3pi/2', 0] }
draw:
  - { type: segment, from: A, to: C, dashed: true, color: muted }
  - { type: segment, from: B, to: D, dashed: true, color: muted }
  - { type: function, fn: 'sin(x)', domain: [0, 6.2832], color: accent, label: 'y = \sin x', labelAt: 2.3 }
  - { type: function, fn: 'cos(x)', domain: [0, 6.2832], color: good, label: 'y = \cos x', labelAt: 5.6 }
  - { type: point, at: A }
  - { type: point, at: B }
```

- At $x = 0$ the curve climbs at its steepest.
- At $x = \dfrac{\pi}{2}$ it is at a maximum, so its gradient is 0.
- At $x = \pi$ it falls at its steepest.
- At $x = \dfrac{3\pi}{2}$ it is at a minimum, so its gradient is 0 again.

A graph of these gradients starts high, passes through 0, reaches its lowest value at $\pi$, passes through 0 and climbs back. That is the shape of $y = \cos x$. To prove that it is exactly $\cos x$, we need two limits.

**The small-angle limits.** Put small values of $h$ into two fractions.

| $h$ | $0.5$ | $0.1$ | $0.01$ |
|---|---|---|---|
| $\dfrac{\sin h}{h}$ | $0.95885$ | $0.99833$ | $0.99998$ |
| $\dfrac{1 - \cos h}{h}$ | $0.24483$ | $0.04996$ | $0.00500$ |

The table suggests the **small-angle limits**:
$$\lim_{h \to 0} \frac{\sin h}{h} = 1 \qquad \text{and} \qquad \lim_{h \to 0} \frac{1 - \cos h}{h} = 0.$$

**Why $\dfrac{\sin h}{h} \to 1$.** Draw an angle of $h$ radians in a circle with radius 1.

```diagram
view: [-0.15, 1.3, -0.15, 1]
width: 300
alt: "A unit circle sector OAP with angle h, the triangle OAP inside it, and the larger right-angled triangle OAT containing it"
points: { O: [0, 0], A: [1, 0], P: [0.7648, 0.6442], T: [1, 0.8423] }
draw:
  - { type: parametric, x: 'cos(t)', y: 'sin(t)', t: [0, 0.7], color: accent }
  - { type: segment, from: O, to: A, color: ink }
  - { type: segment, from: O, to: T, color: ink }
  - { type: segment, from: A, to: T, color: ink }
  - { type: segment, from: A, to: P, color: ink }
  - { type: angle, at: O, from: A, to: P, label: 'h' }
  - { type: point, at: O, label: 'O', pos: sw }
  - { type: point, at: A, label: 'A', pos: se }
  - { type: point, at: P, label: 'P', pos: nw }
  - { type: point, at: T, label: 'T', pos: ne }
```

Compare three areas.
- Triangle $OAP$ has area $\dfrac{1}{2} \times 1 \times 1 \times \sin h = \dfrac{1}{2}\sin h$.
- Sector $OAP$ has area $\dfrac{1}{2}r^2\theta = \dfrac{1}{2}h$. This formula needs radians.
- Triangle $OAT$ has base 1 and height $AT = \tan h$, so its area is $\dfrac{1}{2}\tan h$.

Each shape contains the one before it, so $\sin h < h < \tan h$. The left part gives $\dfrac{\sin h}{h} < 1$. The right part, $h < \dfrac{\sin h}{\cos h}$, gives $\cos h < \dfrac{\sin h}{h}$. So
$$\cos h < \frac{\sin h}{h} < 1.$$

As $h \to 0$, $\cos h \to 1$. The fraction is trapped between $\cos h$ and 1, so it approaches 1 too. For negative $h$ the fraction has the same value, since both $\sin h$ and $h$ change sign.

**The derivative of $\sin x$.** Use first principles and the [angle sum identity](/methods/learn/meth.trigonometry.angle-sums) $\sin(x + h) = \sin x\cos h + \cos x\sin h$:
$$\begin{aligned} \frac{\sin(x + h) - \sin x}{h} &= \frac{\sin x\cos h + \cos x\sin h - \sin x}{h} \\ &= \cos x \times \frac{\sin h}{h} - \sin x \times \frac{1 - \cos h}{h}. \end{aligned}$$

As $h \to 0$, the first fraction approaches 1 and the second approaches 0. What is left is $\cos x$.

**The derivative of $\cos x$.** The graph of $y = \cos x$ is the graph of $y = \sin x$ moved $\dfrac{\pi}{2}$ to the left, so its gradients move with it. The gradient of $\cos x$ is therefore $\cos\left(x + \dfrac{\pi}{2}\right)$, which equals $-\sin x$. So
$$\frac{d}{dx}(\sin x) = \cos x \qquad \text{and} \qquad \frac{d}{dx}(\cos x) = -\sin x.$$

The minus sign makes sense: just after $x = 0$, $\cos x$ is falling while $\sin x$ is positive.

**Changing the period.** The graph of $y = \sin 3x$ is the graph of $y = \sin x$ dilated horizontally by a factor of $\dfrac{1}{3}$. Heights stay the same but horizontal distances are divided by 3, so every gradient is multiplied by 3. The same happens with any constant $k$:
$$\frac{d}{dx}(\sin kx) = k\cos kx \qquad \text{and} \qquad \frac{d}{dx}(\cos kx) = -k\sin kx.$$

**Why radians.** An angle of $x$ degrees is $\dfrac{\pi x}{180}$ radians. So in degrees the sine graph is $y = \sin\left(\dfrac{\pi}{180}x\right)$, and its derivative has an extra factor of $\dfrac{\pi}{180}$. Radians are the measure for which that factor is 1.

**Rates in periodic models.** For a quantity such as $H = 5 + 2\sin\left(\dfrac{\pi t}{6}\right)$, the derivative gives how fast it is changing. The constant 5 has no effect. The rate is greatest where $\cos\left(\dfrac{\pi t}{6}\right) = 1$, which is where the graph crosses its mean line going up. At the highest and lowest points the rate is 0.

## Method

1. **Differentiating:** change $\sin$ to $\cos$, or $\cos$ to $-\sin$. Multiply by the number in front of $x$ and keep the angle the same.
2. **Greatest rate:** differentiate, then use the fact that $\sin$ and $\cos$ are always between $-1$ and 1.
3. **Stationary points:** set the derivative to 0 and solve the trigonometric equation on the given domain. Check the endpoints if you need the greatest or least value.

## Worked examples

### Example 1
Differentiate $y = 3\sin 2x - 4\cos x$.

1. The derivative of $\sin 2x$ is $2\cos 2x$, so the first term gives $6\cos 2x$.
2. The derivative of $\cos x$ is $-\sin x$, so the second term gives $-4 \times (-\sin x) = 4\sin x$.
3. $\dfrac{dy}{dx} = 6\cos 2x + 4\sin x$.

### Example 2
Find the equation of the tangent to $y = \sin x$ at $x = \dfrac{\pi}{3}$.

1. The height is $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$.
2. The gradient is $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.
3. The tangent is $y - \dfrac{\sqrt{3}}{2} = \dfrac{1}{2}\left(x - \dfrac{\pi}{3}\right)$, or $y = \dfrac{1}{2}x + \dfrac{\sqrt{3}}{2} - \dfrac{\pi}{6}$.

### Example 3
The water depth at a jetty $t$ hours after midnight is $D = 4 + 1.5\cos\left(\dfrac{\pi t}{6}\right)$ meters. Find how fast the depth is falling at 2 am, and the greatest rate at which it ever falls.

1. $\dfrac{dD}{dt} = -\dfrac{\pi}{6} \times 1.5\sin\left(\dfrac{\pi t}{6}\right) = -\dfrac{\pi}{4}\sin\left(\dfrac{\pi t}{6}\right)$.
2. At $t = 2$, $\dfrac{dD}{dt} = -\dfrac{\pi}{4}\sin\dfrac{\pi}{3} = -\dfrac{\sqrt{3}\pi}{8} \approx -0.68$. The depth is falling at about 0.68 m per hour.
3. The derivative is lowest when $\sin\left(\dfrac{\pi t}{6}\right) = 1$. The greatest rate of falling is $\dfrac{\pi}{4} \approx 0.79$ m per hour.

## Watch out
- Differentiating $\cos$ brings in a minus sign. Differentiating $\sin$ doesn't.
- The derivative of $\sin 3x$ is $3\cos 3x$. The 3 stays inside as well.
- Set your calculator to radians for every question that uses these derivatives.
