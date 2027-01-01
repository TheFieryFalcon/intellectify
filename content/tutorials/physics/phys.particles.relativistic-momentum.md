---
skill: phys.particles.relativistic-momentum
status: draft
terms:
  - term: relativistic momentum
    definition: The momentum of an object at any speed, mv/√(1 − v²/c²). It is larger than mv, and it grows without limit as the speed approaches the speed of light.
---
## Key ideas

**Where $mv$ fails.** At everyday speeds, the [momentum](/physics/learn/phys.motion.momentum) of an object is $mv$, and the total momentum is conserved in a collision. In collisions of particles close to the speed of light, the sum of $mv$ is *not* conserved. Fast particles are also harder to turn in a magnetic field than $mv$ predicts. Either momentum isn't conserved, or $mv$ is the wrong formula. Experiments show that it is the formula.

**Relativistic momentum.** The momentum that is conserved at every speed is the **relativistic momentum**:

$$p = \frac{mv}{\sqrt{1 - \dfrac{v^2}{c^2} } }$$

Here $m$ is the mass that you would measure with the object at rest. It is a fixed property of the object.

**Where the square root comes from.** Velocity is distance divided by time, but whose time? In [special relativity](/physics/learn/phys.relativity.time-length-velocity), the moving object's own clock runs slow. It shows the proper time

$$t_0 = t\sqrt{1 - \frac{v^2}{c^2} }.$$

All observers agree about what this clock shows. So divide the distance $s$ by $t_0$ in place of $t$:

$$p = m\,\frac{s}{t_0} = \frac{m}{\sqrt{1 - \dfrac{v^2}{c^2} } } \times \frac{s}{t} = \frac{mv}{\sqrt{1 - \dfrac{v^2}{c^2} } }$$

**How large is the difference?** Compare $p$ with $mv$:

| $v$ | $\dfrac{p}{mv}$ |
|---|---|
| $0.10c$ | 1.005 |
| $0.50c$ | 1.15 |
| $0.90c$ | 2.29 |
| $0.99c$ | 7.09 |
| $0.9999c$ | 70.7 |

Below about $0.1c$ the two agree to within 1%, so $mv$ is good enough there. Close to $c$, a tiny increase in speed is a huge increase in momentum.

```diagram
view: [-0.22, 1.25, -0.16, 1.12]
width: 360
axes: { x: '\frac{v}{c}', y: '\frac{p}{mc}\ (\times 4)', ticks: [0.5, 0.25] }
alt: A graph of momentum against speed. The straight line for mv reaches 1 at the speed of light. The curve for relativistic momentum follows it at low speeds, then rises steeply and never crosses the vertical line at the speed of light.
draw:
  - { type: line, x: 1, dashed: true }
  - { type: function, fn: '0.25x', domain: [0, 1.15], color: muted, dashed: true, label: 'mv', labelAt: 1.12 }
  - { type: function, fn: '0.25x/sqrt(1 - x^2)', domain: [0, 0.971] }
```

**The speed limit.** As $v$ approaches $c$, the fraction $\dfrac{v^2}{c^2}$ approaches 1 and the square root approaches 0. So the momentum grows without limit.

A net force changes momentum: the [impulse](/physics/learn/phys.motion.impulse) $F\,\Delta t$ equals the change in momentum. This is still true at high speeds. To reach $c$, an object would need an *infinite* momentum. No force that acts for a limited time can supply it. So **no object with mass can reach the speed of light**.

If you keep pushing with a constant force, the momentum keeps growing at a steady rate. But the speed grows more and more slowly. It gets closer to $c$ and never arrives.

**Speed from momentum.** To find $v$, square both sides and collect the terms with $v^2$:

$$p^2\left(1 - \frac{v^2}{c^2}\right) = m^2v^2 \qquad\text{so}\qquad p^2 = v^2\left(m^2 + \frac{p^2}{c^2}\right)$$

$$v = \frac{p}{\sqrt{m^2 + \dfrac{p^2}{c^2} } }$$

You can also type the first formula into the calculator and solve it for $v$.

**Turning fast particles.** In a magnetic field, the radius of the path still depends on the momentum in the same way as for [slow particles](/physics/learn/phys.particles.charged-particles), but with the relativistic momentum: $r = \dfrac{p}{qB}$. This is why a synchrotron must keep increasing its magnetic field, although the speed of its particles hardly changes.

## Method

1. Write the speed as a fraction of $c$. If it is below about $0.1c$, $mv$ is good enough.
2. Find $\sqrt{1 - \dfrac{v^2}{c^2} }$ first, then divide $mv$ by it.
3. For a speed, use $v = \dfrac{p}{\sqrt{m^2 + p^2/c^2} }$, and check that the result is less than $c$.
4. For a force, use $F\,\Delta t = \Delta p$ with relativistic momenta. Don't use $F = ma$.

## Worked examples

### Example 1
Find the momentum of an electron that moves at $0.800c$.

1. $\sqrt{1 - 0.800^2} = 0.600$
2. $mv = 9.11 \times 10^{-31} \times 0.800 \times 3.00 \times 10^8 = 2.186 \times 10^{-22}\ \text{kg m s}^{-1}$
3. $p = \dfrac{2.186 \times 10^{-22} }{0.600} = 3.64 \times 10^{-22}\ \text{kg m s}^{-1}$

### Example 2
A proton has a momentum of $4.00 \times 10^{-19}\ \text{kg m s}^{-1}$. Find its speed.

1. $\dfrac{p}{c} = \dfrac{4.00 \times 10^{-19} }{3.00 \times 10^8} = 1.333 \times 10^{-27}$ kg
2. $\sqrt{m^2 + \dfrac{p^2}{c^2} } = \sqrt{(1.67 \times 10^{-27})^2 + (1.333 \times 10^{-27})^2} = 2.137 \times 10^{-27}$ kg
3. $v = \dfrac{4.00 \times 10^{-19} }{2.137 \times 10^{-27} } = 1.87 \times 10^8\ \text{m s}^{-1}$, or $0.624c$

### Example 3
The speed of a proton in a synchrotron increases from $0.900c$ to $0.990c$. Find the factor by which its momentum increases.

1. At $0.900c$: $\dfrac{p_1}{mc} = \dfrac{0.900}{\sqrt{1 - 0.900^2} } = 2.065$
2. At $0.990c$: $\dfrac{p_2}{mc} = \dfrac{0.990}{\sqrt{1 - 0.990^2} } = 7.018$
3. $\dfrac{p_2}{p_1} = \dfrac{7.018}{2.065} = 3.40$. The speed increases by only 10%, but the momentum becomes more than 3 times as large.

## Watch out
- Square the fraction $\dfrac{v}{c}$ before you subtract it from 1, and don't forget the square root.
- A limit on speed isn't a limit on momentum. The momentum can grow forever.
