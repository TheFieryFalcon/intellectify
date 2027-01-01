---
skill: phys.nuclear.decay
status: draft
terms:
  - term: radioactive decay
    definition: The change of an unstable nucleus into a more stable one, by itself, giving out radiation.
  - term: radionuclide
    definition: A nuclide whose nuclei are unstable, so that they decay.
  - term: alpha particle
    definition: A helium-4 nucleus, two protons and two neutrons, given out by a heavy unstable nucleus. Its symbol is α.
  - term: beta particle
    definition: A fast electron or positron given out by a nucleus. An electron is written β⁻ and a positron β⁺.
  - term: positron
    definition: A particle with the mass of an electron but a positive charge.
  - term: gamma ray
    definition: A burst of electromagnetic radiation of very high energy, given out by a nucleus. Its symbol is γ.
  - term: neutrino
    definition: A particle with no charge and almost no mass, given out in beta plus decay. The antineutrino is given out in beta minus decay.
  - term: excited nucleus
    definition: A nucleus with more energy than it has in its most stable state. It loses the extra energy as gamma rays.
  - term: transmutation
    definition: The change of one element into another through a change in the number of protons in the nucleus.
---
## Key ideas

**Decay.** An [unstable nucleus](/physics/learn/phys.nuclear.nucleus) changes into a more stable one by itself. This is **radioactive decay**, and a nuclide that decays is a **radionuclide**. The nucleus before the decay is called the parent, and the one after it the daughter. No one can tell when a certain nucleus will decay, and heating it or putting it into a compound makes no difference.

**Two rules for every equation.** In any nuclear reaction,

- the total number of nucleons (upper numbers) stays the same, and
- the total charge (lower numbers) stays the same.

**Alpha decay.** A heavy nucleus gives out an **alpha particle**, which is a helium-4 nucleus. The parent loses 2 protons and 2 neutrons, so $A$ falls by 4 and $Z$ falls by 2.

$$\ce{^{226}_{88}Ra -> ^{222}_{86}Rn + ^{4}_{2}He}$$

Check: $226 = 222 + 4$ and $88 = 86 + 2$.

**Beta minus decay.** In a nucleus with too many neutrons, a neutron changes into a proton. An electron is made at the same moment and leaves at high speed. It is a **beta particle**, $\beta^-$. The number of nucleons stays the same, and $Z$ rises by 1.

$$\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e} + \bar{\nu}$$

The last particle is an antineutrino, described below. The electron has no nucleons and a charge of $-1$, so its numbers are 0 and $-1$. Check the charge: $6 = 7 + (-1)$.

**Beta plus decay.** In a nucleus with too many protons, a proton changes into a neutron. A **positron** leaves: a particle like an electron, but with a positive charge. $A$ stays the same, and $Z$ falls by 1.

$$\ce{^{18}_{9}F -> ^{18}_{8}O + ^{0}_{1}e} + \nu$$

**Gamma decay.** After another decay, the daughter is often left as an **excited nucleus**, with extra energy. It loses this energy as a **gamma ray**, which has no nucleons and no charge. So $A$ and $Z$ don't change. A star or an m marks the excited nucleus.

$$\ce{^{60}_{28}Ni^{*} -> ^{60}_{28}Ni} + \gamma$$

| Decay | Given out | Change in $A$ | Change in $Z$ | Usual in |
|---|---|---|---|---|
| Alpha | $\ce{^{4}_{2}He}$ | $-4$ | $-2$ | heavy nuclei |
| Beta minus | $\ce{^{0}_{-1}e}$, $\bar{\nu}$ | 0 | $+1$ | too many neutrons |
| Beta plus | $\ce{^{0}_{1}e}$, $\nu$ | 0 | $-1$ | too many protons |
| Gamma | $\gamma$ | 0 | 0 | excited nuclei |

**Why neutrinos are needed.** Energy and [momentum](/physics/learn/phys.motion.momentum) are also conserved in a decay. In alpha decay, all alpha particles from one kind of decay have the same energy, or one of a few fixed values. In beta decay, the electrons have *any* energy from zero up to a maximum. Where does the rest of the energy go?

A third particle takes it away: a **neutrino**, $\nu$, or its partner, the antineutrino, $\bar{\nu}$. It has no charge and almost no mass, and it hardly ever reacts with matter, so detectors miss it. It was predicted in 1930 because energy and momentum seemed to disappear. It was detected in 1956.

**Transmutation.** When $Z$ changes, the nucleus becomes a different element. This is **transmutation**.

- *Spontaneous:* it happens by itself, as in alpha and beta decay.
- *Artificial:* a particle is fired at a nucleus and causes the change. In the first example, in 1919, alpha particles were fired at nitrogen:

$$\ce{^{14}_{7}N + ^{4}_{2}He -> ^{17}_{8}O + ^{1}_{1}H}$$

A proton is written $\ce{^{1}_{1}H}$ and a neutron $\ce{^{1}_{0}n}$. The same two rules apply.

## Method

To complete a nuclear equation:

1. Write the numbers $A$ and $Z$ for everything you know, on both sides.
2. Make the upper numbers add up to the same total on both sides, then the lower numbers.
3. Use $Z$ to name the unknown element, or both numbers to name the particle.
4. In beta decay, add the antineutrino (with $\beta^-$) or the neutrino (with $\beta^+$).

## Worked examples

### Example 1
Plutonium-239, $\ce{^{239}_{94}Pu}$, decays by giving out an alpha particle. Find the mass number and the atomic number of the daughter nucleus.

1. The alpha particle is $\ce{^{4}_{2}He}$.
2. Nucleons: $239 - 4 = 235$.
3. Charge: $94 - 2 = 92$. The daughter is uranium-235.

### Example 2
Boron-10, $\ce{^{10}_{5}B}$, absorbs a neutron and gives out an alpha particle. Find the other product.

1. Before: $10 + 1 = 11$ nucleons and a charge of $5 + 0 = 5$.
2. After: the alpha particle has 4 nucleons and a charge of 2.
3. The other product has $11 - 4 = 7$ nucleons and a charge of $5 - 2 = 3$, so it is $\ce{^{7}_{3}Li}$.

### Example 3
Thorium-234, $\ce{^{234}_{90}Th}$, decays to uranium-234, $\ce{^{234}_{92}U}$, in several steps. Which decays took place?

1. $A$ doesn't change, so there was no alpha decay.
2. $Z$ rises by 2. Each beta minus decay raises $Z$ by 1.
3. So there were two beta minus decays (and perhaps gamma rays, which change neither number).

## Watch out
- The electron in beta decay isn't one of the electrons around the nucleus. It is made in the decay.
- In beta minus decay $Z$ goes *up*, because the electron takes away a negative charge.
