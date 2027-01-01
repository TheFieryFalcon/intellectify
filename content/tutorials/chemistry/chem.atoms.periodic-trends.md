---
skill: chem.atoms.periodic-trends
status: draft
terms:
  - term: period
    definition: A row of the periodic table. Atoms of elements in the same period have the same number of energy levels that contain electrons.
  - term: group
    definition: A column of the periodic table, numbered from 1 to 18. Atoms of elements in the same group have the same number of valence electrons, with a few exceptions such as helium.
  - term: atomic radius
    definition: A measure of the size of an atom, from its nucleus to its outermost electrons.
  - term: shielding
    definition: The effect of the inner electrons of an atom, which repel the valence electrons and cancel part of the attraction of the nucleus.
  - term: first ionization energy
    definition: The energy needed to remove one electron from each atom of an element in the gaseous state.
  - term: electronegativity
    definition: A measure of how strongly an atom attracts the electrons that it shares with another atom in a bond.
  - term: valency
    definition: The number of electrons that an atom loses, gains or shares when it forms a compound.
---
## Key ideas

**The table follows the electron configurations.** The elements are arranged in order of atomic number. A new row starts each time electrons go into a new energy level.

- A row is a **period**. The period number is the number of energy levels that contain electrons.
- A column is a **group**. Elements in the same group have the same number of valence electrons, so they react in similar ways. (Helium is an exception. It has only 2 valence electrons, but it is in group 18 because its valence shell is full.)

Phosphorus is 2, 8, 5. It has electrons in 3 levels, so it is in period 3. It has 5 valence electrons, so it is in group 15. For groups 13 to 18, the number of valence electrons is the group number minus 10.

**Three things decide how strongly valence electrons are held.** Every trend in the table comes from the electrostatic attraction between the nucleus and the valence electrons. It depends on

- the **number of protons**: more protons attract more strongly
- the **distance**: electrons in a farther energy level are attracted less strongly
- **shielding**: the inner electrons repel the valence electrons, and cancel part of the attraction of the nucleus.

**Across a period.** From left to right, each atom has one more proton than the last. The extra electron goes into the *same* valence shell. So the number of inner electrons doesn't change, and the shielding is about the same. The attraction between the nucleus and the valence electrons gets *stronger*.

**Down a group.** Each atom has one more energy level than the one above. The valence electrons are farther from the nucleus, with more inner electrons to shield them. This outweighs the extra protons, so the attraction gets *weaker*.

**Atomic radius.** The **atomic radius** is a measure of the size of an atom. A stronger attraction pulls the valence electrons closer. So the radius *decreases* across a period and *increases* down a group.

**First ionization energy.** The **first ionization energy** is the energy needed to remove one electron from each atom of an element in the gaseous state. For sodium, the change is

$$\ce{Na(g) -> Na+(g) + e-}$$

The values are in kJ mol⁻¹, which is the energy for a certain very large number of atoms. The number is the same for every element, so the values can be compared.

A stronger attraction makes the electron harder to remove. So the first ionization energy *increases* across a period and *decreases* down a group. The graph shows both. It rises to a peak at each element of group 18, then falls sharply, because the next electron is in a new energy level.

