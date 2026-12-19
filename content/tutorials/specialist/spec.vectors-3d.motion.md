---
skill: spec.vectors-3d.motion
status: draft
terms:
  - term: projectile
    definition: An object moving freely through the air after launch, with gravity as the only force on it.
  - term: angular speed
    definition: How fast an object turns about a center, in radians per second.
---
## Key ideas

[Vector calculus](/specialist/learn/spec.vectors-3d.vector-calculus) describes moving objects: position $\mathbf{r}$, velocity $\dot{\mathbf{r}}$ and acceleration $\ddot{\mathbf{r}}$, in a line or in the plane.

**Motion in a line.** Position $x(t)$ is measured from a fixed origin, with one direction positive. Then $v = \dfrac{dx}{dt}$ and $a = \dfrac{dv}{dt}$. Negative $v$ means moving in the negative direction. The particle is at rest when $v = 0$, and it turns around where $v$ changes sign.

**Displacement and distance.** The displacement over a time interval is the change in $x$. The distance traveled counts every meter, whichever way: split the interval where $v$ changes sign and add the sizes of the pieces.

**Constant acceleration.** Let the acceleration $a$ be constant, the initial velocity $u$, and the starting displacement 0. After time $t$, call the velocity $v$ and the displacement $s$.
- Integrating $a$ gives $v = at + c$, and $v = u$ at $t = 0$, so $v = u + at$.
- Integrating again gives $s = ut + \tfrac{1}{2}at^2$ (the constant is 0, since $s = 0$ at $t = 0$).
- Substituting $t = \dfrac{v - u}{a}$ from the first rule into the second and simplifying gives $v^2 = u^2 + 2as$.
- Substituting $at = v - u$ into the second gives $s = ut + \tfrac{1}{2}(v - u)t = \tfrac{1}{2}(u + v)t$.
Pick the one that contains the three quantities you know and the one you want.

**Variable acceleration.** If $a$ is given as a function of $t$, integrate to get $v$ and again to get $x$, using the starting values for the constants. If $a$ is given as a function of $x$, use
$$a = \frac{d}{dx}\left(\tfrac{1}{2}v^2\right),$$
which follows from the chain rule: $\dfrac{d}{dx}\left(\tfrac{1}{2}v^2\right) = v\dfrac{dv}{dx} = \dfrac{dx}{dt}\dfrac{dv}{dx} = \dfrac{dv}{dt}$. Integrate $a$ with respect to $x$ to get $\tfrac{1}{2}v^2$.

**Projectile motion.** Take $\mathbf{j}$ upward. Ignoring air resistance, a **projectile** has $\ddot{\mathbf{r}} = -g\,\mathbf{j}$, with $g \approx 9.8$ m/s². Launched from the origin at speed $V$ and angle $\alpha$ above horizontal, the initial velocity resolves into $V\cos\alpha$ across and $V\sin\alpha$ up. Integrating $-g\,\mathbf{j}$ twice, with these starting values:
$$\begin{aligned} \dot{\mathbf{r}}(t) &= V\cos\alpha\,\mathbf{i} + (V\sin\alpha - gt)\,\mathbf{j}, \\ \mathbf{r}(t) &= Vt\cos\alpha\,\mathbf{i} + \left(Vt\sin\alpha - \tfrac{1}{2}gt^2\right)\mathbf{j}. \end{aligned}$$
The horizontal velocity never changes. The vertical part is constant acceleration.
- Highest point: the vertical velocity is 0, at $t = \dfrac{V\sin\alpha}{g}$.
- Back to launch height: the $\mathbf{j}$-component is 0, at $t = \dfrac{2V\sin\alpha}{g}$, twice as long.
- The range on level ground is the $\mathbf{i}$-component then: $V\cos\alpha \times \dfrac{2V\sin\alpha}{g} = \dfrac{V^2(2\sin\alpha\cos\alpha)}{g} = \dfrac{V^2\sin 2\alpha}{g}$. This is greatest when $\sin 2\alpha = 1$, at $\alpha = 45^\circ$.

```diagram
view: [-0.5, 12, -1, 4]
width: 300
axes: {}
alt: "A projectile's parabolic path from O, launched with velocity V at angle α; its highest point is above the middle of the range"
draw:
  - { type: function, fn: 'x - x^2/10', domain: [0, 10] }
  - { type: vector, from: [0, 0], to: [2.4, 2.4], label: 'V', side: left }
  - { type: angle, at: [0, 0], from: [1, 0], to: [1, 1], label: '\alpha', radius: 30 }
  - { type: point, at: [5, 2.5], label: '\text{highest}', pos: n }
  - { type: segment, from: [5, 2.5], to: [5, 0], dashed: true, color: muted }
  - { type: point, at: [10, 0], label: '\text{range}', pos: s }
```

**Circular motion.** A particle moving round a circle of radius $R$ at constant **angular speed** $\omega$ has
$$\mathbf{r}(t) = R\cos\omega t\,\mathbf{i} + R\sin\omega t\,\mathbf{j}.$$
Differentiating:
- $\dot{\mathbf{r}} = R\omega(-\sin\omega t\,\mathbf{i} + \cos\omega t\,\mathbf{j})$. Its length is $R\omega\sqrt{\sin^2\omega t + \cos^2\omega t} = R\omega$, the speed. And $\mathbf{r}\cdot\dot{\mathbf{r}} = R^2\omega(-\cos\omega t\sin\omega t + \sin\omega t\cos\omega t) = 0$, so the velocity is along the tangent;
- $\ddot{\mathbf{r}} = -\omega^2\mathbf{r}$: size $R\omega^2$, pointing to the center.

One lap takes the period $\dfrac{2\pi}{\omega}$.

## Method

1. Set up axes and an origin, and say which way is positive.
2. Constant acceleration: list $s, u, v, a, t$, then choose a rule.
3. Variable acceleration: integrate, finding each constant from a known value.
4. Projectiles: treat horizontal and vertical separately; time links them.
5. Circles: speed $R\omega$, acceleration $R\omega^2$ toward the center.

## Worked examples

### Example 1
A car moving at 4 m/s accelerates at 2 m/s² for 5 s. How far does it go?

1. $u = 4$, $a = 2$, $t = 5$; want $s$.
2. $s = ut + \tfrac{1}{2}at^2 = 20 + 25 = 45$ m.

### Example 2
A particle has $a = 6t - 4$, starting at $x = 0$ with $v = 1$. When is it at rest?

1. $v = 3t^2 - 4t + c$, and $v(0) = 1$ gives $c = 1$.
2. $3t^2 - 4t + 1 = (3t - 1)(t - 1) = 0$ at $t = \tfrac{1}{3}$ and $t = 1$.
3. Testing $t = \tfrac{1}{2}$, between these, gives $v = \tfrac{3}{4} - 2 + 1 = -\tfrac{1}{4} < 0$. So it moves forward, stops at $t = \tfrac{1}{3}$, moves back, stops again at $t = 1$, then moves forward.

### Example 3
A ball is thrown at 20 m/s at $30^\circ$ above level ground. Find its range ($g = 9.8$).

1. Back down when the vertical displacement is 0: $20t\sin 30^\circ - 4.9t^2 = 0$, that is $t(10 - 4.9t) = 0$. So $t = \dfrac{10}{4.9} \approx 2.04$ s.
2. Range $= 20\cos 30^\circ \times 2.04 \approx 35.3$ m.

## Watch out
- Distance traveled is not the size of the displacement when the particle turns around.
- In projectile motion only the vertical velocity changes.
- Use $\omega$ in radians per second; one revolution is $2\pi$ radians.
