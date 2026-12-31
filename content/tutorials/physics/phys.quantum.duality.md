---
skill: phys.quantum.duality
status: draft
terms:
  - term: wave-particle duality
    definition: The fact that light and matter both show the behavior of waves in some experiments and of particles in others.
  - term: de Broglie wavelength
    definition: The wavelength of a moving particle, h divided by its momentum.
  - term: electron diffraction
    definition: The pattern of rings or spots that a beam of electrons makes after passing through a crystal, which shows that electrons have a wavelength.
---
## Key ideas

**Light is both.** Two groups of experiments seem to contradict each other.

| Light behaves like a wave | Light behaves like particles |
|---|---|
| [diffraction, interference, polarization](/physics/learn/phys.quantum.light-waves) | [photoelectric effect](/physics/learn/phys.quantum.photoelectric), [line spectra](/physics/learn/phys.quantum.spectra) |

Neither model explains everything. Light travels and spreads out like a wave, but it is given out and absorbed as whole photons. This is **wave-particle duality**.

**Matter is both.** In 1924, Louis de Broglie asked: if light waves can behave like particles, can particles behave like waves? A [photon](/physics/learn/phys.quantum.photons) has $p = \dfrac{h}{\lambda}$. He suggested that the same holds for *every* particle. The **de Broglie wavelength** is

$$\lambda = \frac{h}{p} = \frac{h}{mv}.$$

A larger momentum means a shorter wavelength.

**Why we don't see it in everyday life.** Compare two moving objects:

| | $m$ (kg) | $v$ ($\text{m s}^{-1}$) | $\lambda$ (m) |
|---|---|---|---|
| Tennis ball | 0.058 | 30 | $3.8 \times 10^{-34}$ |
| Electron | $9.11 \times 10^{-31}$ | $3.0 \times 10^6$ | $2.4 \times 10^{-10}$ |

Waves spread noticeably only at a gap that is about as wide as their wavelength. For the tennis ball, no gap is anywhere near as small as that: its wavelength is far smaller than a nucleus. The electron's wavelength is about the distance between atoms in a crystal.

**Electron diffraction.** So a crystal should act on electrons like a set of narrow slits. In 1927, experiments showed that it does. A beam of electrons that passes through a thin layer of many tiny crystals makes *bright rings* on a screen. This is **electron diffraction**. The rings are places where the waves arrive in phase, as in the pattern of X-rays of the same wavelength. The wavelength found from the rings agrees with $\dfrac{h}{p}$.

If the electrons are made faster, their momentum grows and their wavelength becomes shorter. They spread less, and the rings become *smaller*.

**Electrons from a gun.** Electrons that are [accelerated from rest](/physics/learn/phys.electromagnetism.electric-work) through a voltage $V$ gain $eV = \frac{1}{2}mv^2$. Their momentum is $p = mv = \sqrt{2meV}$, so

$$\lambda = \frac{h}{\sqrt{2meV} }.$$

At 100 V, this is $1.23 \times 10^{-10}$ m.

**One at a time.** Now make the light in a double-slit experiment so weak that only *one photon at a time* is on its way. Each photon hits the screen at a single point, as a small dot. At first, the dots seem to be random. After thousands of photons, they build up the bright and dark bands.

