---
skill: chem.gases.shapes
status: draft
terms:
  - term: Lewis structure
    definition: A diagram that shows all of the valence electrons in a molecule or polyatomic ion, as bonding pairs and lone pairs.
  - term: bonding pair
    definition: A pair of valence electrons shared between two atoms.
  - term: lone pair
    definition: A pair of valence electrons that belongs to one atom and isn't shared.
  - term: VSEPR theory
    definition: Valence shell electron pair repulsion theory. Groups of electrons around a central atom repel each other, so they are as far apart as possible.
  - term: electron group
    definition: A lone pair, a single bond, a double bond or a triple bond. Each counts as one group around the central atom.
  - term: bond angle
    definition: The angle between two bonds that meet at the same atom.
  - term: trigonal planar
    definition: "The shape in which three atoms surround a central atom in one plane, at 120° to each other."
  - term: tetrahedral
    definition: "The shape in which four atoms surround a central atom in three dimensions, at 109.5° to each other."
  - term: pyramidal
    definition: The shape in which three atoms are on the same side of a central atom, because a lone pair is on the other side.
---
## Key ideas

**Showing every valence electron.** A **Lewis structure** shows all of the valence electrons in a molecule. Water has $1 + 1 + 6 = 8$ of them, in 4 pairs.

```diagram
view: [-1.75, 1.75, -0.75, 0.75]
width: 161
alt: 'Lewis structure of water. Oxygen has a single bond to each of two hydrogen atoms and two lone pairs.'
draw:
  - { type: segment, from: [-0.73, 0.00], to: [-0.27, 0.00] }
  - { type: segment, from: [0.27, 0.00], to: [0.73, 0.00] }
  - { type: text, at: [-1.00, 0.00], text: '\mathrm{H}' }
  - { type: text, at: [0.00, 0.00], text: '\mathrm{O}' }
  - { type: text, at: [1.00, 0.00], text: '\mathrm{H}' }
  - { type: point, at: [0.10, 0.36] }
  - { type: point, at: [-0.10, 0.36] }
  - { type: point, at: [-0.10, -0.36] }
  - { type: point, at: [0.10, -0.36] }
```

Each line is a **bonding pair**, which two atoms share. Each pair of dots is a **lone pair**, which belongs to one atom. The oxygen atom has 2 bonding pairs and 2 lone pairs. That is 8 electrons, a full valence shell. Each hydrogen atom has 2.

**Building a Lewis structure.** Count the electrons first, then place them. For carbon dioxide:

1. Carbon has 4 valence electrons and each oxygen atom has 6, so the total is $4 + 2 \times 6 = 16$, or 8 pairs.
2. Join the atoms with single bonds, O–C–O. This uses 2 pairs and leaves 6.
3. Give the outer atoms lone pairs until they have 8 electrons. Three pairs on each oxygen atom use all 6.
4. Carbon has only 4 electrons. So move one lone pair from each oxygen atom into the bond, which makes two double bonds.

```diagram
view: [-1.75, 1.75, -0.75, 0.75]
width: 161
alt: 'Carbon has a double bond to each oxygen atom. Each oxygen atom has two lone pairs.'
draw:
  - { type: segment, from: [-0.73, -0.08], to: [-0.27, -0.08] }
  - { type: segment, from: [-0.73, 0.08], to: [-0.27, 0.08] }
  - { type: segment, from: [0.27, -0.08], to: [0.73, -0.08] }
  - { type: segment, from: [0.27, 0.08], to: [0.73, 0.08] }
  - { type: text, at: [-1.00, 0.00], text: '\mathrm{O}' }
  - { type: text, at: [0.00, 0.00], text: '\mathrm{C}' }
  - { type: text, at: [1.00, 0.00], text: '\mathrm{O}' }
  - { type: point, at: [-1.18, 0.33] }
  - { type: point, at: [-1.33, 0.18] }
  - { type: point, at: [-1.33, -0.18] }
  - { type: point, at: [-1.18, -0.33] }
  - { type: point, at: [1.33, 0.18] }
  - { type: point, at: [1.18, 0.33] }
  - { type: point, at: [1.18, -0.33] }
  - { type: point, at: [1.33, -0.18] }
```

Now every atom has 8 electrons, and there are still 8 pairs in total.

A few central atoms have fewer than 8. Boron has only 3 valence electrons, so in $\ce{BF3}$ it has 3 bonding pairs and no lone pairs.

**Polyatomic ions.** Add one electron for each negative charge, and remove one for each positive charge. The ammonium ion, $\ce{NH4+}$, has $5 + 4 - 1 = 8$ valence electrons.

**Electron groups repel each other.** A Lewis structure is flat, but most molecules aren't. The shape comes from **VSEPR theory** (valence shell electron pair repulsion). Electrons are negative, so the groups of electrons around the central atom repel each other. They arrange themselves as far apart as possible.

An **electron group** is a lone pair, or one bond of any kind. A double or triple bond counts as *one* group, because all of its electrons are between the same two atoms.

