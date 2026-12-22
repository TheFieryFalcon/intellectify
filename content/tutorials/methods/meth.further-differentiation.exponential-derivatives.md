---
skill: meth.further-differentiation.exponential-derivatives
status: draft
terms:
  - term: Euler's number
    definition: The number e ≈ 2.71828. It is the base for which the graph of y = aˣ has gradient exactly 1 at x = 0.
---
## Key ideas

**Differentiating $a^x$ from first principles.** The power rule doesn't work on $y = 2^x$, because the variable is in the index. So go back to the [definition of the derivative](/methods/learn/meth.differentiation.first-principles). For $f(x) = a^x$:
$$\begin{aligned} f'(x) &= \lim_{h \to 0} \frac{a^{x+h} - a^x}{h} \\ &= \lim_{h \to 0} \frac{a^x \times a^h - a^x}{h} \\ &= a^x \times \lim_{h \to 0} \frac{a^h - 1}{h}. \end{aligned}$$

The factor $a^x$ comes outside the limit because it doesn't contain $h$. What is left is a limit with no $x$ in it, so it is just a number that depends on the base $a$.

That number has a meaning. Put $x = 0$: since $a^0 = 1$, the limit is $f'(0)$, the gradient of $y = a^x$ where it crosses the $y$-axis. So
$$\text{gradient of } a^x \text{ at any point} = a^x \times (\text{gradient at } x = 0).$$

**Estimating the limit.** Put small values of $h$ into $\dfrac{a^h - 1}{h}$ and see what number the results settle on.

| $h$ | $a = 2$ | $a = 2.7$ | $a = 2.8$ | $a = 3$ |
|---|---|---|---|---|
| $0.1$ | $0.7177$ | $1.0443$ | $1.0845$ | $1.1612$ |
| $0.01$ | $0.6956$ | $0.9982$ | $1.0349$ | $1.1047$ |
| $0.001$ | $0.6934$ | $0.9937$ | $1.0301$ | $1.0992$ |
| $0.0001$ | $0.6932$ | $0.9933$ | $1.0297$ | $1.0987$ |

For $a = 2$ the limit is about $0.693$, so the derivative of $2^x$ is about $0.693 \times 2^x$. For $a = 3$ it is about $1.099 \times 3^x$.

**The number $e$.** The limit is below 1 for $a = 2.7$ and above 1 for $a = 2.8$. Somewhere between them is one base for which the limit is exactly 1. This base is called $e$, or **Euler's number**:
$$\lim_{h \to 0} \frac{e^h - 1}{h} = 1, \qquad e = 2.71828\ldots$$

Like $\pi$, $e$ is irrational, so its decimals never end or repeat. Leave it as $e$ in an exact answer.

**The derivative of $e^x$.** With $a = e$ the limit is 1, so nothing is left except $e^x$ itself:
$$\frac{d}{dx}\left(e^x\right) = e^x.$$

At every point of $y = e^x$, the gradient equals the height. At $(0, 1)$ the gradient is 1. Where the height is 5, the gradient is 5.

```diagram
view: [-3, 2.6, -1, 5.4]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The graph of y = e^x with its tangent at (0, 1), which has gradient 1"
points: { A: [0, 1] }
draw:
  - { type: line, slope: 1, intercept: 1, dashed: true, color: muted }
  - { type: function, fn: 'e^x', color: accent, label: 'y = e^x', labelAt: 1.5 }
  - { type: point, at: A }
```

**The derivative of $e^{kx}$.** Let $f(x) = e^{kx}$, where $k$ is a constant other than 0. The same steps give
$$f'(x) = e^{kx} \times \lim_{h \to 0} \frac{e^{kh} - 1}{h}.$$

To use the limit we know, the bottom must match the index $kh$. Multiply top and bottom by $k$:
$$\frac{e^{kh} - 1}{h} = k \times \frac{e^{kh} - 1}{kh}.$$

As $h \to 0$, $kh \to 0$ too, so the last fraction approaches 1 and the limit is $k$. Multiplying the function by a constant $A$ multiplies its derivative by $A$. So
$$\frac{d}{dx}\left(Ae^{kx}\right) = kAe^{kx}.$$

For example, $\dfrac{d}{dx}\left(5e^{3x}\right) = 15e^{3x}$ and $\dfrac{d}{dx}\left(e^{-x}\right) = -e^{-x}$. The index doesn't change.

**Growth and decay.** Many quantities are modeled by $Q = Ae^{kt}$, where $t$ is time. Here $A$ is the amount at $t = 0$, since $e^0 = 1$. The derivative gives the rate of change:
$$\frac{dQ}{dt} = kAe^{kt} = kQ.$$

So the rate of change is always $k$ times the amount present. If $k > 0$, the quantity grows, and it grows faster as it gets larger. If $k < 0$, it decays, and the decay slows down as less is left.

This has a useful consequence. If you know the amount present, you can find the rate from $kQ$ without knowing the time.

Any function $a^x$ can be written this way, because $a = e^k$ for some number $k$, and then $a^x = e^{kx}$.

## Method

1. **Differentiating:** write each term as $Ae^{kx}$. Multiply by $k$ and keep the index. Treat other terms, such as powers of $x$, in the usual way.
2. **Rates in a model:** to find the rate at a time, differentiate and substitute the time. To find the rate at a given amount, use $\dfrac{dQ}{dt} = kQ$.
3. **Finding a time:** set up the equation, such as $200e^{0.3t} = 900$, and solve it on your calculator.

## Worked examples

### Example 1
Differentiate $y = 4e^{2x} - x^3$.

1. The first term has $A = 4$ and $k = 2$, so its derivative is $2 \times 4e^{2x} = 8e^{2x}$.
2. The derivative of $x^3$ is $3x^2$.
3. $\dfrac{dy}{dx} = 8e^{2x} - 3x^2$.

### Example 2
Find the equation of the tangent to $y = 6e^{-x}$ at the point where $x = 1$.

1. The height at $x = 1$ is $6e^{-1} = \dfrac{6}{e}$.
2. $\dfrac{dy}{dx} = -6e^{-x}$, so the gradient at $x = 1$ is $-\dfrac{6}{e}$.
3. The tangent is $y - \dfrac{6}{e} = -\dfrac{6}{e}(x - 1)$, which simplifies to $y = -\dfrac{6}{e}x + \dfrac{12}{e}$.

### Example 3
The number of bacteria in a dish after $t$ hours is $N = 200e^{0.3t}$. Find how fast the number is increasing (a) after 4 hours and (b) when there are 900 bacteria.

1. $\dfrac{dN}{dt} = 0.3 \times 200e^{0.3t} = 60e^{0.3t}$.
2. (a) At $t = 4$, $\dfrac{dN}{dt} = 60e^{1.2} \approx 199$ bacteria per hour.
3. (b) The rate is $0.3N$. When $N = 900$, that is $0.3 \times 900 = 270$ bacteria per hour. There is no need to find $t$.

## Watch out
- The derivative of $e^{3x}$ is $3e^{3x}$, not $3xe^{3x - 1}$. The power rule is for a variable base.
- $e^2$ is a constant, so its derivative is 0.
- A decreasing quantity has a negative $\dfrac{dQ}{dt}$. "Decaying at 5 g per hour" means $\dfrac{dQ}{dt} = -5$.
