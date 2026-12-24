---
skill: chem.materials.naming-hydrocarbons
status: draft
terms:
  - term: hydrocarbon
    definition: A compound of carbon and hydrogen only.
  - term: alkane
    definition: A hydrocarbon with only single bonds between its carbon atoms, which form a chain, with or without branches, and not a ring.
  - term: alkene
    definition: A hydrocarbon with a double bond between two of its carbon atoms.
  - term: full structural formula
    definition: A diagram of a molecule that shows every atom and every bond.
  - term: condensed structural formula
    definition: A formula that lists the carbon atoms in order, each with the atoms joined to it, such as CH₃CH₂CH₃.
  - term: main chain
    definition: The longest unbranched chain of carbon atoms in a molecule. In an alkene, it must contain the double bond.
  - term: alkyl group
    definition: A branch made of carbon and hydrogen with only single bonds, such as methyl, CH₃.
---
## Key ideas

**Hydrocarbons.** A **hydrocarbon** is a compound of carbon and hydrogen only. Each carbon atom forms [4 covalent bonds](/chemistry/learn/chem.materials.covalent-molecular) and each hydrogen atom forms 1. Carbon atoms can join in long chains, so there are a great many hydrocarbons, and they need a system of names.

- An **alkane** has only single bonds between its carbon atoms, which form a chain, with or without branches.
- An **alkene** has one double bond between two of its carbon atoms.

**Three ways to write a molecule.** The molecular formula of propane is $\ce{C3H8}$. It doesn't show how the atoms are joined.

A **full structural formula** shows every atom and every bond.

```diagram
view: [-1.5, 3.5, -1.5, 1.5]
width: 210
alt: The full structural formula of propane. Three carbon atoms are joined in a row. The end carbon atoms each have three hydrogen atoms, and the middle one has two.
draw:
  - { type: segment, from: [0.27, 0.00], to: [0.73, 0.00] }
  - { type: segment, from: [1.27, 0.00], to: [1.73, 0.00] }
  - { type: segment, from: [0.00, 0.27], to: [0.00, 0.73] }
  - { type: segment, from: [0.00, -0.27], to: [0.00, -0.73] }
  - { type: segment, from: [-0.27, 0.00], to: [-0.73, 0.00] }
  - { type: segment, from: [1.00, 0.27], to: [1.00, 0.73] }
  - { type: segment, from: [1.00, -0.27], to: [1.00, -0.73] }
  - { type: segment, from: [2.00, 0.27], to: [2.00, 0.73] }
  - { type: segment, from: [2.00, -0.27], to: [2.00, -0.73] }
  - { type: segment, from: [2.27, 0.00], to: [2.73, 0.00] }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [1, 0], text: '\mathrm{C}' }
  - { type: text, at: [2, 0], text: '\mathrm{C}' }
  - { type: text, at: [0, 1], text: '\mathrm{H}' }
  - { type: text, at: [0, -1], text: '\mathrm{H}' }
  - { type: text, at: [-1, 0], text: '\mathrm{H}' }
  - { type: text, at: [1, 1], text: '\mathrm{H}' }
  - { type: text, at: [1, -1], text: '\mathrm{H}' }
  - { type: text, at: [2, 1], text: '\mathrm{H}' }
  - { type: text, at: [2, -1], text: '\mathrm{H}' }
  - { type: text, at: [3, 0], text: '\mathrm{H}' }
```

A **condensed structural formula** lists the carbon atoms in order, each followed by the atoms joined to it: $\ce{CH3CH2CH3}$. A branch goes in brackets after the carbon atom that carries it. A double bond is usually shown: $\ce{CH2=CHCH3}$.

**The first part of a name.** It gives the number of carbon atoms in the chain.

| Carbon atoms | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Stem | meth- | eth- | prop- | but- | pent- | hex- | hept- | oct- |

The ending gives the type: *-ane* for an alkane and *-ene* for an alkene. So $\ce{CH4}$ is methane, $\ce{C5H12}$ is pentane and $\ce{CH2=CH2}$ is ethene.

**General formulas.** In a chain of $n$ carbon atoms with single bonds, each carbon atom has 2 hydrogen atoms, and each end has 1 more. So an alkane is $\ce{C_nH_{2n+2} }$. In an alkene, two carbon atoms use one more bond for each other, so there are 2 fewer hydrogen atoms: $\ce{C_nH_{2n} }$. Branches don't change these formulas.

**Branches.** The **main chain** is the longest continuous chain of carbon atoms. A smaller group joined to it is an **alkyl group**. Its name has the ending *-yl*: $\ce{-CH3}$ is methyl and $\ce{-CH2CH3}$ is ethyl.

A number shows which carbon atom carries the branch. Number the main chain from the end that gives the smaller number. $\ce{CH3CH(CH3)CH2CH3}$ has four carbon atoms in its main chain and a methyl group on the second, so it is 2-methylbutane.

