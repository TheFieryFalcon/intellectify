---
skill: meth.trigonometry.equations
status: draft
terms:
  - term: trigonometric equation
    definition: An equation in which the unknown is inside a sine, cosine or tangent.
---
## Key ideas

**One equation, many solutions.** A **trigonometric equation** has the unknown inside a sine, cosine or tangent, such as $\sin x = \dfrac{1}{2}$. On the [unit circle](/methods/learn/meth.trigonometry.unit-circle), $\sin x$ is a height. So this equation asks: at which angles is the point at a height of $\dfrac{1}{2}$?

```diagram
view: [-1.5, 1.6, -1.3, 1.3]
width: 300
axes: { x: x, y: y }
alt: "The unit circle with a horizontal line at height one half, meeting the circle at the angles pi over 6 and 5 pi over 6"
points: { O: [0, 0], P: [0.866, 0.5], Q: [-0.866, 0.5] }
draw:
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: line, y: 0.5, dashed: true, color: accent }
  - { type: segment, from: O, to: P }
  - { type: segment, from: O, to: Q }
  - { type: point, at: P, label: '\frac{\pi}{6}', pos: e }
  - { type: point, at: Q, label: '\frac{5\pi}{6}', pos: w }
```

There are two such points in one turn, at $x = \dfrac{\pi}{6}$ and $x = \dfrac{5\pi}{6}$. Every extra full turn, forward or backward, brings us back to the same two points. So the equation has infinitely many solutions, and a question gives a domain, such as $0 \le x \le 2\pi$, to say which ones it wants.

**The second solution.** Once you know one solution, symmetry gives the other one in the same turn.

- **Sine.** Two points at the same height are mirror images in the $y$-axis. If $\alpha$ is a solution of $\sin x = k$, so is $\pi - \alpha$.
- **Cosine.** Two points at the same distance to the right are mirror images in the $x$-axis. If $\alpha$ is a solution of $\cos x = k$, so is $2\pi - \alpha$.
- **Tangent.** $\tan x$ is the gradient of the line from the origin to the point. The opposite point is on the same line. If $\alpha$ is a solution of $\tan x = k$, so is $\alpha + \pi$.

For sine and cosine, add and subtract $2\pi$ to get all the other solutions. For tangent, add and subtract $\pi$.

**When the number is negative.** Solve $\cos x = -\dfrac{\sqrt{3}}{2}$ in two steps.

1. Leave out the sign to find the acute angle with the $x$-axis: $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$, so it is $\dfrac{\pi}{6}$.
2. Use the sign to choose the quadrants. Cosine is negative in quadrants 2 and 3, so $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ or $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$.

**Special values of $k$.** Sines and cosines are never above 1 or below $-1$. So $\sin x = 1.2$ has no solutions. When $k$ is $0$, $1$ or $-1$ the point is on an axis, so read the angles from the circle or the [graph](/methods/learn/meth.trigonometry.graphs). For example, $\sin x = 1$ has only one solution in each turn, $\dfrac{\pi}{2}$. The tangent can have any value, so $\tan x = k$ always has solutions.

**A multiple angle.** Look at $\cos 2x = \dfrac{1}{2}$ for $0 \le x \le 2\pi$. The cosine is of the angle $2x$, so find $2x$ first. As $x$ goes from $0$ to $2\pi$, the angle $2x$ goes from $0$ to $4\pi$. That is two full turns, so there are two solutions from each turn:

$$2x = \frac{\pi}{3}, \quad \frac{5\pi}{3}, \quad \frac{7\pi}{3}, \quad \frac{11\pi}{3}.$$

Only now divide by 2:

$$x = \frac{\pi}{6}, \quad \frac{5\pi}{6}, \quad \frac{7\pi}{6}, \quad \frac{11\pi}{6}.$$

If you divide too early and use only $2x = \dfrac{\pi}{3}$ and $\dfrac{5\pi}{3}$, you lose half of the solutions.

**A phase shift.** The same idea works for $\sin\left(x - \dfrac{\pi}{4}\right) = k$. Find every value of the angle $x - \dfrac{\pi}{4}$ first. For $0 \le x \le 2\pi$, this angle goes from $-\dfrac{\pi}{4}$ to $\dfrac{7\pi}{4}$. Then add $\dfrac{\pi}{4}$ to each value.

