---
skill: chem.organic.proteins
status: draft
terms:
  - term: polypeptide
    definition: A long chain of amino acids joined by peptide bonds.
  - term: protein
    definition: A substance whose molecules consist of one or more polypeptide chains folded into a particular shape.
  - term: primary structure
    definition: The order of the amino acids in a polypeptide chain.
  - term: secondary structure
    definition: The regular shape of parts of a polypeptide chain, an α-helix or a β-pleated sheet, held by hydrogen bonds between C=O and N–H groups of the chain itself.
  - term: α-helix
    definition: A part of a polypeptide chain that is coiled like a spring.
  - term: β-pleated sheet
    definition: Parts of a polypeptide chain that lie side by side and form a folded sheet.
  - term: tertiary structure
    definition: The overall three-dimensional shape of a polypeptide chain, held by interactions between its side chains.
  - term: disulfide bridge
    definition: The covalent bond –S–S– that joins the side chains of two cysteine units.
---
## Key ideas

**A chain that folds.** [Amino acids](/chemistry/learn/chem.organic.amino-acids) join by [condensation reactions](/chemistry/learn/chem.organic.condensation-polymers) into a long chain, a **polypeptide**. A **protein** is one such chain, or several, folded into a particular shape. The shape decides what the protein can do. An [enzyme](/chemistry/learn/chem.rates.catalysts), for example, works only if its active site has the right shape.

The structure is described at three levels.

**Primary structure: the order.** This is the order of the amino acids along the chain, such as glycine–serine–alanine–…, held by *covalent* peptide bonds. The main chain is the same everywhere:

$$\text{–}\ce{NH-CH(R)-CO-NH-CH(R)-CO-NH-CH(R)-CO}\text{–}$$

Only the side chains R are different, so the order of the amino acids is the order of the side chains. With 20 common amino acids there are 20 choices for every position, so the number of possible proteins is enormous.

**Secondary structure: coils and sheets.** Every unit has a $\ce{C=O}$ group and an $\ce{N-H}$ group in the *main chain*. The hydrogen atom of an $\ce{N-H}$ is attracted to a lone pair on the oxygen atom of a $\ce{C=O}$ in another unit, a [hydrogen bond](/chemistry/learn/chem.gases.intermolecular-forces). Many of these together hold parts of the chain in a regular shape:

- an **α-helix**: the chain is coiled like a spring. Each $\ce{N-H}$ forms a hydrogen bond with the $\ce{C=O}$ four units along the chain, so the hydrogen bonds run along the coil. The side chains point outward.
- a **β-pleated sheet**: parts of the chain lie side by side, almost fully stretched, with hydrogen bonds between neighbors. The sheet has folds like a paper fan.

```diagram
view: [-0.6, 7.6, -1.6, 2.1]
width: 440
alt: On the left, a polypeptide chain coiled into an alpha helix, with dashed hydrogen bonds between the turns. On the right, two zigzag parts of a chain side by side, joined by dashed hydrogen bonds, as in a beta pleated sheet.
draw:
  - { type: parametric, x: '0.38*t + 0.32*cos(2*pi*t)', y: '0.75*sin(2*pi*t) + 0.3', t: [0, 6], color: accent }
  - { type: segment, from: [0.38, 1.05], to: [0.76, 1.05], dashed: true }
  - { type: segment, from: [0.76, -0.45], to: [1.14, -0.45], dashed: true }
  - { type: segment, from: [1.14, 1.05], to: [1.52, 1.05], dashed: true }
  - { type: segment, from: [1.52, -0.45], to: [1.9, -0.45], dashed: true }
  - { type: text, at: [1.2, -1.2], text: '\alpha\text{-helix}' }
  - { type: segment, from: [4, 1], to: [4.5, 1.35], color: accent }
  - { type: segment, from: [4.5, 1.35], to: [5, 1], color: accent }
  - { type: segment, from: [5, 1], to: [5.5, 1.35], color: accent }
  - { type: segment, from: [5.5, 1.35], to: [6, 1], color: accent }
  - { type: segment, from: [6, 1], to: [6.5, 1.35], color: accent }
  - { type: segment, from: [6.5, 1.35], to: [7, 1], color: accent }
  - { type: segment, from: [4, -0.25], to: [4.5, 0.1], color: accent }
  - { type: segment, from: [4.5, 0.1], to: [5, -0.25], color: accent }
  - { type: segment, from: [5, -0.25], to: [5.5, 0.1], color: accent }
  - { type: segment, from: [5.5, 0.1], to: [6, -0.25], color: accent }
  - { type: segment, from: [6, -0.25], to: [6.5, 0.1], color: accent }
  - { type: segment, from: [6.5, 0.1], to: [7, -0.25], color: accent }
  - { type: segment, from: [4.5, 1.2], to: [4.5, 0.25], dashed: true }
  - { type: segment, from: [5.5, 1.2], to: [5.5, 0.25], dashed: true }
  - { type: segment, from: [6.5, 1.2], to: [6.5, 0.25], dashed: true }
  - { type: text, at: [5.5, -1.2], text: '\beta\text{-pleated sheet}' }
```

