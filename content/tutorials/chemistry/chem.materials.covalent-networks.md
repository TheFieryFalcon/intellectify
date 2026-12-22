---
skill: chem.materials.covalent-networks
status: draft
terms:
  - term: covalent network
    definition: A structure in which covalent bonds join atoms in a continuous pattern, with no separate molecules.
  - term: allotrope
    definition: One of the different forms of the same element, in which its atoms are joined in different ways.
  - term: fullerene
    definition: A form of carbon in which the atoms are joined in rings to make a hollow ball or tube.
---
## Key ideas

**Networks, not molecules.** Most covalent substances are made of separate [molecules](/chemistry/learn/chem.materials.covalent-molecular). In a few, the covalent bonds go on from atom to atom through the whole piece. This is a **covalent network**. A grain of sand is one continuous network.

Three examples are diamond, $\ce{C}$, silicon dioxide, $\ce{SiO2}$ (quartz, the main substance in sand), and silicon carbide, $\ce{SiC}$. Their formulas are empirical formulas, like those of ionic compounds. In silicon dioxide, each silicon atom is bonded to 4 oxygen atoms, and each oxygen atom to 2 silicon atoms, which gives the ratio $1 : 2$.

**Properties of a three-dimensional network.**

- **Very high melting points.** To melt the solid, strong covalent bonds must be broken throughout the network. This needs a very large amount of energy. Silicon dioxide melts at about 1700°C.
- **Hard.** Each atom is held firmly in place by strong covalent bonds in several directions.
- **Brittle.** The bonds point in fixed directions. If a large force moves the atoms, the bonds break, and nothing holds the pieces together.
- **Don't conduct electricity.** In most networks, every valence electron is held in a bond, so there are no charged particles that are free to move. (Graphite is an exception.)

**Allotropes.** Some elements exist in more than one form. **Allotropes** are forms of the same element whose atoms are joined in different ways. Carbon has several, and their properties are very different.

**Diamond.** Each carbon atom is bonded to four others. This pattern continues in three dimensions.

```diagram
projection: { azimuth: 20, elevation: 12 }
width: 260
alt: Part of the diamond structure. A carbon atom in the center is joined to four others, which point to the corners of a tetrahedron. Each of these is joined to three more.
draw:
  - { type: segment, from: [0.00, 0.00, 0.00], to: [0.00, 0.00, 1.00] }
  - { type: segment, from: [0.00, 0.00, 1.00], to: [-0.82, -0.47, 1.33] }
  - { type: segment, from: [0.00, 0.00, 1.00], to: [0.82, -0.47, 1.33] }
  - { type: segment, from: [0.00, 0.00, 1.00], to: [0.00, 0.94, 1.33] }
  - { type: segment, from: [0.00, 0.00, 0.00], to: [0.82, 0.47, -0.33] }
  - { type: segment, from: [0.82, 0.47, -0.33], to: [0.82, 0.47, -1.33] }
  - { type: segment, from: [0.82, 0.47, -0.33], to: [1.63, 0.00, 0.00] }
  - { type: segment, from: [0.82, 0.47, -0.33], to: [0.82, 1.41, 0.00] }
  - { type: segment, from: [0.00, 0.00, 0.00], to: [-0.82, 0.47, -0.33] }
  - { type: segment, from: [-0.82, 0.47, -0.33], to: [-0.82, 0.47, -1.33] }
  - { type: segment, from: [-0.82, 0.47, -0.33], to: [-1.63, 0.00, 0.00] }
  - { type: segment, from: [-0.82, 0.47, -0.33], to: [-0.82, 1.41, 0.00] }
  - { type: segment, from: [0.00, 0.00, 0.00], to: [0.00, -0.94, -0.33] }
  - { type: segment, from: [0.00, -0.94, -0.33], to: [0.00, -0.94, -1.33] }
  - { type: segment, from: [0.00, -0.94, -0.33], to: [-0.82, -1.41, 0.00] }
  - { type: segment, from: [0.00, -0.94, -0.33], to: [0.82, -1.41, 0.00] }
  - { type: point, at: [0.00, 0.00, 0.00], color: accent }
  - { type: point, at: [0.00, 0.00, 1.00] }
  - { type: point, at: [-0.82, -0.47, 1.33] }
  - { type: point, at: [0.82, -0.47, 1.33] }
  - { type: point, at: [0.00, 0.94, 1.33] }
  - { type: point, at: [0.82, 0.47, -0.33] }
  - { type: point, at: [0.82, 0.47, -1.33] }
  - { type: point, at: [1.63, 0.00, 0.00] }
  - { type: point, at: [0.82, 1.41, 0.00] }
  - { type: point, at: [-0.82, 0.47, -0.33] }
  - { type: point, at: [-0.82, 0.47, -1.33] }
  - { type: point, at: [-1.63, 0.00, 0.00] }
  - { type: point, at: [-0.82, 1.41, 0.00] }
  - { type: point, at: [0.00, -0.94, -0.33] }
  - { type: point, at: [0.00, -0.94, -1.33] }
  - { type: point, at: [-0.82, -1.41, 0.00] }
  - { type: point, at: [0.82, -1.41, 0.00] }
```

