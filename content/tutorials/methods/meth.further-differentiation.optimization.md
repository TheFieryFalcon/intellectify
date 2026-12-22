---
skill: meth.further-differentiation.optimization
status: draft
---
## Key ideas

**What is new here.** You have already met [optimization](/methods/learn/meth.differentiation.optimization) with polynomials: write the quantity as a function of one variable, find its domain, and compare the stationary points with the ends. The plan stays the same. Now the functions can be fractions, roots, exponentials and trigonometric functions, and the second derivative gives a new way to justify the answer.

**Using the second derivative test.** Suppose that $f'(c) = 0$. From [concavity](/methods/learn/meth.further-differentiation.concavity), $f''(c) > 0$ means a local minimum and $f''(c) < 0$ means a local maximum.

For example, a rectangle has area 100 cm². If one side is $x$ cm, the other is $\dfrac{100}{x}$ cm, and the perimeter is
$$P = 2x + \frac{200}{x}, \qquad x > 0.$$

Then $\dfrac{dP}{dx} = 2 - \dfrac{200}{x^2}$, which is 0 when $x^2 = 100$, so $x = 10$. The second derivative is $\dfrac{d^2P}{dx^2} = \dfrac{400}{x^3}$. At $x = 10$ it is positive, so this is a local minimum.

**From local to global.** The test only looks at the curve close to one point. To say that the value is the least on the *whole* domain, you need one more sentence.

- If the second derivative is positive on the whole domain, the curve is concave up all the way. It lies above its horizontal tangent at $x = c$, so the local minimum is the global minimum.
- In the same way, if it is negative on the whole domain, the local maximum is the global maximum.
- Otherwise, compare the value with the values at the ends of the domain.

In the example, $\dfrac{400}{x^3} > 0$ for every $x > 0$. So the perimeter is least when $x = 10$, and the least perimeter is 40 cm.

```diagram
view: [-3, 40, -8, 72]
width: 260
axes: { x: x, y: P }
alt: "The graph of P = 2x + 200/x for x > 0. It falls steeply from very large values, has its lowest point at (10, 40) and then rises"
points: { M: [10, 40], L: [2, 40], R: [24, 40] }
draw:
  - { type: function, fn: '2x + 200/x', domain: [2.8, 34], color: accent }
  - { type: segment, from: L, to: R, color: muted, dashed: true }
  - { type: point, at: M, label: '(10, 40)', pos: s }
```

**Domains without ends.** Here $x$ can be any positive number, so there are no end values to compare with. Look at what happens *toward* each end instead. As $x$ approaches 0, $\dfrac{200}{x}$ grows without limit. As $x$ grows, $2x$ grows without limit. So neither end gives a smaller perimeter.

**Costs and rates.** Many costs have one part that goes up with $x$ and one that goes down. A faster truck burns more fuel, but the driver is paid for fewer hours. The best choice balances the two.

Watch what the cost is *per*. If a truck costs $C$ dollars per hour to run and travels at $v$ km/h, then a trip of $D$ km takes $\dfrac{D}{v}$ hours and costs $\dfrac{CD}{v}$ dollars.

**Exponential functions.** After differentiating, take out the exponential. It is never 0, so the other factor gives the stationary points. The sign of the other factor also tells you whether the function is rising or falling.

**Using an angle as the variable.** When lengths are linked by a right-angled triangle, an angle is often the easiest variable. A rectangle inside a circle of radius $r$ has a diagonal of length $2r$. If $\theta$ is the angle between the diagonal and the base, the sides are $2r\cos\theta$ and $2r\sin\theta$, and no square roots appear.

Differentiate with $\theta$ in radians. The derivative often gives an equation such as $a\sin\theta = b\cos\theta$. Divide by $\cos\theta$ to get $\tan\theta = \dfrac{b}{a}$. The domain is usually $0 < \theta < \dfrac{\pi}{2}$.

## Method

1. Choose the variable. Write the quantity to optimize as a function of it, using the constraint to remove any other variable.
2. Write down the domain.
3. Differentiate, factorize and solve $f'(x) = 0$. Keep only the solutions in the domain.
4. Show what kind of point it is, with the second derivative or with the sign of $f'$ on each side.
5. Show that it is the best on the whole domain: check the ends, or use concavity on the whole domain.
6. Answer the question that was asked, with units.

## Worked examples

### Example 1
The number of people who have a cold $t$ days after an outbreak starts is modeled by $N = 60te^{-\frac{t}{4}}$, for $t \ge 0$. When is $N$ greatest?

1. By the product rule, $\dfrac{dN}{dt} = 60e^{-\frac{t}{4}} - 15te^{-\frac{t}{4}} = 15(4 - t)e^{-\frac{t}{4}}$.
2. The exponential is never 0, so $\dfrac{dN}{dt} = 0$ only when $t = 4$.
3. The derivative is positive for $t < 4$ and negative for $t > 4$. So $N$ rises until $t = 4$ and falls after that.
4. $N$ is greatest 4 days after the outbreak starts.

### Example 2
Find the greatest area of a rectangle inside a circle of radius 3 cm.

1. Let $\theta$ be the angle between a diagonal and the base. The sides are $6\cos\theta$ and $6\sin\theta$, so $A = 36\sin\theta\cos\theta$, for $0 < \theta < \dfrac{\pi}{2}$.
2. By the product rule, $\dfrac{dA}{d\theta} = 36(\cos^2\theta - \sin^2\theta)$.
3. This is 0 when $\cos\theta = \sin\theta$ (both are positive), so $\tan\theta = 1$ and $\theta = \dfrac{\pi}{4}$.
4. For smaller angles $\cos\theta > \sin\theta$, so the derivative is positive. For larger angles it is negative. So this is the maximum.
5. $A = 36 \times \dfrac{1}{\sqrt{2}} \times \dfrac{1}{\sqrt{2}} = 18$. The greatest area is 18 cm², when the rectangle is a square.

### Example 3
It costs $50 + \dfrac{v^2}{8}$ dollars per hour to run a boat at $v$ km/h. Its top speed is 30 km/h. Find the cheapest speed for a 60 km trip.

1. The trip takes $\dfrac{60}{v}$ hours, so it costs $C = \dfrac{60}{v}\left(50 + \dfrac{v^2}{8}\right) = \dfrac{3000}{v} + \dfrac{15v}{2}$, for $0 < v \le 30$.
2. $\dfrac{dC}{dv} = -\dfrac{3000}{v^2} + \dfrac{15}{2}$, which is 0 when $v^2 = 400$, so $v = 20$. This is in the domain.
3. $\dfrac{d^2C}{dv^2} = \dfrac{6000}{v^3}$, which is positive for every $v$ in the domain. So this is the global minimum.
4. The cheapest speed is 20 km/h.

## Watch out
- $f''(c) > 0$ only proves a *local* minimum. Say why it is the least on the whole domain.
- A stationary point outside the domain doesn't count. Then the best value is at an end.
- Don't assume that a stationary point is the kind you want. Check it.