```diagram
view: [-1.5, 24.6, -2.5, 26]
width: 460
alt: First ionization energy against atomic number from 1 to 20. There are peaks at helium, neon and argon, each lower than the last, and low points at lithium, sodium and potassium.
axes: { x: '\text{atomic number}', y: '\text{first ionization energy (100 kJ/mol)}', ticks: [5, 5] }
draw:
  - { type: segment, from: [1, 13.12], to: [2, 23.72], color: accent }
  - { type: segment, from: [2, 23.72], to: [3, 5.2], color: accent }
  - { type: segment, from: [3, 5.2], to: [4, 9.0], color: accent }
  - { type: segment, from: [4, 9.0], to: [5, 8.01], color: accent }
  - { type: segment, from: [5, 8.01], to: [6, 10.86], color: accent }
  - { type: segment, from: [6, 10.86], to: [7, 14.02], color: accent }
  - { type: segment, from: [7, 14.02], to: [8, 13.14], color: accent }
  - { type: segment, from: [8, 13.14], to: [9, 16.81], color: accent }
  - { type: segment, from: [9, 16.81], to: [10, 20.81], color: accent }
  - { type: segment, from: [10, 20.81], to: [11, 4.96], color: accent }
  - { type: segment, from: [11, 4.96], to: [12, 7.38], color: accent }
  - { type: segment, from: [12, 7.38], to: [13, 5.78], color: accent }
  - { type: segment, from: [13, 5.78], to: [14, 7.87], color: accent }
  - { type: segment, from: [14, 7.87], to: [15, 10.12], color: accent }
  - { type: segment, from: [15, 10.12], to: [16, 10.0], color: accent }
  - { type: segment, from: [16, 10.0], to: [17, 12.51], color: accent }
  - { type: segment, from: [17, 12.51], to: [18, 15.21], color: accent }
  - { type: segment, from: [18, 15.21], to: [19, 4.19], color: accent }
  - { type: segment, from: [19, 4.19], to: [20, 5.9], color: accent }
  - { type: point, at: [1, 13.12] }
  - { type: point, at: [2, 23.72], label: '\ce{He}', pos: n }
  - { type: point, at: [3, 5.2], label: '\ce{Li}', pos: s }
  - { type: point, at: [4, 9.0] }
  - { type: point, at: [5, 8.01] }
  - { type: point, at: [6, 10.86] }
  - { type: point, at: [7, 14.02] }
  - { type: point, at: [8, 13.14] }
  - { type: point, at: [9, 16.81] }
  - { type: point, at: [10, 20.81], label: '\ce{Ne}', pos: n }
  - { type: point, at: [11, 4.96], label: '\ce{Na}', pos: s }
  - { type: point, at: [12, 7.38] }
  - { type: point, at: [13, 5.78] }
  - { type: point, at: [14, 7.87] }
  - { type: point, at: [15, 10.12] }
  - { type: point, at: [16, 10.0] }
  - { type: point, at: [17, 12.51] }
  - { type: point, at: [18, 15.21], label: '\ce{Ar}', pos: n }
  - { type: point, at: [19, 4.19], label: '\ce{K}', pos: s }
  - { type: point, at: [20, 5.9] }
```

Small dips break the rise, such as the one from beryllium to boron. The overall trend is what matters here.

**Electronegativity.** **Electronegativity** measures how strongly an atom attracts the electrons that it *shares* in a bond. It has no unit. It *increases* across a period and *decreases* down a group, for the same reasons. Fluorine has the highest value, 3.98. Group 18 is usually left out, because its elements form few compounds or none.

**Valency.** The **valency** of an element is the number of electrons that its atoms lose, gain or share when they form compounds. It depends on how far the valence shell is from a stable arrangement, so it is the same all the way down a group.

| Group | 1 | 2 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|
| Valence electrons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Usual valency | 1 | 2 | 3 | 4 | 3 | 2 | 1 | 0 |

On the left, atoms lose their valence electrons. On the right, they gain or share enough electrons to have 8. Hydrogen has a valency of 1, so the valency of a nonmetal is also the number of hydrogen atoms that one of its atoms joins with: $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$ and $\ce{HF}$.

## Method

To explain a trend:

1. Compare the electron configurations. Say whether the valence electrons are in the same energy level or a farther one.
2. Compare the number of protons and the shielding.
3. State what happens to the electrostatic attraction between the nucleus and the valence electrons.
4. Link the attraction to the property.

## Worked examples

### Example 1
An element has the electron configuration 2, 8, 6. State its period, its group and its usual valency.

1. Electrons are in 3 energy levels, so it is in period 3.
2. There are 6 valence electrons, so it is in group $10 + 6 = 16$.
3. It needs $8 - 6 = 2$ more electrons to fill its valence shell, so its valency is 2. (The element is sulfur.)

### Example 2
Explain why the atomic radius of calcium is greater than that of magnesium.

1. Magnesium is 2, 8, 2 and calcium is 2, 8, 8, 2. The valence electrons of calcium are in the fourth energy level, and those of magnesium are in the third.
2. Calcium has more protons, but its valence electrons are farther from the nucleus and are shielded by more inner electrons.
3. So the electrostatic attraction between the nucleus and the valence electrons is weaker in calcium.
4. Its valence electrons aren't pulled in as closely, so its atomic radius is greater.

### Example 3
Explain why the first ionization energy of chlorine is higher than that of aluminum.

1. Aluminum is 2, 8, 3 and chlorine is 2, 8, 7. The valence electrons of both are in the third energy level.
2. Both atoms have 10 inner electrons, so the shielding is similar. But chlorine has 17 protons, and aluminum has 13.
3. So the electrostatic attraction between the nucleus and the valence electrons is stronger in chlorine.
4. More energy is needed to remove an electron, so the first ionization energy is higher.

## Watch out
- "More protons" explains a trend across a period only because the shielding stays about the same. Down a group there are more protons too, but distance and shielding matter more.
- Ionization energy is about *removing* an atom's own electron. Electronegativity is about attracting *shared* electrons.
- A trend isn't its own explanation. "Because it is farther to the right" earns nothing.
