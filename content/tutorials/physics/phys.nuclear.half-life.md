---
skill: phys.nuclear.half-life
status: draft
terms:
  - term: half-life
    definition: The time in which half of the nuclei of a radionuclide decay. Its symbol is t½.
  - term: activity
    definition: The number of nuclei that decay every second. Its symbol is A.
  - term: becquerel
    definition: The unit of activity, one decay per second. Its symbol is Bq.
  - term: carbon dating
    definition: Finding the age of something that was once alive from the amount of carbon-14 left in it.
---
## Key ideas

**Random, but predictable.** No one can tell when a certain nucleus will [decay](/physics/learn/phys.nuclear.decay). But every nucleus of a radionuclide has the same chance of decaying in the next second. In a sample with billions of nuclei, a fixed *fraction* of them decays in each second. It is like throwing a huge number of dice: you can't say which will show a six, but about one sixth of them will.

**Half-life.** The **half-life**, $t_{1/2}$, is the time in which half of the nuclei decay. It is a constant for each radionuclide. It doesn't depend on the size of the sample, its temperature or its age.

| Radionuclide | Half-life |
|---|---|
| polonium-214 | $1.6 \times 10^{-4}$ s |
| technetium-99m | 6.0 hours |
| iodine-131 | 8.0 days |
| carbon-14 | 5730 years |
| uranium-238 | $4.5 \times 10^9$ years |

After one half-life, half of the nuclei are left. In the next half-life, half of *those* decay, so a quarter are left. Then an eighth, and so on.

```diagram
view: [-1.1, 5.6, -1, 11.2]
width: 250
axes: { x: '\text{number of half-lives}', y: '\text{nuclei left}\ (\times 10\%)', ticks: [1, 1] }
alt: A decay curve that starts at 100 percent and passes through 50 percent after one half-life, 25 after two and 12.5 after three.
draw:
  - { type: function, fn: '10*e^(-0.693147*x)', domain: [0, 5.3] }
  - { type: point, at: [1, 5] }
  - { type: point, at: [2, 2.5] }
  - { type: point, at: [3, 1.25] }
```

**The formula.** Start with $N_0$ nuclei. After $n$ half-lives, the number has been halved $n$ times:

$$N = N_0\left(\tfrac{1}{2}\right)^n, \qquad n = \frac{t}{t_{1/2}}$$

Here $N$ is the number left after the time $t$. The number $n$ doesn't have to be whole: after 12 hours, technetium-99m has gone through $\frac{12}{6.0} = 2$ half-lives, and after 9 hours through 1.5.

**Mass and activity follow the same rule.** The mass of the radionuclide is proportional to the number of nuclei. So is the **activity**, $A$, which is the number of decays per second. It is measured in **becquerels**: 1 Bq is one decay per second. So

$$m = m_0\left(\tfrac{1}{2}\right)^n \qquad \text{and} \qquad A = A_0\left(\tfrac{1}{2}\right)^n.$$

A detector near the sample catches only some of the radiation, but always the same fraction. So its count rate halves in the same time, once the [background](/physics/learn/phys.nuclear.radiation-properties) has been subtracted.

**Half-life from a graph.** Read the starting value, find half of it on the vertical axis, and read the time. Then check with another pair, such as from a half to a quarter. The time should be the same.

**Dating a sample.** Living things take in carbon all the time, so the fraction of carbon-14 in them stays the same. When they die, they take in no more, and the carbon-14 decays. By comparing what is left with a living sample, **carbon dating** finds the time since death. After about 50 000 years, too little is left to measure. Rocks are dated with radionuclides of much longer half-lives.

## Method

1. If the time is a whole number of half-lives, halve step by step.
2. Otherwise, find $n = \dfrac{t}{t_{1/2}}$ and use the formula. The time and the half-life must have the same unit.
3. To find an unknown time or half-life, find the fraction left, $\dfrac{N}{N_0}$, and solve $\left(\frac{1}{2}\right)^n = \dfrac{N}{N_0}$ for $n$ on your calculator. Then use $t = n\,t_{1/2}$.

## Worked examples

### Example 1
A sample contains 48 mg of iodine-131, with a half-life of 8.0 days. Find the mass of iodine-131 left after 32 days.

1. The number of half-lives is $n = \dfrac{32}{8.0} = 4$.
2. Halve four times: $48 \rightarrow 24 \rightarrow 12 \rightarrow 6.0 \rightarrow 3.0$ mg.

### Example 2
Sodium-24 has a half-life of 15.0 hours. A sample has an activity of 640 Bq. Calculate its activity after 40.0 hours.

1. $n = \dfrac{40.0}{15.0} = 2.667$
2. $A = 640 \times \left(\frac{1}{2}\right)^{2.667} = 101$ Bq
3. This makes sense: it lies between 160 Bq (after 2 half-lives) and 80 Bq (after 3).

### Example 3
A piece of old wood has 60.0% as much carbon-14 as living wood. Calculate its age.

1. The fraction left is 0.600, so $\left(\frac{1}{2}\right)^n = 0.600$.
2. The calculator gives $n = 0.7370$.
3. $t = 0.7370 \times 5730 = 4.22 \times 10^3$ years

## Watch out
- After two half-lives a quarter is left, not nothing.
- The formula gives what is *left*. To find how much has decayed, subtract it from the starting amount.
