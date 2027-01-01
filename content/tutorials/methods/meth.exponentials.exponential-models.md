---
skill: meth.exponentials.exponential-models
status: draft
terms:
  - term: growth factor
    definition: The number an exponential quantity is multiplied by in each unit of time. It is less than 1 for decay.
  - term: doubling time
    definition: The time an exponentially growing quantity takes to double. It is the same from any starting moment.
  - term: half-life
    definition: The time an exponentially decaying quantity takes to fall to half. It is the same from any starting moment.
---
## Key ideas

**When an exponential model fits.** Some quantities change by adding the same amount in each unit of time, such as a tank filling at 5 L per minute. Those are linear. Others change by the same *percentage* in each unit of time, so they are *multiplied* by the same number each time. Those are exponential. Populations, radioactive substances and medicine in the blood often behave this way, at least for a while.

**The model.** Suppose a quantity starts at $A$ and is multiplied by $b$ in every unit of time.
- After 1 unit it is $A \times b$.
- After 2 units it is $A \times b \times b = Ab^2$.
- After $t$ units it is
$$y = A \times b^t.$$

Here $A$ is the **initial value**, the value at $t = 0$, and $b$ is the **growth factor**. The quantity grows if $b > 1$ and decays if $0 < b < 1$. The rule also works when $t$ isn't a whole number.

**From a percentage to a growth factor.** After an increase of 6%, there is 106% of what there was before. So the growth factor is 1.06. After a decrease of 6%, there is 94% left, so the growth factor is 0.94. In general, a change of $r$% in each unit of time gives
$$b = 1 + \frac{r}{100} \text{ (increase)} \qquad \text{or} \qquad b = 1 - \frac{r}{100} \text{ (decrease)}.$$

**Doubling time and half-life.** The **doubling time** of a growing quantity is how long it takes to double. The **half-life** of a decaying quantity is how long it takes to fall to half. In an exponential model these times are the same wherever you start, because equal times always multiply by the same number.

For a substance with a half-life of 8 days, count the half-lives. In $t$ days there are $\dfrac{t}{8}$ of them, and each one multiplies the amount by $\dfrac{1}{2}$. In general, for a half-life $h$ or a doubling time $d$,
$$y = A\left(\frac{1}{2}\right)^{\frac{t}{h}} \qquad \text{or} \qquad y = A \times 2^{\frac{t}{d}}.$$

**Changing the unit of time.** These are the same model as $y = Ab^t$, because $\left(\frac{1}{2}\right)^{\frac{t}{8}} = \left(\left(\frac{1}{2}\right)^{\frac{1}{8}}\right)^t \approx 0.917^t$. So a substance with a half-life of 8 days loses about 8.3% each day. It does *not* lose $50 \div 8 = 6.25$% each day, because the percentage is taken from a smaller amount every time.

**Finding a model from data.** Two measurements are enough to find $A$ and $b$. Dividing one equation by the other removes $A$. For more measurements, check that equal time steps give the same ratio. If the ratios are close to equal, an exponential model is reasonable.

**A quantity that settles at a level other than 0.** Hot coffee cools toward the temperature of the room, not toward 0. Here it is the *difference* from room temperature that decays. In a room at 20°C, the temperature is
$$T = 20 + A \times b^t.$$
The graph has the asymptote $T = 20$, and $A$ is the difference at the start.

**What a model can't tell you.** A model is only reliable near the data it came from. No population grows exponentially forever, because it runs out of food or space. Give the answer to a sensible accuracy too: 1244.16 bacteria means about 1244.

## Method

1. **Building a model:** decide what $t = 0$ means and what unit $t$ is in. Find the initial value $A$ and the growth factor $b$ for one unit of time.
2. **Two data points:** substitute both into $y = Ab^t$ and divide the equations. Solve for $b$, then substitute back to find $A$.
3. **When a value is reached:** put the value in for $y$, leave the power on its own, and solve for $t$ with a calculator. Then answer in the units the question uses.
4. **A level other than 0:** subtract the level first, and work with the difference.

## Worked examples

### Example 1
A colony of 500 bacteria grows by 20% each hour. How many bacteria are there after 5 hours?

1. An increase of 20% means a growth factor of $1.2$ per hour.
2. The initial value is 500, so after $t$ hours $N = 500 \times 1.2^t$.
3. At $t = 5$, $N = 500 \times 1.2^5 = 1244.16$, so there are about 1244 bacteria.

### Example 2
A 40 mg sample of a radioactive substance has a half-life of 8 days. How much is left after 20 days?

1. In 20 days there are $\dfrac{20}{8} = 2.5$ half-lives.
2. Each one halves the mass, so the mass is $40 \times \left(\dfrac{1}{2}\right)^{2.5} \approx 7.07$ mg.
3. This is sensible: after 2 half-lives there would be 10 mg, and after 3 there would be 5 mg.

### Example 3
A population follows $P = A \times b^t$, where $t$ is in years. It is 900 when $t = 2$ and 3037.5 when $t = 5$. Find $A$ and $b$, and find when the population reaches 10 000.

1. Substitute both points: $Ab^2 = 900$ and $Ab^5 = 3037.5$.
2. Divide the second by the first: $\dfrac{Ab^5}{Ab^2} = b^3 = \dfrac{3037.5}{900} = 3.375$. So $b = \sqrt[3]{3.375} = 1.5$.
3. Substitute back: $A \times 1.5^2 = 900$, so $A = \dfrac{900}{2.25} = 400$.
4. The model is $P = 400 \times 1.5^t$. For $P = 10\,000$, $1.5^t = 25$.
5. A calculator gives $t \approx 7.94$, so the population reaches 10 000 after about 7.94 years.

## Watch out
- The growth factor for a 6% increase is 1.06, not 0.06 or 1.6.
- Don't divide a percentage across time. Growth of 21% over 2 years is 10% per year, since $1.1^2 = 1.21$.
- Match $t$ to the unit of the growth factor: 3 days is $t = 72$ if the factor is per hour.
