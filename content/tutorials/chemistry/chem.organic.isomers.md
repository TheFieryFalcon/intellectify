---
skill: chem.organic.isomers
status: draft
terms:
  - term: isomers
    definition: Different compounds with the same molecular formula. Their atoms are bonded or arranged in different ways.
  - term: chain isomers
    definition: Isomers whose carbon atoms form different chains, such as an unbranched and a branched one.
  - term: position isomers
    definition: Isomers with the same chain and the same functional group, but with the group in a different position.
  - term: cis-trans isomers
    definition: Isomers whose atoms are bonded in the same order, but whose groups are on the same side (cis) or on opposite sides (trans) of a double bond.
---
## Key ideas

**One formula, different compounds.** **Isomers** are different compounds with the same molecular formula. The [formula](/chemistry/learn/chem.materials.naming-hydrocarbons) $\ce{C4H10}$ fits both butane and 2-methylpropane. They have the same atoms, but the atoms are bonded in a different way. So they have different properties: butane boils at −1 °C and 2-methylpropane at −12 °C.

Two drawings of the *same* molecule aren't isomers. A molecule can be turned around, and its single bonds can rotate. The safest test is the [name](/chemistry/learn/chem.organic.naming-organic): if two structures get the same name, they are the same compound.

**Chain isomers** have different carbon chains. For $\ce{C4H9OH}$ with the $\ce{-OH}$ group on an end atom:

- $\ce{CH3CH2CH2CH2OH}$, butan-1-ol
- $\ce{CH3CH(CH3)CH2OH}$, 2-methylpropan-1-ol

**Position isomers** have the same chain and the same functional group, but the group is in a different place:

- $\ce{CH3CH2CH2CH2OH}$, butan-1-ol
- $\ce{CH3CH2CH(OH)CH3}$, butan-2-ol

**Cis-trans isomers.** Here the atoms are bonded in the *same* order. Only their arrangement in space is different.

Two carbon atoms with a *single* bond can rotate around it freely. With a *double* bond they can't. So groups on the two sides of a $\ce{C=C}$ bond stay where they are. In but-2-ene, the two $\ce{CH3}$ groups can be on the same side of the double bond (**cis**) or on opposite sides (**trans**).

```diagram
view: [-1.7, 7.7, -2, 1.7]
width: 460
alt: Two structures of but-2-ene. In cis-but-2-ene, both methyl groups are above the double bond and both hydrogen atoms are below it. In trans-but-2-ene, one methyl group is above and the other is below.
draw:
  - { type: segment, from: [0.25, 0.07], to: [0.95, 0.07] }
  - { type: segment, from: [0.25, -0.07], to: [0.95, -0.07] }
  - { type: segment, from: [-0.18, 0.2], to: [-0.55, 0.65] }
  - { type: segment, from: [-0.18, -0.2], to: [-0.55, -0.65] }
  - { type: segment, from: [1.38, 0.2], to: [1.75, 0.65] }
  - { type: segment, from: [1.38, -0.2], to: [1.75, -0.65] }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [1.2, 0], text: '\mathrm{C}' }
  - { type: text, at: [-0.8, 0.95], text: '\mathrm{CH_3}' }
  - { type: text, at: [-0.75, -0.9], text: '\mathrm{H}' }
  - { type: text, at: [2, 0.95], text: '\mathrm{CH_3}' }
  - { type: text, at: [1.95, -0.9], text: '\mathrm{H}' }
  - { type: text, at: [0.6, -1.6], text: '\textit{cis}\text{-but-2-ene}' }
  - { type: segment, from: [5.05, 0.07], to: [5.75, 0.07] }
  - { type: segment, from: [5.05, -0.07], to: [5.75, -0.07] }
  - { type: segment, from: [4.62, 0.2], to: [4.25, 0.65] }
  - { type: segment, from: [4.62, -0.2], to: [4.25, -0.65] }
  - { type: segment, from: [6.18, 0.2], to: [6.55, 0.65] }
  - { type: segment, from: [6.18, -0.2], to: [6.55, -0.65] }
  - { type: text, at: [4.8, 0], text: '\mathrm{C}' }
  - { type: text, at: [6, 0], text: '\mathrm{C}' }
  - { type: text, at: [4, 0.95], text: '\mathrm{CH_3}' }
  - { type: text, at: [4.05, -0.9], text: '\mathrm{H}' }
  - { type: text, at: [6.75, 0.95], text: '\mathrm{H}' }
  - { type: text, at: [6.8, -0.9], text: '\mathrm{CH_3}' }
  - { type: text, at: [5.4, -1.6], text: '\textit{trans}\text{-but-2-ene}' }
```

These are two compounds, with different boiling points. You can't change one into the other without breaking a bond.

**When is it possible?** Two things are needed:

1. a $\ce{C=C}$ bond, which can't rotate
2. *two different* groups on **each** of its two carbon atoms.

But-1-ene, $\ce{CH2=CHCH2CH3}$, has no cis-trans isomers. Atom 1 has two hydrogen atoms. If you exchange them, nothing changes.

To name the isomers, look at the two carbon atoms of the double bond, and find the group on each that belongs to the main chain. Same side: *cis*. Opposite sides: *trans*.

**Finding every isomer.** Work in a fixed order, so that you don't miss any:

- first the longest possible chain, then a chain with one carbon atom fewer, and so on
- for each chain, every position of the functional group or the branch
- for each alkene, check for cis and trans.

Then name each structure, and cross out any name that appears twice.

## Method

To compare two structures:

1. Compare the molecular formulas. If they are different, the compounds aren't isomers.
2. Name both. If the names are the same, they are the same compound.
3. If the names differ, compare the carbon chains (chain isomers), then the position of the group (position isomers), then the sides of the double bond (cis-trans isomers).

## Worked examples

### Example 1
How are pentan-2-one and pentan-3-one related?

1. Both have the molecular formula $\ce{C5H10O}$, so they are isomers.
2. Both have an unbranched chain of 5 carbon atoms and a ketone group.
3. The group is on atom 2 in one and on atom 3 in the other. They are position isomers.

### Example 2
Decide whether 2-methylbut-2-ene, $\ce{CH3C(CH3)=CHCH3}$, has cis-trans isomers.

1. There is a $\ce{C=C}$ bond between atoms 2 and 3.
2. Atom 3 has a hydrogen atom and a $\ce{CH3}$ group, which are different.
3. Atom 2 has two $\ce{CH3}$ groups, which are the same. So there are no cis-trans isomers.

### Example 3
Find every alkane with the molecular formula $\ce{C5H12}$.

1. A chain of 5: pentane, $\ce{CH3CH2CH2CH2CH3}$.
2. A chain of 4 with one methyl group: 2-methylbutane, $\ce{CH3CH(CH3)CH2CH3}$. (On atom 3, it is the same compound.)
3. A chain of 3 with two methyl groups, both on the middle atom: 2,2-dimethylpropane, $\ce{CH3C(CH3)2CH3}$.
4. There are 3 isomers.

## Watch out
- A bend in a drawing isn't a branch. Follow the chain from atom to atom.
- A $\ce{C=C}$ bond isn't enough for cis-trans isomers. Check both carbon atoms.
