---
skill: meth.proportions.sampling
status: draft
terms:
  - term: population
    definition: The whole group that you want to know about.
  - term: sample
    definition: The part of a population that is actually measured or asked.
  - term: simple random sample
    definition: A sample chosen so that every possible group of the same size is equally likely to be the one picked.
  - term: biased
    definition: A way of sampling is biased if its results tend to be too high, or tend to be too low, because some parts of the population are more likely to be included or to answer in a certain way.
  - term: systematic sample
    definition: A sample made by taking every kth member of a list, after a random start.
  - term: stratified sample
    definition: A sample made by splitting the population into groups and choosing at random from each one, in proportion to its size.
  - term: simulation
    definition: Imitating a chance experiment with random numbers, usually on a calculator or computer.
---
## Key ideas

**Population and sample.** What fraction of WA students eat breakfast every day? The **population** is the whole group we want to know about, which here is every student in WA. Asking all of them would take far too long. So we ask some of them, a **sample**, and use the result as an estimate for the population.

This works only if the sample is like the population. How the sample is chosen matters more than anything done with the numbers later.

**Random samples.** In a **simple random sample** of size $n$, every possible group of $n$ members is equally likely to be the sample. The easiest way to get one is to number everyone in the population and let a calculator pick the numbers. For example, `randInt(1, 850)` gives a random whole number from 1 to 850. If a number comes up twice, ignore the repeat and pick again.

"Random" doesn't mean "without a plan". Stopping whoever walks past isn't random, because people who aren't there have no chance of being chosen.

**Bias.** A way of sampling is **biased** if it tends to give results that are too high, or that are too low. The error is always in the same direction, so it doesn't average out. Some common sources are:

- **Leaving part of the population out.** A survey of people at a gym will find too many who exercise.
- **Convenience.** Asking your friends, or the people nearest to you, gives a sample whose members are too similar.
- **Volunteers.** In an online poll, people choose whether to take part. Those with strong opinions are more likely to do it.
- **People who don't answer.** If busy people ignore a survey about free time, the results say little about them.
- **The question itself.** "Do you agree that the cruel sport of racing should be banned?" pushes people toward one answer. People may also not tell the truth about private matters.

**A bigger sample doesn't remove bias.** Asking 10 000 people at gyms is no better than asking 100. It gives a more precise estimate of the wrong thing.

**Other ways to choose fairly.** A simple random sample isn't always practical. Two other methods also use chance.

- A **systematic sample** takes every $k$th member of a list. For 50 people from a list of 1000, $k = \dfrac{1000}{50} = 20$. Pick a random start from 1 to 20, then take every 20th person after that. This is quick, but it goes wrong if the list has a pattern that repeats every $k$ places.
- A **stratified sample** splits the population into groups, such as year groups, and takes a random sample from each one in proportion to its size. Then no group is over-represented by accident.

If a school has 300 students in Year 11 and 200 in Year 12, a stratified sample of 40 has $40 \times \dfrac{300}{500} = 24$ from Year 11 and 16 from Year 12.

**Samples vary.** Even with a perfect method, two random samples from the same population give different results. This isn't bias. It is chance, and it goes in both directions.

A **simulation** shows how much results vary. A calculator can imitate taking samples from a known distribution.

- *Uniform:* a random number from 0 to 1.
- *Normal:* a random value from $N(\mu, \sigma^2)$.
- *Bernoulli:* 1 with probability $p$ and 0 with probability $1 - p$. To make one, take a uniform random number and write 1 if it is less than $p$.

Here are the proportions of 1s in ten simulated samples for each size, from a [Bernoulli distribution](/methods/learn/meth.discrete.bernoulli) with $p = 0.4$.

| Sample size | Proportion of 1s in each of ten samples |
|---|---|
| 10 | $0.3$, $0.6$, $0.4$, $0.2$, $0.5$, $0.4$, $0.7$, $0.3$, $0.4$, $0.1$ |
| 100 | $0.42$, $0.37$, $0.45$, $0.38$, $0.40$, $0.33$, $0.44$, $0.41$, $0.39$, $0.46$ |

Both rows are centered near $0.4$. But the small samples are spread from $0.1$ to $0.7$, and the larger ones only from $0.33$ to $0.46$. In general, **larger random samples vary less**.

The same is true for the mean of a sample from a uniform or a normal distribution. And as a single sample gets larger, its histogram looks more and more like the shape of the distribution that it came from. A small sample from a normal distribution may not look like a bell at all.

## Method

**To judge a sampling method**

1. Say what the population is.
2. Ask who can't be chosen, who is more likely to be chosen, and who may not answer.
3. If there is bias, say which direction it pushes the result in, and why.

**To choose a random sample**

1. Get a list of the whole population and number it.
2. Use a random number generator, and ignore repeats.
3. Ask every person chosen, and follow up those who don't reply.

## Worked examples

### Example 1
A town council wants to know what proportion of its residents support a new library. It asks the first 60 people to leave the old library on a Monday morning. Identify the population and explain why the result will be biased.

1. The population is all the residents of the town.
2. Everyone in the sample uses the library, so residents who never use it had no chance of being asked.
3. Library users are more likely to support a new library. So the proportion in the sample is likely to be too high.

### Example 2
A club has 120 juniors, 200 adults and 80 seniors. Find the numbers for a stratified sample of 50.

1. The club has $120 + 200 + 80 = 400$ members, so the sample is $\dfrac{50}{400} = \dfrac{1}{8}$ of them.
2. Take $\dfrac{1}{8}$ of each group: 15 juniors, 25 adults and 10 seniors.

### Example 3
A calculator gives these uniform random numbers from 0 to 1: $0.71$, $0.08$, $0.33$, $0.25$, $0.92$, $0.46$, $0.19$, $0.60$. Use them to simulate a sample of size 8 from a Bernoulli distribution with $p = 0.3$, and find the proportion of 1s.

1. Write 1 for each number less than $0.3$, because a uniform number is less than $0.3$ with probability $0.3$.
2. The numbers $0.08$, $0.25$ and $0.19$ give 1. The sample is 0, 1, 0, 1, 0, 0, 1, 0.
3. The proportion of 1s is $\dfrac{3}{8} = 0.375$. It isn't exactly $0.3$, because a small sample varies.

## Watch out
- Bias comes from the method, not from bad luck. A random sample can be unusual without being biased.
- Making a biased sample larger doesn't fix it.
- "Every person has the same chance" isn't enough for a simple random sample. Every *group* of that size must be equally likely.
