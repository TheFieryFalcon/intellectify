---
skill: meth.logarithms.log-graphs
status: draft
terms:
  - term: logarithmic function
    definition: A function of the form f(x) = logₐ x, or a transformation of one.
---
## Key ideas

**The shape of $y = \log_a x$.** A **logarithmic function** gives the index that the base needs. For $y = \log_2 x$, choose values of $x$ that are powers of 2:

| $x$ | $\frac{1}{4}$ | $\frac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|
| $\log_2 x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

```diagram
view: [-1.4, 8.6, -3.4, 3.6]
width: 320
axes: { x: x, y: y, ticks: 1 }
alt: "The graph of y = log base 2 of x, through (1, 0), (2, 1), (4, 2) and (8, 3), with the y-axis as its asymptote"
points: { A: [1, 0], B: [2, 1], C: [4, 2], D: [8, 3] }
draw:
  - { type: function, fn: 'ln(x)/ln(2)', domain: [0.09, 8.6], color: accent, label: 'y = \log_2 x', labelAt: 6 }
  - { type: point, at: A }
  - { type: point, at: B }
  - { type: point, at: C }
  - { type: point, at: D }
```

For any base $a > 1$, the graph has these features.

- **Domain $x > 0$.** Only positive numbers have logarithms, so there is no graph on or to the left of the $y$-axis.
- **Range: all real numbers.** Every index gives some power, so every height is reached.
- **$x$-intercept at $(1, 0)$,** because $\log_a 1 = 0$. The graph also passes through $(a, 1)$, because $\log_a a = 1$.
- **Vertical asymptote $x = 0$.** As $x$ gets closer to 0, $\log_a x$ goes down without limit. For example, $\log_2 0.001 \approx -10$.
- **Always increasing, but more and more slowly.** The graph of $y = \log_2 x$ takes 4 steps to rise from height 2 to height 3, and then 8 steps to reach height 4. There is no horizontal asymptote. The graph passes every height in the end.

If $0 < a < 1$, the graph falls from left to right instead, but it has the same domain, intercept and asymptote. In this course the base is almost always greater than 1.

**Comparing bases.** For $x > 1$, a larger base needs a smaller index to reach the same number. So $y = \log_{10} x$ is below $y = \log_2 x$ when $x > 1$. For $0 < x < 1$ it is the other way around. All the graphs cross at $(1, 0)$.

**A reflection of $y = a^x$.** The point $(3, 8)$ is on $y = 2^x$, because $2^3 = 8$. The same fact says that $\log_2 8 = 3$, so $(8, 3)$ is on $y = \log_2 x$. Every point $(p, q)$ of one graph matches the point $(q, p)$ of the other. Swapping the coordinates of a point reflects it in the line $y = x$. So the graphs of $y = a^x$ and $y = \log_a x$ are reflections of each other in this line.

```diagram
view: [-3.4, 6.4, -3.4, 6.4]
width: 300
axes: { x: x, y: y, ticks: 2 }
alt: "The graphs of y = 2^x and y = log base 2 of x, which are reflections in the dashed line y = x"
points: { P: [2, 4], Q: [4, 2] }
draw:
  - { type: line, slope: 1, intercept: 0, dashed: true, color: muted }
  - { type: function, fn: '2^x', color: ink, label: 'y = 2^x', labelAt: 1.4 }
  - { type: function, fn: 'ln(x)/ln(2)', domain: [0.09, 6.4], color: accent, label: 'y = \log_2 x', labelAt: 5.2 }
  - { type: segment, from: P, to: Q, dashed: true, color: muted }
  - { type: point, at: P, label: '(2, 4)', pos: w }
  - { type: point, at: Q, label: '(4, 2)', pos: s }
```

The reflection swaps everything. The horizontal asymptote $y = 0$ becomes the vertical asymptote $x = 0$. The intercept $(0, 1)$ becomes $(1, 0)$. The domain of one is the range of the other.

**Translations.** The graph of
$$y = \log_a(x - b) + c$$
is the graph of $y = \log_a x$ moved $b$ units right and $c$ units up. The asymptote moves with it to $x = b$, and the domain becomes $x > b$. The vertical movement doesn't change the asymptote.

You can find the asymptote without thinking about directions. It is where the number inside the logarithm is 0.

**Two kinds of movement, one graph.** By the product law, $\log_2(8x) = \log_2 8 + \log_2 x = 3 + \log_2 x$. So multiplying $x$ by 8 inside the logarithm gives the same graph as moving it 3 units up.

## Method

**To sketch $y = \log_a(x - b) + c$ with $a > 1$:**

1. Draw the asymptote $x = b$ as a dashed line.
2. Plot $(b + 1, c)$ and $(b + a, c + 1)$. These are the images of $(1, 0)$ and $(a, 1)$.
3. For the $x$-intercept, put $y = 0$ and write the equation in index form.
4. If 0 is in the domain, put $x = 0$ to find the $y$-intercept.
5. Draw a smooth curve through the points, close to the asymptote at one end and rising slowly at the other.

## Worked examples

### Example 1
State the asymptote, domain and $x$-intercept of $y = \log_5(x + 2)$.

1. The number inside is 0 at $x = -2$, so the asymptote is $x = -2$ and the domain is $x > -2$.
2. $y = 0$ when $x + 2 = 5^0 = 1$, so the $x$-intercept is at $x = -1$.

### Example 2
Find the intercepts of $y = \log_3(x + 9) - 1$.

1. At $x = 0$, $y = \log_3 9 - 1 = 2 - 1 = 1$. The $y$-intercept is $(0, 1)$.
2. $y = 0$ when $\log_3(x + 9) = 1$. In index form, $x + 9 = 3$, so $x = -6$.
3. The $x$-intercept is $(-6, 0)$, which is to the right of the asymptote $x = -9$.

### Example 3
The graph of $y = \log_2(x - b) + c$ has asymptote $x = 3$ and passes through $(7, 5)$. Find $b$ and $c$.

1. The asymptote is $x = b$, so $b = 3$.
2. Substitute the point: $5 = \log_2(7 - 3) + c = 2 + c$, so $c = 3$.

## Watch out
- $y = \log_a(x + 2)$ moves the graph 2 units *left*, so its asymptote is $x = -2$.
- The curve gets close to its asymptote but never touches or crosses it.
- The graph doesn't level off. It has no horizontal asymptote.
