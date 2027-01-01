---
skill: chem.organic.functional-groups
status: draft
terms:
  - term: organic molecule
    definition: A molecule built on a skeleton of carbon atoms, with hydrogen and often oxygen, nitrogen or other atoms.
  - term: functional group
    definition: An atom, a group of atoms or a bond in an organic molecule that gives it its characteristic reactions.
  - term: carbonyl group
    definition: A carbon atom joined to an oxygen atom by a double bond, C=O.
  - term: alcohol
    definition: A compound with an –OH group on a carbon atom that has only single bonds.
  - term: aldehyde
    definition: A compound with a C=O group at the end of a carbon chain, so that its carbon atom also has a hydrogen atom, –CHO.
  - term: ketone
    definition: A compound with a C=O group whose carbon atom is bonded to two other carbon atoms.
  - term: carboxylic acid
    definition: A compound with a –COOH group.
  - term: ester
    definition: A compound with a –COO– group whose single-bonded oxygen atom is also bonded to another carbon atom.
  - term: amine
    definition: A compound with an –NH₂ group on a carbon atom that has only single bonds.
  - term: amide
    definition: A compound in which a nitrogen atom is bonded to the carbon atom of a C=O group, such as –CONH₂.
  - term: primary alcohol
    definition: An alcohol whose –OH group is on a carbon atom that is bonded to one other carbon atom, or to none.
  - term: secondary alcohol
    definition: An alcohol whose –OH group is on a carbon atom that is bonded to two other carbon atoms.
  - term: tertiary alcohol
    definition: An alcohol whose –OH group is on a carbon atom that is bonded to three other carbon atoms.
---
## Key ideas

**A skeleton and a group.** An **organic molecule** has a skeleton of carbon atoms, mostly with [hydrogen atoms](/chemistry/learn/chem.materials.naming-hydrocarbons) around it. This part is rather unreactive. What makes one organic compound behave differently from another is a **functional group**: a special atom, group of atoms or bond in the molecule.

Compounds with the same functional group belong to the same class, and they react in similar ways, whatever the length of the chain.

**The eight classes.**

| Class | Functional group | Example |
|---|---|---|
| alkene | $\ce{C=C}$ | $\ce{CH2=CH2}$ |
| alcohol | $\ce{-OH}$ | $\ce{CH3CH2OH}$ |
| aldehyde | $\ce{-CHO}$ | $\ce{CH3CHO}$ |
| ketone | $\ce{C-CO-C}$ | $\ce{CH3COCH3}$ |
| carboxylic acid | $\ce{-COOH}$ | $\ce{CH3COOH}$ |
| ester | $\ce{-COO-C}$ | $\ce{CH3COOCH3}$ |
| amine | $\ce{-NH2}$ | $\ce{CH3CH2NH2}$ |
| amide | $\ce{-CONH2}$ | $\ce{CH3CONH2}$ |

**Look at the C=O group first.** Five of these classes have a **carbonyl group**, a carbon atom joined to an oxygen atom by a double bond. This carbon atom has two bonds left. What is bonded there decides the class:

| Bonded to the carbon atom of $\ce{C=O}$ | Class |
|---|---|
| H, and a carbon chain (or another H) | **aldehyde** |
| two carbon atoms | **ketone** |
| $\ce{-OH}$ | **carboxylic acid** |
| $\ce{-O-C}$ | **ester** |
| N | **amide** |

So an aldehyde has its group at the *end* of the chain, and a ketone has it in the middle.

```diagram
view: [-1.6, 8.6, -1.6, 2.6]
width: 460
alt: Two full structural formulas. On the left, ethanal, with a carbon atom that has a double bond to oxygen, a hydrogen atom and a methyl group. On the right, ethanoic acid, in which the same carbon atom has an O H group in place of the hydrogen atom.
draw:
  - { type: segment, from: [0.27, 0], to: [0.73, 0] }
  - { type: segment, from: [-0.27, 0], to: [-0.73, 0] }
  - { type: segment, from: [0, 0.27], to: [0, 0.73] }
  - { type: segment, from: [0, -0.27], to: [0, -0.73] }
  - { type: segment, from: [0.93, 0.27], to: [0.93, 0.73] }
  - { type: segment, from: [1.07, 0.27], to: [1.07, 0.73] }
  - { type: segment, from: [1.27, 0], to: [1.73, 0] }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [1, 0], text: '\mathrm{C}' }
  - { type: text, at: [-1, 0], text: '\mathrm{H}' }
  - { type: text, at: [0, 1], text: '\mathrm{H}' }
  - { type: text, at: [0, -1], text: '\mathrm{H}' }
  - { type: text, at: [1, 1], text: '\mathrm{O}' }
  - { type: text, at: [2, 0], text: '\mathrm{H}' }
  - { type: text, at: [0.5, 2.1], text: '\text{an aldehyde}' }
  - { type: segment, from: [5.27, 0], to: [5.73, 0] }
  - { type: segment, from: [4.73, 0], to: [4.27, 0] }
  - { type: segment, from: [5, 0.27], to: [5, 0.73] }
  - { type: segment, from: [5, -0.27], to: [5, -0.73] }
  - { type: segment, from: [5.93, 0.27], to: [5.93, 0.73] }
  - { type: segment, from: [6.07, 0.27], to: [6.07, 0.73] }
  - { type: segment, from: [6.27, 0], to: [6.73, 0] }
  - { type: segment, from: [7.27, 0], to: [7.73, 0] }
  - { type: text, at: [5, 0], text: '\mathrm{C}' }
  - { type: text, at: [6, 0], text: '\mathrm{C}' }
  - { type: text, at: [4, 0], text: '\mathrm{H}' }
  - { type: text, at: [5, 1], text: '\mathrm{H}' }
  - { type: text, at: [5, -1], text: '\mathrm{H}' }
  - { type: text, at: [6, 1], text: '\mathrm{O}' }
  - { type: text, at: [7, 0], text: '\mathrm{O}' }
  - { type: text, at: [8, 0], text: '\mathrm{H}' }
  - { type: text, at: [6, 2.1], text: '\text{a carboxylic acid}' }
```

