---
skill: chem.organic.amino-acids
status: draft
terms:
  - term: α-amino acid
    definition: A compound with an amine group and a carboxylic acid group on the same carbon atom.
  - term: side chain
    definition: The group R of an α-amino acid, the part in which one amino acid differs from another.
  - term: zwitterion
    definition: A particle with a positive and a negative charge in different places, and no charge overall.
  - term: peptide bond
    definition: The amide link –CO–NH– between two amino acids.
  - term: dipeptide
    definition: A molecule made of two amino acids joined by a peptide bond.
---
## Key ideas

**Two groups on one carbon atom.** Proteins are built from small molecules called **α-amino acids**. Each has an [amine group](/chemistry/learn/chem.organic.functional-groups) and a carboxylic acid group. The letter α says where: both are bonded to the *same* carbon atom, the one next to the $\ce{-COOH}$ group.

```diagram
view: [-2.6, 2.9, -1.9, 1.9]
width: 260
alt: The general structure of an alpha amino acid. A central carbon atom is bonded to an N H 2 group on the left, a C O O H group on the right, a hydrogen atom above and a group R below.
draw:
  - { type: segment, from: [-0.27, 0], to: [-0.95, 0] }
  - { type: segment, from: [0.27, 0], to: [0.9, 0] }
  - { type: segment, from: [0, 0.27], to: [0, 0.9] }
  - { type: segment, from: [0, -0.27], to: [0, -0.9], color: accent }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [-1.5, 0], text: '\mathrm{H_2N}' }
  - { type: text, at: [1.7, 0], text: '\mathrm{COOH}' }
  - { type: text, at: [0, 1.2], text: '\mathrm{H}' }
  - { type: text, at: [0, -1.2], text: '\mathrm{R}', color: accent }
```

The general formula is $\ce{H2NCH(R)COOH}$. The group R is the **side chain**. It is the only part that is different in different amino acids:

| Amino acid | R | Formula |
|---|---|---|
| glycine | $\ce{-H}$ | $\ce{H2NCH2COOH}$ |
| alanine | $\ce{-CH3}$ | $\ce{H2NCH(CH3)COOH}$ |
| serine | $\ce{-CH2OH}$ | $\ce{H2NCH(CH2OH)COOH}$ |
| cysteine | $\ce{-CH2SH}$ | $\ce{H2NCH(CH2SH)COOH}$ |
| aspartic acid | $\ce{-CH2COOH}$ | $\ce{H2NCH(CH2COOH)COOH}$ |
| lysine | $\ce{-(CH2)4NH2}$ | $\ce{H2NCH((CH2)4NH2)COOH}$ |

**An acid and a base in one molecule.** The $\ce{-COOH}$ group can donate a proton, and the $\ce{-NH2}$ group can [accept one](/chemistry/learn/chem.acids.bronsted-lowry). So the proton moves from one end of the molecule to the other:

$$\ce{H2NCH(R)COOH -> ^+H3NCH(R)COO-}$$

The result is a **zwitterion**. It has a positive charge on the nitrogen atom and a negative charge on the $\ce{-COO-}$ group, but *no charge overall*. Solid amino acids consist of zwitterions, and so does an amino acid in a neutral solution.

This explains their properties. Zwitterions attract each other strongly, like the ions in a salt. So amino acids are solids with high melting points, mostly above 200°C, although their molecules are small. They dissolve well in water, because of [ion-dipole interactions](/chemistry/learn/chem.solutions.solubility), but hardly at all in hexane.

**The effect of pH.** A zwitterion can still react as an acid or as a base.

- In *acidic* solution, there are many $\ce{H3O+}$ ions. The $\ce{-COO-}$ group accepts a proton, and the particle becomes positive.
- In *basic* solution, there are many $\ce{OH-}$ ions. The $\ce{-NH3+}$ group donates a proton, and the particle becomes negative.

| Solution | Main form | Overall charge |
|---|---|---|
| acidic | $\ce{^+H3NCH(R)COOH}$ | $1+$ |
| about neutral | $\ce{^+H3NCH(R)COO-}$ | 0 |
| basic | $\ce{H2NCH(R)COO-}$ | $1-$ |

Because it can react with both, an amino acid in solution works as a [buffer](/chemistry/learn/chem.acids.buffers).

If the side chain has an acid or an amine group of its own, this group gains or loses a proton in the same way, and adds its charge to the total.

**Joining amino acids.** The $\ce{-COOH}$ group of one amino acid reacts with the $\ce{-NH2}$ group of another in a [condensation reaction](/chemistry/learn/chem.organic.condensation-polymers). The $\ce{-COOH}$ loses OH, the $\ce{-NH2}$ loses H, and water forms:

$$\ce{H2NCH2COOH + H2NCH(CH3)COOH -> H2NCH2CONHCH(CH3)COOH + H2O}$$

The new link, $\ce{-CO-NH}\text{–}$, is an amide group. Between amino acids it is called a **peptide bond**, and the product is a **dipeptide**.

**The order matters.** A dipeptide still has an $\ce{-NH2}$ group at one end and a $\ce{-COOH}$ group at the other. In the example, glycine supplied its $\ce{-COOH}$ group. If alanine does this instead, a different dipeptide forms:

$$\ce{H2NCH(CH3)CONHCH2COOH}$$

So two different amino acids can form two dipeptides with each other. By convention, a chain is written with its free $\ce{-NH2}$ group on the left.

**Going back.** Hot acid splits every peptide bond with water. Cut between $\ce{CO}$ and $\ce{NH}$, add OH to the $\ce{CO}$ and H to the $\ce{NH}$.

## Method

To find the form of an amino acid at a given pH:

1. Write the zwitterion.
2. In acidic solution, add $\ce{H+}$ to each $\ce{-COO-}$ group. In basic solution, take $\ce{H+}$ from each $\ce{-NH3+}$ group.
3. Do the same for a $\ce{-COOH}$ or $\ce{-NH2}$ group in the side chain.
4. Add the charges.

## Worked examples

### Example 1
Write the formula of the α-amino acid with the side chain $\ce{-CH2CH(CH3)2}$.

1. The general formula is $\ce{H2NCH(R)COOH}$.
2. Replace R: $\ce{H2NCH(CH2CH(CH3)2)COOH}$.

### Example 2
Write equations for the reactions of the zwitterion of serine with a strong acid and with a strong base.

1. With acid, the $\ce{-COO-}$ group accepts a proton: $\ce{^+H3NCH(CH2OH)COO- + H3O+ -> ^+H3NCH(CH2OH)COOH + H2O}$
2. With base, the $\ce{-NH3+}$ group donates a proton: $\ce{^+H3NCH(CH2OH)COO- + OH- -> H2NCH(CH2OH)COO- + H2O}$
3. The $\ce{-OH}$ group in the side chain is an alcohol, so it doesn't react.

### Example 3
Find the amino acids that form when the dipeptide $\ce{H2NCH(CH2OH)CONHCH(CH3)COOH}$ is heated with acid and water. (Leave out the effect of the acid on their charges.)

1. The peptide bond is $\ce{CO-NH}$, after the first side chain. Cut there.
2. Add OH to the left piece: $\ce{H2NCH(CH2OH)COOH}$, serine.
3. Add H to the right piece: $\ce{H2NCH(CH3)COOH}$, alanine.

## Watch out
- A zwitterion has two charges, but it isn't "charged": they add up to zero.
- In acid, an amino acid is *positive*. In base, it is *negative*.
- An α-amino acid has both groups on the same carbon atom. $\ce{H2NCH2CH2COOH}$ isn't one.
