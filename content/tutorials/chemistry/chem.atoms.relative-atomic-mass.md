---
skill: chem.atoms.relative-atomic-mass
status: draft
terms:
  - term: relative isotopic mass
    definition: The mass of one atom of an isotope compared with one twelfth of the mass of an atom of carbon-12. It has no unit.
  - term: percentage abundance
    definition: The percentage of the atoms of an element that are a particular isotope.
  - term: relative atomic mass
    definition: The average mass of the atoms of an element, allowing for the abundance of each isotope, compared with one twelfth of the mass of an atom of carbon-12. Its symbol is Ar.
  - term: mass spectrometer
    definition: An instrument that turns atoms or molecules into ions and separates the ions by mass, to find the mass and the amount of each kind.
  - term: mass-to-charge ratio
    definition: The mass of an ion divided by the size of its charge, written m/z. For an ion with a charge of 1+, it is the same as the relative mass.
  - term: mass spectrum
    definition: A graph from a mass spectrometer that shows how much of each kind of ion was detected, against its mass-to-charge ratio.
---
## Key ideas

**Masses are compared with carbon-12.** Atoms are far too light to weigh in grams in a convenient way. Their masses are compared with a standard instead. An atom of carbon-12 is given a mass of exactly 12. So one unit on this scale is one twelfth of the mass of a carbon-12 atom.

The mass of an atom of one isotope on this scale is its **relative isotopic mass**. It is very close to the mass number: chlorine-35 has a relative isotopic mass of 34.969. It compares two masses, so it has no unit.

**An average over the isotopes.** A natural sample of an element is a mixture of isotopes. The **percentage abundance** of an isotope is the percentage of the atoms that are that isotope. For most elements it is almost the same everywhere on Earth.

The **relative atomic mass**, $A_r$, is the average mass of the atoms in the mixture. This is the decimal number in the periodic table.

It isn't enough to add the isotopic masses and divide by how many there are, because some isotopes are more common than others. Think of 100 atoms of chlorine. About 76 are chlorine-35 and 24 are chlorine-37. The total mass is $76 \times 35 + 24 \times 37 = 3548$, so the average is 35.48. This is closer to 35 than to 37, because there are more atoms of chlorine-35.

In general, multiply each relative isotopic mass by its percentage abundance, add the results, and divide by 100:

$$A_r = \frac{(\text{mass}_1 \times \%_1) + (\text{mass}_2 \times \%_2) + \dots}{100}$$

**Finding the abundances.** If an element has two isotopes, their percentages add up to 100. So call one of them $x$, and the other is $100 - x$. The relative atomic mass then gives an equation for $x$.

**How a mass spectrometer works.** A **mass spectrometer** measures the mass and the abundance of each isotope. The sample is a gas, or is turned into one, and the instrument has a vacuum inside, so that the ions don't hit molecules of air.

1. **Ionizing.** Fast electrons hit the atoms and knock out an electron. This leaves positive ions, mostly with a charge of $1+$.
2. **Accelerating.** An electric field pulls the ions forward into a beam.
3. **Separating.** The beam goes through a magnetic field, which bends the path of a moving charged particle. Lighter ions are bent more than heavier ones with the same charge.
4. **Detecting.** The detector measures how many ions arrive with each mass. More ions give a larger signal.

The atoms have to become ions, because electric and magnetic fields don't act on neutral atoms in this way.

**Reading a mass spectrum.** The result is a graph called a **mass spectrum**. The horizontal axis is the **mass-to-charge ratio**, $m/z$: the mass of the ion divided by the size of its charge. For $1+$ ions, it is just the mass.

- The *position* of each peak gives the mass of an isotope.
- The *height* of each peak shows its abundance.

```diagram
view: [9, 13, -0.5, 4.6]
width: 300
alt: The mass spectrum of boron. There is a peak of height 20% at a mass-to-charge ratio of 10, and a peak of height 80% at 11.
draw:
  - { type: segment, from: [9.2, 0], to: [12, 0] }
  - { type: segment, from: [9.2, 0], to: [9.2, 4.4] }
  - { type: segment, from: [10, 0], to: [10, 1], color: accent }
  - { type: segment, from: [11, 0], to: [11, 4], color: accent }
  - { type: text, at: [10, -0.3], text: '10' }
  - { type: text, at: [11, -0.3], text: '11' }
  - { type: text, at: [12.4, -0.05], text: 'm/z' }
  - { type: text, at: [10, 1.3], text: '20\%' }
  - { type: text, at: [11, 4.3], text: '80\%' }
```

This is the spectrum of boron. It has two isotopes, boron-10 (20%) and boron-11 (80%).

If the heights aren't percentages, divide each height by the total of all the heights.

## Method

To find $A_r$ from isotopes:

1. List the relative isotopic mass and percentage abundance of each isotope. If only mass numbers are given, use those.
2. Multiply each mass by its percentage, and add.
3. Divide by 100.
4. Check that the answer is between the lightest and heaviest isotopes, and closer to the more abundant one.

## Worked examples

### Example 1
Find the relative atomic mass of boron from the mass spectrum above.

1. The isotopes are boron-10 (20%) and boron-11 (80%).
2. $A_r(\ce{B}) = \dfrac{(10 \times 20) + (11 \times 80)}{100} = \dfrac{200 + 880}{100} = 10.8$
3. This is between 10 and 11, and closer to 11, which is more abundant.

### Example 2
In a mass spectrum of neon, the peaks at $m/z = 20$, 21 and 22 have heights of 18.1, 0.054 and 1.85. Find the percentage abundance of neon-22.

1. The total height is $18.1 + 0.054 + 1.85 = 20.004$.
2. $\%(\ce{^{22}Ne}) = \dfrac{1.85}{20.004} \times 100\% = 9.25\%$

### Example 3
Copper has two isotopes, with relative isotopic masses of 62.930 and 64.928. Its relative atomic mass is 63.55. Find the percentage abundance of the lighter isotope.

1. Let the percentage of the lighter isotope be $x$. The other is $100 - x$.
2. Put these into the formula: $\dfrac{62.930x + 64.928(100 - x)}{100} = 63.55$.
3. Multiply by 100 and expand: $62.930x + 6492.8 - 64.928x = 6355$.
4. Collect the terms: $1.998x = 137.8$, so $x = 69.0\%$.

## Watch out
- The relative atomic mass is an average. No single atom of chlorine has a mass of 35.45.
- A tall peak means a common isotope, not a heavy one. The mass is read along the horizontal axis.