**Sine and cosine in one equation.** $\sin x = \sqrt{3}\cos x$ has two different ratios. If $\cos x$ were 0, then $\sin x$ would be 0 too, and they are never both 0. So $\cos x \ne 0$, and we can divide both sides by it:

$$\frac{\sin x}{\cos x} = \sqrt{3}, \qquad \tan x = \sqrt{3}.$$

Never divide by something that can be 0. In $\sin x\cos x = \sin x$, dividing by $\sin x$ loses the solutions with $\sin x = 0$. Move everything to one side and factorize instead: $\sin x(\cos x - 1) = 0$.

**With technology.** Most equations don't have exact solutions. For $\sin x = 0.3$, a calculator gives $\sin^{-1}(0.3) \approx 0.30$. This is only one solution. Use symmetry for the others, such as $\pi - 0.3047 \approx 2.84$.

An equation such as $\cos x = \dfrac{x}{4}$ can't be rearranged to find $x$ at all. Draw both graphs and find where they meet:

```diagram
view: [-5.2, 5.2, -1.6, 1.7]
width: 400
axes: { x: x, y: y, ticks: ['pi/2', 1] }
alt: "The graphs of y = cos x and y = x over 4, which meet three times, twice to the left of the y-axis and once to the right"
points: {}
draw:
  - { type: function, fn: 'cos(x)', color: accent }
  - { type: function, fn: 'x/4', color: ink }
```

There are three solutions here. All of them have $-4 \le x \le 4$, because beyond that the line is higher than 1 or lower than $-1$. A calculator's solve command may give only one of them. So look at the graph first to count the solutions, then find each one.

## Method

To solve an equation with one sine, cosine or tangent:

1. Rearrange it to $\sin(\ldots) = k$, $\cos(\ldots) = k$ or $\tan(\ldots) = k$.
2. Find the domain for the angle in the brackets.
3. Find the acute angle with the $x$-axis, without the sign of $k$. Use the sign to choose the quadrants.
4. Add or subtract full turns (half turns for tangent) to list every angle in that domain.
5. Undo the shift and the multiple to find $x$.
6. Check that you have the right number of solutions, from the graph or the number of turns.

## Worked examples

### Example 1
Solve $2\sin x + \sqrt{2} = 0$ for $0 \le x \le 2\pi$.

1. Rearrange: $\sin x = -\dfrac{\sqrt{2}}{2}$.
2. The acute angle is $\dfrac{\pi}{4}$. Sine is negative in quadrants 3 and 4.
3. So $x = \pi + \dfrac{\pi}{4} = \dfrac{5\pi}{4}$ or $x = 2\pi - \dfrac{\pi}{4} = \dfrac{7\pi}{4}$.

### Example 2
Solve $\tan 3x = -1$ for $0 \le x \le \pi$.

1. The angle $3x$ goes from $0$ to $3\pi$.
2. The acute angle is $\dfrac{\pi}{4}$, and tangent is negative in quadrant 2. So the first angle is $\dfrac{3\pi}{4}$.
3. Add $\pi$ until you leave the domain: $3x = \dfrac{3\pi}{4}, \dfrac{7\pi}{4}, \dfrac{11\pi}{4}$.
4. Divide by 3: $x = \dfrac{\pi}{4}, \dfrac{7\pi}{12}, \dfrac{11\pi}{12}$.

### Example 3
Solve $2\cos\left(2x + \dfrac{\pi}{6}\right) = 1$ for $0 \le x \le \pi$.

1. Rearrange: $\cos\left(2x + \dfrac{\pi}{6}\right) = \dfrac{1}{2}$.
2. As $x$ goes from $0$ to $\pi$, the angle $2x + \dfrac{\pi}{6}$ goes from $\dfrac{\pi}{6}$ to $\dfrac{13\pi}{6}$.
3. The acute angle is $\dfrac{\pi}{3}$. In this domain the angles are $\dfrac{\pi}{3}$ and $2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$. The next one, $\dfrac{7\pi}{3}$, is too large.
4. Subtract $\dfrac{\pi}{6}$: $2x = \dfrac{\pi}{6}$ or $\dfrac{3\pi}{2}$. Divide by 2: $x = \dfrac{\pi}{12}$ or $\dfrac{3\pi}{4}$.

## Watch out
- Find every angle in the brackets before you divide or shift.
- $\sin^{-1}$ gives one solution, not all of them.
- When the domain is in radians, set the calculator to radians.
