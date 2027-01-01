---
skill: phys.quantum.spectra
status: draft
terms:
  - term: Bohr model
    definition: A model of the atom in which an electron can have only certain energies, and gives out or absorbs a photon when it moves between them.
  - term: energy level
    definition: One of the energies that an electron in an atom can have.
  - term: ground state
    definition: The lowest energy level of an atom.
  - term: excited state
    definition: Any energy level of an atom above the ground state.
  - term: ionization energy
    definition: The smallest energy that removes an electron from an atom in its ground state.
  - term: emission spectrum
    definition: The light given out by the atoms of a hot or excited gas, a set of separate bright lines.
  - term: absorption spectrum
    definition: White light with dark lines in it, at the wavelengths that a cool gas has absorbed.
  - term: fluorescence
    definition: Light that a material gives out at once when it absorbs photons of higher energy. It stops when they stop.
  - term: phosphorescence
    definition: Light that a material goes on giving out for some time after it has absorbed photons, because its electrons are held in an excited state.
  - term: X-ray tube
    definition: A device that makes X-rays by stopping fast electrons in a metal target.
---
## Key ideas

**Lines, not a rainbow.** Pass a current through a thin gas such as hydrogen, and it glows. Split the light into its colors, and you don't see a rainbow. You see a few sharp, bright lines on a dark background. Each element has its own set of lines, like a fingerprint.

So an atom gives out [photons](/physics/learn/phys.quantum.photons) of only certain energies. Why?

**The Bohr model.** In 1913, Niels Bohr suggested that the electron in an atom can't have just any energy. In the **Bohr model**,

- an electron can have only certain energies, the **energy levels** of the atom
- while it stays in one level, it gives out no radiation
- it can jump from one level to another. The difference in energy is given out or absorbed as *one* photon.

$$hf = \frac{hc}{\lambda} = E_\text{higher} - E_\text{lower}$$

**Energy-level diagrams.** Each level is drawn as a horizontal line. This is hydrogen:

```diagram
view: [-3.4, 7.2, -0.8, 8.9]
width: 340
alt: The energy levels of hydrogen, from minus 13.6 electronvolts at the bottom, through minus 3.40, minus 1.51 and minus 0.85, to 0 at the top. An arrow points down from n = 3 to n = 2.
draw:
  - { type: segment, from: [0, 0], to: [4.6, 0] }
  - { type: segment, from: [0, 5.1], to: [4.6, 5.1] }
  - { type: segment, from: [0, 6.6], to: [4.6, 6.6] }
  - { type: segment, from: [0, 7.4], to: [4.6, 7.4] }
  - { type: segment, from: [0, 8.2], to: [4.6, 8.2], dashed: true }
  - { type: text, at: [-1.6, 0], text: 'n = 1' }
  - { type: text, at: [-1.6, 5.1], text: 'n = 2' }
  - { type: text, at: [-1.6, 6.6], text: 'n = 3' }
  - { type: text, at: [-1.6, 7.4], text: 'n = 4' }
  - { type: text, at: [6, 0], text: '-13.6\ \text{eV}' }
  - { type: text, at: [6, 5.1], text: '-3.40\ \text{eV}' }
  - { type: text, at: [6, 6.6], text: '-1.51\ \text{eV}' }
  - { type: text, at: [6, 7.4], text: '-0.85\ \text{eV}' }
  - { type: text, at: [6, 8.2], text: '0' }
  - { type: vector, from: [2.3, 6.6], to: [2.3, 5.1] }
```

- The lowest level, $n = 1$, is the **ground state**. All higher levels are **excited states**.
- The value 0 is for an electron that has just escaped from the atom. The energies in the atom are negative, because energy must be added to set the electron free.
- The **ionization energy** is the energy from the ground state to 0. For hydrogen it is 13.6 eV.

Some diagrams count from the ground state instead, so that it is 0. Only the *differences* matter.

**Emission.** An atom gets into an excited state in a collision or by absorbing a photon. It soon falls back, in one jump or in several, and gives out one photon for each jump. This makes the bright lines of an **emission spectrum**. A larger jump means a photon of higher energy and shorter wavelength. From level 3, for example, three different photons are possible: $3 \to 2$, $2 \to 1$ and $3 \to 1$.

**Absorption.** Send white light through a *cool* gas. A photon is absorbed only if its energy is *exactly* the difference between two levels. The atoms give out this light again, but in all directions, so little of it reaches the observer. The result is an **absorption spectrum**: a rainbow with dark lines.

In a cool gas, almost all atoms are in the ground state. So the dark lines belong to jumps that *start at the ground state*. They are at the same wavelengths as some of the bright lines, but there are fewer of them.

