---
skill: meth.discrete.linear-changes
status: draft
terms:
  - term: change of origin
    definition: Adding the same number to every value, as in Y = X + b. It moves a distribution along without changing its spread.
  - term: change of scale
    definition: Multiplying every value by the same number, as in Y = aX. It changes the spread of a distribution as well as its mean.
---
## Key ideas

**New variables from old ones.** The number of cups of coffee sold in a day is a random variable $X$. If each cup sells for \$5, the money taken is $5X$. If the owner also pays \$40 a day in rent, what is left is $5X - 40$. This is a new random variable, $Y = 5X - 40$.

Any $Y = aX + b$ is a linear change of $X$. If we know the [mean and standard deviation](/methods/learn/meth.discrete.expectation) of $X$, we can find those of $Y$ without starting again.

Take a small example. Let $X$ be 1, 2 or 6 with probabilities $0.5$, $0.3$ and $0.2$. Then $E(X) = 0.5 + 0.6 + 1.2 = 2.3$.

**Adding a constant.** Let $Y = X + 10$. The probabilities stay the same, but the values become 11, 12 and 16. Every value is 10 more, so the average is 10 more: $E(Y) = 12.3$.

What about the spread? The whole distribution has moved 10 to the right. The mean has moved by the same amount. So every value is just as far from the mean as before, and the standard deviation doesn't change. This is a **change of origin**:
$$E(X + b) = E(X) + b, \qquad \sigma_{X + b} = \sigma_X.$$

**Multiplying by a constant.** Let $Y = 3X$. The values are now 3, 6 and 18. Every value is three times as large, so the mean is too: $E(Y) = 6.9$.

This time the distances change. The values 1 and 6 were 5 apart. Now they are 3 and 18, which are 15 apart. All the distances from the mean are three times as large, so the standard deviation is three times as large. This is a **change of scale**.

```diagram
view: [-0.8, 19.6, -1.2, 7]
width: 440
alt: "Three number lines. The values 1, 2 and 6 of X are close together. Adding 10 moves them to 11, 12 and 16 with the same gaps. Multiplying by 3 moves them to 3, 6 and 18 with gaps three times as large"
points: { A: [0, 6], B: [19, 6], C: [0, 3], D: [19, 3], E: [0, 0], F: [19, 0], P1: [1, 6], P2: [2, 6], P3: [6, 6], Q1: [11, 3], Q2: [12, 3], Q3: [16, 3], R1: [3, 0], R2: [6, 0], R3: [18, 0] }
draw:
  - { type: segment, from: A, to: B, color: muted }
  - { type: segment, from: C, to: D, color: muted }
  - { type: segment, from: E, to: F, color: muted }
  - { type: point, at: P1 }
  - { type: point, at: P2 }
  - { type: point, at: P3 }
  - { type: point, at: Q1 }
  - { type: point, at: Q2 }
  - { type: point, at: Q3 }
  - { type: point, at: R1 }
  - { type: point, at: R2 }
  - { type: point, at: R3 }
  - { type: text, at: [10, 6.6], text: 'X' }
  - { type: text, at: [6, 3.6], text: 'X + 10' }
  - { type: text, at: [11, 0.6], text: '3X' }
```

If the multiplier is negative, the distribution is reflected as well. For $Y = -3X$ the values are $-3$, $-6$ and $-18$. The mean is $-6.9$. But the distances are the same as for $3X$, and a standard deviation is never negative. So use the size of the multiplier, $|a|$:
$$E(aX) = aE(X), \qquad \sigma_{aX} = |a|\,\sigma_X.$$

**Both together.** For $Y = aX + b$:
$$E(aX + b) = aE(X) + b, \qquad \sigma_{aX + b} = |a|\,\sigma_X, \qquad \text{Var}(aX + b) = a^2\,\text{Var}(X).$$

The variance has $a^2$, because the variance is the square of the standard deviation. The constant $b$ appears only in the mean.

**Why these are true.** Let $\mu = E(X)$. Multiply each value $ax + b$ by its probability and add:
$$\sum (ax + b)P(X = x) = a\sum xP(X = x) + b\sum P(X = x) = a\mu + b.$$

For the variance, look at the distance of a value from the new mean: $(ax + b) - (a\mu + b) = a(x - \mu)$. The $b$ cancels. Now square, multiply by the probabilities and add:
$$\text{Var}(aX + b) = \sum a^2(x - \mu)^2P(X = x) = a^2\,\text{Var}(X).$$

**Changing units.** Many linear changes are changes of units. A temperature of $C$ degrees Celsius is $F = 1.8C + 32$ degrees Fahrenheit. If daily temperatures have a mean of 20 °C and a standard deviation of 5 °C, then in Fahrenheit the mean is $1.8 \times 20 + 32 = 68$ and the standard deviation is $1.8 \times 5 = 9$. The 32 moves the zero of the scale, but it doesn't change how spread out the temperatures are.

## Method

1. Write the new variable as $Y = aX + b$. Be careful to see what is multiplied and what is only added.
2. Mean: do the same thing to the mean, $a\mu + b$.
3. Standard deviation: multiply by $|a|$. Ignore $b$.
4. Variance: multiply by $a^2$. Ignore $b$.
5. To find an unknown $a$ and $b$, use the standard deviation first, because it has only $a$ in it. Then use the mean to find $b$.

## Worked examples

### Example 1
$X$ has mean 12 and standard deviation 4. Find the mean, standard deviation and variance of $Y = 7 - 2X$.

1. Here $a = -2$ and $b = 7$.
2. $E(Y) = -2 \times 12 + 7 = -17$.
3. The standard deviation is $|-2| \times 4 = 8$.
4. The variance is $8^2 = 64$. (Or $(-2)^2 \times 4^2 = 64$.)

### Example 2
The number of hours a plumber takes for a job has mean $2.5$ and variance $0.64$. The plumber charges \$90 to come out, plus \$110 per hour. Find the mean and standard deviation of the charge.

1. The charge is $C = 110H + 90$ dollars, where $H$ is the number of hours.
2. $E(C) = 110 \times 2.5 + 90 = 365$, so the mean is \$365.
3. The standard deviation of $H$ is $\sqrt{0.64} = 0.8$. So the standard deviation of $C$ is $110 \times 0.8 = 88$, which is \$88.

### Example 3
Scores in a test have mean 54 and standard deviation 10. A teacher changes every score $X$ to $aX + b$, where $a > 0$, so that the new mean is 65 and the new standard deviation is 12. Find $a$ and $b$, and the new score of a student who had 70.

1. From the standard deviation, $10a = 12$, so $a = 1.2$.
2. From the mean, $1.2 \times 54 + b = 65$. So $64.8 + b = 65$ and $b = 0.2$.
3. The new score is $1.2 \times 70 + 0.2 = 84.2$.

## Watch out
- Adding a constant never changes the standard deviation or the variance.
- $\text{Var}(3X)$ is $9\,\text{Var}(X)$, not $3\,\text{Var}(X)$.
- A standard deviation is never negative. For $a = -2$, multiply by 2.