All four valence electrons of each atom are in covalent bonds. So diamond is extremely hard, has a very high melting point and doesn't conduct electricity.

**Graphite.** Each carbon atom is bonded to only three others. The atoms form flat layers of hexagons.

```diagram
projection: { azimuth: 12, elevation: 18 }
width: 340
alt: Two flat layers of graphite, one above the other. In each layer, carbon atoms are joined in hexagons, and each atom is joined to three others. There is a wide gap between the layers.
draw:
  - { type: segment, from: [-0.50, -0.87, 0], to: [0.50, -0.87, 0] }
  - { type: segment, from: [-0.50, -0.87, 0], to: [-1.00, 0.00, 0] }
  - { type: segment, from: [0.50, -0.87, 0], to: [1.00, 0.00, 0] }
  - { type: segment, from: [-1.00, 0.00, 0], to: [-0.50, 0.87, 0] }
  - { type: segment, from: [1.00, 0.00, 0], to: [2.00, 0.00, 0] }
  - { type: segment, from: [1.00, 0.00, 0], to: [0.50, 0.87, 0] }
  - { type: segment, from: [2.00, 0.00, 0], to: [2.50, 0.87, 0] }
  - { type: segment, from: [-0.50, 0.87, 0], to: [0.50, 0.87, 0] }
  - { type: segment, from: [-0.50, 0.87, 0], to: [-1.00, 1.73, 0] }
  - { type: segment, from: [0.50, 0.87, 0], to: [1.00, 1.73, 0] }
  - { type: segment, from: [2.50, 0.87, 0], to: [2.00, 1.73, 0] }
  - { type: segment, from: [-1.00, 1.73, 0], to: [-0.50, 2.60, 0] }
  - { type: segment, from: [1.00, 1.73, 0], to: [2.00, 1.73, 0] }
  - { type: segment, from: [1.00, 1.73, 0], to: [0.50, 2.60, 0] }
  - { type: segment, from: [2.00, 1.73, 0], to: [2.50, 2.60, 0] }
  - { type: segment, from: [-0.50, 2.60, 0], to: [0.50, 2.60, 0] }
  - { type: segment, from: [-0.50, 2.60, 0], to: [-1.00, 3.46, 0] }
  - { type: segment, from: [0.50, 2.60, 0], to: [1.00, 3.46, 0] }
  - { type: segment, from: [2.50, 2.60, 0], to: [2.00, 3.46, 0] }
  - { type: segment, from: [-1.00, 3.46, 0], to: [-0.50, 4.33, 0] }
  - { type: segment, from: [1.00, 3.46, 0], to: [2.00, 3.46, 0] }
  - { type: segment, from: [1.00, 3.46, 0], to: [0.50, 4.33, 0] }
  - { type: segment, from: [-0.50, 4.33, 0], to: [0.50, 4.33, 0] }
  - { type: point, at: [1.00, 0.00, 0] }
  - { type: point, at: [0.50, 0.87, 0] }
  - { type: point, at: [-0.50, 0.87, 0] }
  - { type: point, at: [-1.00, 0.00, 0] }
  - { type: point, at: [-0.50, -0.87, 0] }
  - { type: point, at: [0.50, -0.87, 0] }
  - { type: point, at: [1.00, 1.73, 0] }
  - { type: point, at: [0.50, 2.60, 0] }
  - { type: point, at: [-0.50, 2.60, 0] }
  - { type: point, at: [-1.00, 1.73, 0] }
  - { type: point, at: [1.00, 3.46, 0] }
  - { type: point, at: [0.50, 4.33, 0] }
  - { type: point, at: [-0.50, 4.33, 0] }
  - { type: point, at: [-1.00, 3.46, 0] }
  - { type: point, at: [2.50, 0.87, 0] }
  - { type: point, at: [2.00, 1.73, 0] }
  - { type: point, at: [2.00, 0.00, 0] }
  - { type: point, at: [2.50, 2.60, 0] }
  - { type: point, at: [2.00, 3.46, 0] }
  - { type: segment, from: [0.50, -0.87, 2.4], to: [1.50, -0.87, 2.4] }
  - { type: segment, from: [0.50, -0.87, 2.4], to: [0.00, 0.00, 2.4] }
  - { type: segment, from: [1.50, -0.87, 2.4], to: [2.00, 0.00, 2.4] }
  - { type: segment, from: [0.00, 0.00, 2.4], to: [0.50, 0.87, 2.4] }
  - { type: segment, from: [2.00, 0.00, 2.4], to: [3.00, 0.00, 2.4] }
  - { type: segment, from: [2.00, 0.00, 2.4], to: [1.50, 0.87, 2.4] }
  - { type: segment, from: [3.00, 0.00, 2.4], to: [3.50, 0.87, 2.4] }
  - { type: segment, from: [0.50, 0.87, 2.4], to: [1.50, 0.87, 2.4] }
  - { type: segment, from: [0.50, 0.87, 2.4], to: [0.00, 1.73, 2.4] }
  - { type: segment, from: [1.50, 0.87, 2.4], to: [2.00, 1.73, 2.4] }
  - { type: segment, from: [3.50, 0.87, 2.4], to: [3.00, 1.73, 2.4] }
  - { type: segment, from: [0.00, 1.73, 2.4], to: [0.50, 2.60, 2.4] }
  - { type: segment, from: [2.00, 1.73, 2.4], to: [3.00, 1.73, 2.4] }
  - { type: segment, from: [2.00, 1.73, 2.4], to: [1.50, 2.60, 2.4] }
  - { type: segment, from: [3.00, 1.73, 2.4], to: [3.50, 2.60, 2.4] }
  - { type: segment, from: [0.50, 2.60, 2.4], to: [1.50, 2.60, 2.4] }
  - { type: segment, from: [0.50, 2.60, 2.4], to: [0.00, 3.46, 2.4] }
  - { type: segment, from: [1.50, 2.60, 2.4], to: [2.00, 3.46, 2.4] }
  - { type: segment, from: [3.50, 2.60, 2.4], to: [3.00, 3.46, 2.4] }
  - { type: segment, from: [0.00, 3.46, 2.4], to: [0.50, 4.33, 2.4] }
  - { type: segment, from: [2.00, 3.46, 2.4], to: [3.00, 3.46, 2.4] }
  - { type: segment, from: [2.00, 3.46, 2.4], to: [1.50, 4.33, 2.4] }
  - { type: segment, from: [0.50, 4.33, 2.4], to: [1.50, 4.33, 2.4] }
  - { type: point, at: [2.00, 0.00, 2.4] }
  - { type: point, at: [1.50, 0.87, 2.4] }
  - { type: point, at: [0.50, 0.87, 2.4] }
  - { type: point, at: [0.00, 0.00, 2.4] }
  - { type: point, at: [0.50, -0.87, 2.4] }
  - { type: point, at: [1.50, -0.87, 2.4] }
  - { type: point, at: [2.00, 1.73, 2.4] }
  - { type: point, at: [1.50, 2.60, 2.4] }
  - { type: point, at: [0.50, 2.60, 2.4] }
  - { type: point, at: [0.00, 1.73, 2.4] }
  - { type: point, at: [2.00, 3.46, 2.4] }
  - { type: point, at: [1.50, 4.33, 2.4] }
  - { type: point, at: [0.50, 4.33, 2.4] }
  - { type: point, at: [0.00, 3.46, 2.4] }
  - { type: point, at: [3.50, 0.87, 2.4] }
  - { type: point, at: [3.00, 1.73, 2.4] }
  - { type: point, at: [3.00, 0.00, 2.4] }
  - { type: point, at: [3.50, 2.60, 2.4] }
  - { type: point, at: [3.00, 3.46, 2.4] }
```

