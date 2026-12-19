---
skill: spec.vectors-3d.particles
status: draft
terms:
  - term: closest approach
    definition: The smallest distance between two moving objects over the times considered, and the time when it happens.
---
## Key ideas

**A particle's position as a function of time.** A particle that starts at $\mathbf{r}_0$ when $t = 0$ and moves with constant velocity $\mathbf{v}$ is at
$$\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}$$
at time $t$. Its speed is $|\mathbf{v}|$. The path is a line, but now each point comes with the time the particle is there. For example, $\mathbf{r}(t) = (1, 2) + t(2, 1)$ is at $(1, 2)$ when $t = 0$ and at $(5, 4)$ when $t = 2$.

**Paths crossing versus particles meeting.** These are different questions.
- **The paths cross** if the two lines share a point. The particles may reach it at different times. To test, give each particle its own time parameter, say $s$ and $t$, and solve $\mathbf{r}_A(s) = \mathbf{r}_B(t)$.
- **The particles meet** (collide) if they are at the same point at the same time. To test, use one time $t$ for both and solve $\mathbf{r}_A(t) = \mathbf{r}_B(t)$. Every component must give the same $t$.

Meeting implies crossing, but not the other way round.

```diagram
view: [-0.5, 8, -2.6, 6]
width: 300
axes: { ticks: 1 }
alt: "Path A from (1, 2) moving along (2, 1) and path B from (7, −2) moving along (−1, 3); they cross at (5, 4), where both are at t = 2"
draw:
  - { type: line, through: [[1, 2], [5, 4]], dashed: true, color: muted }
  - { type: line, through: [[7, -2], [5, 4]], dashed: true, color: muted }
  - { type: vector, from: [1, 2], to: [3, 3] }
  - { type: vector, from: [7, -2], to: [6, 1], color: ink }
  - { type: point, at: [1, 2], label: 'A,\ t = 0', pos: se }
  - { type: point, at: [3, 3], label: 't = 1', pos: n }
  - { type: point, at: [7, -2], label: 'B,\ t = 0', pos: w }
  - { type: point, at: [6, 1], label: 't = 1', pos: ne }
  - { type: point, at: [5, 4] }
  - { type: text, at: [6.8, 3.5], text: '(5, 4),\ t = 2' }
```

For example, $\mathbf{r}_A(t) = (1, 2) + t(2, 1)$ and $\mathbf{r}_B(t) = (7, -2) + t(-1, 3)$. Same time: $1 + 2t = 7 - t$ gives $t = 2$, and $2 + t = -2 + 3t$ also gives $t = 2$. Both components agree, so the particles meet at $t = 2$, at $(5, 4)$.

**Distance between two particles.** The vector from $A$ to $B$ at time $t$ is $\mathbf{r}_B(t) - \mathbf{r}_A(t)$, and the distance is its length. For particles with constant velocities this vector is itself a line in $t$, $\mathbf{p} + t\mathbf{w}$, where $\mathbf{w} = \mathbf{v}_B - \mathbf{v}_A$ is the relative velocity. So the squared distance is a quadratic in $t$:
$$D(t) = |\mathbf{p} + t\mathbf{w}|^2 = |\mathbf{p}|^2 + 2t\,\mathbf{p}\cdot\mathbf{w} + t^2|\mathbf{w}|^2.$$

**Closest approach.** The **closest approach** is the smallest distance between them and the time it happens. The distance is smallest exactly when its square is, and the square has no root sign, so minimize $D(t)$, by completing the square or with calculus. $D'(t) = 2\,\mathbf{p}\cdot\mathbf{w} + 2t|\mathbf{w}|^2$, which is 0 at
$$t = -\frac{\mathbf{p}\cdot\mathbf{w}}{|\mathbf{w}|^2}.$$
That equation is the same as $(\mathbf{p} + t\mathbf{w})\cdot\mathbf{w} = 0$: at the closest moment, the relative position is perpendicular to the relative velocity. If the time is negative and only $t \ge 0$ counts, the closest moment is $t = 0$.

## Method

1. Write each position as $\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}$ (from a start position and velocity, or from two positions at known times).
2. Meet: one $t$; solve one component and check the others.
3. Paths cross: two parameters; solve two components and check the third.
4. Closest approach: write $D(t) = |\mathbf{r}_B - \mathbf{r}_A|^2$ and minimize it.

## Worked examples

### Example 1
$\mathbf{r}_A(t) = (0, 0, 0) + t(1, 1, 1)$ and $\mathbf{r}_B(t) = (5, -1, 2) + t(-1, 1, 0)$. Do the paths cross? Do the particles meet?

1. Paths: $A$ at time $s$ is $(s, s, s)$, and $B$ at time $t$ is $(5 - t, -1 + t, 2)$. Equating components, $s = 5 - t$, $s = -1 + t$ and $s = 2$. The third gives $s = 2$; then $t = 3$ from both of the others. ✓ The paths cross at $(2, 2, 2)$.
2. But $A$ is there at time 2 and $B$ at time 3. With one time, $t = 5 - t$ and $t = -1 + t$ disagree, so the particles don't meet.

### Example 2
For the same particles, find the closest approach.

1. $\mathbf{r}_B - \mathbf{r}_A = (5 - 2t, -1, 2 - t)$.
2. $D(t) = (5 - 2t)^2 + 1 + (2 - t)^2 = (25 - 20t + 4t^2) + 1 + (4 - 4t + t^2) = 5t^2 - 24t + 30$.
3. $D'(t) = 10t - 24 = 0$ at $t = 2.4$, where $D = 28.8 - 57.6 + 30 = 1.2$.
4. The closest approach is $\sqrt{1.2} \approx 1.10$ units, at $t = 2.4$.

## Watch out
- Crossing paths is not meeting: check the times.
- Use one time parameter for "meet" and two for "cross".
- Minimize the squared distance; take its square root at the end.
