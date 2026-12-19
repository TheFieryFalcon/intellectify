---
skill: spec.inference.sample-means
status: draft
terms:
  - term: sample mean
    definition: The mean of the values in a random sample, written x̄; as a random variable that changes from sample to sample, X̄.
  - term: Central Limit Theorem
    definition: For large samples, the sample mean is approximately normally distributed, whatever the distribution of the population.
---
## Key ideas

**Population and sample.** The apples from an orchard have masses with mean $\mu = 150$ g and standard deviation $\sigma = 20$ g. Let $X$ be the mass of one apple picked at random. Weighing every apple is impractical, so instead we take a random sample of $n$ apples and work out their mean. The values $X_1, X_2, \dots, X_n$ are the masses of the first, second, …, $n$th apple. Each has the same distribution as $X$, and they are independent: one apple's mass tells you nothing about the next.

**The sample mean is a random variable.** Here are three random samples of 4 apples:

| Sample | Masses (g) | Mean (g) |
|---|---|---|
| 1 | 142, 165, 151, 138 | 149 |
| 2 | 171, 158, 149, 166 | 161 |
| 3 | 128, 147, 155, 140 | 142.5 |

Each sample gives a different mean. So before a sample is taken, its mean is a random variable,
$$\bar{X} = \frac{X_1 + X_2 + \dots + X_n}{n},$$
called the **sample mean**. The value from one particular sample, such as 149, is written $\bar{x}$. Three things about $\bar{X}$ matter: where it is centered, how spread out it is, and what shape its distribution has.

**Adding independent random variables.** Two facts about independent random variables $X$ and $Y$ are needed. First, means add: $E(X + Y) = E(X) + E(Y)$. Second, variances add: $\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y)$.

To see the second fact on a small case, toss two fair coins and let $X$ and $Y$ each be 1 for a head and 0 for a tail. Each has mean $\tfrac{1}{2}$ and variance $\tfrac{1}{4}$. Their sum $X + Y$ is 0, 1 or 2 with probabilities $\tfrac{1}{4}, \tfrac{1}{2}, \tfrac{1}{4}$, so it has mean 1 and variance
$$\tfrac{1}{4}(0 - 1)^2 + \tfrac{1}{2}(1 - 1)^2 + \tfrac{1}{4}(2 - 1)^2 = \tfrac{1}{2} = \tfrac{1}{4} + \tfrac{1}{4}.$$
Standard deviations do *not* add: you add variances, then take the square root.

**The total of a sample.** Let $T = X_1 + X_2 + \dots + X_n$. Applying the two facts to all $n$ terms,
$$E(T) = n\mu, \qquad \text{Var}(T) = n\sigma^2, \qquad \text{SD}(T) = \sigma\sqrt{n}.$$
For 4 apples, the total mass has mean $4 \times 150 = 600$ g and standard deviation $20\sqrt{4} = 40$ g, not $4 \times 20 = 80$ g. The spread is less than four times as big because heavy and light apples in the same sample partly cancel out.

**The mean and standard deviation of $\bar{X}$.** The sample mean is the total divided by $n$: $\bar{X} = \dfrac{1}{n}T$. From Mathematics Methods, multiplying a random variable by a constant $a$ multiplies its mean by $a$ and its variance by $a^2$. With $a = \dfrac{1}{n}$:
$$E(\bar{X}) = \frac{1}{n} \times n\mu = \mu,$$
$$\text{Var}(\bar{X}) = \frac{1}{n^2} \times n\sigma^2 = \frac{\sigma^2}{n}, \qquad \text{SD}(\bar{X}) = \frac{\sigma}{\sqrt{n}}.$$
In words: the sample mean is centered on the population mean, and its spread shrinks as the sample grows. For samples of 4 apples, $\text{SD}(\bar{X}) = \dfrac{20}{\sqrt{4}} = 10$ g; for samples of 16, it is $\dfrac{20}{\sqrt{16}} = 5$ g. Because of the square root, halving the standard deviation takes four times as many observations.

**The shape: the Central Limit Theorem.** The mean and standard deviation don't say what shape the distribution of $\bar{X}$ has. Consider waiting times at a help desk, with mean 4 minutes and standard deviation 4 minutes. Most waits are short and a few are very long, so the distribution of one wait is strongly skewed. Now take many samples of 36 waits and draw a histogram of their means. The long waits get averaged with short ones, and the histogram comes out close to a normal curve, centered at 4 with standard deviation $\dfrac{4}{\sqrt{36}} = \dfrac{2}{3}$:

```diagram
view: [0, 10, -0.06, 0.66]
width: 300
axes: { x: '\text{minutes}', y: ' ', ticks: [2, 1] }
alt: "The skewed distribution of one waiting time, highest at 0 and falling away slowly to the right, and a tall, narrow normal curve centered at 4 for the mean of 36 waiting times"
draw:
  - { type: function, fn: '0.25e^(-x/4)', domain: [0, 10], color: muted }
  - { type: function, fn: '0.5984e^(-(x - 4)^2/(8/9))', domain: [1.5, 6.5] }
  - { type: text, at: [6.2, 0.5], text: '\bar{X},\ n = 36', pos: c }
  - { type: text, at: [8.5, 0.09], text: 'X', pos: c }
```

