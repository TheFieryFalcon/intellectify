---
skill: chem.gases.polarity
status: draft
terms:
  - term: polar bond
    definition: A covalent bond in which the electrons are shared unequally, because one atom is more electronegative than the other.
  - term: partial charge
    definition: A charge smaller than that of one electron or proton, at one end of a polar bond or molecule. It is written δ+ or δ−.
  - term: dipole
    definition: Two equal and opposite charges, δ+ and δ−, that are separated by a distance.
  - term: polar molecule
    definition: A molecule with a positive side and a negative side, because its bond dipoles don't cancel.
  - term: non-polar molecule
    definition: A molecule with no positive or negative side, because its bonds are non-polar or its bond dipoles cancel.
---
## Key ideas

**Unequal sharing.** In a covalent bond, two atoms share electrons. The atom with the higher [electronegativity](/chemistry/learn/chem.atoms.periodic-trends) attracts the shared electrons more strongly, so they are closer to it.

In hydrogen chloride, chlorine is more electronegative than hydrogen. The shared pair is closer to chlorine, which makes that end slightly negative and leaves the hydrogen end slightly positive.

```diagram
view: [-0.75, 1.85, -0.75, 1.25]
width: 120
alt: 'A hydrogen atom joined to a chlorine atom. Hydrogen is marked with a small positive charge and chlorine with a small negative charge.'
draw:
  - { type: segment, from: [0.27, 0.00], to: [0.83, 0.00] }
  - { type: text, at: [0.00, 0.00], text: '\mathrm{H}' }
  - { type: text, at: [1.10, 0.00], text: '\mathrm{Cl}' }
  - { type: text, at: [0.00, 0.50], text: '\mathrm{\delta^+}' }
  - { type: text, at: [1.10, 0.50], text: '\mathrm{\delta^-}' }
```

This is a **polar bond**. The charges are **partial charges**, written δ+ and δ− ("delta plus" and "delta minus"), because the electron hasn't been transferred completely. A pair of separated charges like this is a **dipole**.

**How polar a bond is.** The larger the difference in electronegativity, the more polar the bond.

| Atom | H | C | S | N | Cl | O | F |
|---|---|---|---|---|---|---|---|
| Electronegativity | 2.2 | 2.6 | 2.6 | 3.0 | 3.2 | 3.4 | 4.0 |

- $\ce{H-F}$ has a difference of 1.8, so it is very polar.
- $\ce{Cl-Cl}$ has a difference of 0, so it is non-polar. Two atoms of the same element share electrons equally.
- $\ce{C-H}$ has a difference of only 0.4. It is so slightly polar that it is treated as non-polar.

**Polar bonds don't always make a polar molecule.** A **polar molecule** has one side that is negative and another that is positive. This depends on two things: whether the bonds are polar, and how they are arranged.

Carbon dioxide has two polar $\ce{C=O}$ bonds.

```diagram
view: [-1.75, 1.75, -0.75, 1.25]
width: 161
alt: 'A straight molecule of carbon dioxide. Both oxygen atoms are marked with small negative charges, and the carbon atom between them with a small positive charge.'
draw:
  - { type: segment, from: [-0.73, -0.08], to: [-0.27, -0.08] }
  - { type: segment, from: [-0.73, 0.08], to: [-0.27, 0.08] }
  - { type: segment, from: [0.27, -0.08], to: [0.73, -0.08] }
  - { type: segment, from: [0.27, 0.08], to: [0.73, 0.08] }
  - { type: text, at: [-1.00, 0.00], text: '\mathrm{O}' }
  - { type: text, at: [0.00, 0.00], text: '\mathrm{C}' }
  - { type: text, at: [1.00, 0.00], text: '\mathrm{O}' }
  - { type: text, at: [-1.00, 0.50], text: '\mathrm{\delta^-}' }
  - { type: text, at: [0.00, 0.50], text: '\mathrm{\delta^+}' }
  - { type: text, at: [1.00, 0.50], text: '\mathrm{\delta^-}' }
```

The molecule is linear, so the two dipoles are equal and point in opposite directions. They cancel, like two equal teams in a tug-of-war. No side of the molecule is more negative than the other, so it is a **non-polar molecule**.