Two rules tell you what an incoming particle can do:

- a **photon** gives all of its energy or none. It must match a difference between levels exactly, or be large enough to ionize the atom.
- an **electron** that hits the atom can give *part* of its energy. It needs at least the difference, and keeps the rest.

Dark lines in sunlight show which elements are in the cooler gas around the Sun.

**Fluorescence and phosphorescence.** Some materials absorb a photon of ultraviolet radiation and return to the ground state in *several smaller* jumps. Each photon that they give out has less energy than the one absorbed, so some are visible.

- In **fluorescence**, this happens almost at once. The glow stops when the ultraviolet radiation is switched off.
- In **phosphorescence**, the electrons are held in an excited state that they leave only slowly. The material glows for seconds or even hours afterwards.

**X-rays.** In an **X-ray tube**, electrons are [accelerated through a large voltage](/physics/learn/phys.electromagnetism.electric-work) $V$, typically 20 to 150 kV, and hit a metal target. They make X-rays in two ways.

```diagram
view: [-1.2, 11, -1.1, 6.4]
width: 380
axes: { x: '\lambda', y: '\text{intensity}' }
alt: An X-ray spectrum. The intensity is zero below a smallest wavelength, rises to a broad hump and falls slowly. Two narrow peaks stand on the hump.
draw:
  - { type: function, fn: '22*(x - 1.5)/x^2.2', domain: [1.5, 10] }
  - { type: segment, from: [3.6, 2.76], to: [3.72, 5] }
  - { type: segment, from: [3.72, 5], to: [3.84, 2.68] }
  - { type: segment, from: [4.4, 2.45], to: [4.52, 6] }
  - { type: segment, from: [4.52, 6], to: [4.64, 2.36] }
  - { type: text, at: [1.5, -0.65], text: '\lambda_\text{min}' }
```

- *Braking.* The electrons are slowed down sharply by the nuclei. [Charges that accelerate](/physics/learn/phys.quantum.light-waves) give out radiation. An electron can lose any part of its energy in this way, so all wavelengths above a smallest one occur. The smallest wavelength belongs to an electron that gives *all* of its energy to one photon:

$$eV = \frac{hc}{\lambda_\text{min} }$$

- *Sharp peaks.* A fast electron can knock an electron out of a low level of a target atom. An electron from a higher level falls into the gap and gives out an X-ray photon. The energies of these peaks depend only on the *metal*, not on the voltage.

## Method

1. Draw the levels and mark the jump with an arrow: down for emission, up for absorption.
2. Subtract the two energies. The result is the energy of the photon.
3. Change it to joules, then use $\lambda = \dfrac{hc}{E}$ or $f = \dfrac{E}{h}$.
4. *Going from a line to a jump:* change the wavelength into electronvolts, and look for two levels with this difference.
5. *X-ray tubes:* the largest photon energy in eV is the voltage in volts.

## Worked examples

### Example 1
An electron in a hydrogen atom falls from $n = 3$ to $n = 2$. Find the wavelength of the photon.

1. $E = -1.51 - (-3.40) = 1.89$ eV
2. $E = 1.89 \times 1.60 \times 10^{-19} = 3.024 \times 10^{-19}$ J
3. $\lambda = \dfrac{hc}{E} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{3.024 \times 10^{-19} } = 6.58 \times 10^{-7}$ m, which is red light

### Example 2
Hydrogen atoms in the ground state are hit by photons of 11.0 eV and, in another experiment, by electrons of 11.0 eV. Find out what can happen in each case.

1. From the ground state to $n = 2$ takes $-3.40 - (-13.6) = 10.2$ eV. To $n = 3$ it takes 12.09 eV.
2. *Photons:* 11.0 eV matches no difference, and it is less than 13.6 eV. The photons pass through.
3. *Electrons:* 11.0 eV is more than 10.2 eV. An electron can raise an atom to $n = 2$ and keeps $11.0 - 10.2 = 0.8$ eV.

### Example 3
Find the shortest wavelength of the X-rays from a tube that works at 50.0 kV.

1. An electron gains $50.0 \times 10^3 \times 1.60 \times 10^{-19} = 8.00 \times 10^{-15}$ J.
2. At most, one photon gets all of this: $\lambda_\text{min} = \dfrac{hc}{E} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{8.00 \times 10^{-15} } = 2.49 \times 10^{-11}$ m

## Watch out
- The energy of the photon is the *difference* between two levels, not the energy of one level.
- A photon with slightly too much energy for a jump isn't absorbed. An electron with too much energy can still cause it.
- A larger jump gives a *shorter* wavelength.
