---
skill: meth.integrals.initial-conditions
status: draft
terms:
  - term: family of curves
    definition: A set of curves given by one equation containing an unknown constant, with one curve for each value of the constant.
  - term: initial condition
    definition: A known value of a function, such as f(0) = 5, that lets you find the constant of integration.
---
## Key ideas

**Families of curves.** An [indefinite integral](/methods/learn/meth.integrals.antidifferentiation) contains an unknown constant. If $\dfrac{dy}{dx} = \cos x$, then $y = \sin x + c$. Each value of $c$ gives a different curve. All of them together are a **family of curves**.

Every curve in the family has the same gradient at the same $x$. Changing $c$ moves the curve straight up or down. So two curves in a family are the same vertical distance apart everywhere, and they never meet.

```diagram
view: [-0.4, 6.8, -1.6, 4.6]
width: 340
axes: { x: x, y: y }
alt: "Four copies of a sine curve, one above another, all with the same gradient at each value of x. The curve through the marked point (0, 2) is highlighted"
points: { P: [0, 2] }
draw:
  - { type: function, fn: 'sin(x)', color: muted }
  - { type: function, fn: 'sin(x) + 1', color: muted }
  - { type: function, fn: 'sin(x) + 2', color: accent }
  - { type: function, fn: 'sin(x) + 3', color: muted }
  - { type: point, at: P, label: '(0, 2)', pos: ne }
```

**Finding the constant from a point.** Through each point there is exactly one curve of the family. So one point is enough to find $c$. In the picture, the curve through $(0, 2)$ has
$$2 = \sin 0 + c, \qquad \text{so} \qquad c = 2 \qquad \text{and} \qquad y = \sin x + 2.$$

A known value like this is called an **initial condition**, because it is often the value at the start, when $t = 0$. It doesn't have to be. Any one value of the function will do.

Be careful with exponentials and cosines. At $x = 0$ they aren't 0. Suppose that $f'(x) = 4e^{2x}$ and $f(0) = 5$. Then $f(x) = 2e^{2x} + c$, and
$$5 = 2e^0 + c = 2 + c, \qquad \text{so} \qquad c = 3, \text{ not } 5.$$

**Other facts that fix the constant.** You may be told something else about the curve instead of a point. Turn it into an equation for $c$. For example:

- "The least value is 7": find where the least value is, and set the height there equal to 7.
- "The line $y = 3x + 1$ is a tangent": find where the gradient is 3. The curve and the line have the same height there.

**Working back from the second derivative.** If you know $f''(x)$, integrate twice. Each integration brings its own constant, so you need two facts.

Suppose $f''(x) = 12x$, $f'(1) = 2$ and $f(1) = 5$. Integrate once:
$$f'(x) = 6x^2 + c.$$
Use $f'(1) = 2$ straight away: $6 + c = 2$, so $c = -4$. Now integrate $f'(x) = 6x^2 - 4$:
$$f(x) = 2x^3 - 4x + d.$$
Use $f(1) = 5$: $2 - 4 + d = 5$, so $d = 7$. So $f(x) = 2x^3 - 4x + 7$.

Use a different letter for the second constant. If you only have values of $f$ and none of $f'$, leave $c$ unknown. When you integrate again it becomes $cx$, and the two values give two equations for $c$ and $d$.

## Method

1. Integrate, and include the constant.
2. Turn the extra fact into an equation. Substitute it to find the constant.
3. Write the function with the constant in place.
4. If you started from $f''(x)$, do steps 1 to 3 again.
5. Check: differentiate your answer, and substitute the point.

## Worked examples

### Example 1
Find $f(x)$ if $f'(x) = 6\cos 3x$ and $f\left(\dfrac{\pi}{2}\right) = 1$.

1. $f(x) = 2\sin 3x + c$.
2. $\sin\dfrac{3\pi}{2} = -1$, so $1 = -2 + c$ and $c = 3$.
3. $f(x) = 2\sin 3x + 3$.

### Example 2
The number of bacteria in a dish changes at a rate of $\dfrac{dN}{dt} = 200e^{0.4t}$ per hour. There are 800 at the start. Find $N$ after 5 hours, to the nearest whole number.

1. $N = \dfrac{200}{0.4}e^{0.4t} + c = 500e^{0.4t} + c$.
2. When $t = 0$, $N = 800$, so $800 = 500 + c$ and $c = 300$.
3. When $t = 5$, $N = 500e^2 + 300 \approx 3995$.

### Example 3
A curve has $\dfrac{d^2y}{dx^2} = 6x - 2$ and passes through $(0, 3)$ and $(2, 1)$. Find its equation.

1. Integrate once: $\dfrac{dy}{dx} = 3x^2 - 2x + c$. No value of the gradient is given, so keep $c$.
2. Integrate again: $y = x^3 - x^2 + cx + d$.
3. At $(0, 3)$: $d = 3$.
4. At $(2, 1)$: $8 - 4 + 2c + 3 = 1$, so $2c = -6$ and $c = -3$.
5. The curve is $y = x^3 - x^2 - 3x + 3$.

## Watch out
- $c$ isn't always equal to $f(0)$. Substitute the point and work it out.
- Find the first constant before you integrate again, if you can.
- A condition on $f'$ goes into the formula for $f'$, and a condition on $f$ goes into the formula for $f$.
