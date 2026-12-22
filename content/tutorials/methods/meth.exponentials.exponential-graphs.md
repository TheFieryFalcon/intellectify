---
skill: meth.exponentials.exponential-graphs
status: draft
terms:
  - term: exponential function
    definition: A function with the variable in the index, such as f(x) = 2ˣ. Its base is a positive number other than 1.
  - term: exponential growth
    definition: Increase in which equal steps in x always multiply y by the same number greater than 1.
  - term: exponential decay
    definition: Decrease in which equal steps in x always multiply y by the same number between 0 and 1.
---
## Key ideas

**What an exponential function is.** In $x^2$ the variable is the base. In $2^x$ the variable is the index. A function such as $f(x) = 2^x$, with a fixed base and the variable in the index, is an **exponential function**. In general it is $f(x) = a^x$, where the base $a$ is positive and not 1.

The base can't be negative, because then $a^{\frac{1}{2}} = \sqrt{a}$ would not be a real number. The base 1 is left out because $1^x = 1$ for every $x$, which is just a horizontal line.

**Equal steps multiply.** Look at a table for $f(x) = 2^x$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\frac{1}{4}$ | $\frac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |

Each step of 1 in $x$ *multiplies* the value by 2. That is an index law: $2^{x+1} = 2^x \times 2^1$. (For a straight line, each step would *add* the same amount.)

The other index laws give more properties of $f(x) = a^x$:
$$f(0) = 1 \qquad f(x + y) = f(x) \times f(y) \qquad f(x - y) = \frac{f(x)}{f(y)} \qquad f(-x) = \frac{1}{f(x)}$$

For example, if $f(x) = a^x$ and $f(3) = 5$, then $f(6) = f(3) \times f(3) = 25$. You don't need to know $a$.

**The graph of $y = a^x$ when $a > 1$.** Here is $y = 2^x$.

```diagram
view: [-4, 3.6, -1, 6]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The graph of y = 2^x, rising from close to the x-axis on the left, through (0, 1) and (1, 2)"
points: { A: [0, 1], B: [1, 2] }
draw:
  - { type: function, fn: '2^x', color: accent, label: 'y = 2^x', labelAt: 2.2 }
  - { type: point, at: A }
  - { type: point, at: B }
```

- **It is always above the $x$-axis.** A positive number to any power is positive. So there is no $x$-intercept, and the range is $y > 0$.
- **It crosses the $y$-axis at 1**, because $a^0 = 1$. It also passes through $(1, a)$.
- **It rises faster and faster**, because each step of 1 multiplies the height by $a$. This is **exponential growth**.
- **The $x$-axis is an asymptote on the left.** As $x$ becomes large and negative, $2^x$ becomes $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \ldots$ The values get as close to 0 as you like but never reach it. So the graph gets closer and closer to the line $y = 0$ without touching it.

**The graph when $0 < a < 1$.** Now each step of 1 multiplies the height by a number less than 1, so the graph falls. This is **exponential decay**. The graph still passes through $(0, 1)$ and stays above the $x$-axis, but the asymptote $y = 0$ is now approached on the right.

A decay graph is a growth graph reflected in the $y$-axis. For example, $\left(\frac{1}{2}\right)^x = (2^{-1})^x = 2^{-x}$, so $y = \left(\frac{1}{2}\right)^x$ has the same height at $x$ as $y = 2^x$ has at $-x$.

```diagram
view: [-3.4, 3.4, -1, 6]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "y = 2^x rising and y = (1/2)^x falling, mirror images in the y-axis, both through (0, 1)"
points: { A: [0, 1] }
draw:
  - { type: function, fn: '2^x', color: accent, label: 'y = 2^x', labelAt: 2.1 }
  - { type: function, fn: '2^(-x)', color: good, label: 'y = \left(\frac{1}{2}\right)^x', labelAt: -2.1 }
  - { type: point, at: A }
```

**Comparing bases.** All the graphs $y = a^x$ cross at $(0, 1)$. To the right of the $y$-axis, a larger base gives a higher graph: $3^2 > 2^2$. To the left, a larger base gives a lower graph: $3^{-2} = \frac{1}{9}$ is less than $2^{-2} = \frac{1}{4}$.

**Translated graphs.** The graph of $y = a^{x - b} + c$ is the graph of $y = a^x$ moved $b$ units right and $c$ units up. A negative $b$ moves it left, and a negative $c$ moves it down.

- The **asymptote moves with the graph**, from $y = 0$ to $y = c$. Moving sideways doesn't change it.
- The **range** becomes $y > c$.
- The point $(0, 1)$ moves to $(b, 1 + c)$.
- The $y$-intercept is usually not 1 any more. Find it by putting $x = 0$.
- If $c$ is negative, there is now an $x$-intercept, because part of the graph is now below the $x$-axis.

**Multiplying by a constant.** In $y = k \times a^x$, every height is multiplied by $k$. The $y$-intercept becomes $k$, and the asymptote stays at $y = 0$. A sideways translation does the same thing, since $2^{x+3} = 2^3 \times 2^x = 8 \times 2^x$.

## Method

1. **Sketching $y = a^{x-b} + c$:** draw the asymptote $y = c$ as a dashed line. Decide whether the graph rises ($a > 1$) or falls ($0 < a < 1$). Plot the $y$-intercept and one more point, then draw the curve approaching the asymptote on the correct side.
2. **Finding a rule from a graph:** read $c$ from the asymptote first. Then substitute the coordinates of points on the graph to find the other constants.
3. **Using properties without the base:** write the value you want in terms of the values you know, with $f(x + y) = f(x)f(y)$ and the other laws.

## Worked examples

### Example 1
State the asymptote, the $y$-intercept and the range of $y = 3^x - 2$.

1. This is $y = 3^x$ moved 2 units down, so the asymptote moves from $y = 0$ to $y = -2$.
2. At $x = 0$, $y = 3^0 - 2 = 1 - 2 = -1$. The $y$-intercept is $(0, -1)$.
3. Since $3^x$ takes every positive value, the range is $y > -2$.

### Example 2
$f(x) = a^x$ with $f(2) = 7$. Find $f(4)$ and $f(-2)$.

1. $4 = 2 + 2$, so $f(4) = f(2) \times f(2) = 7 \times 7 = 49$.
2. A negative index means "one over", so $f(-2) = \dfrac{1}{f(2)} = \dfrac{1}{7}$.

### Example 3
The graph of $y = k \times a^x + c$ has asymptote $y = 1$ and passes through $(0, 5)$ and $(2, 10)$. Find $k$, $a$ and $c$.

1. $k \times a^x$ approaches 0, so the asymptote is $y = c$. This gives $c = 1$.
2. At $(0, 5)$: $k \times a^0 + 1 = 5$, so $k + 1 = 5$ and $k = 4$.
3. At $(2, 10)$: $4a^2 + 1 = 10$, so $a^2 = \dfrac{9}{4}$.
4. The base must be positive, so $a = \dfrac{3}{2}$. The rule is $y = 4\left(\dfrac{3}{2}\right)^x + 1$.

## Watch out
- $2 \times 3^x$ is not $6^x$: the index belongs only to the 3.
- $y = 2^{x+3}$ moves the graph 3 units *left*, not right.
- An asymptote is a line, so give its equation, such as $y = -2$, not just the number.
