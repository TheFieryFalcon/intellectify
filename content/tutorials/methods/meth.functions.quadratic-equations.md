---
skill: meth.functions.quadratic-equations
status: draft
terms:
  - term: factorizing
    definition: Writing an expression as a product, such as x² − 5x + 6 = (x − 2)(x − 3).
  - term: completing the square
    definition: Rewriting a quadratic as a(x − b)² + c, so that x appears only once, inside a square.
  - term: discriminant
    definition: The number b² − 4ac for the quadratic ax² + bx + c. Its sign shows how many real zeros the quadratic has.
  - term: zero of a function
    definition: A value of x that makes the function equal 0. On the graph it is an x-intercept.
  - term: root of an equation
    definition: A solution of the equation.
---
## Key ideas

**Zeros, roots and intercepts.** The **zeros** of a quadratic $y = ax^2 + bx + c$ are the values of $x$ that make $y = 0$. They are the $x$-intercepts of its graph, and the **roots** (solutions) of the equation $ax^2 + bx + c = 0$. There are three ways to find them.

**Factorizing.** If a product is 0, at least one of its factors is 0. So once a quadratic is written as a product, with 0 on the other side, each factor gives a root.

To **factorize** $x^2 + bx + c$, find two numbers that add to $b$ and multiply to $c$. For $x^2 - 5x + 6$ these are $-2$ and $-3$:

$$x^2 - 5x + 6 = (x - 2)(x - 3) = 0, \qquad \text{so} \qquad x = 2 \text{ or } x = 3.$$

When $a \ne 1$, find two numbers that add to $b$ and multiply to $ac$. For $2x^2 + 7x + 3$, they must add to 7 and multiply to 6, so they are 6 and 1. Split the middle term and take out common factors:

$$2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3).$$

Two patterns save time:

- $x^2 - k^2 = (x - k)(x + k)$, the difference of two squares
- $x^2 + bx = x(x + b)$, a common factor.

**Completing the square.** Not every quadratic factorizes with whole numbers. But any quadratic can be written with a single square. Look at what a square expands to:

$$(x + p)^2 = x^2 + 2px + p^2.$$

The number in the bracket is half the coefficient of $x$. So $x^2 + 6x$ is the start of $(x + 3)^2 = x^2 + 6x + 9$. It is short by 9, so

$$x^2 + 6x + 2 = (x + 3)^2 - 9 + 2 = (x + 3)^2 - 7.$$

This is called **completing the square**. It gives the turning point, $(-3, -7)$, and it solves the equation:

$$(x + 3)^2 - 7 = 0, \qquad x + 3 = \pm\sqrt{7}, \qquad x = -3 \pm \sqrt{7}.$$

If $a \ne 1$, first take $a$ out of the $x^2$ and $x$ terms:

$$\begin{aligned} 2x^2 - 12x + 5 &= 2(x^2 - 6x) + 5 \\ &= 2\big((x - 3)^2 - 9\big) + 5 \\ &= 2(x - 3)^2 - 13. \end{aligned}$$

**The quadratic formula.** Completing the square on $ax^2 + bx + c = 0$ itself solves every quadratic at once. Divide by $a$, then complete the square:

$$\begin{aligned} x^2 + \frac{b}{a}x + \frac{c}{a} &= 0 \\ \left(x + \frac{b}{2a}\right)^2 &= \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2} \\ x + \frac{b}{2a} &= \pm\frac{\sqrt{b^2 - 4ac}}{2a}. \end{aligned}$$

So the solutions are

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$

Halfway between them is $x = -\dfrac{b}{2a}$, the axis of symmetry.

**The discriminant.** The number under the square root decides how many solutions there are. It is called the **discriminant**, written $\Delta$:

$$\Delta = b^2 - 4ac.$$

| $\Delta$ | Real solutions | Graph |
|---|---|---|
| $\Delta > 0$ | two different ones | crosses the $x$-axis twice |
| $\Delta = 0$ | one, $x = -\frac{b}{2a}$ | touches the $x$-axis at its turning point |
| $\Delta < 0$ | none, because a negative number has no real square root | doesn't meet the $x$-axis |

