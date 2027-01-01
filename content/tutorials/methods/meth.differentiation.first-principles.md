---
skill: meth.differentiation.first-principles
status: draft
terms:
  - term: limit
    definition: The number that an expression gets as close as you like to as its variable approaches a given value.
  - term: derivative
    definition: The function f′(x) that gives the gradient of the graph of f at each value of x, found as the limit of the difference quotient.
  - term: first principles
    definition: Finding a derivative directly from its definition as a limit, without using rules.
---
## Key ideas

**From a chord to a single point.** A [difference quotient](/methods/learn/meth.differentiation.rates-of-change) gives the gradient of a chord between $x$ and $x + h$. What is the gradient of a curve *at one point*? We can't use $h = 0$, because $\dfrac{f(x) - f(x)}{0}$ is $\dfrac{0}{0}$, which has no value. Instead, we make $h$ smaller and smaller, and see where the gradient of the chord is heading.

```diagram
view: [-0.6, 5, -1.3, 5.6]
width: 260
axes: { x: x, y: y }
alt: "A curve with two dashed lines through a point P and points Q and R further along the curve. As the second point moves closer to P, the lines turn toward the solid line that just touches the curve at P"
points: { P: [2, 1], Q: [4, 4], R: [3, 2.25] }
draw:
  - { type: function, fn: 'x^2/4', color: accent }
  - { type: line, slope: 1.5, intercept: -2, color: muted, dashed: true }
  - { type: line, slope: 1.25, intercept: -1.5, color: muted, dashed: true }
  - { type: line, slope: 1, intercept: -1, color: good }
  - { type: point, at: P, label: P, pos: nw }
  - { type: point, at: Q, label: Q, pos: nw }
  - { type: point, at: R, label: R, pos: nw }
```

For $f(x) = x^2$ at $x = 3$:

| $h$ | $1$ | $0.1$ | $0.01$ | $0.001$ | $-0.001$ | $-0.01$ |
|---|---|---|---|---|---|---|
| $\dfrac{f(3 + h) - f(3)}{h}$ | $7$ | $6.1$ | $6.01$ | $6.001$ | $5.999$ | $5.99$ |

The values close in on 6 from both sides. A negative $h$ puts the second point to the left of $x = 3$.

**Limits.** The number that the values close in on is called the **limit**. We write
$$\lim_{h \to 0} \frac{f(3 + h) - f(3)}{h} = 6,$$
and read it as "the limit, as $h$ approaches 0, is 6". The expression never has to equal 6. It only has to get as close to 6 as we like when $h$ is close enough to 0.

**Why the limit is exactly 6.** Algebra removes the guesswork. For $h \ne 0$,
$$\frac{(3 + h)^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h.$$
As $h \to 0$, $6 + h \to 6$. Once the $h$ on the bottom has canceled, nothing goes wrong at $h = 0$, so the limit can be read off.

**The derivative.** Doing this for a general $x$ gives a new function, which tells you the gradient of $f$ everywhere. It is the **derivative** of $f$, written $f'(x)$ and read "f dash of x":
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}.$$

Finding a derivative from this definition is called differentiating from **first principles**. For $f(x) = x^2$, the difference quotient is $2x + h$, so $f'(x) = 2x$. At $x = 3$ this is 6, as before. At $x = -1$ the gradient is $-2$.

**Leibniz notation.** With $\delta x$ for the change in $x$ and $\delta y$ for the change in $y$, the same limit is written
$$\frac{dy}{dx} = \lim_{\delta x \to 0} \frac{\delta y}{\delta x}.$$

So if $y = x^2$, then $\dfrac{dy}{dx} = 2x$. This means the same as $f'(x) = 2x$. The symbol $\dfrac{dy}{dx}$ is one symbol for the limit, not a fraction with $dy$ on the top. You can also write $\dfrac{d}{dx}(x^2) = 2x$, where $\dfrac{d}{dx}$ means "the derivative of". With other letters, such as $s$ depending on $t$, it is $\dfrac{ds}{dt}$.

**Estimating a derivative.** When the algebra is too hard, use a small $h$ and a calculator. For $f(x) = 2^x$ at $x = 1$, taking $h = 0.001$ gives
$$f'(1) \approx \frac{2^{1.001} - 2}{0.001} \approx 1.387.$$
Try a smaller $h$, or a negative one. The decimal places that stay the same are the ones you can trust.

**The derivative of $x^n$.** From first principles, $x^2$ gives $2x$ and $x^3$ gives $3x^2$. To see the pattern for any positive whole number $n$, use the [binomial expansion](/methods/learn/meth.probability.binomial-expansion):
$$(x + h)^n = x^n + nx^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \cdots + h^n.$$

Subtract $x^n$ and divide by $h$:
$$\frac{(x + h)^n - x^n}{h} = nx^{n-1} + \binom{n}{2}x^{n-2}h + \cdots + h^{n-1}.$$

Every term after the first still has a factor of $h$, so it approaches 0. Only the first is left:
$$\frac{d}{dx}(x^n) = nx^{n-1}.$$

For example, $\dfrac{d}{dx}(x^5) = 5x^4$. Bring the index to the front, then lower it by 1. In particular, $\dfrac{d}{dx}(x) = 1$, since $y = x$ has gradient 1.

## Method

To differentiate $f(x)$ from first principles:

1. Write $f(x + h)$ and expand it.
2. Subtract $f(x)$. Every term without an $h$ should cancel.
3. Divide by $h$ and simplify, until there is no $h$ on the bottom.
4. Let $h \to 0$. Keep writing $\displaystyle\lim_{h \to 0}$ on each line until this step.

## Worked examples

### Example 1
Write down the derivative of $x^8$, and find its value at $x = -1$.

1. By the rule, $\dfrac{d}{dx}(x^8) = 8x^7$.
2. At $x = -1$, this is $8 \times (-1)^7 = -8$.

### Example 2
Differentiate $f(x) = 4x^2 - 3x$ from first principles.

1. $f(x + h) = 4(x + h)^2 - 3(x + h) = 4x^2 + 8xh + 4h^2 - 3x - 3h$.
2. $f(x + h) - f(x) = 8xh + 4h^2 - 3h$.
3. Then
$$f'(x) = \lim_{h \to 0} \frac{8xh + 4h^2 - 3h}{h} = \lim_{h \to 0} (8x + 4h - 3) = 8x - 3.$$

### Example 3
Find $\displaystyle\lim_{h \to 0} \frac{(5 + h)^3 - 125}{h}$ by recognizing it as a derivative.

1. Compare it with $\displaystyle\lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$. Here $f(x) = x^3$ and $x = 5$, since $5^3 = 125$.
2. So the limit is $f'(5)$, where $f'(x) = 3x^2$.
3. The limit is $3 \times 25 = 75$.

## Watch out
- Don't put $h = 0$ before the $h$ on the bottom has canceled.
- $\displaystyle\lim_{h \to 0}$ stays in front until you take the limit. It is $=$ all the way, not $\approx$.
- The rule $nx^{n-1}$ is for a power of $x$. It doesn't work on $2^x$, where the variable is in the index.
