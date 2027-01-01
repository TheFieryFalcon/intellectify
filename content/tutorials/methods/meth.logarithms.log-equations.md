---
skill: meth.logarithms.log-equations
status: draft
terms:
  - term: logarithmic equation
    definition: An equation with the unknown inside a logarithm, such as log₂(x + 1) = 5.
---
## Key ideas

**Index equations without a common base.** An equation such as $2^x = 16$ can be solved by writing both sides as powers of 2. But $2^x = 20$ can't, because 20 isn't a neat power of 2. A logarithm names the answer exactly. By definition, the index that turns 2 into 20 is
$$x = \log_2 20 \approx 4.32.$$

So one step solves any equation of the form $a^{\text{index}} = \text{number}$: write it in logarithm form. If the index is an expression, there is still an ordinary equation to solve afterwards. For example, $5^{2x + 1} = 30$ gives $2x + 1 = \log_5 30$, so
$$x = \frac{\log_5 30 - 1}{2} \approx 0.56.$$

**The unknown in two indices.** In $3^x = 2^{x + 1}$ the bases are different. If two positive numbers are equal, their logarithms are equal too, so take $\log_{10}$ of both sides:
$$\log_{10} 3^x = \log_{10} 2^{x + 1}.$$

The power law brings the indices down to the front:
$$x\log_{10} 3 = (x + 1)\log_{10} 2.$$

This looks complicated, but $\log_{10} 3$ and $\log_{10} 2$ are just numbers. So it is a linear equation. Expand it, collect the $x$ terms and factorize:
$$x\log_{10} 3 - x\log_{10} 2 = \log_{10} 2, \qquad x = \frac{\log_{10} 2}{\log_{10} 3 - \log_{10} 2} \approx 1.71.$$

Any base works, as long as you use the same one on both sides.

**Logarithmic equations.** A **logarithmic equation** has the unknown inside a logarithm. If there is a single logarithm, write the equation in index form. For example,
$$\log_2(x + 1) = 5 \quad \text{means} \quad x + 1 = 2^5 = 32, \quad \text{so} \quad x = 31.$$

**Two logarithms.** Use the laws of logarithms to combine them into one first. There are two endings:

- **A logarithm equals a number.** Write it in index form, as above.
- **A logarithm equals a logarithm with the same base.** Then the numbers inside are equal, because the graph of $y = \log_a x$ never has the same height twice. So $\log_3(2x) = \log_3(x + 7)$ gives $2x = x + 7$.

**Check every solution.** A logarithm exists only when the number inside is positive. The laws can lose this condition. In
$$2\log_5 x = \log_5 36,$$
the power law gives $x^2 = 36$, so $x = 6$ or $x = -6$. But $\log_5(-6)$ doesn't exist, so the only solution is $x = 6$. Always substitute into the *original* equation, and reject a value that puts 0 or a negative number inside a logarithm.

**Solving graphically.** Some equations have the unknown both inside a logarithm and outside it, such as $\log_2 x = 3 - x$. The laws don't help here. Draw both sides as graphs, and read the $x$-coordinates of the points where they cross.

```diagram
view: [-0.9, 5.4, -2.4, 3.6]
width: 280
axes: { x: x, y: y, ticks: 1 }
alt: "The graphs of y = log base 2 of x and y = 3 − x cross once, at (2, 1)"
points: { P: [2, 1] }
draw:
  - { type: function, fn: 'ln(x)/ln(2)', domain: [0.15, 5.4], color: accent, label: 'y = \log_2 x', labelAt: 4.4 }
  - { type: function, fn: '3 - x', color: muted, label: 'y = 3 - x', labelAt: 0.9 }
  - { type: point, at: P, label: '(2, 1)', pos: e }
```

One graph always rises and the other always falls, so they cross only once. The solution is $x = 2$. A sketch is also the safest way to see *how many* solutions there are. A calculator's solve command may show only one.

## Method

**To solve an index equation:**

1. Leave the power on its own, or one power on each side.
2. If there is one power, write the equation in logarithm form. If there are two powers with different bases, take logarithms of both sides and use the power law.
3. Solve the linear equation. Round only at the end.

**To solve a logarithmic equation:**

1. Move any number in front of a logarithm into an index.
2. Combine the logarithms on each side into one.
3. Write the equation in index form, or compare the numbers inside.
4. Solve, and check each value in the original equation.

## Worked examples

### Example 1
Solve $4 \times 3^x = 50$, correct to 2 decimal places.

1. Leave the power on its own: $3^x = 12.5$.
2. In logarithm form, $x = \log_3 12.5 \approx 2.30$.

### Example 2
Solve $\log_3(x + 10) - \log_3 x = 2$.

1. Combine the logarithms with the quotient law: $\log_3 \dfrac{x + 10}{x} = 2$.
2. Write this in index form: $\dfrac{x + 10}{x} = 3^2 = 9$.
3. Multiply by $x$: $x + 10 = 9x$, so $x = \dfrac{5}{4}$.
4. Check: $x + 10$ and $x$ are both positive, so $x = \dfrac{5}{4}$ is a solution.

### Example 3
Solve $5^{x - 1} = 2^x$, giving your answer exactly and correct to 2 decimal places.

1. Take logarithms of both sides: $(x - 1)\log_{10} 5 = x\log_{10} 2$.
2. Expand and collect the $x$ terms: $x\log_{10} 5 - x\log_{10} 2 = \log_{10} 5$.
3. Factorize and divide: $x = \dfrac{\log_{10} 5}{\log_{10} 5 - \log_{10} 2} \approx 1.76$.

## Watch out
- In $4 \times 3^x = 50$, divide by 4 before taking logarithms. $4 \times 3^x$ is not $12^x$.
- $\log_a(x + 10)$ can't be split into two logarithms.
- When you divide an inequality by $\log_{10} 0.7$, the sign turns around, because $\log_{10} 0.7$ is negative.
