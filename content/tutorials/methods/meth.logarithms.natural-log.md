---
skill: meth.logarithms.natural-log
status: draft
terms:
  - term: natural logarithm
    definition: The logarithm with base e, written ln x. So ln x is the index that e must be raised to in order to give x.
  - term: inverse functions
    definition: Two functions that undo each other, such as eˣ and ln x. Their graphs are reflections in the line y = x.
---
## Key ideas

**The logarithm with base $e$.** Any positive number except 1 can be the base of a logarithm. In calculus the best base is $e \approx 2.718$, because $e^x$ is its own derivative. The logarithm with base $e$ is called the **natural logarithm**, and it has its own symbol:
$$\ln x = \log_e x, \qquad x > 0.$$

So $\ln x$ answers the question "what power of $e$ gives $x$?" These two statements say the same thing:
$$\ln x = y \qquad \text{and} \qquad e^y = x.$$

For example, $\ln e^3 = 3$ and $\ln 1 = 0$. Since $e^2 \approx 7.39$, $\ln 7.39 \approx 2$. On a calculator, use the **ln** key. The **log** key usually means base 10.

**The laws still work.** The laws of logarithms are true for every base, so they are true for base $e$:
$$\ln(mn) = \ln m + \ln n, \qquad \ln \frac{m}{n} = \ln m - \ln n, \qquad \ln m^k = k\ln m.$$

And $\ln e = 1$, because $e^1 = e$.

**$e^x$ and $\ln x$ undo each other.** Start with $x$, raise $e$ to that power, and then take $\ln$. You are back at $x$. The other order works too:
$$\ln\left(e^x\right) = x \text{ for every } x, \qquad e^{\ln x} = x \text{ for } x > 0.$$

Two functions that undo each other like this are called **inverse functions**. If $(p, q)$ is on the graph of $y = e^x$, then $(q, p)$ is on the graph of $y = \ln x$. So the graphs are reflections in the line $y = x$.

```diagram
view: [-3.4, 5.4, -3.4, 5.4]
width: 300
axes: { x: x, y: y, ticks: 1 }
alt: "The graphs of y = e^x and y = ln x, which are reflections in the dashed line y = x"
points: { P: [0, 1], Q: [1, 0] }
draw:
  - { type: line, slope: 1, intercept: 0, dashed: true, color: muted }
  - { type: function, fn: 'e^x', color: ink, label: 'y = e^x', labelAt: 1.1 }
  - { type: function, fn: 'ln(x)', domain: [0.035, 5.4], color: accent, label: 'y = \ln x', labelAt: 4.2 }
  - { type: point, at: P, label: '(0, 1)', pos: nw }
  - { type: point, at: Q, label: '(1, 0)', pos: se }
```

| | $y = e^x$ | $y = \ln x$ |
|---|---|---|
| Domain | all real numbers | $x > 0$ |
| Range | $y > 0$ | all real numbers |
| Intercept | $(0, 1)$ | $(1, 0)$ |
| Asymptote | $y = 0$ | $x = 0$ |

**Finding an inverse.** To find the inverse of a function such as $y = 2e^{x} + 5$, swap $x$ and $y$, because the reflection swaps the coordinates. Then make $y$ the subject:
$$x = 2e^y + 5, \qquad e^y = \frac{x - 5}{2}, \qquad y = \ln \frac{x - 5}{2}.$$

**Solving with $\ln$.** If the unknown is in the index of $e$, take $\ln$ of both sides. For example, $e^{3x} = 10$ gives $3x = \ln 10$, so $x = \dfrac{\ln 10}{3}$ exactly.

**Every exponential can use base $e$.** Since $a = e^{\ln a}$ for any $a > 0$,
$$a^x = \left(e^{\ln a}\right)^x = e^{x\ln a}.$$

So $2^x = e^{x\ln 2} \approx e^{0.693x}$. This is why growth models can always be written as $N = N_0e^{kt}$. If the quantity is multiplied by $b$ each year, then $k = \ln b$.

## Method

1. **To solve $Ae^{kx} = B$:** divide by $A$, then take $\ln$ of both sides, then divide by $k$.
2. **To solve $A\ln(\ldots) = B$:** divide by $A$, then write the equation in index form with base $e$.
3. **To find $k$ in $N = N_0e^{kt}$:** substitute the known value of $N$ and its time, and solve as in step 1.

## Worked examples

### Example 1
Solve $5e^{2x} = 40$ exactly.

1. Divide by 5: $e^{2x} = 8$.
2. Take $\ln$ of both sides: $2x = \ln 8$.
3. So $x = \dfrac{1}{2}\ln 8 = \ln 8^{\frac{1}{2}} = \ln 2\sqrt{2}$.

### Example 2
Solve $\ln(3x - 1) = 2$ exactly.

1. In index form, $3x - 1 = e^2$.
2. So $x = \dfrac{e^2 + 1}{3}$.
3. The number inside the logarithm is $e^2$, which is positive, so the solution is valid.

### Example 3
A colony of 300 ants grows to 540 in 6 weeks. Its size after $t$ weeks is $N = 300e^{kt}$. Find $k$ exactly, and find when there are 1500 ants.

1. $300e^{6k} = 540$, so $e^{6k} = 1.8$ and $k = \dfrac{\ln 1.8}{6} \approx 0.098$.
2. For 1500 ants, $e^{kt} = 5$, so $kt = \ln 5$.
3. $t = \dfrac{\ln 5}{k} = \dfrac{6\ln 5}{\ln 1.8} \approx 16.43$ weeks.

## Watch out
- $\ln(x + 2)$ is not $\ln x + \ln 2$.
- Keep $k$ exact until the end. Rounding it early changes the final answer.
- $e^{2\ln 3}$ is not $2 \times 3$. Write $2\ln 3 = \ln 9$ first, so the value is 9.
