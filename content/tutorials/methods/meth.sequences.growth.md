---
skill: meth.sequences.growth
status: draft
terms:
  - term: compound interest
    definition: Interest worked out on the whole current balance, including interest already added, so the balance grows geometrically.
  - term: compounding period
    definition: The length of time between one addition of compound interest and the next, such as a month.
  - term: depreciation
    definition: The loss in value of something, such as a car, as it gets older.
---
## Key ideas

**A percentage change is a multiplication.** If a quantity rises by 5%, you have 105% of what you had, so it is multiplied by 1.05. If it falls by 5%, 95% is left, so it is multiplied by 0.95. When the *same* percentage change happens in every time period, the values form a [geometric sequence](/methods/learn/meth.sequences.geometric) with ratio
$$r = 1 + \frac{\text{percentage increase}}{100} \qquad \text{or} \qquad r = 1 - \frac{\text{percentage decrease}}{100}.$$

**Compound interest.** With [simple interest](/methods/learn/meth.sequences.arithmetic), the interest each year comes from the amount first invested. With **compound interest**, it comes from the whole balance, so you earn interest on earlier interest too.

Suppose \$1000 earns 8% per year, compounded yearly. Then
$$1000 \xrightarrow{\times 1.08} 1080 \xrightarrow{\times 1.08} 1166.40 \xrightarrow{\times 1.08} 1259.71.$$

The interest was \$80 in the first year and \$86.40 in the second, because the second year's 8% is taken from \$1080. If $A_n$ is the balance after $n$ years,
$$A_{n+1} = 1.08A_n, \quad A_0 = 1000, \qquad \text{so} \qquad A_n = 1000 \times 1.08^n.$$

**Starting from $n = 0$.** It is often easier to call the starting amount $A_0$ instead of $t_1$. Then $n$ counts the time periods that have passed, and the power is $n$, not $n - 1$:
$$A_n = A_0r^n.$$

This is the same sequence with its positions numbered from 0. Always say what $n$ means before you use a formula.

**Compounding more often.** Interest can be added every month, week or day. The time between additions is the **compounding period**. A yearly rate is shared equally among the periods in a year.

For 6% per year compounded monthly, each month adds $6 \div 12 = 0.5$%, so $r = 1.005$. In 3 years there are 36 months, so \$1000 becomes
$$1000 \times 1.005^{36} \approx 1196.68 \text{ dollars}.$$

Both numbers change: the rate is divided by 12, and the number of periods is multiplied by 12.

In one year, the money is multiplied by $1.005^{12} \approx 1.0617$. So 6% compounded monthly gives the same result as 6.17% compounded yearly. To compare accounts with different compounding periods, compare what each does over one full year.

**Depreciation.** Cars, phones and machines lose value with age. This is **depreciation**. If the value falls by the same percentage each year, the values are geometric with a ratio below 1. A \$30 000 car that loses 18% per year is worth
$$V_n = 30\,000 \times 0.82^n$$
dollars after $n$ years. The loss is largest in the first year and gets smaller, since it is a percentage of a smaller amount each time.

(If something loses the same *amount* each year instead, its values are arithmetic.)

**Populations.** A population that changes by a fixed percentage each year works in the same way. If two percentage changes happen one after the other in each year, multiply their factors. Growth of 20% followed by a loss of 10% gives $1.2 \times 0.9 = 1.08$, which is growth of 8%, not 10%.

**Finding the rate.** If you know the start, the end and the number of periods, find $r$ by taking a root. If a population grows from 5000 to 7000 in 6 years,
$$5000r^6 = 7000, \qquad r = \sqrt[6]{1.4} \approx 1.0577,$$
which is growth of about 5.77% per year. You can't get this by dividing the 40% growth by 6.

**When a value is reached.** Set the general term equal to the value and solve for $n$ with a calculator. If the change happens only at the end of each period, the answer is a whole number of periods, so choose the first whole number that is far enough.

## Method

1. **Define $n$ and find $r$:** say what one step is (a month, a year), and turn the percentage *for that step* into a ratio.
2. **Write the general term** as $A_n = A_0r^n$, where $A_0$ is the starting amount.
3. **Find what is asked:** substitute for $n$, take a root to find $r$, divide by $r^n$ to find $A_0$, or solve for $n$ with a calculator.
4. **Answer in context:** give money to the nearest cent, and decide whether a time must be rounded up to a whole period.

## Worked examples

### Example 1
A laptop costs \$2100 and loses 25% of its value each year. Find its value after 4 years.

1. Each year 75% of the value is left, so $r = 0.75$.
2. After $n$ years the value is $V_n = 2100 \times 0.75^n$.
3. $V_4 = 2100 \times 0.75^4 \approx 664.45$. It is worth \$664.45.

### Example 2
\$9000 is invested at 4.8% per year, compounded monthly. How much interest is earned in 5 years?

1. Each month adds $4.8 \div 12 = 0.4$%, so $r = 1.004$. There are $5 \times 12 = 60$ months.
2. The balance is $9000 \times 1.004^{60} \approx 11\,435.76$ dollars.
3. The interest is what was added: $11\,435.76 - 9000 = 2435.76$. So \$2435.76 is earned.

### Example 3
A town has 24 000 people and grows by 3% per year. Another has 31 000 people and shrinks by 1% per year. After how many whole years does the first town have more people?

1. After $n$ years the populations are $24\,000 \times 1.03^n$ and $31\,000 \times 0.99^n$.
2. They are equal when $\left(\dfrac{1.03}{0.99}\right)^n = \dfrac{31\,000}{24\,000}$, dividing both sides by $24\,000 \times 0.99^n$.
3. A calculator gives $n \approx 6.46$.
4. After 6 years the first town is still smaller, so the answer is 7 years.

## Watch out
- Match the rate to the period: monthly compounding needs the monthly rate and the number of months.
- A rise of 10% and then a fall of 10% doesn't return to the start, since $1.1 \times 0.9 = 0.99$.
- Keep the full value of $r$ in your calculator. Rounding it early can change the answer by many dollars.
