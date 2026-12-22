---
skill: meth.differentiation.antiderivatives
status: draft
terms:
  - term: antiderivative
    definition: A function whose derivative is the given function. For example, x³ is an antiderivative of 3x².
  - term: constant of integration
    definition: The unknown constant, written + c, in the general antiderivative. An extra fact about the function is needed to find it.
---
## Key ideas

**Going backward.** Differentiating takes a function to its gradient. Now suppose you know the gradient and want the function. If $f'(x) = 2x$, one answer is $f(x) = x^2$, because the derivative of $x^2$ is $2x$. We say that $x^2$ is an **antiderivative** of $2x$.

**There isn't just one.** The derivative of $x^2 + 5$ is also $2x$, and so is the derivative of $x^2 - 3$. A constant disappears when you differentiate, so going backward you can't tell what it was.

On a graph, adding a constant moves the curve up or down without changing any gradient. So all the curves with $\dfrac{dy}{dx} = 2x$ are copies of $y = x^2$ at different heights.

```diagram
view: [-2.8, 2.8, -2.6, 5]
width: 250
axes: { x: x, y: y, ticks: 1 }
alt: "Three copies of the parabola y = x squared, one above another. At x = 1 their tangents are parallel"
draw:
  - { type: function, fn: 'x^2 + 2', color: muted }
  - { type: function, fn: 'x^2', color: accent }
  - { type: function, fn: 'x^2 - 2', color: muted }
  - { type: function, fn: '2x + 1', color: good, dashed: true, domain: [0.4, 1.6] }
  - { type: function, fn: '2x - 1', color: good, dashed: true, domain: [0.4, 1.6] }
  - { type: function, fn: '2x - 3', color: good, dashed: true, domain: [0.4, 1.6] }
```

There are no others. Suppose $f$ and $g$ have the same derivative. Then $f(x) - g(x)$ has derivative 0 everywhere, so its graph never rises or falls. It is a horizontal line, so $f(x) - g(x)$ is a constant.

We show this by writing $+\,c$. The general antiderivative of $2x$ is $x^2 + c$, where $c$ can be any number. It is called the **constant of integration**.

**The rule for powers.** Differentiating $x^n$ brings the index to the front and lowers it by 1. To go backward, do the opposite steps in the opposite order: *raise the index by 1, then divide by the new index*. For $n = 0, 1, 2, \ldots$, the general antiderivative of $x^n$ is
$$\frac{x^{n+1}}{n + 1} + c.$$

To check it, differentiate: $\dfrac{1}{n + 1} \times (n + 1)x^n = x^n$. For example, an antiderivative of $x^4$ is $\dfrac{x^5}{5}$.

A constant such as 7 is $7x^0$, so its antiderivative is $7x$. This makes sense, because the line $y = 7x$ has gradient 7.

**Polynomials.** The [derivative works term by term](/methods/learn/meth.differentiation.polynomial-derivatives), with numbers staying in front, so antiderivatives do too. If
$$\frac{dy}{dx} = 6x^2 - 4x + 7, \qquad \text{then} \qquad y = 6 \times \frac{x^3}{3} - 4 \times \frac{x^2}{2} + 7x + c = 2x^3 - 2x^2 + 7x + c.$$

One $c$ is enough for the whole polynomial, because several unknown constants add to one unknown constant.

As with derivatives, there is no shortcut for a product. Expand the brackets first.

**Finding the constant.** One more fact, such as a point on the curve, picks out one curve from the whole family. Suppose the curve above passes through $(1, 10)$. Then
$$10 = 2 - 2 + 7 + c, \qquad \text{so} \qquad c = 3,$$
and the curve is $y = 2x^3 - 2x^2 + 7x + 3$.

The same idea works for [motion](/methods/learn/meth.differentiation.motion). Velocity is the derivative of displacement, so displacement is an antiderivative of velocity. The constant comes from knowing where the particle is at one time.

## Method

1. Write the derivative as a sum of powers, expanding if you need to.
2. For each term, raise the index by 1 and divide by the new index. Add $c$ once.
3. If a value of the function is given, substitute it to find $c$.
4. Differentiate your answer to check it.

## Worked examples

### Example 1
Find the general antiderivative of $8x^3 - 5$.

1. $8x^3$ gives $8 \times \dfrac{x^4}{4} = 2x^4$, and $-5$ gives $-5x$.
2. The general antiderivative is $2x^4 - 5x + c$.
3. Check: the derivative is $8x^3 - 5$.

### Example 2
Find $f(x)$ if $f'(x) = 3x(x - 2)$ and $f(2) = 1$.

1. Expand: $f'(x) = 3x^2 - 6x$.
2. So $f(x) = x^3 - 3x^2 + c$.
3. $f(2) = 8 - 12 + c = 1$, so $c = 5$ and $f(x) = x^3 - 3x^2 + 5$.

### Example 3
A particle moves along a line with velocity $v = 6t - 4$ m/s. When $t = 1$ its displacement is 5 m. Find its displacement when $t = 3$.

1. $x$ is an antiderivative of $v$, so $x = 3t^2 - 4t + c$.
2. At $t = 1$, $3 - 4 + c = 5$, so $c = 6$.
3. At $t = 3$, $x = 27 - 12 + 6 = 21$ m.

## Watch out
- Divide by the *new* index, not the old one.
- Don't forget $+\,c$. Without it you have found one antiderivative, not all of them.
- Substitute the given point into $f(x)$. Substituting it into $f'(x)$ tells you nothing about $c$.