This leaves one valence electron for each atom. These electrons are delocalized, and can move along the layer.

- **Graphite conducts electricity**, because its delocalized electrons are free to move.
- **Graphite is soft and slippery.** There are only weak forces between the layers, so the layers slide over each other easily.
- **Graphite has a very high melting point.** To melt it, the strong covalent bonds inside the layers must be broken.

**Fullerenes.** A **fullerene** is made of carbon atoms joined in rings that close up into a hollow shape. In buckminsterfullerene, $\ce{C60}$, 60 atoms make a ball. In a carbon nanotube, a layer like those in graphite is rolled into a tube.

$\ce{C60}$ is a molecule, so it isn't a network. The covalent bonds inside each ball are strong, but the forces between balls are weak. So solid $\ce{C60}$ is soft, and turns into a gas at a much lower temperature than diamond or graphite. Each atom is bonded to three others, but the remaining electrons can't move easily from one ball to the next, so the solid is a poor conductor.

A nanotube can be millions of atoms long. It is very strong along its length because of its covalent bonds, and its delocalized electrons can move along it.

| | Diamond | Graphite | $\ce{C60}$ |
|---|---|---|---|
| Bonds from each atom go to | 4 atoms | 3 atoms | 3 atoms |
| Structure | 3D network | layers | molecules |
| Hardness | very hard | soft | soft |
| Conducts electricity | no | yes | poorly |