This is the **Central Limit Theorem**: for a large enough sample from almost any population, $\bar{X}$ is approximately normal with mean $\mu$ and standard deviation $\dfrac{\sigma}{\sqrt{n}}$. The usual rule is that $n \ge 30$ is large enough. If $X$ itself is normal, $\bar{X}$ is exactly normal for every $n$. Since $T = n\bar{X}$, the total is approximately normal too.

**One value or a mean?** Read each question for which random variable it is about. A question about one apple uses $X$, and needs $X$ itself to be normal. A question about the mean (or total) of a large sample uses $\bar{X}$ (or $T$), which is approximately normal whatever the shape of $X$.

**Probabilities for sample means.** Standardize as for any normal variable, subtracting the mean of $\bar{X}$ and dividing by its standard deviation:
$$Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}}.$$
Suppose apple masses are normal. For samples of 16, $P(\bar{X} > 155) = P\left(Z > \dfrac{155 - 150}{5}\right) = P(Z > 1) \approx 0.1587$. For one apple, $P(X > 155) = P\left(Z > \dfrac{155 - 150}{20}\right) = P(Z > 0.25) \approx 0.4013$. A mean is much less likely than a single value to land far from $\mu$.

**Using $s$ in place of $\sigma$.** Usually $\sigma$ is unknown, and the sample's own standard deviation $s$ is used instead. The value of $s$ changes from sample to sample, but for a large sample it is close to $\sigma$. So for $n \ge 30$, $\dfrac{\bar{X} - \mu}{s/\sqrt{n}}$ is still approximately standard normal.

**Proportions as means.** If each $X_i$ is 1 for a "success" (probability $p$) and 0 otherwise, then $\bar{X}$ is the sample proportion. Each $X_i$ has mean $p$ and standard deviation $\sqrt{p(1 - p)}$, so the results above give the sample proportion's mean $p$ and standard deviation $\sqrt{\dfrac{p(1 - p)}{n}}$, as in Mathematics Methods.

## Method

1. Decide whether the question is about one value ($X$), a sample mean ($\bar{X}$) or a sample total ($T$).
2. Write down $\mu$, $\sigma$ (or $s$) and $n$.
3. For a mean: mean $\mu$, standard deviation $\dfrac{\sigma}{\sqrt{n}}$. For a total: mean $n\mu$, standard deviation $\sigma\sqrt{n}$.
4. Check normality: exact if $X$ is normal, approximate if $n \ge 30$.
5. Standardize, or use the calculator's normal distribution with the mean and standard deviation from step 3.

## Worked examples

### Example 1
Bags of rice have normally distributed masses with mean 1.02 kg and standard deviation 0.04 kg. Find the probability that (a) one bag weighs less than 1.01 kg, (b) the mean of a sample of 64 bags is less than 1.01 kg.

1. (a) is about one bag, so use $X$ with mean 1.02 and standard deviation 0.04: $P(X < 1.01) = P\left(Z < \dfrac{1.01 - 1.02}{0.04}\right) = P(Z < -0.25) \approx 0.4013$.
2. (b) is about a mean, so use $\bar{X}$. Its standard deviation is $\dfrac{0.04}{\sqrt{64}} = 0.005$ kg, and it is normal because $X$ is.
3. $P(\bar{X} < 1.01) = P\left(Z < \dfrac{1.01 - 1.02}{0.005}\right) = P(Z < -2) \approx 0.0228$.

### Example 2
Chocolates have masses with mean 12 g and standard deviation 1.5 g. A box holds 36 chocolates chosen at random. Find the probability that the chocolates in a box weigh less than 420 g in total.

1. This is a total, so use $T$ with mean $36 \times 12 = 432$ g and standard deviation $1.5\sqrt{36} = 9$ g.
2. The shape of one chocolate's distribution isn't given, but $n = 36 \ge 30$, so $T$ is approximately normal.
3. $P(T < 420) = P\left(Z < \dfrac{420 - 432}{9}\right) = P(Z < -1.333) \approx 0.0912$.

### Example 3
A manufacturer claims its batteries last 19.5 hours on average. A random sample of 40 batteries has mean 18.6 hours and standard deviation 2.5 hours. If the claim is true, find the probability that a sample of 40 has a mean of 18.6 hours or less, and say what this suggests.

1. $\sigma$ is unknown and $n = 40 \ge 30$, so use $s = 2.5$: $\bar{X}$ is approximately normal with mean 19.5 and standard deviation $\dfrac{2.5}{\sqrt{40}} \approx 0.3953$.
2. $P(\bar{X} \le 18.6) = P\left(Z \le \dfrac{18.6 - 19.5}{0.3953}\right) = P(Z \le -2.277) \approx 0.0114$.
3. A mean this low would happen in only about 1% of samples if the claim were true, so the sample suggests the true mean is less than 19.5 hours.

## Watch out
- The standard deviation of $\bar{X}$ is $\dfrac{\sigma}{\sqrt{n}}$, not $\sigma$ and not $\dfrac{\sigma}{n}$.
- For a total, the standard deviation is $\sigma\sqrt{n}$, not $n\sigma$.
- The Central Limit Theorem is about means and totals, not about individual values.
