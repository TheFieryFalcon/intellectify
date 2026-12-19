---
skill: spec.differential-equations.motion
status: draft
terms:
  - term: simple harmonic motion
    definition: Motion in a line whose acceleration is always toward a fixed point and proportional to the distance from it.
---
## Key ideas

**Three ways to write acceleration.** For a particle moving in a line with position $x$, velocity $v$ and acceleration $a$:
$$a = \frac{dv}{dt} = v\frac{dv}{dx} = \frac{d}{dx}\left(\tfrac{1}{2}v^2\right).$$
The middle form is the chain rule: $\dfrac{dv}{dt} = \dfrac{dv}{dx}\cdot\dfrac{dx}{dt} = \dfrac{dv}{dx}\cdot v$. The last form is the same thing, since $\dfrac{d}{dx}\left(\tfrac{1}{2}v^2\right) = v\dfrac{dv}{dx}$; it was used for [motion with vectors](/specialist/learn/spec.vectors-3d.motion) when $a$ depends on $x$.

**Choosing the form.** Each form turns the motion into a [separable differential equation](/specialist/learn/spec.differential-equations.separable). Choose by what $a$ depends on and what you want:
- $a$ in terms of $t$: integrate $\dfrac{dv}{dt} = a$ with respect to $t$.
- $a$ in terms of $v$, with time wanted: separate $\dfrac{dv}{dt} = f(v)$.
- $a$ in terms of $v$, with distance wanted: separate $v\dfrac{dv}{dx} = f(v)$.
- $a$ in terms of $x$: integrate $\dfrac{d}{dx}\left(\tfrac{1}{2}v^2\right) = f(x)$ with respect to $x$.

For example, a boat coasting with resistance $a = -0.1v^2$ slows from 20 m/s to 10 m/s. For the distance, $v\dfrac{dv}{dx} = -0.1v^2$ gives $\dfrac{1}{v}\dfrac{dv}{dx} = -0.1$. Integrate from the start ($x = 0$, $v = 20$) to the distance $x$ where $v = 10$:
$$\int_{20}^{10} \frac{1}{v}\,dv = \int_0^{x} -0.1\,dx, \quad\text{so}\quad \ln 10 - \ln 20 = -0.1x.$$
So $0.1x = \ln 2$ and $x = 10\ln 2 \approx 6.9$ m.

**Simple harmonic motion.** A particle is in **simple harmonic motion** when its acceleration always points toward a fixed point, the center, and is proportional to its distance from it. With the center at the origin:
$$\ddot{x} = -n^2x, \quad n > 0.$$
Springs, pendulums swinging through small angles and tides all move like this.

**The solution.** Try $x = A\sin(nt + \alpha)$. Differentiating twice gives $\ddot{x} = -n^2A\sin(nt + \alpha) = -n^2x$, so it works for any $A$ and $\alpha$ (and so does $A\cos(nt + \alpha)$). So the particle oscillates between $-A$ and $A$:
- the [amplitude](/specialist/learn/spec.trigonometry.equations-graphs) is $A$;
- the period is $\dfrac{2\pi}{n}$, since $\sin$ repeats each time $nt$ increases by $2\pi$; it doesn't depend on the amplitude;
- $\alpha$ sets where the particle is at $t = 0$.

```diagram
view: [-0.4, 7, -3.4, 3.4]
width: 300
axes: { x: 't', y: 'x', ticks: ['pi/2', 4] }
alt: "Graph of x = 2 cos 2t: it oscillates between -2 and 2 with period pi; the center x = 0 is where the speed is greatest, and the ends x = 2 and -2 are where the particle stops"
draw:
  - { type: function, fn: '2cos(2x)', domain: [0, 6.8] }
  - { type: line, y: 2, dashed: true, color: muted }
  - { type: line, y: -2, dashed: true, color: muted }
  - { type: text, at: [6.3, 2.45], text: 'x = A', pos: c }
  - { type: text, at: [6.3, -2.5], text: 'x = -A', pos: c }
```