## Method

To explain a property of a covalent network or an allotrope:

1. Say what each atom is bonded to, and whether the pattern is a 3D network, layers or molecules.
2. For melting, say which attractions have to be overcome: covalent bonds in a network, or weak forces between molecules.
3. For hardness, look for weak forces that let one part slide past another.
4. For conductivity, count the valence electrons used in bonds. Any that are left over may be delocalized.

## Worked examples

### Example 1
Explain why diamond doesn't conduct electricity.

1. Each carbon atom has 4 valence electrons.
2. Each atom forms covalent bonds with 4 others, so all of its valence electrons are held in bonds.
3. There are no delocalized electrons or ions that are free to move, so diamond doesn't conduct.

### Example 2
Explain why silicon carbide is used on sandpaper.

1. Silicon carbide is a covalent network. Each atom is joined to four others by strong covalent bonds.
2. The bonds hold every atom firmly in place, in three dimensions.
3. A lot of force is needed to move the atoms, so silicon carbide is very hard, and it can scratch softer materials.

### Example 3
Pencil "lead" is graphite mixed with clay. Explain why it leaves a mark on paper.

1. In graphite, carbon atoms are joined in layers by strong covalent bonds.
2. The forces between the layers are weak.
3. When the pencil rubs on the paper, layers slide off the graphite and stay on the paper. The covalent bonds inside the layers don't break.

## Watch out
- Silicon dioxide has a formula like that of carbon dioxide, but it isn't made of $\ce{SiO2}$ molecules.
- Graphite is soft because of the weak forces *between* its layers. The covalent bonds *inside* them are strong.
- There are no intermolecular forces in diamond, because there are no molecules.
