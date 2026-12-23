---
skill: phys.nuclear.dose
status: draft
terms:
  - term: absorbed dose
    definition: The energy that ionizing radiation delivers to each kilogram of tissue. Its unit is the gray (Gy), 1 J kg⁻¹.
  - term: quality factor
    definition: A number that shows how much harm a kind of radiation does, compared with gamma rays that deliver the same energy.
  - term: dose equivalent
    definition: The absorbed dose multiplied by the quality factor, which allows for the harm that the radiation does. Its unit is the sievert (Sv).
---
## Key ideas

**Harm depends on energy and mass.** [Ionizing radiation](/physics/learn/phys.nuclear.radiation-properties) harms living tissue by delivering energy to it. The same energy does more harm if it is packed into less tissue. So we measure the energy delivered to each kilogram.

**Absorbed dose.** The **absorbed dose** is

$$\text{absorbed dose} = \frac{E}{m},$$

where $E$ is the energy absorbed, in joules, and $m$ is the mass of the tissue that absorbs it, in kilograms. Its unit is the gray: $1\ \text{Gy} = 1\ \text{J kg}^{-1}$.

Use the mass of the part of the body that receives the radiation. If only a thyroid gland of 20 g is irradiated, then $m = 0.020$ kg, not the mass of the whole person.

**Quality factor.** Equal absorbed doses of different radiation don't do equal harm. An alpha particle ionizes many atoms very close together, so it often damages a DNA molecule in several places at once. Cells find it hard to repair this. Gamma rays spread the same number of ionizations over many cells. The **quality factor** compares the harm.

| Radiation | Quality factor |
|---|---|
| Gamma rays, X-rays | 1 |
| Beta particles | 1 |
| Slow neutrons | 3 |
| Fast neutrons | 10 |
| Alpha particles | 20 |

**Dose equivalent.** Multiply the two:

$$\text{dose equivalent} = \text{absorbed dose} \times \text{quality factor}$$

The unit of **dose equivalent** is the sievert (Sv). A dose equivalent of 1 mSv does about the same harm whatever kind of radiation it came from. So dose equivalents from different kinds of radiation can be added, but absorbed doses can't be compared directly.

**How large is a dose?** These values are for the whole body.

| Source | Dose equivalent |
|---|---|
| Chest X-ray | 0.02 mSv |
| Flight from Perth to London | 0.07 mSv |
| Background in Australia, one year | about 1.7 mSv |
| CT scan of the abdomen | about 8 mSv |
| Limit for people who work with radiation, average for a year | 20 mSv |
| Severe sickness within hours, if received at once | over 1000 mSv |
| Death within weeks for about half of people, if untreated | about 4000 mSv |

**Judging risk.** A large dose in a short time kills so many cells that a person becomes ill within hours or days. A small dose doesn't make anyone ill at once, but it slightly raises the chance of cancer many years later. We assume that this extra chance is proportional to the dose equivalent. To judge a risk, compare the dose with the background or a limit, and compare the harm with the benefit. A CT scan carries a small risk, but it may find an illness that is far more dangerous.

**Lowering a dose.** Spend less *time* near a source, keep a larger *distance* from it, and put *shielding*, such as lead, in between.

## Method

1. Find the total energy absorbed, in joules. If the energy of one particle is given in eV, multiply by $1.60 \times 10^{-19}$, and then by the number of particles.
2. Divide by the mass that absorbs it, in kilograms, to find the absorbed dose.
3. Multiply by the quality factor to find the dose equivalent. With several kinds of radiation, do this for each one, then add.

## Worked examples

### Example 1
A 65.0 kg person absorbs 0.0130 J of gamma radiation, spread over the whole body. Calculate the absorbed dose.

1. $\text{absorbed dose} = \dfrac{E}{m} = \dfrac{0.0130}{65.0} = 2.00 \times 10^{-4}$ Gy, or 0.200 mGy

### Example 2
A lung of mass 0.500 kg absorbs $1.50 \times 10^{-4}$ J from alpha particles. Calculate the dose equivalent.

1. $\text{absorbed dose} = \dfrac{1.50 \times 10^{-4}}{0.500} = 3.00 \times 10^{-4}$ Gy
2. The quality factor of alpha particles is 20.
3. $\text{dose equivalent} = 3.00 \times 10^{-4} \times 20 = 6.00 \times 10^{-3}$ Sv, or 6.00 mSv

### Example 3
A worker's body absorbs 0.40 mGy from gamma rays and 0.050 mGy from slow neutrons. Which does more harm?

1. Gamma rays: $0.40 \times 1 = 0.40$ mSv
2. Slow neutrons: $0.050 \times 3 = 0.15$ mSv
3. The gamma rays do more harm. The total is $0.40 + 0.15 = 0.55$ mSv.

## Watch out
- Both units are joules per kilogram. Use Gy for absorbed dose and Sv for dose equivalent, so that no one mixes them up.
- Change grams to kilograms.
