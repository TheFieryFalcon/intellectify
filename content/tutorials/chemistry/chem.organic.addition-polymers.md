---
skill: chem.organic.addition-polymers
status: draft
terms:
  - term: polymer
    definition: A substance whose very long molecules are made of many small units joined in a chain.
  - term: monomer
    definition: A small molecule that can join with many others to form a polymer.
  - term: polymerization
    definition: The reaction in which many monomer molecules join to form a polymer.
  - term: repeating unit
    definition: The smallest part of a polymer chain that, repeated again and again, gives the whole chain.
  - term: addition polymer
    definition: A polymer formed when molecules with a C=C bond add to each other, with no other product.
---
## Key ideas

**Small molecules, long chains.** A **polymer** is a substance with very long molecules, made from thousands of small ones. The small molecules are **monomers**, and the reaction that joins them is **polymerization**. Polyethene, the plastic of shopping bags, is made from ethene.

**Alkenes add to each other.** In an [addition reaction](/chemistry/learn/chem.materials.hydrocarbon-reactions), one bond of a $\ce{C=C}$ breaks, and each of the two carbon atoms forms one new bond. With bromine, the new bonds are to bromine atoms. In polymerization, they are to the *next alkene molecule*:

$$\ce{CH2=CH2} + \ce{CH2=CH2} + \ce{CH2=CH2} \;\longrightarrow\; \text{–}\ce{CH2-CH2-CH2-CH2-CH2-CH2}\text{–}$$

This goes on for thousands of molecules. Every double bond becomes a single bond. No atoms are left over, so there is only one product, an **addition polymer**.

**Writing a polymer.** Nobody writes thousands of units. Find the **repeating unit**, the part that is repeated, and put it in brackets with a small $n$:

$$n\,\ce{CH2=CH2} \;\longrightarrow\; [\,\text{–}\ce{CH2-CH2}\text{–}\,]_n$$

The bonds that stick out on both sides show that the chain continues. The value of $n$ is a large number, and it isn't the same for every chain.

**From monomer to polymer.** Only the two carbon atoms of the $\ce{C=C}$ become part of the chain. Everything that is bonded to them becomes a *side group*. So write the monomer with the double bond in the middle and the other groups above or below it.

```diagram
view: [-1.6, 7.4, -1.9, 1.9]
width: 440
alt: On the left, a molecule of propene, with a double bond between two carbon atoms. One of them has two hydrogen atoms, and the other has a hydrogen atom and a methyl group. On the right, the repeating unit of polypropene. The double bond has become a single bond, and a bond sticks out from each carbon atom through the brackets.
draw:
  - { type: segment, from: [0.27, 0.07], to: [0.93, 0.07] }
  - { type: segment, from: [0.27, -0.07], to: [0.93, -0.07] }
  - { type: segment, from: [0, 0.27], to: [0, 0.73] }
  - { type: segment, from: [0, -0.27], to: [0, -0.73] }
  - { type: segment, from: [1.2, 0.27], to: [1.2, 0.73] }
  - { type: segment, from: [1.2, -0.27], to: [1.2, -0.73] }
  - { type: text, at: [0, 0], text: '\mathrm{C}' }
  - { type: text, at: [1.2, 0], text: '\mathrm{C}' }
  - { type: text, at: [0, 1], text: '\mathrm{H}' }
  - { type: text, at: [0, -1], text: '\mathrm{H}' }
  - { type: text, at: [1.2, 1], text: '\mathrm{H}' }
  - { type: text, at: [1.2, -1], text: '\mathrm{CH_3}' }
  - { type: vector, from: [2.2, 0], to: [3.3, 0] }
  - { type: segment, from: [4.87, 0], to: [5.53, 0] }
  - { type: segment, from: [4.33, 0], to: [3.7, 0], color: accent }
  - { type: segment, from: [6.07, 0], to: [6.7, 0], color: accent }
  - { type: segment, from: [4.6, 0.27], to: [4.6, 0.73] }
  - { type: segment, from: [4.6, -0.27], to: [4.6, -0.73] }
  - { type: segment, from: [5.8, 0.27], to: [5.8, 0.73] }
  - { type: segment, from: [5.8, -0.27], to: [5.8, -0.73] }
  - { type: text, at: [4.6, 0], text: '\mathrm{C}' }
  - { type: text, at: [5.8, 0], text: '\mathrm{C}' }
  - { type: text, at: [4.6, 1], text: '\mathrm{H}' }
  - { type: text, at: [4.6, -1], text: '\mathrm{H}' }
  - { type: text, at: [5.8, 1], text: '\mathrm{H}' }
  - { type: text, at: [5.8, -1], text: '\mathrm{CH_3}' }
  - { type: segment, from: [4.15, 1.3], to: [4, 1.3] }
  - { type: segment, from: [4, 1.3], to: [4, -1.3] }
  - { type: segment, from: [4, -1.3], to: [4.15, -1.3] }
  - { type: segment, from: [6.25, 1.3], to: [6.4, 1.3] }
  - { type: segment, from: [6.4, 1.3], to: [6.4, -1.3] }
  - { type: segment, from: [6.4, -1.3], to: [6.25, -1.3] }
  - { type: text, at: [6.65, -1.35], text: 'n' }
```

