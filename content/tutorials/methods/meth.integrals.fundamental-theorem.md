---
skill: meth.integrals.fundamental-theorem
status: draft
terms:
  - term: signed area function
    definition: The function F(x) = ∫ₐˣ f(t) dt, which gives the signed area under y = f(t) from a fixed start a to a moving end x.
  - term: fundamental theorem of calculus
    definition: Integrating and differentiating undo each other. The derivative of ∫ₐˣ f(t) dt is f(x), and ∫ₐᵇ f(x) dx = F(b) − F(a) if F′(x) = f(x).
---
## Key ideas

**Two meanings of ∫.** So far there have been two separate ideas. An [indefinite integral](/methods/learn/meth.integrals.antidifferentiation) is an antiderivative. A [definite integral](/methods/learn/meth.integrals.definite-integrals) is a signed area, found as a limit of sums. In fact the two are connected, and the connection gives a quick way to find areas exactly.

**The signed area function.** Fix the left end of an interval at $a$, and let the right end $x$ move. The signed area from $a$ to $x$ then depends on $x$, so it is a function:
$$F(x) = \int_a^x f(t)\,dt.$$

This is the **signed area function**. The letter inside is $t$, because $x$ is already used for the moving end.

Take $f(t) = 2t$ and $a = 0$. The region from 0 to $x$ is a triangle with base $x$ and height $2x$. So $F(x) = \dfrac{1}{2} \times x \times 2x = x^2$. Notice that the derivative of $x^2$ is $2x$, which is the function we started with. This isn't a coincidence.

**Differentiating an integral.** How fast does the area grow as $x$ moves? Move the end a small distance $h$ to the right. The extra area is $F(x + h) - F(x)$.

```diagram
view: [-0.6, 5.8, -0.9, 4.4]
width: 340
axes: { x: t, y: y }
alt: "The region under a rising curve from a to x is labeled F(x). Next to it a thin strip from x to x + h is shaded"
points: { A: [0.7, 0], X: [3.6, 0], Y: [4.2, 0], P: [3.6, '1 + 0.15*3.6^2'], Q: [4.2, '1 + 0.15*3.6^2'], R: [4.2, '1 + 0.15*4.2^2'], S: [0.7, '1 + 0.15*0.7^2'] }
draw:
  - { type: polygon, points: [X, Y, Q, P], fill: true, color: good }
  - { type: function, fn: '1 + 0.15x^2', domain: [0.2, 4.7], color: accent, label: 'y = f(t)', labelAt: 1.6 }
  - { type: segment, from: A, to: S, color: muted }
  - { type: segment, from: X, to: P, color: muted }
  - { type: segment, from: Y, to: R, color: muted }
  - { type: text, at: [0.7, -0.4], text: 'a' }
  - { type: text, at: [3.5, -0.4], text: 'x' }
  - { type: text, at: [4.45, -0.4], text: 'x + h' }
  - { type: text, at: [2.2, 0.8], text: 'F(x)' }
```

If the curve is rising, this thin strip contains a rectangle of height $f(x)$ and is inside a rectangle of height $f(x + h)$. Both have width $h$, so
$$f(x) \times h \le F(x + h) - F(x) \le f(x + h) \times h.$$

Divide by $h$:
$$f(x) \le \frac{F(x + h) - F(x)}{h} \le f(x + h).$$

Now let $h \to 0$. The graph has no breaks, so the right side approaches $f(x)$. The fraction in the middle is trapped, and it approaches $f(x)$ too. But the limit of that fraction is the derivative of $F$. So $F'(x) = f(x)$:
$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x).$$

The same argument works for a falling curve, with the inequalities the other way round, and for a strip to the left of $x$. This is the first part of the **fundamental theorem of calculus**. The area under the graph grows at a rate equal to the height of the graph.

For example, $\dfrac{d}{dx}\displaystyle\int_3^x \sqrt{t^2 + 1}\,dt = \sqrt{x^2 + 1}$. The starting point 3 makes no difference to the derivative.

