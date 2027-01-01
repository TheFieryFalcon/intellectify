---
skill: meth.exponentials.exponential-equations
status: draft
terms:
  - term: exponential equation
    definition: An equation with the unknown in an index, such as 2ˣ = 32.
---
## Key ideas

**What an exponential equation is.** An **exponential equation** has the unknown in an index, such as $2^x = 32$ or $9^{x-1} = 27$. Compare $x^5 = 32$, where the unknown is the base. The two kinds of equation need different methods.

**Equal powers of the same base have equal indices.** You can see that $x = 5$ solves $2^x = 32$, since $2^5 = 32$. Could another value of $x$ work too? The graph of $y = 2^x$ always rises, so it reaches the height 32 only once. So 5 is the only solution.

The same is true for any positive base $a$ other than 1, because the graph of $y = a^x$ either always rises or always falls:
$$\text{if } a^m = a^n, \text{ then } m = n.$$

This turns an equation with powers into an ordinary equation. For example, $2^{3x - 1} = 2^8$ gives $3x - 1 = 8$, so $x = 3$.

The base 1 has to be left out. $1^2 = 1^5$, but 2 is not equal to 5.

**Writing both sides with one base.** The rule needs the *same* base on both sides. Many numbers that look unrelated are powers of the same smaller number:

| Base | Useful powers |
|---|---|
| 2 | $4 = 2^2, \quad 8 = 2^3, \quad 16 = 2^4, \quad 32 = 2^5, \quad 64 = 2^6$ |
| 3 | $9 = 3^2, \quad 27 = 3^3, \quad 81 = 3^4, \quad 243 = 3^5$ |
| 5 | $25 = 5^2, \quad 125 = 5^3, \quad 625 = 5^4$ |

Fractions and radicals are powers too. A number "one over" has a negative index, such as $\dfrac{1}{8} = 2^{-3}$. A root has a fractional index, such as $\sqrt{3} = 3^{\frac{1}{2}}$.

So in $4^x = 8$, neither side is a power of the other with a whole-number index, but both are powers of 2. The equation becomes $2^{2x} = 2^3$, so $2x = 3$ and $x = \dfrac{3}{2}$.

**When the unknown is the base.** To solve $x^{\frac{2}{3}} = 9$, undo the index by raising both sides to the power that multiplies it to 1. Since $\dfrac{2}{3} \times \dfrac{3}{2} = 1$, for a positive $x$,
$$x = 9^{\frac{3}{2}} = \left(\sqrt{9}\right)^3 = 27.$$

**Some equations have no solution.** A power of a positive base is always positive. So $2^x = -4$ and $3^x = 0$ have no real solutions.

**Solving with technology.** Most numbers are not convenient powers. In $2^x = 10$, the solution is between 3 and 4, because $2^3 = 8$ and $2^4 = 16$, but 10 is not a simple power of 2. A calculator finds it in one of two ways:

- **Solve command:** enter the equation, and give the answer to the accuracy asked for. Here $x \approx 3.32$.
- **Graph:** draw $y = 2^x$ and $y = 10$ and find where they cross. The $x$-coordinate of that point is the solution.

```diagram
view: [-2.6, 5.4, -2, 13]
width: 260
axes: { x: x, y: y, ticks: 2 }
alt: "The graphs of y = 2^x and the horizontal line y = 10 cross once, at x about 3.32"
points: { P: [3.3219, 10], F: [3.3219, 0] }
draw:
  - { type: line, y: 10, color: muted }
  - { type: function, fn: '2^x', color: accent, label: 'y = 2^x', labelAt: 2.4 }
  - { type: segment, from: P, to: F, dashed: true, color: muted }
  - { type: point, at: P }
```

A graph is also the safest way to see *how many* solutions there are when the unknown appears outside the index too, as in $2^x = x + 3$. A solve command may show only one of them.

**Checking an estimate.** Before trusting a calculator, trap the solution between two whole numbers, as we did for $2^x = 10$. An answer outside that range means the equation was entered wrongly.

## Method

1. **Look for a common base.** If both sides are powers of the same number, write them that way, including any fractions and radicals.
2. **Simplify each side to a single power** with the index laws. Multiply the indices for a power of a power, and add them for a product.
3. **Equate the indices** and solve the equation that is left.
4. **If there is no common base,** use a solve command or a graph, and round as the question asks.
5. **Check** by substituting the solution into the original equation.

## Worked examples

### Example 1
Solve $3^{2x - 1} = 243$.

1. Write the right side with base 3: $243 = 3^5$. The equation is $3^{2x - 1} = 3^5$.
2. The bases are the same, so the indices are equal: $2x - 1 = 5$.
3. So $x = 3$.

### Example 2
Solve $8^{x} = \dfrac{1}{4^{x - 5}}$.

1. Both 8 and 4 are powers of 2. The left side is $(2^3)^x = 2^{3x}$.
2. The right side is $\dfrac{1}{2^{2(x - 5)}} = 2^{-2(x - 5)} = 2^{10 - 2x}$.
3. Equate the indices: $3x = 10 - 2x$, so $5x = 10$ and $x = 2$.
4. Check: $8^2 = 64$, and $\dfrac{1}{4^{-3}} = 4^3 = 64$.

### Example 3
Solve $5 \times 2^x + 7 = 100$, correct to 2 decimal places.

1. Leave the power on its own: $5 \times 2^x = 93$, so $2^x = 18.6$.
2. $2^4 = 16$ and $2^5 = 32$, so the solution is a little more than 4.
3. 18.6 isn't a convenient power of 2, so solve $2^x = 18.6$ with a calculator: $x \approx 4.22$, which fits the estimate.

## Watch out
- Keep the brackets when you change the base: $4^{x - 5} = 2^{2(x - 5)} = 2^{2x - 10}$, not $2^{2x - 5}$.
- Equate indices only when each side is a single power. $2^x + 2^3 = 2^5$ does not give $x + 3 = 5$.
- $5 \times 2^x$ is not $10^x$. Divide by 5 first.