**One group, not two.** An acid isn't "a ketone and an alcohol". Atoms that are joined to the same carbon atom affect each other, so $\ce{-COOH}$ behaves as one group with its own reactions. In the same way, the $\ce{-NH2}$ in $\ce{-CONH2}$ doesn't make the molecule an amine.

**Reading condensed formulas.** The short forms hide the double bond, so learn them:

- $\ce{-CHO}$ is $\ce{C=O}$ with an H on the carbon atom. An alcohol is written $\ce{-OH}$ or $\ce{-CH2OH}$, never $\ce{-CHO}$.
- $\ce{-CO}\text{–}$ in the middle of a chain is a ketone.
- $\ce{-COO}\text{–}$ is an ester: the first O is in the $\ce{C=O}$, and the second O links to the next carbon atom.

**Reading an ester.** The two sides of an ester aren't the same. $\ce{CH3COOCH2CH3}$ has the $\ce{C=O}$ on the left side. Written from the other end, the same molecule is $\ce{CH3CH2OOCCH3}$.

**Counting bonds.** In every structural formula, count the bonds of each atom. A double bond counts as two.

| Atom | C | N | O | H |
|---|---|---|---|---|
| Bonds | 4 | 3 | 2 | 1 |

**Three kinds of alcohol.** Find the carbon atom that carries the $\ce{-OH}$ group, and count the *carbon atoms* bonded to it.

| Kind | Carbon atoms bonded to it | Example |
|---|---|---|
| **primary** | 1 (or 0, in methanol) | $\ce{CH3CH2CH2OH}$ |
| **secondary** | 2 | $\ce{CH3CH(OH)CH3}$ |
| **tertiary** | 3 | $\ce{CH3C(CH3)(OH)CH3}$ |

This matters because the three kinds react differently.

**More than one group.** A molecule can have several functional groups. Each keeps most of its own reactions. $\ce{HOCH2CH2COOH}$ is both an alcohol and a carboxylic acid.

## Method

To find the functional groups in a structure:

1. Mark every atom that isn't C or H, and every double bond.
2. For each $\ce{C=O}$, look at the two other atoms bonded to its carbon atom, and use the table.
3. For an $\ce{-OH}$ or $\ce{-NH2}$ group that isn't next to a $\ce{C=O}$, the class is alcohol or amine.
4. For an alcohol, count the carbon atoms bonded to the carbon atom that carries the $\ce{-OH}$.
5. Check that C has 4 bonds, N has 3, O has 2 and H has 1.

## Worked examples

### Example 1
Name the class of $\ce{CH3CH2COCH3}$.

1. There is an O written after a C, with no H between them, in the middle of a chain. This is a $\ce{C=O}$ group.
2. Its carbon atom is bonded to two other carbon atoms, so the compound is a ketone.

### Example 2
Is $\ce{CH3CH2C(CH3)(OH)CH3}$ a primary, secondary or tertiary alcohol?

1. The $\ce{-OH}$ group is on the third carbon atom.
2. This atom is bonded to a $\ce{CH2}$ group and to two $\ce{CH3}$ groups. That makes three carbon atoms.
3. It is a tertiary alcohol.

### Example 3
Find the functional groups in $\ce{H2NCH2CH=CHCOOCH3}$.

1. $\ce{H2N}\text{–}$ is on a $\ce{CH2}$ group, which has only single bonds. This is an amine group.
2. $\ce{CH=CH}$ is a carbon–carbon double bond, an alkene group.
3. $\ce{-COOCH3}$ has a $\ce{C=O}$ whose carbon atom is bonded to an O that leads to another carbon atom. This is an ester group.

## Watch out
- $\ce{-CHO}$ is an aldehyde, not an alcohol.
- Count the carbon atoms around the one that carries $\ce{-OH}$, not the $\ce{-OH}$ groups.
- $\ce{-COOH}$ at the end is an acid, and $\ce{-COOC}$ is an ester.