If the same group appears twice, use *di-*, and three times *tri-*, with a number for each: 2,2-dimethylpropane. If there are different groups, list them in alphabetical order: 3-ethyl-2-methylpentane.

**The double bond.** In an alkene with four or more carbon atoms, a number shows where the double bond starts.

```diagram
view: [-0.5, 4.5, -1.5, 1.5]
width: 210
alt: The full structural formula of but-1-ene. Four carbon atoms are joined in a row, with a double bond between the first two.
draw:
  - { type: segment, from: [0.27, -0.07], to: [0.73, -0.07] }
  - { type: segment, from: [0.27, 0.07], to: [0.73, 0.07] }
  - { type: segment, from: [1.27, 0.00], to: [1.73, 0.00] }
  - { type: segment, from: [2.27, 0.00], to: [2.73, 0.00] }
  - { type: segment, from: [0.00, 0.27], to: [0.00, 0.73] }
  - { type: segment, from: [0.00, -0.27], to: [0.00, -0.73] }
  - { type: segment, from: [1.00, 0.27], to: [1.00, 0.73] }
  - { type: segment, from: [2.00, 0.27], to: [2.00, 0.73] }
  - { type: segment, from: [2.00, -0.27], to: [2.00, -0.73] }
  - { type: segment, from: [3.00, 0.27], to: [3.00, 0.73] }
  - { type: segment, from: [3.00, -0.27], to: [3.00, -0.73] }
  - { type: segment, from: [3.27, 0.00], to: [3.73, 0.00] }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [1, 0], text: '\mathrm{C}' }
  - { type: text, at: [2, 0], text: '\mathrm{C}' }
  - { type: text, at: [3, 0], text: '\mathrm{C}' }
  - { type: text, at: [0, 1], text: '\mathrm{H}' }
  - { type: text, at: [0, -1], text: '\mathrm{H}' }
  - { type: text, at: [1, 1], text: '\mathrm{H}' }
  - { type: text, at: [2, 1], text: '\mathrm{H}' }
  - { type: text, at: [2, -1], text: '\mathrm{H}' }
  - { type: text, at: [3, 1], text: '\mathrm{H}' }
  - { type: text, at: [3, -1], text: '\mathrm{H}' }
  - { type: text, at: [4, 0], text: '\mathrm{H}' }
```

This molecule is but-1-ene, because the double bond is between carbon atoms 1 and 2. If it is in the middle, the molecule is but-2-ene, $\ce{CH3CH=CHCH3}$.

The main chain of an alkene must contain both carbon atoms of the double bond, and it is numbered to give the double bond the smaller number. This comes before the numbers of the branches. $\ce{CH2=CHCH(CH3)CH3}$ is 3-methylbut-1-ene.

**One formula, several compounds.** $\ce{C4H10}$ could be butane, $\ce{CH3CH2CH2CH3}$, or 2-methylpropane, $\ce{CH3CH(CH3)CH3}$. The atoms are joined in different ways, so these are different compounds with different boiling points. That is why a molecular formula isn't enough.

## Method

To name a hydrocarbon:

1. Look for a double bond, to decide between *-ane* and *-ene*.
2. Find the longest chain of carbon atoms (containing the double bond, if there is one). It may turn a corner in the drawing.
3. Number it from the end nearer the double bond, or nearer the first branch if there isn't one.
4. Name each branch with its number, then add the stem and the ending. Put commas between numbers, and hyphens between numbers and words.

To write a structure from a name, draw the main chain first, then the double bond and the branches. Then add hydrogen atoms until every carbon atom has 4 bonds.

## Worked examples

### Example 1
Write the condensed structural formula and the molecular formula of hexane.

1. *Hex-* means 6 carbon atoms, and *-ane* means single bonds only.
2. The two ends are $\ce{CH3}$, and the four in between are $\ce{CH2}$: $\ce{CH3CH2CH2CH2CH2CH3}$.
3. The molecular formula is $\ce{C6H14}$, which fits $2n + 2 = 14$.

### Example 2
Name $\ce{CH3CH2CH2CH(CH3)CH3}$.

1. There are only single bonds, so it is an alkane.
2. The longest chain has 5 carbon atoms, so it is a pentane. The branch is a methyl group.
3. From the left, the branch is on carbon atom 4. From the right, it is on carbon atom 2. Use the smaller number.
4. The name is 2-methylpentane.

### Example 3
Write the condensed structural formula of 4-methylpent-2-ene.

1. The main chain has 5 carbon atoms, with a double bond between atoms 2 and 3.
2. There is a methyl group on atom 4.
3. Add hydrogen atoms so that each carbon atom has 4 bonds. Atoms 2, 3 and 4 have one each.
4. The formula is $\ce{CH3CH=CHCH(CH3)CH3}$.

## Watch out
- The longest chain isn't always the one drawn in a straight line.
- There is no 1-methyl branch. A methyl group on the end of a chain only makes the chain longer.
- A carbon atom never has 5 bonds. Count them when you finish a structure.
