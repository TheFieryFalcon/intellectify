---
skill: chem.atoms.spectroscopy
status: draft
terms:
  - term: ground state
    definition: The arrangement in which every electron of an atom is in the lowest energy level available to it.
  - term: excited state
    definition: An arrangement in which an electron of an atom has absorbed energy and is in a higher energy level than it needs to be.
  - term: flame test
    definition: A test that identifies some metals by the color that their compounds give to a flame.
  - term: line emission spectrum
    definition: The set of separate colored lines given out by the excited atoms of an element. Each element has its own set.
  - term: wavelength
    definition: The length of one wave of light. Each color of light has its own range of wavelengths, and light with a shorter wavelength carries more energy.
  - term: atomic absorption spectroscopy
    definition: A method (AAS) that finds the concentration of an element from how much light of one exact wavelength its atoms absorb.
  - term: absorbance
    definition: A measure of how much light a sample absorbs. It is 0 when no light is absorbed.
  - term: standard solution
    definition: A solution whose concentration is known accurately.
  - term: calibration curve
    definition: A graph of a measurement, such as absorbance, against concentration for a set of standard solutions. It is used to find an unknown concentration.
---
## Key ideas

**Electrons can jump between energy levels.** The electrons of an atom are normally in the lowest energy levels they can be in. This is the **ground state**.

If an electron absorbs enough energy, it moves to a higher level. The atom is then in an **excited state**. This doesn't last. Almost at once, the electron falls back to a lower level and gives out the extra energy as light.

```diagram
view: [-0.5, 10.5, -0.6, 5.6]
width: 380
alt: Two copies of the same three energy levels. On the left an arrow goes up from the first level to the third, labeled energy absorbed. On the right an arrow goes down from the third level to the first, labeled light emitted.
draw:
  - { type: segment, from: [1, 0], to: [4, 0] }
  - { type: segment, from: [1, 3], to: [4, 3] }
  - { type: segment, from: [1, 4.4], to: [4, 4.4] }
  - { type: segment, from: [6.5, 0], to: [9.5, 0] }
  - { type: segment, from: [6.5, 3], to: [9.5, 3] }
  - { type: segment, from: [6.5, 4.4], to: [9.5, 4.4] }
  - { type: text, at: [0.5, 0], text: '1' }
  - { type: text, at: [0.5, 3], text: '2' }
  - { type: text, at: [0.5, 4.4], text: '3' }
  - { type: vector, from: [2.5, 0], to: [2.5, 4.4] }
  - { type: vector, from: [8, 4.4], to: [8, 0] }
  - { type: text, at: [2.5, 5.2], text: '\text{energy absorbed}' }
  - { type: text, at: [8, 5.2], text: '\text{light emitted}' }
```

**Only certain energies are possible.** The energy absorbed or given out is exactly the *difference* between two levels. The levels are fixed, so only certain differences are possible.

The energy of light decides its color. Violet light has the most energy of any visible light, and red has the least. The color can also be described by its **wavelength**, in nanometers (nm). A shorter wavelength means more energy. So each jump between two levels gives light of one exact wavelength.

**Line spectra.** If the light from excited atoms is spread out by color, it isn't a complete rainbow. It is a set of separate colored lines on a dark background, called a **line emission spectrum**. Each line comes from one jump between two energy levels.

Every element has its own line spectrum. Atoms of different elements have different numbers of protons, which attract the electrons with different strengths. So their energy levels are at different energies, and the differences between the levels are different too. A line spectrum identifies an element like a fingerprint.

**Flame tests.** In a **flame test**, a small amount of a compound is put in a hot flame. The heat excites the electrons of the metal. When they fall back, the light gives the flame a color that depends on the metal.

| Metal | Flame color |
|---|---|
| lithium | crimson |
| sodium | yellow |
| potassium | lilac |
| calcium | brick red |
| strontium | scarlet |
| barium | apple green |
| copper | blue-green |

Flame tests are quick, but limited. Only some metals give a color, and some colors are similar. In a mixture, a strong color can hide a weak one: the yellow of sodium hides the lilac of potassium. A flame test also doesn't show how much of the metal there is.

**Atoms absorb the same wavelengths that they emit.** Moving up from level 1 to level 3 takes exactly the energy that is given out by falling from level 3 to level 1. So every wavelength that an atom absorbs is also one that it can emit. An atom in the ground state absorbs only the wavelengths of the jumps that start there, not those of jumps between two higher levels.

**How AAS works.** **Atomic absorption spectroscopy** (AAS) uses this to measure the concentration of a metal, even when it is very low.

1. A lamp containing the metal to be measured gives out light. Its wavelengths are exactly the ones that atoms of this metal can absorb.
2. The sample is sprayed into a flame, which turns it into separate atoms. Most are in the ground state.
3. The light passes through the flame. Atoms of the metal absorb some of it.
4. One wavelength is selected, and a detector measures how much of its light gets through. The result is given as an **absorbance**. More atoms of the metal in the flame absorb more light, so the absorbance is higher.

Other metals in the sample hardly affect the result, because their atoms don't absorb this wavelength.

**Calibration curves.** The absorbance alone doesn't give a concentration. First, the absorbances of several **standard solutions** are measured. Their concentrations are known, so they can be plotted on a graph, called a **calibration curve**. Then the concentration of the sample is read from the graph.

The graph is a straight line through the origin when the concentrations are low. At higher concentrations it bends, so a reading beyond the last standard isn't reliable. A sample that is too concentrated is diluted first.

## Method

To find a concentration by AAS:

1. Plot absorbance against concentration for the standard solutions, and draw the line of best fit.
2. Find the absorbance of the sample on the vertical axis. Go across to the line and down to the concentration.
3. If the sample was diluted, multiply by the number of times its volume was increased.

## Worked examples

### Example 1
The flame of a gas stove turns yellow when salty water boils over. Explain why.

1. Salt contains sodium. The heat of the flame gives energy to its electrons, which move to higher energy levels.
2. The electrons fall back to lower levels and give out the energy as light.
3. The energy of the light is the difference between the two levels. For sodium, one difference gives yellow light.

### Example 2
A standard solution with 6.00 mg of copper in each liter has an absorbance of 0.270. The calibration curve is a straight line through the origin. Find the concentration of a sample with an absorbance of 0.153.

1. The line goes through the origin, so absorbance is proportional to concentration.
2. Each 1 mg L⁻¹ gives an absorbance of $\dfrac{0.270}{6.00} = 0.0450$.
3. $\text{concentration} = \dfrac{0.153}{0.0450} = 3.40\ \text{mg L}^{-1}$

### Example 3
Drinking water contains calcium, sodium and a very small amount of lead. Explain how AAS can measure the lead without separating it from the other metals.

1. The lamp contains lead, so it gives out the wavelengths of the lead spectrum.
2. The energy levels of calcium and sodium atoms are different from those of lead. The wavelength used doesn't match a difference between their levels, so they don't absorb it.
3. So only lead atoms lower the amount of light at this wavelength, and the absorbance depends on the concentration of lead alone.

## Watch out
- Light is given out when an electron falls to a *lower* level, not when it moves up.
- The flame in AAS is there to make separate atoms. It isn't the source of the light that is measured.
- In a flame test the color comes from electrons moving between levels. The metal isn't burning.
