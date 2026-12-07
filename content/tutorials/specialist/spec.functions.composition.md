---
skill: spec.functions.composition
status: draft
terms:
  - term: domain
    definition: The set of inputs a function accepts.
  - term: range
    definition: The set of outputs a function gives, over its whole domain.
  - term: composite function
    definition: The function f ∘ g that applies g first and then f, so (f ∘ g)(x) = f(g(x)).
---
## Key ideas

**Domain and range.** A function takes an input $x$ and gives one output $f(x)$. Its **domain** is the set of inputs it accepts, and its **range** is the set of outputs it gives. For example, $f(x) = \sqrt{x}$ has domain $x \ge 0$ (you can't take the square root of a negative number) and range $y \ge 0$. When no domain is stated, take every real $x$ for which the rule makes sense.

**Composing two functions.** Feeding the output of $g$ into $f$ gives a new function, the **composite function** $f \circ g$ ("$f$ after $g$"):
$$(f \circ g)(x) = f(g(x)).$$
Read it from the inside out: $g$ acts first. For example, with $f(x) = x^2$ and $g(x) = x + 3$:
- $(f \circ g)(x) = f(x + 3) = (x + 3)^2$: add 3, then square;
- $(g \circ f)(x) = g(x^2) = x^2 + 3$: square, then add 3.

These are different, so the order matters: in general $f \circ g \ne g \circ f$.

**When is $f \circ g$ defined?** Every output of $g$ must be an input $f$ accepts. So $f \circ g$ is defined exactly when
$$\text{range of } g \subseteq \text{domain of } f,$$
that is, when the range of $g$ lies inside the domain of $f$. Then the domain of $f \circ g$ is the domain of $g$.

For example, take $f(x) = \sqrt{x}$ (domain $x \ge 0$) and $g(x) = x - 4$ (domain all reals). The range of $g$ is all reals, which includes negative numbers, so $f \circ g$ is not defined: $g(1) = -3$ and $\sqrt{-3}$ is not real. But $g \circ f$ is defined, since the range of $f$, $y \ge 0$, lies inside the domain of $g$.

**Making it defined.** If $f \circ g$ is not defined, restrict the domain of $g$ until its range fits. In the example, $g(x) = x - 4 \ge 0$ needs $x \ge 4$. With $g$ restricted to $x \ge 4$, $f \circ g$ is defined: $(f \circ g)(x) = \sqrt{x - 4}$ for $x \ge 4$.

```diagram
view: [-1, 10.8, -1, 3.6]
width: 300
axes: { ticks: 1 }
alt: "y = sqrt(x − 4), starting at (4, 0): the composite f(g(x)) exists only from x = 4 on"
draw:
  - { type: function, fn: 'sqrt(x - 4)', domain: [4, 9.8], label: 'y = \sqrt{x - 4}', labelAt: 8 }
  - { type: point, at: [4, 0], label: '(4, 0)', pos: nw }
```

**The range of a composite.** The range of $f \circ g$ is the set of values $f$ takes on the range of $g$. So find the range of $g$ first, then see what $f$ does on that set. For example, with $g(x) = x^2$ and $f(x) = 3 - x$: the range of $g$ is $u \ge 0$, and $3 - u$ for $u \ge 0$ gives every value up to 3. So the range of $f \circ g$ is $y \le 3$.

**Decomposing.** It often helps to see a complicated function as a composite of simpler ones. For example, $h(x) = (2x - 1)^5$ is $f \circ g$ with $g(x) = 2x - 1$ (the inside) and $f(x) = x^5$ (what is done to it).

## Method

1. To find $(f \circ g)(x)$, replace every $x$ in $f$'s rule with $g(x)$.
2. To check $f \circ g$ is defined, find the range of $g$ and compare it with the domain of $f$.
3. If it isn't, restrict the domain of $g$ so that $g(x)$ stays inside the domain of $f$.
4. For the range of $f \circ g$, apply $f$ to the range of $g$.

## Worked examples

### Example 1
$f(x) = \dfrac{1}{x - 1}$ and $g(x) = x^2 + 2$. Find $(f \circ g)(x)$ and state whether $f \circ g$ and $g \circ f$ are defined.

1. $(f \circ g)(x) = f(x^2 + 2) = \dfrac{1}{x^2 + 2 - 1} = \dfrac{1}{x^2 + 1}$.
2. The domain of $f$ is $x \ne 1$. The range of $g$ is $y \ge 2$, which never includes 1. So $f \circ g$ is defined, with domain all reals.
3. The range of $f$ is $y \ne 0$, and the domain of $g$ is all reals, which includes it. So $g \circ f$ is defined too, with domain $x \ne 1$.

### Example 2
$f(x) = \sqrt{9 - x}$ and $g(x) = x^2$. Find the largest domain for $g$ that makes $f \circ g$ defined, and the range of $f \circ g$ then.

1. The domain of $f$ is $x \le 9$. We need $g(x) = x^2 \le 9$, that is $-3 \le x \le 3$.
2. On $[-3, 3]$, $g$ takes the values $[0, 9]$.
3. On $[0, 9]$, $f(u) = \sqrt{9 - u}$ falls from $3$ to $0$. So the range of $f \circ g$ is $[0, 3]$.

## Watch out
- $f \circ g$ means $g$ first.
- Check the whole range of $g$, not just a few values.
- The domain of $f \circ g$ is the domain of $g$, restricted if necessary, not the domain of $f$.