The dashed lines are hydrogen bonds. Side chains take no part in them.

**Tertiary structure: the whole shape.** The coils, the sheets and the parts between them fold together into one three-dimensional shape. It is held by interactions between the *side chains*, which may be far apart along the chain but close together after folding:

| Interaction | Between | Example of side chains |
|---|---|---|
| dispersion forces | non-polar side chains | $\ce{-CH3}$ and $\ce{-CH(CH3)2}$ |
| dipole-dipole forces, hydrogen bonds | polar side chains with $\ce{O-H}$, $\ce{N-H}$ or $\ce{C=O}$ | $\ce{-CH2OH}$ and $\ce{-CH2CONH2}$ |
| ionic interactions | side chains with opposite charges | $\ce{-CH2COO-}$ and $\ce{-(CH2)4NH3+}$ |
| **disulfide bridge** | two cysteine side chains | $\ce{-CH2-S-S-CH2}\text{–}$ |

The disulfide bridge is a *covalent* bond, so it is the strongest of these. It forms when two $\ce{-SH}$ groups are oxidized and lose their hydrogen atoms.

**Inside and outside.** In water, most proteins fold so that non-polar side chains are on the inside, away from the water. Charged and polar side chains are on the outside, where they are attracted to water molecules. This is why such proteins dissolve.

**Losing the shape.** The interactions that hold the secondary and tertiary structures are much weaker than covalent bonds. So a protein is easily [denatured](/chemistry/learn/chem.rates.catalysts):

- *Heat* makes the parts of the chain move more strongly, and overcomes hydrogen bonds and dispersion forces.
- *Acid or base* adds protons to $\ce{-COO-}$ groups or removes them from $\ce{-NH3+}$ groups, so ionic interactions disappear.

The chain unfolds and the protein no longer works. The primary structure stays the same, because the peptide bonds don't break. They break only when the protein is heated with strong acid or base for hours, or with the help of enzymes.

## Method

To find the interaction between two side chains at pH 7:

1. Do both have an $\ce{-SH}$ group? They can form a disulfide bridge.
2. Does one have a $\ce{-COOH}$ group (now $\ce{-COO-}$) and the other an $\ce{-NH2}$ group (now $\ce{-NH3+}$)? They attract each other as ions.
3. Do both have groups with $\ce{O-H}$, $\ce{N-H}$ or $\ce{C=O}$? They form hydrogen bonds.
4. Are they hydrocarbon groups? There are only dispersion forces.

## Worked examples

### Example 1
State which level of structure is described: "Units 12 to 24 of the chain form a coil that is held by hydrogen bonds between $\ce{C=O}$ and $\ce{N-H}$ groups of the main chain."

1. A regular shape of a part of the chain, held by hydrogen bonds of the main chain, is the secondary structure.
2. The coil is an α-helix.

### Example 2
Name the strongest interaction between the side chains $\ce{-CH2CH2COOH}$ and $\ce{-(CH2)4NH2}$ in a protein at pH 7.

1. At pH 7, the $\ce{-COOH}$ group has donated a proton and is $\ce{-COO-}$.
2. The $\ce{-NH2}$ group has accepted one and is $\ce{-NH3+}$.
3. The charges are opposite, so there is an ionic interaction.

### Example 3
Explain why an egg white becomes solid when it is boiled, although no peptide bonds break.

1. Egg white is a solution of folded protein molecules, with polar side chains on the outside.
2. Heating overcomes the hydrogen bonds and dispersion forces that hold their shape, and the chains unfold.
3. Non-polar side chains that were inside are now exposed. Those of different chains attract each other, and the chains become tangled in a solid network.

## Watch out
- Secondary structure: hydrogen bonds between groups of the *main chain*. Tertiary structure: interactions between *side chains*.
- Denaturing changes the shape, not the order of the amino acids.
- A disulfide bridge is a covalent bond. The other interactions aren't.
