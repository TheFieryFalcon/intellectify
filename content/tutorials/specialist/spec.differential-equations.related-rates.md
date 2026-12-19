---
skill: spec.differential-equations.related-rates
status: draft
terms:
  - term: related rates
    definition: Rates of change of quantities linked by an equation, each found from the others with the chain rule.
  - term: increment
    definition: A small change in a variable, written with δ, such as δx.
---
## Key ideas

**Rates of change in time.** When a quantity changes over time $t$, its rate of change is its derivative with respect to $t$. If a balloon's radius $r$ grows, $\dfrac{dr}{dt}$ is how fast it grows, in cm/s say. A quantity that is decreasing has a negative rate.

**Related rates.** Often two quantities are linked by an equation, so their rates of change are linked too. These are **related rates**. The link is the chain rule. If $A$ depends on $r$ and $r$ depends on $t$, then
$$\frac{dA}{dt} = \frac{dA}{dr}\times\frac{dr}{dt}.$$
For a circle, $A = \pi r^2$, so $\dfrac{dA}{dt} = 2\pi r\dfrac{dr}{dt}$. If the radius grows at 3 cm/s, then when $r = 10$ the area grows at $2\pi(10)(3) = 60\pi$ cm²/s. The area grows faster as the circle gets bigger, even though the radius grows steadily.

**Equations with several variables.** When the equation links several changing quantities, differentiate every term with respect to $t$, using the chain rule as in [implicit differentiation](/specialist/learn/spec.differential-equations.implicit). For example, a ladder of length 5 leaning on a wall has its foot $x$ from the wall and its top $y$ up the wall, with $x^2 + y^2 = 25$. Differentiating with respect to $t$:
$$2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0.$$
If the foot slides out at 1 m/s, then when $x = 3$ (so $y = 4$): $6 + 8\dfrac{dy}{dt} = 0$, and the top slides down at $\tfrac{3}{4}$ m/s.

**Differentiate first, then substitute.** The equation must hold at every moment, so differentiate it while every quantity is still a variable. Only then put in the values at the moment you care about. Substituting first would turn changing quantities into constants, whose derivatives are 0.

**Using the shape.** A container's shape often links two lengths. In a cone with its vertex down, of height 6 m and top radius 3 m, the water forms a smaller cone of the same shape. By similar triangles, the water's radius and depth are in the same ratio as the cone's: $\dfrac{r}{h} = \dfrac{3}{6}$, so $r = \tfrac{h}{2}$. Replace $r$ by $\tfrac{h}{2}$ in the volume formula before differentiating, so the volume depends on $h$ alone (Example 2 finishes this).

```diagram
view: [-4, 4, -0.8, 7.3]
width: 220
alt: "Cross-section of a cone with vertex down, height 6 and top radius 3, with water to depth h; the water surface has radius r, and r = h/2 by similar triangles"
draw:
  - { type: polygon, points: [[0, 0], [3, 6], [-3, 6]] }
  - { type: polygon, points: [[0, 0], [2, 4], [-2, 4]], fill: true, color: accent }
  - { type: segment, from: [0, 0], to: [0, 4], dashed: true, color: muted }
  - { type: segment, from: [0, 4.2], to: [2, 4.2], color: muted }
  - { type: text, at: [1, 4.6], text: 'r', pos: c }
  - { type: text, at: [-0.35, 2], text: 'h', pos: c }
  - { type: segment, from: [0, 6.35], to: [3, 6.35], color: muted }
  - { type: text, at: [1.5, 6.75], text: '3', pos: c }
  - { type: segment, from: [3.6, 0], to: [3.6, 6], color: muted }
  - { type: text, at: [3.95, 3], text: '6', pos: c }
```

**The increments formula.** For a small change $\delta x$ in $x$, the change $\delta y$ in $y$ is about the gradient times the step:
$$\delta y \approx \frac{dy}{dx}\,\delta x.$$
This is true because, close to a point, a curve is almost its tangent, and along the tangent the change in height is exactly gradient times run. A small change is called an **increment**. For example, with $y = x^3$ at $x = 2$ and $\delta x = 0.01$: $\delta y \approx 12 \times 0.01 = 0.12$. (The exact change is $2.01^3 - 8 = 0.120601$.)

Dividing by $y$ turns this into percentage changes. For $y = x^3$, $\dfrac{\delta y}{y} \approx \dfrac{3x^2\,\delta x}{x^3} = 3\dfrac{\delta x}{x}$: a 1% change in $x$ makes about a 3% change in $y$.

**Increments with differential equations.** A differential equation such as $\dfrac{dy}{dt} = 0.2y$ gives the rate of change directly, even before it is solved. So over a short time $\delta t$,
$$\delta y \approx \frac{dy}{dt}\,\delta t.$$
For example, if $y = 50$ now, then $\dfrac{dy}{dt} = 10$, and a quarter of a unit of time later $y \approx 50 + 10 \times 0.25 = 52.5$. Repeating the step from the new value gives estimates further ahead.

## Method

1. Draw a diagram and name the changing quantities. Write down the rates you know and the one you want, with signs.
2. Find an equation linking the quantities (geometry, similar triangles, Pythagoras, a formula). Use the shape to remove extra variables.
3. Differentiate with respect to $t$.
4. Substitute the values at the moment asked about, and solve for the unknown rate.
5. For an increment: find the derivative at the starting point and multiply by the small change.

## Worked examples

### Example 1
A spherical balloon is inflated at 100 cm³/s. How fast is its radius increasing when $r = 5$ cm?

1. $V = \tfrac{4}{3}\pi r^3$, so $\dfrac{dV}{dt} = 4\pi r^2\dfrac{dr}{dt}$.
2. At $r = 5$: $100 = 100\pi\dfrac{dr}{dt}$.
3. So $\dfrac{dr}{dt} = \dfrac{1}{\pi} \approx 0.32$ cm/s.

### Example 2
Water flows at 2 m³/min into the cone pictured (height 6 m, top radius 3 m, vertex down). How fast is the level rising when the depth is 4 m?

1. By similar triangles $r = \tfrac{h}{2}$, so $V = \tfrac{1}{3}\pi r^2h = \dfrac{\pi h^3}{12}$.
2. Differentiate: $\dfrac{dV}{dt} = \dfrac{\pi h^2}{4}\dfrac{dh}{dt}$.
3. At $h = 4$: $2 = 4\pi\dfrac{dh}{dt}$, so $\dfrac{dh}{dt} = \dfrac{1}{2\pi} \approx 0.16$ m/min.

### Example 3
A population satisfies $\dfrac{dP}{dt} = 0.05P\left(1 - \dfrac{P}{1000}\right)$, with $t$ in years. Now $P = 200$. Estimate the change in $P$ over the next half year.

1. At $P = 200$: $\dfrac{dP}{dt} = 0.05 \times 200 \times 0.8 = 8$ per year.
2. $\delta P \approx 8 \times 0.5 = 4$.

## Watch out
- Differentiate before substituting the values at the moment.
- Give a decreasing quantity a negative rate.
- The increments formula is an estimate, good only for small changes.