- Two groups are farthest apart in a straight line, at 180°.
- Three groups are farthest apart in a flat triangle, at 120°.
- Four groups are farthest apart in three dimensions, at 109.5°.

**The shape is where the atoms are.** Lone pairs push the bonds into place, but the name of the shape describes only the atoms.

| Electron groups | Lone pairs | Shape | Example |
|---|---|---|---|
| 2 | 0 | linear | $\ce{CO2}$ |
| 3 | 0 | **trigonal planar** | $\ce{BF3}$ |
| 3 | 1 | bent | $\ce{SO2}$ |
| 4 | 0 | **tetrahedral** | $\ce{CH4}$ |
| 4 | 1 | **pyramidal** | $\ce{NH3}$ |
| 4 | 2 | bent | $\ce{H2O}$ |

A bent shape is also called V-shaped.

**Lone pairs push harder.** A lone pair is held by only one nucleus, so it spreads out more than a bonding pair and repels more strongly. It pushes the bonds closer together. This makes the **bond angle**, the angle between two bonds, a little smaller: 109.5° in $\ce{CH4}$, 107° in $\ce{NH3}$ and 104.5° in $\ce{H2O}$.

**Drawing a shape.** A plain line is a bond in the plane of the page. A wedge comes toward you, and a dashed line goes away from you. Methane has four bonds, and ammonia has three bonds and a lone pair.

```diagram
view: [-1.49, 1.35, -1.44, 1.55]
width: 131
alt: 'A carbon atom with four hydrogen atoms: two joined by plain lines, one by a wedge and one by a dashed line.'
draw:
  - { type: segment, from: [0.00, 0.27], to: [0.00, 0.73] }
  - { type: text, at: [0.00, 1.00], text: '\mathrm{H}' }
  - { type: segment, from: [-0.25, -0.09], to: [-0.69, -0.25] }
  - { type: text, at: [-0.94, -0.34], text: '\mathrm{H}' }
  - { type: segment, from: [-0.09, -0.25], to: [-0.23, -0.64], dashed: true }
  - { type: text, at: [-0.32, -0.89], text: '\mathrm{H}' }
  - { type: polygon, points: [[0.21, -0.17], [0.66, -0.43], [0.54, -0.57]], fill: true }
  - { type: text, at: [0.80, -0.67], text: '\mathrm{H}' }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
```

```diagram
view: [-1.46, 1.41, -1.47, 1.05]
width: 132
alt: 'A nitrogen atom with a lone pair above it and three hydrogen atoms below it, joined by a plain line, a dashed line and a wedge.'
draw:
  - { type: segment, from: [-0.24, -0.11], to: [-0.66, -0.31] }
  - { type: text, at: [-0.91, -0.42], text: '\mathrm{H}' }
  - { type: segment, from: [-0.07, -0.26], to: [-0.18, -0.66], dashed: true }
  - { type: text, at: [-0.25, -0.92], text: '\mathrm{H}' }
  - { type: polygon, points: [[0.22, -0.15], [0.69, -0.37], [0.59, -0.52]], fill: true }
  - { type: text, at: [0.86, -0.60], text: '\mathrm{H}' }
  - { type: text, at: [0, 0], text: '\mathrm{N}' }
  - { type: point, at: [0.10, 0.38] }
  - { type: point, at: [-0.10, 0.38] }
```

## Method

To predict and explain a shape:

1. Draw the Lewis structure. Count the electron groups around the central atom.
2. State how many are bonding groups and how many are lone pairs.
3. Say that the groups repel each other and are arranged as far apart as possible.
4. Name the shape that the *atoms* make.

## Worked examples

### Example 1
State the shape of a molecule of phosphorus trifluoride, $\ce{PF3}$.

1. Phosphorus has 5 valence electrons. It shares 3 of them, one with each fluorine atom, so 2 are left as a lone pair.
2. There are 3 bonding pairs and 1 lone pair, which is 4 electron groups.
3. The shape is pyramidal.

### Example 2
State the shape of a molecule of hydrogen cyanide, $\ce{HCN}$.

1. Carbon forms 4 bonds: one to hydrogen and a triple bond to nitrogen, $\ce{H-C#N}$. It has no lone pairs.
2. The triple bond counts as one group, so there are 2 electron groups around the carbon atom.
3. They are farthest apart at 180°, so the molecule is linear.

### Example 3
Explain, using VSEPR theory, why a molecule of oxygen difluoride, $\ce{OF2}$, is bent.

1. The central oxygen atom has 6 valence electrons and shares 2, so it has 2 bonding pairs and 2 lone pairs.
2. These 4 electron groups repel each other. They are as far apart as possible, in a tetrahedral arrangement.
3. Only two of the groups are bonds to atoms. So the three atoms aren't in a straight line, and the shape is bent.
4. The lone pairs repel more strongly than the bonding pairs, so the bond angle is less than 109.5°.

## Watch out
- Don't say that the *atoms* repel each other. The electron groups do.
- The arrangement of the groups isn't always the shape. The four groups in $\ce{H2O}$ are tetrahedral, but the molecule is bent.
- Lone pairs on the outer atoms don't affect the shape. Count only those on the central atom.