For propene, the $\ce{CH3}$ group isn't part of the chain. It hangs from every second carbon atom. In condensed form the repeating unit is $\ce{CH2CH(CH3)}$, with a bond on each side.

**From polymer to monomer.** Go backwards. Take *two* neighboring carbon atoms of the chain with their side groups, remove the bonds that stick out, and make the bond between the two atoms double.

**Names.** The name of the polymer is *poly* and the name of the monomer, although the double bond is gone: polyethene, polypropene, poly(chloroethene).

**Polyethene and PTFE.** Replace every hydrogen atom of ethene by fluorine and you get tetrafluoroethene, $\ce{CF2=CF2}$. Its polymer is polytetrafluoroethene, or PTFE:

$$n\,\ce{CF2=CF2} \;\longrightarrow\; [\,\text{–}\ce{CF2-CF2}\text{–}\,]_n$$

| | Polyethene | PTFE |
|---|---|---|
| Structure | carbon chain covered with H atoms | carbon chain covered with F atoms |
| Properties | light, flexible, waterproof, unreactive | very slippery, very unreactive, stays solid up to about 330°C |
| Uses | bags, bottles, pipes, film | non-stick pans, seals, tape for pipe threads |

Both are unreactive because they have only strong single bonds, $\ce{C-C}$ with $\ce{C-H}$ or $\ce{C-F}$, and no double bonds. The $\ce{C-F}$ bond is especially strong. The fluorine atoms also cover the carbon chain completely and hold their electrons tightly, so other substances are hardly attracted to the surface.

## Method

To find the polymer from an alkene:

1. Mark the two carbon atoms of the $\ce{C=C}$, and list the groups on each.
2. Change the double bond to a single bond.
3. Add a bond on the outside of each of the two atoms.
4. Put the unit in brackets, with an $n$.

To find the monomer, reverse the steps. If the chain has side groups, first see how often the pattern repeats.

## Worked examples

### Example 1
Name the polymer that is made from but-1-ene, and state how many carbon atoms of each molecule become part of the main chain.

1. The name is *poly* and the name of the monomer: poly(but-1-ene).
2. Only the 2 carbon atoms of the $\ce{C=C}$ join the chain. The other 2 form an ethyl group at the side.

### Example 2
Write the repeating unit of the polymer made from 1,1-dichloroethene, $\ce{CH2=CCl2}$.

1. One carbon atom of the double bond has two H atoms, and the other has two Cl atoms.
2. Change the double bond to a single bond, and add a bond on each side: $[\,\text{–}\ce{CH2-CCl2}\text{–}\,]_n$

### Example 3
Part of a polymer chain is $\text{–}\ce{CH2-CHF-CH2-CHF-CH2-CHF}\text{–}$. Find the monomer.

1. The pattern $\ce{CH2-CHF}$ repeats after 2 carbon atoms, so this is the repeating unit.
2. Remove the outer bonds and make the bond between the two atoms double: $\ce{CH2=CHF}$.
3. The monomer is fluoroethene.

## Watch out
- There is no $\ce{C=C}$ bond in the chain of polyethene, whatever its name suggests.
- Side groups such as $\ce{CH3}$ never go into the main chain.
- The repeating unit from an alkene with one double bond has exactly 2 carbon atoms in the main chain.