**Speed and position.** Use $\dfrac{d}{dx}\left(\tfrac{1}{2}v^2\right) = -n^2x$ and integrate with respect to $x$: $\tfrac{1}{2}v^2 = -\tfrac{1}{2}n^2x^2 + c$. The particle stops ($v = 0$) at the ends, $x = \pm A$, so $c = \tfrac{1}{2}n^2A^2$ and
$$v^2 = n^2\left(A^2 - x^2\right).$$
So the speed is greatest at the center, where it is $nA$. The acceleration $-n^2x$ is greatest in size at the ends, where it is $n^2A$.

**A center that isn't the origin.** If $\ddot{x} = -n^2(x - c)$, the motion is the same with everything measured from $x = c$: $x = c + A\sin(nt + \alpha)$ and $v^2 = n^2\left(A^2 - (x - c)^2\right)$.

**Showing a motion is simple harmonic.** Differentiate $x(t)$ twice and write $\ddot{x}$ in the form $-n^2(x - c)$. For example, $x = 3 + 2\cos 4t$ gives $\dot{x} = -8\sin 4t$ and $\ddot{x} = -32\cos 4t$. Since $2\cos 4t = x - 3$, this is $\ddot{x} = -16(x - 3)$: simple harmonic motion about $x = 3$, with $n = 4$, period $\dfrac{\pi}{2}$ and amplitude 2.

## Method

1. Decide what $a$ depends on and what is asked, and choose $\dfrac{dv}{dt}$, $v\dfrac{dv}{dx}$ or $\dfrac{d}{dx}\left(\tfrac{1}{2}v^2\right)$.
2. Separate and integrate, using the starting values to find constants.
3. For simple harmonic motion, find $n$, the center and the amplitude. Then use period $\dfrac{2\pi}{n}$, $v^2 = n^2\left(A^2 - (x - c)^2\right)$, greatest speed $nA$ and greatest acceleration $n^2A$.

## Worked examples

### Example 1
A particle has $a = -2v$, starting at $x = 0$ with $v = 10$. Find $v$ and $x$ in terms of $t$, and how far it travels in all.

1. $a$ depends on $v$ and time is wanted, so separate $\dfrac{dv}{dt} = -2v$: $\displaystyle\int \frac{1}{v}\,dv = \int -2\,dt$, so $\ln v = -2t + c$ and $v = Ae^{-2t}$. At $t = 0$, $v = 10$, so $v = 10e^{-2t}$.
2. Integrate $v$: $x = \displaystyle\int 10e^{-2t}\,dt = -5e^{-2t} + c$. At $t = 0$, $x = 0$, so $c = 5$ and $x = 5\left(1 - e^{-2t}\right)$.
3. As $t$ grows, $x$ approaches 5: it travels 5 units in all, never quite stopping.

### Example 2
A particle moves in simple harmonic motion with period $\pi$ s and amplitude 5 m. Find its greatest speed, its greatest acceleration, and its speed 3 m from the center.

1. Period $\dfrac{2\pi}{n} = \pi$, so $n = 2$.
2. Greatest speed $nA = 10$ m/s; greatest acceleration $n^2A = 20$ m/s².
3. $v^2 = 4(25 - 9) = 64$, so the speed is 8 m/s.

### Example 3
Show that $x = 1 + 3\sin\left(2t + \dfrac{\pi}{6}\right)$ is simple harmonic motion, and find its center, amplitude and period.

1. $\dot{x} = 6\cos\left(2t + \dfrac{\pi}{6}\right)$ and $\ddot{x} = -12\sin\left(2t + \dfrac{\pi}{6}\right)$. Since $3\sin\left(2t + \dfrac{\pi}{6}\right) = x - 1$, this is $\ddot{x} = -4(x - 1)$.
2. This is $\ddot{x} = -n^2(x - c)$ with $n = 2$ and $c = 1$: simple harmonic motion about $x = 1$.
3. Amplitude 3, period $\dfrac{2\pi}{2} = \pi$.

## Watch out
- Use $v\dfrac{dv}{dx}$ when the question is about distance, $\dfrac{dv}{dt}$ when it is about time.
- In simple harmonic motion the period depends on $n$ only, not the amplitude.
- Measure from the center: $v^2 = n^2\left(A^2 - (x - c)^2\right)$, not $A^2 - x^2$, when $c \ne 0$.
