---
skill: chem.solutions.solubility
status: draft
terms:
  - term: solubility
    definition: The greatest mass of a substance that dissolves in a given mass of solvent, usually 100 g of water, at a given temperature.
  - term: ion-dipole interaction
    definition: The electrostatic attraction between an ion and the oppositely charged side of a polar molecule.
  - term: solubility curve
    definition: A graph of solubility against temperature.
---
## Key ideas

**Old attractions and new ones.** For a solid to dissolve in water, two kinds of attraction must be overcome:

- the attraction between the particles of the solute
- some of the [hydrogen bonds](/chemistry/learn/chem.gases.intermolecular-forces) between water molecules, to make room.

New attractions then form between the solute and the water. A substance usually dissolves well if the new attractions are strong enough to make up for the old ones.

**Ionic compounds: ion-dipole interactions.** Water molecules are polar. When an ionic crystal is put in water, the δ− oxygen side of water molecules is attracted to the cations, and the δ+ hydrogen side is attracted to the anions. This is an **ion-dipole interaction**.

```diagram
view: [-2.4, 8, -2.6, 2.6]
width: 380
alt: 'A sodium ion with the oxygen atoms of four water molecules pointing toward it, and a chloride ion with hydrogen atoms of four water molecules pointing toward it.'
draw:
  - { type: circle, center: [0, 0], radius: 0.42, color: accent, fill: true }
  - { type: text, at: [0, 0], text: '\ce{Na+}' }
  - { type: circle, center: [5, 0], radius: 0.6, color: accent, fill: true }
  - { type: text, at: [5, 0], text: '\ce{Cl-}' }
  - { type: text, at: [0.81, 0.81], text: '\mathrm{O}' }
  - { type: segment, from: [0.83, 1.05], to: [0.86, 1.51] }
  - { type: text, at: [0.87, 1.75], text: '\mathrm{H}' }
  - { type: segment, from: [1.05, 0.83], to: [1.51, 0.86] }
  - { type: text, at: [1.75, 0.87], text: '\mathrm{H}' }
  - { type: segment, from: [6.21, 1.21], to: [5.98, 0.98] }
  - { type: text, at: [5.81, 0.81], text: '\mathrm{H}' }
  - { type: segment, from: [6.21, 1.55], to: [5.98, 1.77] }
  - { type: text, at: [5.81, 1.94], text: '\mathrm{H}' }
  - { type: text, at: [6.38, 1.38], text: '\mathrm{O}' }
  - { type: text, at: [-0.81, 0.81], text: '\mathrm{O}' }
  - { type: segment, from: [-1.05, 0.83], to: [-1.51, 0.86] }
  - { type: text, at: [-1.75, 0.87], text: '\mathrm{H}' }
  - { type: segment, from: [-0.83, 1.05], to: [-0.86, 1.51] }
  - { type: text, at: [-0.87, 1.75], text: '\mathrm{H}' }
  - { type: segment, from: [3.79, 1.21], to: [4.02, 0.98] }
  - { type: text, at: [4.19, 0.81], text: '\mathrm{H}' }
  - { type: segment, from: [3.45, 1.21], to: [3.23, 0.98] }
  - { type: text, at: [3.06, 0.81], text: '\mathrm{H}' }
  - { type: text, at: [3.62, 1.38], text: '\mathrm{O}' }
  - { type: text, at: [-0.81, -0.81], text: '\mathrm{O}' }
  - { type: segment, from: [-0.83, -1.05], to: [-0.86, -1.51] }
  - { type: text, at: [-0.87, -1.75], text: '\mathrm{H}' }
  - { type: segment, from: [-1.05, -0.83], to: [-1.51, -0.86] }
  - { type: text, at: [-1.75, -0.87], text: '\mathrm{H}' }
  - { type: segment, from: [3.79, -1.21], to: [4.02, -0.98] }
  - { type: text, at: [4.19, -0.81], text: '\mathrm{H}' }
  - { type: segment, from: [3.79, -1.55], to: [4.02, -1.77] }
  - { type: text, at: [4.19, -1.94], text: '\mathrm{H}' }
  - { type: text, at: [3.62, -1.38], text: '\mathrm{O}' }
  - { type: text, at: [0.81, -0.81], text: '\mathrm{O}' }
  - { type: segment, from: [1.05, -0.83], to: [1.51, -0.86] }
  - { type: text, at: [1.75, -0.87], text: '\mathrm{H}' }
  - { type: segment, from: [0.83, -1.05], to: [0.86, -1.51] }
  - { type: text, at: [0.87, -1.75], text: '\mathrm{H}' }
  - { type: segment, from: [6.21, -1.21], to: [5.98, -0.98] }
  - { type: text, at: [5.81, -0.81], text: '\mathrm{H}' }
  - { type: segment, from: [6.55, -1.21], to: [6.77, -0.98] }
  - { type: text, at: [6.94, -0.81], text: '\mathrm{H}' }
  - { type: text, at: [6.38, -1.38], text: '\mathrm{O}' }
```

