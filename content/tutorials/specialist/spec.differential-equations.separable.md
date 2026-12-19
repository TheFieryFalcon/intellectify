---
skill: spec.differential-equations.separable
status: draft
terms:
  - term: initial condition
    definition: A known value of the solution at one point, such as y = 3 when x = 0, which picks out one solution.
  - term: separation of variables
    definition: Solving dy/dx = f(x)g(y) by moving every y to one side and every x to the other, then integrating each side.
---
## Key ideas

**Solving a differential equation.** To solve a [differential equation](/specialist/learn/spec.differential-equations.slope-fields) is to find the function $y(x)$ itself. Integrating brings in a constant $c$, so the answer is a whole family of solutions. An **initial condition**, a known value such as $y = 3$ when $x = 0$, picks out the one solution curve through that point.

**Equations in x alone: dy/dx = f(x).** Integrate both sides: $y = \displaystyle\int f(x)\,dx$. For example, $\dfrac{dy}{dx} = 3x^2 - 2$ gives $y = x^3 - 2x + c$. If $y = 4$ when $x = 1$, then $4 = 1 - 2 + c$, so $c = 5$ and $y = x^3 - 2x + 5$.

**Separating the variables.** Now suppose $\dfrac{dy}{dx} = f(x)\,g(y)$: a function of $x$ times a function of $y$. Divide by $g(y)$:
$$\frac{1}{g(y)}\frac{dy}{dx} = f(x).$$
Let $G$ be an antiderivative of $\dfrac{1}{g(y)}$. By the chain rule, $\dfrac{d}{dx}G(y) = \dfrac{1}{g(y)}\dfrac{dy}{dx}$, which is the left side. So $\dfrac{d}{dx}G(y) = f(x)$, and integrating with respect to $x$ gives
$$\int \frac{1}{g(y)}\,dy = \int f(x)\,dx + c.$$
This is **separation of variables**: every $y$ goes on one side with $dy$, every $x$ on the other with $dx$, and each side is integrated. One constant is enough, since two would combine into one.

For example, $\dfrac{dy}{dx} = xy^2$ separates into $\displaystyle\int \frac{1}{y^2}\,dy = \int x\,dx$, so
$$-\frac{1}{y} = \frac{x^2}{2} + c.$$

**Equations in y alone: dy/dx = g(y).** These are the case $f(x) = 1$. For example, $\dfrac{dy}{dx} = 2y$ gives $\displaystyle\int \frac{1}{y}\,dy = \int 1\,dx$, so $\ln|y| = 2x + c$. Raising $e$ to the power of each side, $|y| = e^{2x + c} = e^{c}e^{2x}$, so $y = \pm e^{c}e^{2x}$. Since $\pm e^c$ can be any non-zero number, $y = Ae^{2x}$. The constant solution $y = 0$, lost when we divided by $y$, is the case $A = 0$.

**Using the initial condition.** Substitute it as soon as the integrals are done, to find $c$. Then make $y$ the subject if you can. Where there is a choice of sign (from a square root, or from removing an absolute value), the initial condition decides it.

**Where the solution lives.** A solution may only make sense on part of the $x$-axis. In the example $-\dfrac{1}{y} = \dfrac{x^2}{2} + c$ with $y = 1$ at $x = 0$: $-1 = 0 + c$, so $c = -1$. Then $-\dfrac{1}{y} = \dfrac{x^2 - 2}{2}$, and taking reciprocals and changing sign, $y = \dfrac{2}{2 - x^2}$. This blows up at $x = \pm\sqrt{2}$, so the solution through $(0, 1)$ is only the piece with $-\sqrt{2} < x < \sqrt{2}$.

For $\dfrac{dy}{dx} = -\dfrac{x}{y}$, separating gives $\displaystyle\int y\,dy = \int -x\,dx$, so $\dfrac{y^2}{2} = -\dfrac{x^2}{2} + c$, that is $x^2 + y^2 = 2c$. The solution curves are circles centered at the origin, matching the slope field.

```diagram
view: [-3.3, 3.3, -3.3, 3.3]
width: 260
axes: { ticks: 5 }
alt: "Slope field of dy/dx = -x/y with the solution curves x squared plus y squared = 4 and = 9, which are circles about the origin"
draw:
  - { type: slopefield, dydx: '-x/y', step: 0.6 }
  - { type: circle, center: [0, 0], radius: 2, color: accent }
  - { type: circle, center: [0, 0], radius: 3, color: accent }
```

## Method

1. Write the equation as $\dfrac{dy}{dx} = f(x)\,g(y)$.
2. Separate: $\displaystyle\int \frac{1}{g(y)}\,dy = \int f(x)\,dx$.
3. Integrate both sides and add one constant $c$.
4. Use the initial condition to find $c$.
5. Make $y$ the subject, choosing any sign from the initial condition, and note where the solution is defined.

## Worked examples

### Example 1
Solve $\dfrac{dy}{dx} = 2y$, given $y = 3$ when $x = 0$.

1. Separate: $\displaystyle\int \frac{1}{y}\,dy = \int 2\,dx$, so $\ln|y| = 2x + c$.
2. As in Key ideas, this gives $y = Ae^{2x}$. At $x = 0$: $3 = Ae^0 = A$.
3. $y = 3e^{2x}$.

### Example 2
Solve $\dfrac{dy}{dx} = \dfrac{\cos x}{y}$, given $y = 2$ when $x = 0$.

1. Separate: $\displaystyle\int y\,dy = \int \cos x\,dx$, so $\dfrac{y^2}{2} = \sin x + c$.
2. At $(0, 2)$: $2 = 0 + c$, so $y^2 = 2\sin x + 4$.
3. $y = 2 > 0$ at the start, so take the positive root: $y = \sqrt{2\sin x + 4}$.

### Example 3
Solve $\dfrac{dy}{dx} = e^{-y}\cos x$, given $y = 0$ when $x = 0$.

1. Separate: $\displaystyle\int e^y\,dy = \int \cos x\,dx$, so $e^y = \sin x + c$.
2. At $(0, 0)$: $1 = 0 + c$, so $e^y = \sin x + 1$.
3. $y = \ln(1 + \sin x)$, defined where $\sin x > -1$.

## Watch out
- Use only one constant, and find it before rearranging.
- Dividing by $g(y)$ can lose constant solutions where $g(y) = 0$.
- Choose the sign of a square root, or of $y$ after removing $|y|$, from the initial condition.
