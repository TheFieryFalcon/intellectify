---
skill: chem.organic.naming-organic
status: draft
terms:
  - term: parent chain
    definition: The chain of carbon atoms that gives an organic compound the main part of its name. It must contain the carbon atom of the functional group.
---
## Key ideas

**A name in three parts.** The name of an organic compound follows the same plan as the name of a [hydrocarbon](/chemistry/learn/chem.materials.naming-hydrocarbons).

$$\text{3-methyl} + \text{butan} + \text{-2-ol}$$

- the **branches**, with their numbers
- the **stem**, which gives the number of carbon atoms in the **parent chain** (meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-)
- the **ending**, which gives the [functional group](/chemistry/learn/chem.organic.functional-groups).

The parent chain is the longest chain that *contains the carbon atom of the functional group*. Sometimes there is a longer chain in the molecule that doesn't contain it. Ignore that one.

**The endings.**

| Class | Ending | Example | Name |
|---|---|---|---|
| alkene | -ene | $\ce{CH2=CHCH3}$ | propene |
| alcohol | -ol | $\ce{CH3CH2CH2OH}$ | propan-1-ol |
| aldehyde | -al | $\ce{CH3CH2CHO}$ | propanal |
| ketone | -one | $\ce{CH3COCH3}$ | propanone |
| carboxylic acid | -oic acid | $\ce{CH3CH2COOH}$ | propanoic acid |
| amine | -amine | $\ce{CH3CH2CH2NH2}$ | propan-1-amine |
| amide | -amide | $\ce{CH3CH2CONH2}$ | propanamide |

The carbon atom in $\ce{-CHO}$, $\ce{-COOH}$ and $\ce{-CONH2}$ belongs to the parent chain, so count it. $\ce{CH3COOH}$ has 2 carbon atoms in its chain and is ethanoic acid.

**Which groups need a number.**

- $\ce{C=C}$, $\ce{-OH}$, $\ce{-NH2}$ and the $\ce{C=O}$ of a ketone can be at different places along the chain. A number shows where: butan-1-ol or butan-2-ol.
- $\ce{-CHO}$, $\ce{-COOH}$ and $\ce{-CONH2}$ can only be at the end of a chain. Their carbon atom is always atom 1, so it gets no number in the name.

Leave a number out if there is only one possibility, as in ethanol or propanone.

**The functional group comes first.** Number the parent chain from the end that gives the *functional group* the smaller number. The branches take whatever numbers follow from that.

```diagram
view: [-1.5, 4.5, -3.5, 2.5]
width: 252
alt: A full structural formula. Four carbon atoms are joined in a row and numbered 4, 3, 2, 1 from left to right. An O H group is on atom 2 and a methyl group is on atom 3.
draw:
  - { type: segment, from: [0.27, 0], to: [0.73, 0] }
  - { type: segment, from: [1.27, 0], to: [1.73, 0] }
  - { type: segment, from: [2.27, 0], to: [2.73, 0] }
  - { type: segment, from: [-0.27, 0], to: [-0.73, 0] }
  - { type: segment, from: [3.27, 0], to: [3.73, 0] }
  - { type: segment, from: [0, 0.27], to: [0, 0.73] }
  - { type: segment, from: [0, -0.27], to: [0, -0.73] }
  - { type: segment, from: [1, 0.27], to: [1, 0.73] }
  - { type: segment, from: [1, -0.27], to: [1, -1.73] }
  - { type: segment, from: [2, 0.27], to: [2, 0.73], color: accent }
  - { type: segment, from: [2, 1.27], to: [2, 1.73], color: accent }
  - { type: segment, from: [2, -0.27], to: [2, -0.73] }
  - { type: segment, from: [3, 0.27], to: [3, 0.73] }
  - { type: segment, from: [3, -0.27], to: [3, -0.73] }
  - { type: segment, from: [0.73, -2], to: [0.27, -2] }
  - { type: segment, from: [1.27, -2], to: [1.73, -2] }
  - { type: segment, from: [1, -2.27], to: [1, -2.73] }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [1, 0], text: '\mathrm{C}' }
  - { type: text, at: [2, 0], text: '\mathrm{C}' }
  - { type: text, at: [3, 0], text: '\mathrm{C}' }
  - { type: text, at: [1, -2], text: '\mathrm{C}' }
  - { type: text, at: [2, 1], text: '\mathrm{O}' }
  - { type: text, at: [2, 2], text: '\mathrm{H}' }
  - { type: text, at: [-1, 0], text: '\mathrm{H}' }
  - { type: text, at: [4, 0], text: '\mathrm{H}' }
  - { type: text, at: [0, 1], text: '\mathrm{H}' }
  - { type: text, at: [0, -1], text: '\mathrm{H}' }
  - { type: text, at: [1, 1], text: '\mathrm{H}' }
  - { type: text, at: [2, -1], text: '\mathrm{H}' }
  - { type: text, at: [3, 1], text: '\mathrm{H}' }
  - { type: text, at: [3, -1], text: '\mathrm{H}' }
  - { type: text, at: [0, -2], text: '\mathrm{H}' }
  - { type: text, at: [2, -2], text: '\mathrm{H}' }
  - { type: text, at: [1, -3], text: '\mathrm{H}' }
  - { type: text, at: [0.35, 0.35], text: '4' }
  - { type: text, at: [1.35, 0.35], text: '3' }
  - { type: text, at: [2.35, 0.35], text: '2' }
  - { type: text, at: [3.35, 0.35], text: '1' }
```

