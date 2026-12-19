---
skill: spec.integration.volumes
status: draft
terms:
  - term: solid of revolution
    definition: The solid swept out when a region of the plane turns a full turn about a line.
---
## Key ideas

**Solids of revolution.** Turn a region of the plane a full turn about the $x$-axis and it sweeps out a solid. A **solid of revolution** is the solid swept out when a region turns a full turn about a line. Turning a rectangle gives a cylinder, a right-angled triangle gives a cone, and a semicircle gives a sphere.

**Discs about the x-axis.** Take the region under $y = f(x)$, above the $x$-axis, from $x = a$ to $x = b$. Cut it into thin vertical strips of width $\delta x$. When the strip at $x$ turns about the $x$-axis, it sweeps out a thin disc: a cylinder of radius $y = f(x)$ and thickness $\delta x$. A cylinder's volume is $\pi \times \text{radius}^2 \times \text{height}$, so the disc's volume is about $\pi y^2\,\delta x$. Adding the discs and letting their thickness shrink gives
$$V = \pi\int_a^b y^2\,dx.$$

The picture shows the region under $y = \sqrt{x}$ and, dashed, its mirror image: together they are the outline of the solid, cut through the axis. One strip and the disc it sweeps out are marked.

```diagram
view: [-0.6, 5, -2.6, 2.6]
width: 280
axes: { ticks: [1, 4] }
alt: "Cross-section of the solid made by turning the region under y = square root of x from 0 to 4 about the x-axis: the curve, its dashed mirror image, and one thin disc at x = 2.5"
draw:
  - { type: region, fn: 'sqrt(x)', from: 0, to: 4 }
  - { type: function, fn: 'sqrt(x)', domain: [0, 4] }
  - { type: function, fn: '-sqrt(x)', domain: [0, 4], dashed: true, color: muted }
  - { type: segment, from: [4, -2], to: [4, 2], dashed: true, color: muted }
  - { type: polygon, points: [[2.4, -1.58], [2.6, -1.58], [2.6, 1.58], [2.4, 1.58]], fill: true, color: ink }
  - { type: text, at: [3.2, 2.35], text: 'y = \sqrt{x}', pos: c }
  - { type: text, at: [2.95, 0.7], text: 'r = y', pos: e }
```

For example, this region from $x = 0$ to $x = 4$ gives
$$V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx = 8\pi.$$

**Why the formula gives known volumes.** Turn the line $y = \dfrac{r}{h}x$, for $0 \le x \le h$, about the $x$-axis. The solid is a cone of height $h$ and base radius $r$, and
$$\pi\int_0^h \frac{r^2}{h^2}x^2\,dx = \pi\frac{r^2}{h^2}\cdot\frac{h^3}{3} = \frac{1}{3}\pi r^2 h,$$
the cone formula.

**Discs about the y-axis.** For a region between the curve, the $y$-axis and $c \le y \le d$, turned about the $y$-axis, the strips are horizontal and the radius of each disc is $x$. Write $x$ in terms of $y$ and use
$$V = \pi\int_c^d x^2\,dy.$$
For example, the region between $y = x^2$ (for $x \ge 0$), the $y$-axis and $y = 4$, turned about the $y$-axis: $x^2 = y$, so $V = \pi\displaystyle\int_0^4 y\,dy = 8\pi$.

**Regions between two curves: washers.** If the region lies between an outer curve $y = R(x)$ and an inner curve $y = r(x)$, each strip sweeps out a disc with a hole, called a washer. Its volume is the big disc minus the hole, $\pi R^2\,\delta x - \pi r^2\,\delta x$. So
$$V = \pi\int_a^b \left(R^2 - r^2\right)dx.$$
Square each radius separately: $R^2 - r^2$ is not $(R - r)^2$.

**Using identities and substitution.** The integrand is a square, so [trig identities](/specialist/learn/spec.integration.trig-identities) are often needed. For example, turning $y = \cos x$ for $0 \le x \le \tfrac{\pi}{2}$ about the $x$-axis gives
$$\pi\int_0^{\pi/2} \cos^2 x\,dx = \pi\left[\frac{x}{2} + \frac{\sin 2x}{4}\right]_0^{\pi/2} = \frac{\pi^2}{4}.$$

## Method

1. Sketch the region and the axis it turns about.
2. About the $x$-axis, integrate in $x$; about the $y$-axis, write $x$ in terms of $y$ and integrate in $y$.
3. Find each disc's radius, the distance from the axis to the curve. For a region between two curves, find the outer and inner radii.
4. Integrate $\pi y^2$, $\pi x^2$ or $\pi(R^2 - r^2)$ between the limits.

## Worked examples

### Example 1
The region under $y = 2x + 1$ from $x = 0$ to $x = 1$ is turned about the $x$-axis. Find the volume.

1. Each disc has radius $y = 2x + 1$.
2. $$\begin{aligned} V &= \pi\int_0^1 (2x + 1)^2\,dx \\ &= \pi\left[\frac{(2x + 1)^3}{6}\right]_0^1 = \pi\cdot\frac{27 - 1}{6} = \frac{13\pi}{3}. \end{aligned}$$

### Example 2
The region between $y = x^2$ and $y = 1$ is turned about the $x$-axis. Find the volume.

1. The curves meet at $x = \pm 1$. Between them, $y = 1$ is farther from the axis, so $R = 1$ and $r = x^2$.
2. $R^2 - r^2 = 1^2 - (x^2)^2 = 1 - x^4$, so
$$\begin{aligned} V &= \pi\int_{-1}^{1} \left(1 - x^4\right)dx \\ &= \pi\left(2 - \frac{2}{5}\right) = \frac{8\pi}{5}. \end{aligned}$$

### Example 3
The region between $y = \sqrt{x}$, the $y$-axis and $y = 2$ is turned about the $y$-axis. Find the volume.

1. Write $x$ in terms of $y$: $x = y^2$, for $0 \le y \le 2$.
2. Each disc has radius $x = y^2$, so $x^2 = y^4$ and $V = \pi\displaystyle\int_0^2 y^4\,dy = \pi\left[\frac{y^5}{5}\right]_0^2 = \frac{32\pi}{5}$.

## Watch out
- Square the radius: $\pi\displaystyle\int y^2\,dx$, not $\pi\displaystyle\int y\,dx$.
- For washers, $R^2 - r^2$, never $(R - r)^2$.
- About the $y$-axis, the limits are $y$-values and the radius is $x$.