Many water molecules surround each ion at the edge of the crystal and pull it out of the [lattice](/chemistry/learn/chem.materials.ionic-bonding). The ions spread through the water, each with its own layer of water molecules:

$$\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$$

Not every ionic compound dissolves. In magnesium oxide, for example, the ions have charges of 2+ and 2− and are strongly attracted to each other. The ion-dipole interactions aren't strong enough to separate them, so hardly any of it dissolves.

**Molecular substances.** What matters is which attractions the molecules can form with water.

- *Hydrogen bonds.* Glucose has several $\ce{O-H}$ groups, which form hydrogen bonds with water, so it dissolves well.
- *Only dispersion forces.* Non-polar substances, such as wax and iodine, can't make up for the hydrogen bonds between water molecules that would be overcome. They hardly dissolve in water, but they dissolve in non-polar solvents such as hexane.
- *Both parts in one molecule.* A molecule with an $\ce{O-H}$ group and a long hydrocarbon chain is less soluble the longer the chain is.

[Covalent networks](/chemistry/learn/chem.materials.covalent-networks) and metals don't dissolve in water. The attraction between water and their atoms is far weaker than their covalent or metallic bonds.

**Solubility and temperature.** The **solubility** of a substance is the greatest mass that dissolves in 100 g of water at a given temperature. A **solubility curve** shows how it changes.

```diagram
view: [-0.9, 8.6, -1.1, 13]
width: 330
alt: 'Solubility against temperature for two salts. The curve for potassium nitrate rises steeply, from 13 g at 0°C to about 110 g at 60°C. The line for sodium chloride is almost flat, near 36 g.'
axes: { x: '\text{temperature (tens of °C)}', y: '\text{solubility (tens of g in 100 g of water)}', ticks: [1, 2] }
grid: true
draw:
  - { type: function, fn: '1.33 + 0.62x + 0.165x^2', domain: [0, 6.4], label: '\ce{KNO3}', labelAt: 5.2 }
  - { type: function, fn: '3.57 + 0.02x', domain: [0, 8], color: muted, label: '\ce{NaCl}', labelAt: 7.4 }
```

- *Most solids* become more soluble as the temperature rises, but some hardly change. The solubility of potassium nitrate rises steeply. That of sodium chloride is almost constant.
- *Gases* become *less* soluble as the temperature rises. The attraction between a dissolved gas and water is weak. At a higher temperature, more gas molecules have enough energy to escape. This is why warm water holds less oxygen than cold water.

**Reading a solubility curve.** A point *on* the curve is a [saturated solution](/chemistry/learn/chem.solutions.concentration). A point *below* it is unsaturated, and a point *above* it is supersaturated.

**Crystals from cooling.** When a hot, saturated solution is cooled, its solubility falls. The solute that can no longer stay dissolved comes out as crystals. For the same mass of water,

$$\text{mass of crystals} = \text{mass dissolved when hot} - \text{mass that stays dissolved when cold}.$$

This can purify a solid. The impurities are present in small amounts, so they stay dissolved, and the crystals that form are nearly pure.

## Method

To explain why a substance does or doesn't dissolve:

1. Name the attraction between the particles of the solute.
2. Name the attraction between water molecules: hydrogen bonds.
3. Name the attraction that forms between solute and water: ion-dipole interactions, hydrogen bonds, or only weaker forces.
4. Compare: are the new attractions strong enough to make up for the old ones?

## Worked examples

### Example 1
Use the graph above to find the mass of potassium nitrate that dissolves in 100 g of water at 40°C.

1. 40°C is 4 on the horizontal axis.
2. The curve is at about 6.4 there, and the axis is in tens of grams.
3. About 64 g dissolves.

### Example 2
At 60°C, 110 g of potassium nitrate dissolves in 100 g of water, and at 20°C, 32 g does. A saturated solution with 50 g of water is cooled from 60°C to 20°C. Calculate the mass of crystals that form.

1. At 60°C, 50 g of water holds $110 \times \dfrac{50}{100} = 55$ g.
2. At 20°C, it holds $32 \times \dfrac{50}{100} = 16$ g.
3. The mass of crystals is $55 - 16 = 39$ g.

### Example 3
Explain why potassium chloride dissolves in water but not in hexane.

1. Potassium chloride is a lattice of $\ce{K+}$ and $\ce{Cl-}$ ions, with strong electrostatic attraction between them.
2. Water is polar. Its molecules form ion-dipole interactions with the ions: the oxygen side with $\ce{K+}$ and the hydrogen side with $\ce{Cl-}$. These are strong enough to pull the ions out of the lattice.
3. Hexane is non-polar, so it can't form ion-dipole interactions. Its attraction to ions is very weak.
4. The attraction between the ions isn't overcome, so potassium chloride doesn't dissolve in hexane.

## Watch out
- Dissolving isn't melting. The solute mixes with the water, and its particles are surrounded by water molecules.
- When an ionic compound dissolves, no covalent bonds break. Polyatomic ions stay whole.
- "Like dissolves like" is a guide, not an explanation. Name the attractions.