This molecule is 3-methylbutan-2-ol. From the left, the $\ce{-OH}$ would be on atom 3. From the right, it is on atom 2, which is smaller.

**Esters have two-word names.** An ester is made from two parts, and each part gives one word.

$$\ce{CH3CH2COO}\text{–}\ce{CH3} \qquad \text{methyl propanoate}$$

- The **first word** is the [alkyl group](/chemistry/learn/chem.materials.naming-hydrocarbons) bonded to the oxygen atom with single bonds: here methyl.
- The **second word** comes from the part with the $\ce{C=O}$ group. Count its carbon atoms, the one in $\ce{C=O}$ included, and use the ending *-oate*: here propanoate.

In a condensed formula, the part with the $\ce{C=O}$ is usually written first, so the order is the opposite of the name.

**Spelling.** Put a hyphen between a number and a word, and a comma between two numbers. The *e* of the hydrocarbon is dropped before a vowel: propan-1-ol, butanal.

## Method

To name a compound:

1. Find the functional group, and with it the ending.
2. Find the longest chain that contains the carbon atom of the group. This gives the stem.
3. Number the chain from the end nearer the functional group.
4. Name the branches in alphabetical order, each with its number.

For an ester, find the $\ce{C=O}$ group first. Name the alkyl group on the other side of the $\ce{-O}\text{–}$, and then the part with the $\ce{C=O}$.

To draw a compound from its name, start at the end of the name. Draw the chain, add the functional group and the branches, and then fill up with hydrogen atoms until each carbon atom has 4 bonds.

## Worked examples

### Example 1
Name $\ce{CH3CH2CH2CH(OH)CH3}$.

1. The $\ce{-OH}$ group is an alcohol, so the name ends in *-ol*.
2. The chain has 5 carbon atoms: *pentan-*.
3. From the right, the group is on atom 2. From the left, it is on atom 4. Use the smaller number.
4. The name is pentan-2-ol.

### Example 2
Name $\ce{CH3CH(CH3)CH2COOH}$.

1. The $\ce{-COOH}$ group gives the ending *-oic acid*.
2. The longest chain that contains its carbon atom has 4 carbon atoms: *butanoic acid*.
3. The carbon atom of $\ce{-COOH}$ is atom 1. The methyl group is on atom 3.
4. The name is 3-methylbutanoic acid.

### Example 3
Write the condensed structural formula of propyl ethanoate.

1. *Ethanoate* is the part with the $\ce{C=O}$. It has 2 carbon atoms: $\ce{CH3COO}\text{–}$.
2. *Propyl* is the group on the oxygen atom: $\ce{-CH2CH2CH3}$.
3. The formula is $\ce{CH3COOCH2CH2CH3}$.

## Watch out
- Count the carbon atom of $\ce{-CHO}$, $\ce{-COOH}$ and $\ce{-CONH2}$ as part of the chain.
- In an ester's name, the alkyl group on the oxygen atom comes first.
- The functional group gets the smaller number, not the branch.