Water has two polar $\ce{O-H}$ bonds, but the molecule is bent.

```diagram
view: [-1.90, 1.95, -1.35, 1.25]
width: 177
alt: 'A bent molecule of water. The oxygen atom at the top is marked with a small negative charge, and the two hydrogen atoms below it with small positive charges.'
draw:
  - { type: segment, from: [-0.58, -0.44], to: [-0.22, -0.16] }
  - { type: segment, from: [0.22, -0.16], to: [0.58, -0.44] }
  - { type: text, at: [-0.80, -0.60], text: '\mathrm{H}' }
  - { type: text, at: [0.00, 0.00], text: '\mathrm{O}' }
  - { type: text, at: [0.80, -0.60], text: '\mathrm{H}' }
  - { type: text, at: [-1.15, -0.30], text: '\mathrm{\delta^+}' }
  - { type: text, at: [0.00, 0.50], text: '\mathrm{\delta^-}' }
  - { type: text, at: [1.20, -0.30], text: '\mathrm{\delta^+}' }
```

Both dipoles point toward the oxygen side, so they don't cancel. The oxygen side is δ− and the hydrogen side is δ+. Water is polar.

**Symmetry.** Dipoles cancel when the molecule is symmetrical, which needs two things:

- the shape is linear, trigonal planar or tetrahedral, with no lone pairs on the central atom
- all of the outer atoms are the same.

So $\ce{CO2}$, $\ce{BF3}$ and $\ce{CCl4}$ are non-polar, although their bonds are polar. Change one outer atom, as in $\ce{CHCl3}$, and the dipoles no longer cancel. That molecule is polar.

Bent and pyramidal molecules aren't symmetrical in this way, because the lone pairs push all of the bonds to one side. If their bonds are polar, the molecules are polar. Examples are $\ce{H2O}$ and $\ce{NH3}$.

**Hydrocarbons are non-polar.** They contain only $\ce{C-C}$ and $\ce{C-H}$ bonds, and neither is polar enough to matter.

## Method

To decide whether a molecule is polar:

1. Look at the bonds. If none are polar, the molecule is non-polar.
2. Find the [shape](/chemistry/learn/chem.gases.shapes) from the electron groups around the central atom.
3. If the molecule is symmetrical and all of the outer atoms are the same, the dipoles cancel and it is non-polar.
4. Otherwise it is polar.

In an explanation, mention all three: the polar bonds, the shape, and whether the dipoles cancel.

## Worked examples

### Example 1
State which atom in a $\ce{C-F}$ bond has a partial negative charge.

1. Fluorine (4.0) is more electronegative than carbon (2.6).
2. The shared electrons are closer to fluorine.
3. The fluorine atom is δ−, and the carbon atom is δ+.

### Example 2
Is a molecule of silicon tetrachloride, $\ce{SiCl4}$, polar?

1. Chlorine is more electronegative than silicon, so each $\ce{Si-Cl}$ bond is polar.
2. Silicon has 4 bonding pairs and no lone pairs, so the molecule is tetrahedral.
3. All four outer atoms are the same, so the molecule is symmetrical and the dipoles cancel. It is non-polar.

### Example 3
Explain why hydrogen sulfide, $\ce{H2S}$, is polar, but carbon disulfide, $\ce{CS2}$, isn't.

1. Sulfur is more electronegative than hydrogen, so each $\ce{S-H}$ bond is polar.
2. The sulfur atom has 2 bonding pairs and 2 lone pairs, so $\ce{H2S}$ is bent. Its dipoles don't cancel, and the sulfur side is δ−.
3. In $\ce{CS2}$, carbon and sulfur have almost the same electronegativity, so the bonds are hardly polar.
4. The molecule is also linear, so any small dipoles are equal and opposite, and cancel. It is non-polar.

## Watch out
- "It has polar bonds, so it is polar" isn't enough. Say why the dipoles don't cancel.
- "The charges cancel" isn't clear. The *dipoles* cancel.
- Lone pairs on the central atom matter. $\ce{BF3}$ is non-polar, but $\ce{NF3}$ is polar.