```diagram
view: [-1.6, 11, -2.2, 4]
width: 440
axes: { x: x, y: y }
alt: "Three upright parabolas: one crossing the x-axis twice, one touching it and one above it"
points: {}
draw:
  - { type: function, fn: '(x-1)^2 - 1.4', domain: [-1.2, 3.2], color: accent }
  - { type: function, fn: '(x-5)^2', domain: [3.1, 6.9], color: accent }
  - { type: function, fn: '(x-9)^2 + 1', domain: [7.3, 10.7], color: accent }
  - { type: text, at: [1, -1.8], text: '\Delta > 0', pos: c }
  - { type: text, at: [5, -0.6], text: '\Delta = 0', pos: c }
  - { type: text, at: [9, 0.5], text: '\Delta < 0', pos: c }
```

If $a$, $b$ and $c$ are rational and $\Delta$ is the square of a rational number, the roots are rational, so the quadratic factorizes with rational numbers.

**Where a line meets a parabola.** At a meeting point both $y$-values are equal. Setting them equal gives a quadratic equation in $x$, and its discriminant counts the meeting points. If $\Delta = 0$, the line touches the parabola at one point.

**Equations with a parameter.** Sometimes a coefficient contains an unknown constant, and you are told how many solutions there are. Write $\Delta$ in terms of the constant. Then use $\Delta > 0$, $\Delta = 0$ or $\Delta < 0$.

This may give an inequality such as $k^2 - 16 > 0$. Sketch the parabola $y = k^2 - 16$. It opens upward and crosses the axis at $k = \pm 4$, so it is above the axis when $k < -4$ or $k > 4$. It is below the axis when $-4 < k < 4$.

## Method

1. Move everything to one side, so that the other side is 0.
2. Take out any common factor, and look for a factorization with whole numbers.
3. If there isn't one, use the formula or complete the square. Complete the square if you also want the turning point.
4. For "how many solutions", find $\Delta$ without solving.
5. In a practical problem, reject any root that makes no sense, such as a negative length.

## Worked examples

### Example 1
Solve $3x^2 = 10x + 8$.

1. Move everything to one side: $3x^2 - 10x - 8 = 0$.
2. Find two numbers that add to $-10$ and multiply to $3 \times (-8) = -24$: these are $-12$ and $2$.
3. Split the middle term: $3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4) = (3x + 2)(x - 4)$.
4. So $3x + 2 = 0$ or $x - 4 = 0$, which gives $x = -\dfrac{2}{3}$ or $x = 4$.

### Example 2
Solve $x^2 - 4x - 3 = 0$ exactly.

1. No two whole numbers add to $-4$ and multiply to $-3$, so use the formula with $a = 1$, $b = -4$ and $c = -3$.
2. The discriminant is $(-4)^2 - 4 \times 1 \times (-3) = 16 + 12 = 28$.
3. So $x = \dfrac{4 \pm \sqrt{28}}{2} = \dfrac{4 \pm 2\sqrt{7}}{2} = 2 \pm \sqrt{7}$.

### Example 3
Find the values of $k$ for which $x^2 + kx + (k + 3) = 0$ has exactly one real solution.

1. There is one solution when $\Delta = 0$. Here $a = 1$, $b = k$ and $c = k + 3$.
2. $\Delta = k^2 - 4(k + 3) = k^2 - 4k - 12$.
3. Solve $k^2 - 4k - 12 = 0$: $(k - 6)(k + 2) = 0$, so $k = 6$ or $k = -2$.

## Watch out
- Don't divide both sides by $x$. In $x^2 = 5x$ that loses the solution $x = 0$.
- $(x - 2)(x - 3) = 6$ doesn't mean that $x - 2 = 6$ or $x - 3 = 6$. The other side must be 0.
- In the formula, the whole top, $-b \pm \sqrt{\Delta}$, is divided by $2a$.
