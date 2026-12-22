---
skill: meth.functions.functions
status: draft
terms:
  - term: function
    definition: A rule that gives exactly one output for each input.
  - term: domain
    definition: The set of all inputs of a function.
  - term: range
    definition: The set of all outputs of a function.
  - term: relation
    definition: Any set of ordered pairs (x, y).
  - term: independent variable
    definition: The variable that is the input, usually x. Its value can be chosen.
  - term: dependent variable
    definition: The variable that is the output, usually y. Its value depends on the input.
  - term: vertical line test
    definition: A graph is the graph of a function if no vertical line meets it more than once.
---
## Key ideas

**A function takes an input and gives an output.** A **function** is a rule that gives exactly one output for each input. "Double it and add 1" is a function. The input 3 gives the output 7, and it gives 7 every time.

You can picture a function as arrows from the inputs to the outputs. This is called a mapping. Every input has exactly one arrow leaving it. Two arrows may end at the same output: "square it" sends both 3 and $-3$ to 9.

**Function notation.** Give the function a name, such as $f$. Then $f(x)$, said "$f$ of $x$", means the output when the input is $x$. For "double it and add 1",

$$f(x) = 2x + 1, \qquad f(3) = 2 \times 3 + 1 = 7.$$

$f(3)$ is one number, the output for the input 3. It doesn't mean $f$ times 3.

The $x$ in the rule only marks a place. Whatever is in the brackets goes in that place, even if it is an expression. For $f(x) = x^2 - 4x$,

$$f(x + 1) = (x + 1)^2 - 4(x + 1) = x^2 - 2x - 3.$$

For $f(f(3))$, start on the inside. First find $f(3) = 9 - 12 = -3$, then $f(-3) = 9 + 12 = 21$.

**Two variables.** If we write $y = f(x)$, then $x$ is the **independent variable**, because we choose its value. $y$ is the **dependent variable**, because its value depends on $x$. On a graph, the independent variable goes on the horizontal axis. If a taxi charges \$4 plus \$2 for each kilometer, the distance is independent and the cost depends on it.

**Domain and range.** The **domain** is the set of all inputs. The **range** is the set of all outputs that these inputs give. On a graph, the domain is the set of $x$-values it covers, and the range is the set of $y$-values it covers.

```diagram
view: [-2.8, 4.6, -1.8, 5.8]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The parabola y = x squared minus 2x, drawn only from (-1, 3) to an open circle at (3, 3), with its lowest point at (1, -1)"
points: { A: [-1, 3], B: [3, 3], C: [1, -1] }
draw:
  - { type: function, fn: 'x^2 - 2x', domain: [-1, 3], color: accent }
  - { type: point, at: A, label: '(-1, 3)', pos: n }
  - { type: point, at: B, open: true, label: '(3, 3)', pos: n }
  - { type: point, at: C, label: '(1, -1)', pos: s }
```

This is the graph of $f(x) = x^2 - 2x$ for $-1 \le x < 3$. The filled circle shows a point that is included, and the open circle shows one that isn't. The domain is $-1 \le x < 3$. The range is $-1 \le y \le 3$: the lowest height is at the turning point, not at an end. The height 3 is reached at $x = -1$, so it is included.

These sets can also be written as intervals. A square bracket means that the end is included, and a round bracket means that it isn't. The domain above is $[-1, 3)$ and the range is $[-1, 3]$. An interval with no end uses $\infty$, always with a round bracket: $x \ge 2$ is $[2, \infty)$. The symbol $\cup$ joins two sets, and $\mathbb{R}$ is the set of all real numbers.

**When no domain is given,** use every real number that gives a real output. In this course, two things can stop a number from working:

- Dividing by 0. For $f(x) = \dfrac{1}{x - 2}$, the domain is every real number except 2.
- The square root of a negative number. For $f(x) = \sqrt{x - 5}$, we need $x - 5 \ge 0$, so the domain is $x \ge 5$.

In a practical problem, the situation limits the domain too. A length must be positive, and a number of people must be a whole number.

**Relations.** A **relation** is any set of ordered pairs $(x, y)$. An equation such as $x^2 + y^2 = 25$ describes one: all the points on a circle. A function is a special relation, one in which no $x$ is paired with two different values of $y$. The circle isn't a function, because it contains both $(3, 4)$ and $(3, -4)$.

**The vertical line test.** All the points on a vertical line have the same $x$. So if a vertical line meets a graph twice, one input has two outputs. This gives the **vertical line test**: a graph is the graph of a function if no vertical line meets it more than once.

```diagram
view: [-1, 11, -2.6, 2.8]
width: 440
points: { A: [2, 1.41], B: [2, -1.41], C: [8, 0.56] }
alt: "On the left, a sideways parabola that a vertical line meets twice. On the right, a cubic curve that a vertical line meets once"
draw:
  - { type: parametric, x: 't^2', y: t, t: [-2, 2], color: accent }
  - { type: segment, from: [2, -2.4], to: [2, 2.4], dashed: true, color: muted }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: function, fn: '0.3(x-7)^3 - (x-7) + 1.26', domain: [4.6, 9.4], color: accent }
  - { type: segment, from: [8, -2.4], to: [8, 2.4], dashed: true, color: muted }
  - { type: point, at: C }
```

The left graph is not a function. The right graph is one.

## Method

To find the range of a function:

1. Sketch the graph, using only the $x$-values in the domain.
2. Find the height at each end of the domain, and note whether the end is included.
3. Find the height of any turning point inside the domain.
4. The range runs from the lowest height to the highest.

To find the largest possible domain:

1. Look for denominators and square roots.
2. Leave out any $x$ that makes a denominator 0.
3. Keep only the $x$-values that make the inside of each square root at least 0.

## Worked examples

### Example 1
$f(x) = 3 - x^2$. Find $f(-2)$, and solve $f(x) = -6$.

1. Put $-2$ in place of $x$, with brackets: $f(-2) = 3 - (-2)^2 = 3 - 4 = -1$.
2. For the second part, the output is known and the input isn't: $3 - x^2 = -6$.
3. So $x^2 = 9$, which gives $x = 3$ or $x = -3$.

### Example 2
Find the largest possible domain of $f(x) = \dfrac{\sqrt{x + 3}}{x - 1}$.

1. The square root needs $x + 3 \ge 0$, so $x \ge -3$.
2. The denominator can't be 0, so $x \ne 1$.
3. Both must be true, so the domain is $x \ge -3$ with $x \ne 1$. As intervals, this is $[-3, 1) \cup (1, \infty)$.

### Example 3
Find the range of $f(x) = x^2 - 6x + 7$ with domain $1 \le x \le 6$.

1. Complete the square: $f(x) = (x - 3)^2 - 2$. The turning point is $(3, -2)$, and $x = 3$ is in the domain. The parabola opens upward, so $-2$ is the least value.
2. Check the ends: $f(1) = 1 - 6 + 7 = 2$ and $f(6) = 36 - 36 + 7 = 7$. The greatest value is 7.
3. The range is $-2 \le y \le 7$.

## Watch out
- $f(x + 2)$ and $f(x) + 2$ are different. The first changes the input, and the second changes the output.
- For a range, don't use only the ends of the domain. The graph may turn between them.
- Two inputs with the same output are allowed. One input with two outputs isn't.
