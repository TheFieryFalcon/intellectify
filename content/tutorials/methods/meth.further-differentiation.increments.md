---
skill: meth.further-differentiation.increments
status: draft
terms:
  - term: increments formula
    definition: The estimate δy ≈ (dy/dx) × δx for the change in y caused by a small change δx in x.
  - term: percentage change
    definition: A change written as a percentage of the starting value, (change ÷ starting value) × 100%.
---
## Key ideas

**Small changes.** The symbol $\delta x$ (read "delta x") means a small change in $x$. It is one quantity, not $\delta$ times $x$. The change that it causes in $y$ is $\delta y$. If $x$ goes from 3 to 3.02, then $\delta x = 0.02$. A decrease is a negative change.

**The increments formula.** The derivative is what $\dfrac{\delta y}{\delta x}$ approaches as $\delta x \to 0$. So when $\delta x$ is small but not 0, the two are nearly equal:
$$\frac{\delta y}{\delta x} \approx \frac{dy}{dx}.$$

Multiply both sides by $\delta x$. This is the **increments formula**:
$$\delta y \approx \frac{dy}{dx} \times \delta x.$$

In words: the change in $y$ is about the gradient times the change in $x$. Work out the gradient at the *starting* value of $x$.

For example, take $y = x^2$ at $x = 3$, where the gradient is 6. If $x$ increases by 0.02, then $\delta y \approx 6 \times 0.02 = 0.12$. The exact change is $3.02^2 - 3^2 = 0.1204$, so the estimate is very close.

**What the picture shows.** The formula replaces the curve with its tangent.

```diagram
view: [-0.5, 5.4, -0.7, 5]
width: 340
axes: { x: x, y: y }
alt: "A curve and its tangent at P. After a step of delta x to the right, the tangent has risen a little less than the curve"
points: { P: [2, 1.2], Q: [4, 1.2], T: [4, 3.2], R: [4, 4.2] }
draw:
  - { type: function, fn: '0.25x^2 + 0.2', domain: [0, 4.35], color: accent }
  - { type: line, slope: 1, intercept: -0.8, color: muted, dashed: true }
  - { type: segment, from: P, to: Q, color: ink }
  - { type: segment, from: Q, to: T, color: good }
  - { type: segment, from: T, to: R, color: bad }
  - { type: point, at: P, label: 'P', pos: nw }
  - { type: text, at: [3, 0.85], text: '\delta x' }
  - { type: text, at: [4.75, 2.2], text: '\frac{dy}{dx}\delta x' }
  - { type: text, at: [4.6, 3.8], text: '\text{error}' }
```

Moving $\delta x$ to the right, the tangent rises by $\dfrac{dy}{dx} \times \delta x$. The curve rises by $\delta y$. The gap between them is the error in the estimate. It is small when $\delta x$ is small, because a curve stays close to its tangent near the point of contact.

**Estimating a value.** The new value of $y$ is the old value plus the change. To estimate $\sqrt{9.06}$, let $y = \sqrt{x}$ and start at $x = 9$, where the root is easy. Then $\dfrac{dy}{dx} = \dfrac{1}{2\sqrt{x}} = \dfrac{1}{6}$ and $\delta x = 0.06$. So
$$\delta y \approx \frac{1}{6} \times 0.06 = 0.01, \qquad \sqrt{9.06} \approx 3 + 0.01 = 3.01.$$

**Percentage changes.** The size of a change often matters less than how it compares with the starting value. The **percentage change** in $y$ is $\dfrac{\delta y}{y} \times 100\%$, and the same goes for $x$.

Suppose $y = kx^n$, where $k$ and $n$ are constants. Then $\dfrac{dy}{dx} = nkx^{n-1}$, so $\delta y \approx nkx^{n-1}\,\delta x$. Divide by $y = kx^n$:
$$\frac{\delta y}{y} \approx \frac{nkx^{n-1}\,\delta x}{kx^n} = n\,\frac{\delta x}{x}.$$

So for a power, the percentage change in $y$ is about $n$ times the percentage change in $x$. The constant $k$ cancels, and so does the starting value of $x$. If the side of a square grows by 1%, its area grows by about 2%.

This shortcut is only for a single power of $x$. For any other function, find $\delta y$ first and then divide by $y$.

**Comparing with the exact change.** The exact change is
$$\delta y = f(x + \delta x) - f(x).$$
For $y = x^2$ this is $(x + \delta x)^2 - x^2 = 2x\,\delta x + (\delta x)^2$. The formula gives $2x\,\delta x$, so the error is exactly $(\delta x)^2$. If $\delta x = 0.01$, the error is only 0.0001.

When the curve bends upwards, away from its tangent, the estimate is too low. When the curve bends downwards, the estimate is too high.

## Method

1. Name the variables and find $\dfrac{dy}{dx}$.
2. Write down the starting value of $x$ and the change $\delta x$, with its sign.
3. Substitute the starting value into $\dfrac{dy}{dx}$ and multiply by $\delta x$.
4. For a new value, add $\delta y$ to the old value. For a percentage change, divide $\delta y$ by the old value and multiply by 100%.

## Worked examples

### Example 1
Use the increments formula to estimate the change in $y = 2x^3 - x$ when $x$ increases from 2 to 2.01.

1. $\dfrac{dy}{dx} = 6x^2 - 1$. At $x = 2$ this is 23.
2. $\delta x = 0.01$.
3. $\delta y \approx 23 \times 0.01 = 0.23$.

### Example 2
The side of a cube is measured as 20 cm, but the measurement could be wrong by up to 0.1 cm. Estimate the greatest error in its volume.

1. $V = s^3$, so $\dfrac{dV}{ds} = 3s^2$. At $s = 20$ this is 1200.
2. The greatest error in $s$ is $\delta s = 0.1$ (or $-0.1$).
3. $\delta V \approx 1200 \times 0.1 = 120$. The volume could be wrong by up to about 120 cm³.

### Example 3
The time that a ball takes to fall from a height $h$ is $t = k\sqrt{h}$, where $k$ is a constant. Estimate the percentage change in $h$ that makes the time 3% longer.

1. $t = kh^{\frac{1}{2}}$ is a single power, with $n = \dfrac{1}{2}$.
2. So the percentage change in $t$ is about $\dfrac{1}{2}$ of the percentage change in $h$.
3. We need $3\% \approx \dfrac{1}{2} \times (\text{change in } h)$, so $h$ must increase by about 6%.

## Watch out
- Use the starting value of $x$ in $\dfrac{dy}{dx}$, not the new one.
- For a decrease, $\delta x$ is negative.
- With trigonometric functions, $\delta x$ must be in radians.
