---
skill: meth.logarithms.ln-problems
status: draft
---
## Key ideas

**Rates of change in a logarithmic model.** A logarithmic model grows quickly at first and then slowly. Its derivative says exactly how quickly. For
$$H = 20 + 15\ln(t + 1),$$
the chain rule gives $\dfrac{dH}{dt} = \dfrac{15}{t + 1}$. At $t = 0$ the rate is 15 units per hour, but at $t = 9$ it is only 1.5.

The rate gets closer and closer to 0 but never reaches it, so $H$ always increases. A model with $\ln$ doesn't level off at a greatest value.

To find when a rate has a given value, solve an equation such as $\dfrac{15}{t + 1} = 3$. There is no logarithm left in it, so this is usually easy.

**Stationary points with $\ln$.** Functions that mix $\ln x$ with powers of $x$ can have stationary points. The steps are the same as for any other function: differentiate, solve $\dfrac{dy}{dx} = 0$, and decide what kind each point is. Two extra points matter here.

- **The domain.** $\ln x$ exists only for $x > 0$, so reject any solution that isn't positive.
- **Solving for $\ln x$.** If the equation has $\ln x$ in it, leave $\ln x$ on its own and use $e$. For example, $\ln x + 1 = 0$ gives $\ln x = -1$, so $x = e^{-1}$.

Take $y = x - 4\ln x$. Its derivative is $1 - \dfrac{4}{x}$, which is 0 at $x = 4$. For $x < 4$ the derivative is negative, and for $x > 4$ it is positive. So $(4, 4 - 4\ln 4)$ is a local minimum. It is the only stationary point, and the graph falls before it and rises after it. So this is also the least value of the function.

You can use the second derivative instead. Here $\dfrac{d^2y}{dx^2} = \dfrac{4}{x^2}$, which is positive for every $x$, so the point is a minimum.

**Areas with $\dfrac{1}{x}$.** The area under $y = \dfrac{1}{x}$ from $x = a$ to $x = b$, where $0 < a < b$, is
$$\int_a^b \frac{1}{x}\,dx = \ln b - \ln a = \ln \frac{b}{a}.$$

```diagram
view: [-0.4, 6.6, -0.7, 2.6]
width: 320
axes: { x: x, y: y, ticks: 1 }
alt: "The region under y = 1/x from x = 1 to x = 4, shaded"
draw:
  - { type: region, fn: '1/x', from: 1, to: 4 }
  - { type: function, fn: '1/x', domain: [0.38, 6.6], color: accent, label: 'y = \frac{1}{x}', labelAt: 5.4 }
```

The area depends only on the *ratio* of the ends. From 1 to 4 it is $\ln 4$. From 10 to 40 the graph is much lower, but the interval is 10 times as wide, and the area is again $\ln 4$.

For the area between two curves, find where they meet, decide which one is on top, and integrate the top one minus the bottom one.

**From a rate back to a total.** If a quantity changes at a rate such as $\dfrac{30}{t + 2}$ liters per hour, then the total change from $t = 0$ to $t = T$ is the definite integral
$$\int_0^T \frac{30}{t + 2}\,dt = \Big[30\ln(t + 2)\Big]_0^T = 30\ln \frac{T + 2}{2}.$$

If the total is known and $T$ isn't, this gives an equation with a logarithm. Leave the logarithm on its own and write it in index form with base $e$.

## Method

1. **Read what is given.** Is it an amount or a rate? Differentiate an amount to get a rate. Integrate a rate to get a change.
2. **For a greatest or least value:** write the quantity in terms of one variable, find the stationary points in the domain, and check that you have the right kind.
3. **For an area:** sketch the graphs first, then set up the integral.
4. **At the end:** give an exact answer with $\ln$ or $e$ unless the question asks for a decimal, and include units.

## Worked examples

### Example 1
Find the area under $y = \dfrac{6}{x}$ from $x = 2$ to $x = 10$, exactly.

1. The curve is above the $x$-axis, so the area is $\displaystyle\int_2^{10} \frac{6}{x}\,dx = \Big[6\ln x\Big]_2^{10}$.
2. This is $6\ln 10 - 6\ln 2 = 6\ln 5$ square units.

### Example 2
Find the stationary point of $y = x^2\ln x$ and decide what kind it is.

1. By the product rule, $\dfrac{dy}{dx} = 2x\ln x + x = x(2\ln x + 1)$.
2. Since $x > 0$, this is 0 only when $2\ln x + 1 = 0$. So $\ln x = -\dfrac{1}{2}$ and $x = e^{-\frac{1}{2}}$.
3. The height is $\left(e^{-\frac{1}{2}}\right)^2 \times \left(-\dfrac{1}{2}\right) = -\dfrac{1}{2e}$.
4. For smaller $x$, $2\ln x + 1 < 0$, and for larger $x$ it is positive. So the point $\left(e^{-\frac{1}{2}}, -\dfrac{1}{2e}\right)$ is a local minimum.

### Example 3
Sand leaks from a truck at a rate of $\dfrac{40}{t + 5}$ kg per minute, where $t$ is in minutes. How long does it take to lose 60 kg?

1. The amount lost by time $T$ is $\displaystyle\int_0^T \frac{40}{t + 5}\,dt = 40\ln(T + 5) - 40\ln 5 = 40\ln \frac{T + 5}{5}$.
2. Set this equal to 60: $\ln \dfrac{T + 5}{5} = 1.5$.
3. In index form, $\dfrac{T + 5}{5} = e^{1.5}$, so $T = 5e^{1.5} - 5 \approx 17.41$ minutes.

## Watch out
- $\ln x$ is negative for $0 < x < 1$, so the graph of $y = \ln x$ is below the axis there. An integral over that part is negative.
- $\ln 10 - \ln 2$ is $\ln 5$, not $\ln 8$.
- A stationary point needs $x > 0$ when the function contains $\ln x$.