```diagram
view: [-0.4, 12.4, -3.4, 3.6]
width: 400
alt: Two screens side by side. The left one has a few dots in no clear order. The right one has many dots, which form three vertical bands with empty bands between them.
draw:
  - { type: polygon, points: [[0, -2.4], [5, -2.4], [5, 2.4], [0, 2.4]] }
  - { type: polygon, points: [[7, -2.4], [12, -2.4], [12, 2.4], [7, 2.4]] }
  - { type: text, at: [2.5, 3], text: '\text{10 photons}' }
  - { type: text, at: [9.5, 3], text: '\text{thousands}' }
  - { type: point, at: [0.7, 1.4] }
  - { type: point, at: [2.4, -0.6] }
  - { type: point, at: [2.6, 1.7] }
  - { type: point, at: [4.4, 0.3] }
  - { type: point, at: [4.3, -1.6] }
  - { type: point, at: [0.9, -1.1] }
  - { type: point, at: [2.5, 0.6] }
  - { type: point, at: [2.3, -1.9] }
  - { type: point, at: [4.5, 1.8] }
  - { type: point, at: [0.6, 0.2] }
  - { type: polygon, points: [[7.4, -2.2], [8, -2.2], [8, 2.2], [7.4, 2.2]], fill: true }
  - { type: polygon, points: [[9.2, -2.2], [9.8, -2.2], [9.8, 2.2], [9.2, 2.2]], fill: true }
  - { type: polygon, points: [[11, -2.2], [11.6, -2.2], [11.6, 2.2], [11, 2.2]], fill: true }
```

- *Particle:* each photon arrives whole, at one point.
- *Wave:* the bands are where waves from both slits arrive in phase. Nothing arrives at the dark bands.

The photons can't be interfering with *each other*, because only one is there at a time. The wave decides how *likely* a photon is to arrive at each place. A single dot can't be predicted, but the pattern of many can.

If one slit is closed, these bands disappear. The bands also disappear if a detector finds out through which slit each particle goes.

Electrons do exactly the same. They arrive as single dots, and build up bands.

## Method

1. Find the momentum: $p = mv$ for a slow particle. For a charge from a gun, use $p = \sqrt{2mqV}$.
2. Use $\lambda = \dfrac{h}{p}$, or $p = \dfrac{h}{\lambda}$ to go the other way.
3. To decide whether wave behavior can be seen, compare $\lambda$ with the size of the gap or the distance between atoms.
4. To compare an electron and a photon with the same wavelength: they have the same momentum, but *not* the same energy.

## Worked examples

### Example 1
Find the de Broglie wavelength of a proton that moves at $2.00 \times 10^5\ \text{m s}^{-1}$.

1. $p = mv = 1.67 \times 10^{-27} \times 2.00 \times 10^5 = 3.34 \times 10^{-22}\ \text{kg m s}^{-1}$
2. $\lambda = \dfrac{h}{p} = \dfrac{6.63 \times 10^{-34} }{3.34 \times 10^{-22} } = 1.99 \times 10^{-12}$ m

### Example 2
Electrons are accelerated from rest through 250 V. Find their de Broglie wavelength.

1. $E_k = eV = 1.60 \times 10^{-19} \times 250 = 4.00 \times 10^{-17}$ J
2. $v = \sqrt{\dfrac{2E_k}{m} } = \sqrt{\dfrac{2 \times 4.00 \times 10^{-17} }{9.11 \times 10^{-31} } } = 9.371 \times 10^6\ \text{m s}^{-1}$
3. $\lambda = \dfrac{h}{mv} = \dfrac{6.63 \times 10^{-34} }{9.11 \times 10^{-31} \times 9.371 \times 10^6} = 7.77 \times 10^{-11}$ m

### Example 3
A photon and an electron both have a wavelength of 0.200 nm. Compare their energies.

1. Both have $p = \dfrac{h}{\lambda} = \dfrac{6.63 \times 10^{-34} }{2.00 \times 10^{-10} } = 3.315 \times 10^{-24}\ \text{kg m s}^{-1}$.
2. *Photon:* $E = pc = 3.315 \times 10^{-24} \times 3.00 \times 10^8 = 9.95 \times 10^{-16}$ J, or 6.22 keV
3. *Electron:* $E_k = \dfrac{p^2}{2m} = \dfrac{(3.315 \times 10^{-24})^2}{2 \times 9.11 \times 10^{-31} } = 6.03 \times 10^{-18}$ J, or 37.7 eV
4. The momentum is the same, but the photon has 165 times as much energy.

## Watch out
- $E = \dfrac{hc}{\lambda}$ is only for photons. For an electron, find the momentum first.
- One photon or electron makes one dot, never a faint pattern of bands.
- Faster electrons have a *shorter* wavelength, and their rings are smaller.
