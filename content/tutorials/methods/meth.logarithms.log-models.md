---
skill: meth.logarithms.log-models
status: draft
terms:
  - term: logarithmic model
    definition: A model in which one quantity depends on the logarithm of another, such as y = a + b log₁₀ x.
---
## Key ideas

**What logarithmic growth looks like.** Some quantities grow quickly at first and then more and more slowly, but never stop growing. The number of words you can read in a language after $x$ hours of study is one example. A **logarithmic model** describes this:
$$y = a + b\log_{10} x, \qquad x > 0.$$

What do the constants mean? At $x = 1$, $\log_{10} 1 = 0$, so $y = a$. Each time $x$ is multiplied by 10, the logarithm goes up by 1, so $y$ goes up by $b$:

| $x$ | $1$ | $10$ | $100$ | $1000$ |
|---|---|---|---|---|
| $y$ | $a$ | $a + b$ | $a + 2b$ | $a + 3b$ |

So in a logarithmic model, *multiplying* $x$ by a fixed number *adds* a fixed amount to $y$. Compare this with an exponential model, where adding a fixed amount to $x$ multiplies $y$ by a fixed number.

If $b < 0$, the quantity falls quickly at first and then slowly. How much people remember after a lesson is often modeled this way.

**Starting at 0.** $\log_{10} 0$ doesn't exist, so $y = a + b\log_{10} x$ can't be used at $x = 0$. When a model has to work from time 0, it often has $\log_{10}(t + 1)$ instead. At $t = 0$ this is $\log_{10} 1 = 0$, so $a$ is the starting value.

**Finding the constants.** Two unknown constants need two facts. Substitute each fact to get an equation, evaluate the logarithms, and solve the pair. If the logarithms are awkward, subtract the equations first. This removes $a$ and leaves
$$y_2 - y_1 = b\left(\log_{10} x_2 - \log_{10} x_1\right) = b\log_{10} \frac{x_2}{x_1}.$$

If the unknown constant is *inside* the logarithm, as in $y = k\log_2(x + c)$, look for a point where $y = 0$. There the number inside must be 1.

**Logarithms and exponential models.** Exponential models need logarithms too, whenever the unknown is the time. For growth or decay with
$$N = N_0 \times b^t,$$
the time to reach a value $N$ comes from $b^t = \dfrac{N}{N_0}$, so
$$t = \log_b \frac{N}{N_0} = \frac{\log_{10}\left(\frac{N}{N_0}\right)}{\log_{10} b}.$$

The second form comes from taking $\log_{10}$ of both sides, which gives $t\log_{10} b = \log_{10} \dfrac{N}{N_0}$.

The time depends only on the *ratio* of the two amounts. It takes just as long to go from 100 to 200 as from 5000 to 10 000. So the doubling time is $\log_b 2$, whatever the starting amount.

## Method

1. **To use a model:** substitute the known value. If the unknown is inside the logarithm, leave the logarithm on its own first. Then write the equation in index form.
2. **To find the constants:** substitute each known point, and solve the equations together.
3. **To find a time in an exponential model:** divide by the starting amount, then take logarithms.
4. **At the end:** check the units and the domain. If the question asks for a whole number of years, decide whether to round up or down by thinking about what happens on each side.

## Worked examples

### Example 1
After $t$ months, a class's average score on a test is modeled by $S = 78 - 20\log_{10}(t + 1)$. Find the first score, and the time when the score has fallen to 60.

1. At $t = 0$, $S = 78 - 20\log_{10} 1 = 78$.
2. For $S = 60$: $20\log_{10}(t + 1) = 18$, so $\log_{10}(t + 1) = 0.9$.
3. In index form, $t + 1 = 10^{0.9} \approx 7.94$. So $t \approx 6.94$ months.

### Example 2
A tree's height is modeled by $h = a + b\log_{10} x$ meters, where $x$ is its age in years. It is 3 m tall at 2 years and 6 m tall at 20 years. Find $b$, and the height at 50 years.

1. Subtract the two equations: $6 - 3 = b\left(\log_{10} 20 - \log_{10} 2\right) = b\log_{10} 10 = b$. So $b = 3$.
2. From 20 to 50 years, the age is multiplied by 2.5. So the height goes up by $3\log_{10} 2.5 \approx 1.19$.
3. At 50 years, the height is about $6 + 1.19 = 7.19$ m.

### Example 3
A population of 800 grows by 6% each year. When does it reach 2000?

1. The model is $N = 800 \times 1.06^t$, so $1.06^t = \dfrac{2000}{800} = 2.5$.
2. Take logarithms: $t = \dfrac{\log_{10} 2.5}{\log_{10} 1.06} \approx 15.73$ years.

## Watch out
- In $78 - 20\log_{10}(t + 1)$, don't subtract 20 from 78. The 20 multiplies the logarithm.
- $\log_{10} \dfrac{N}{N_0}$ is not $\dfrac{\log_{10} N}{\log_{10} N_0}$.
- For decay, $\log_{10} b$ and $\log_{10} \dfrac{N}{N_0}$ are both negative, so the time is positive.
