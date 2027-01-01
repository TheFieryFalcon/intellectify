---
skill: meth.further-differentiation.product-quotient
status: draft
terms:
  - term: product rule
    definition: The rule for differentiating two functions multiplied together, (uv)′ = u′v + uv′.
  - term: quotient rule
    definition: The rule for differentiating one function divided by another, (u/v)′ = (u′v − uv′)/v².
---
## Key ideas

**Why we need new rules.** The derivative of a sum is the sum of the derivatives. Products don't work that way. Take $x^2 \times x^3 = x^5$, whose derivative is $5x^4$. Multiplying the separate derivatives gives $2x \times 3x^2 = 6x^3$, which is wrong.

**The product rule.** Let $u$ and $v$ be functions of $x$, and think of $uv$ as the area of a rectangle with sides $u$ and $v$. When $x$ increases by a small amount $\delta x$, the sides increase by small amounts $\delta u$ and $\delta v$.

```diagram
view: [-0.7, 6.4, -0.6, 4.4]
width: 360
alt: "A rectangle u by v that grows by a strip of width delta u, a strip of height delta v and a small corner"
points: { A: [0, 0], B: [4.6, 0], C: [4.6, 3], D: [0, 3], E: [5.6, 0], F: [5.6, 3], G: [5.6, 3.8], H: [4.6, 3.8], I: [0, 3.8] }
draw:
  - { type: polygon, points: [A, B, C, D], color: ink }
  - { type: polygon, points: [B, E, F, C], color: accent, fill: true }
  - { type: polygon, points: [D, C, H, I], color: good, fill: true }
  - { type: polygon, points: [C, F, G, H], color: muted }
  - { type: text, at: [2.3, 1.5], text: 'uv' }
  - { type: text, at: [5.1, 1.5], text: 'v\,\delta u' }
  - { type: text, at: [2.3, 3.4], text: 'u\,\delta v' }
  - { type: text, at: [2.3, -0.35], text: 'u' }
  - { type: text, at: [5.1, -0.35], text: '\delta u' }
  - { type: text, at: [-0.35, 1.5], text: 'v' }
  - { type: text, at: [-0.35, 3.4], text: '\delta v' }
```

The extra area is two strips and a small corner:
$$\delta(uv) = v\,\delta u + u\,\delta v + \delta u\,\delta v.$$

Divide everything by $\delta x$ to get an average rate of change:
$$\frac{\delta(uv)}{\delta x} = v\frac{\delta u}{\delta x} + u\frac{\delta v}{\delta x} + \delta u\frac{\delta v}{\delta x}.$$

Now let $\delta x \to 0$. The fractions become derivatives. In the last term, $\delta u \to 0$, so the whole term disappears. What is left is the **product rule**:
$$\frac{d}{dx}(uv) = \frac{du}{dx}v + u\frac{dv}{dx}, \qquad \text{or} \qquad (uv)' = u'v + uv'.$$

In words: differentiate the first and keep the second, then keep the first and differentiate the second, and add.

Check it on $x^2 \times x^3$. Here $u = x^2$ and $v = x^3$, so $u' = 2x$ and $v' = 3x^2$. The rule gives $2x \times x^3 + x^2 \times 3x^2 = 2x^4 + 3x^4 = 5x^4$, as it should.

**The quotient rule.** Let $y = \dfrac{u}{v}$, where $v \ne 0$. Then $u = yv$, which is a product, so the product rule gives
$$u' = y'v + yv'.$$

We want $y'$. Rearrange, and replace $y$ with $\dfrac{u}{v}$:
$$y' = \frac{u' - yv'}{v} = \frac{u' - \frac{u}{v}v'}{v}.$$

Multiply the top and bottom by $v$. This is the **quotient rule**:
$$\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{u'v - uv'}{v^2}.$$

The order on top matters, because of the minus sign. Start with the derivative of the *top*.

For example, let $y = \dfrac{x}{x + 1}$. With $u = x$ and $v = x + 1$, both derivatives are 1:
$$\frac{dy}{dx} = \frac{1 \times (x + 1) - x \times 1}{(x + 1)^2} = \frac{1}{(x + 1)^2}.$$

**Choosing a rule.** Look for an easier form first.
- If every term on top can be divided by the bottom, divide: $\dfrac{x^3 + 5x}{x} = x^2 + 5$ needs no quotient rule.
- If a product of short brackets expands quickly, you can expand it instead.
- If the bottom is a number, it is just a constant factor: $\dfrac{x^2 + 1}{4} = \dfrac{1}{4}(x^2 + 1)$.
- Otherwise, use the product rule for something times something, and the quotient rule for something over something.

**Simplifying the result.** How far to simplify depends on what comes next.
- To find a gradient at a point, substitute straight away.
- To find stationary points, simplify the top and factorize it. A fraction is 0 when its top is 0 and its bottom isn't.
- Leave the bottom as a square. It is positive wherever the function is defined, so the sign of the derivative is the sign of the top.

**Rules without formulas.** The rules only need the values of $u$, $v$, $u'$ and $v'$ at the point. So they work when the functions are given by a table or a graph.

## Method

1. Decide whether a rule is needed, and which one.
2. Write down $u$ and $v$, and find $u'$ and $v'$.
3. Substitute into the rule, with brackets around each expression.
4. Substitute the $x$-value, or expand and simplify the top.

## Worked examples

### Example 1
Differentiate $y = (x^2 + 1)(3x - 4)$.

1. Let $u = x^2 + 1$ and $v = 3x - 4$. Then $u' = 2x$ and $v' = 3$.
2. $\dfrac{dy}{dx} = 2x(3x - 4) + (x^2 + 1) \times 3$.
3. Expand: $6x^2 - 8x + 3x^2 + 3 = 9x^2 - 8x + 3$.

### Example 2
Find the gradient of $y = \dfrac{x^2}{2x - 1}$ at $x = 2$.

1. Let $u = x^2$ and $v = 2x - 1$. Then $u' = 2x$ and $v' = 2$.
2. At $x = 2$: $u = 4$, $v = 3$, $u' = 4$, $v' = 2$.
3. $\dfrac{dy}{dx} = \dfrac{4 \times 3 - 4 \times 2}{3^2} = \dfrac{4}{9}$.

### Example 3
Find the stationary points of $y = \dfrac{x^2 + 5}{x - 2}$.

1. $\dfrac{dy}{dx} = \dfrac{2x(x - 2) - (x^2 + 5)}{(x - 2)^2} = \dfrac{x^2 - 4x - 5}{(x - 2)^2}$.
2. The top is $(x - 5)(x + 1)$, which is 0 at $x = 5$ and $x = -1$. The bottom isn't 0 at either value.
3. At $x = 5$, $y = \dfrac{30}{3} = 10$. At $x = -1$, $y = \dfrac{6}{-3} = -2$.
4. The stationary points are $(5, 10)$ and $(-1, -2)$.

## Watch out
- $(uv)'$ is not $u'v'$, and $\left(\dfrac{u}{v}\right)'$ is not $\dfrac{u'}{v'}$.
- In the quotient rule, put brackets around the whole of $u$ before subtracting $uv'$.
- A stationary point needs the top of the derivative to be 0. Where the bottom is 0, the function isn't defined.