**Evaluating definite integrals.** By the first part, $\int_a^x f(t)\,dt$ is an antiderivative of $f$. Let $F$ be *any* antiderivative of $f$. Two antiderivatives differ by a constant, so
$$\int_a^x f(t)\,dt = F(x) + c.$$

At $x = a$ the interval has no width, so the left side is 0. So $0 = F(a) + c$ and $c = -F(a)$. Now put $x = b$:
$$\int_a^b f(x)\,dx = F(b) - F(a).$$

This is the second part of the theorem. To find a definite integral, find an antiderivative, and take its value at the bottom limit away from its value at the top limit. We write the step in between with square brackets:
$$\int_1^3 (2x + 5)\,dx = \Big[x^2 + 5x\Big]_1^3 = (9 + 15) - (1 + 5) = 18.$$

There is no need for $+\,c$. It would appear in both values and cancel.

The theorem needs a graph with no breaks between $a$ and $b$. It can't be used for $\int_{-1}^1 \dfrac{1}{x^2}\,dx$, because the function isn't defined at 0.

**Integrating a derivative.** If the integrand is itself a derivative, the antiderivative is already known:
$$\int_a^b f'(x)\,dx = f(b) - f(a).$$

So the integral of a rate of change is the total change. If $f(2) = 7$ and $f(6) = 4$, then $\int_2^6 f'(x)\,dx = 4 - 7 = -3$, whatever $f$ does in between.

**Integrals with an unknown limit.** If a limit is unknown, evaluate the integral as usual, with the letter in place. That gives an equation to solve. Check each solution against any conditions in the question.

## Method

**To evaluate $\int_a^b f(x)\,dx$**

1. Rewrite the integrand if you need to, and find an antiderivative $F(x)$.
2. Write it in square brackets with the limits.
3. Substitute the top limit, then the bottom limit, each in its own brackets.
4. Subtract.

**To work with $F(x) = \int_a^x f(t)\,dt$**

1. $F(a) = 0$.
2. $F'(x) = f(x)$. So $F$ has stationary points where $f(x) = 0$, and rises where $f(x) > 0$.
3. $F''(x) = f'(x)$. So $F$ has points of inflection where $f$ has turning points.

## Worked examples

### Example 1
Find $\displaystyle\int_0^{\frac{\pi}{4}} 6\sin 2x\,dx$.

1. An antiderivative of $6\sin 2x$ is $-3\cos 2x$.
2. $\Big[-3\cos 2x\Big]_0^{\frac{\pi}{4}} = \left(-3\cos\dfrac{\pi}{2}\right) - (-3\cos 0) = 0 + 3 = 3$.

### Example 2
Let $F(x) = \displaystyle\int_0^x (t^2 - 5t + 4)\,dt$. Find where $F$ has a local minimum, and its value there.

1. $F'(x) = x^2 - 5x + 4 = (x - 1)(x - 4)$, which is 0 at $x = 1$ and $x = 4$.
2. $F''(x) = 2x - 5$. At $x = 4$ this is 3, which is positive, so the local minimum is at $x = 4$. (At $x = 1$ it is $-3$, so that is a local maximum.)
3. $F(4) = \left[\dfrac{t^3}{3} - \dfrac{5t^2}{2} + 4t\right]_0^4 = \dfrac{64}{3} - 40 + 16 = -\dfrac{8}{3}$.

### Example 3
Find $k > 1$ if $\displaystyle\int_1^k \frac{6}{x^2}\,dx = 4$.

1. The integrand is $6x^{-2}$, with antiderivative $-\dfrac{6}{x}$.
2. $\left[-\dfrac{6}{x}\right]_1^k = -\dfrac{6}{k} + 6$.
3. So $6 - \dfrac{6}{k} = 4$, which gives $\dfrac{6}{k} = 2$ and $k = 3$.

## Watch out
- At the bottom limit, the antiderivative often isn't 0. $e^0 = 1$ and $\cos 0 = 1$.
- $\dfrac{d}{dx}\displaystyle\int_x^b f(t)\,dt = -f(x)$, because swapping the limits changes the sign.
- Put each substituted value in brackets, so that the minus sign applies to all of it.
