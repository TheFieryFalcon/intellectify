---
skill: chem.synthesis.plastics
status: draft
terms:
  - term: plastic
    definition: A solid material that consists mainly of a polymer and can be shaped by heat or pressure.
  - term: cross-link
    definition: A covalent bond, or a short chain of atoms, that connects one polymer chain to another.
  - term: thermoplastic
    definition: A plastic that softens when it is heated and hardens again when it cools, because its chains aren't cross-linked.
  - term: thermosetting plastic
    definition: A plastic with many cross-links. It doesn't soften when it is heated, but decomposes at a high temperature.
---
## Key ideas

**What decides the properties?** A **plastic** is a material that consists of [polymer](/chemistry/learn/chem.organic.addition-polymers) chains. Inside each chain are strong covalent bonds. When a plastic is bent, stretched or melted, these usually don't break. What matters is how firmly the chains hold on to *each other*. This depends on

- the kind of force between the chains
- the length of the chains
- how closely they are packed
- whether they are joined by covalent bonds.

**Forces between the chains.** The functional groups in a chain decide which [intermolecular forces](/chemistry/learn/chem.gases.intermolecular-forces) there are:

| Plastic | Type | Strongest force between chains |
|---|---|---|
| polyethene, polypropene | addition | dispersion forces |
| poly(chloroethene), PVC | addition | dipole-dipole forces ($\ce{C-Cl}$) |
| PET, a [polyester](/chemistry/learn/chem.organic.condensation-polymers) | condensation | dipole-dipole forces ($\ce{C=O}$) |
| nylon, a [polyamide](/chemistry/learn/chem.organic.condensation-polymers) | condensation | hydrogen bonds ($\ce{N-H}$ and $\ce{C=O}$) |

Stronger forces make a plastic stronger, stiffer and harder to melt. Nylon melts at about 260°C, and polyethene at about 130°C or below.

The links also matter in another way. Water with an acid or a base can slowly split the ester or amide groups of a condensation polymer. The main chain of an addition polymer consists of carbon atoms only, so it isn't affected.

**Chain length.** Dispersion forces act along the whole chain. A longer chain touches its neighbors at more places, so the forces between two chains add up to more. Long chains are also tangled like spaghetti. So as the chains get longer, a plastic becomes stronger and softens at a higher temperature.

The chains in a plastic don't all have the same length. So it softens over a *range* of temperatures and has no sharp melting point.

**Packing.** The same monomer can give different plastics. Ethene forms two kinds of polyethene:

| | HDPE (high density) | LDPE (low density) |
|---|---|---|
| Chains | almost unbranched | many branches |
| Packing | close | loose, the branches keep the chains apart |
| Dispersion forces | stronger | weaker |
| Properties | stiff, strong, softens at about 130°C | flexible, softens at about 110°C |
| Uses | bottles, pipes, crates | bags, film, squeeze bottles |

**Cross-links.** A **cross-link** is a covalent connection between two chains. It is much stronger than any intermolecular force, so chains that are cross-linked can't slide past each other.

```diagram
view: [-0.5, 12.5, -1.7, 3.2]
width: 480
alt: Two pictures. On the left, three separate wavy polymer chains lie next to each other. On the right, three wavy chains are connected by short straight lines, the cross-links.
draw:
  - { type: function, fn: '2 + 0.25sin(3x)', domain: [0, 5], color: ink }
  - { type: function, fn: '1 + 0.25sin(3x + 1)', domain: [0, 5], color: ink }
  - { type: function, fn: '0.25sin(3x + 2)', domain: [0, 5], color: ink }
  - { type: function, fn: '2 + 0.25sin(3x)', domain: [7, 12], color: ink }
  - { type: function, fn: '1 + 0.25sin(3x + 1)', domain: [7, 12], color: ink }
  - { type: function, fn: '0.25sin(3x + 2)', domain: [7, 12], color: ink }
  - { type: segment, from: [7.8, 1.75], to: [7.8, 1.1], color: accent }
  - { type: segment, from: [9.4, 1.9], to: [9.4, 0.85], color: accent }
  - { type: segment, from: [11.2, 2.15], to: [11.2, 1.1], color: accent }
  - { type: segment, from: [8.6, 1.2], to: [8.6, 0.05], color: accent }
  - { type: segment, from: [10.4, 1], to: [10.4, 0.2], color: accent }
  - { type: text, at: [2.5, -1.1], text: '\text{thermoplastic}' }
  - { type: text, at: [9.5, -1.1], text: '\text{cross-linked}' }
```

- *No cross-links:* a **thermoplastic**. When it is heated, the chains gain enough energy to overcome the forces between them, and slide past each other. The plastic softens and can be given a new shape. So it can be recycled by melting. Examples: polyethene, PVC, PET, nylon.
- *Many cross-links:* a **thermosetting plastic**. The whole object is one network of covalent bonds. It is hard and rigid, and it doesn't soften. Strong heating breaks covalent bonds, in the chains as well, so the plastic chars. It can't be reshaped. Example: the handles of pans.
- *A few cross-links:* a rubber. The coiled chains can be stretched, but the cross-links pull them back, so the material is elastic. Sulfur is heated with natural rubber to form them. More sulfur makes the rubber harder.

**Matching a plastic to its use.** Start from the use, and ask what the object must withstand: weight, heat, water, bending, chemicals. Then choose a plastic with this property, and explain it by the chains.

## Method

To explain a property of a plastic:

1. Name the force or bond *between* the chains.
2. Say what makes it strong or weak: functional groups, chain length, packing, cross-links.
3. Say what this means for the movement of the chains.
4. Link it to the property, and then to the use.

## Worked examples

### Example 1
Explain why a polypropene cup softens on a hot stove, but a pan handle doesn't.

1. In polypropene there are only dispersion forces between the chains. When it is heated, the chains overcome them and slide past each other, so the cup softens.
2. The handle is a thermosetting plastic. Its chains are held together by covalent cross-links, which don't break at this temperature. The chains can't slide, so it stays rigid.

### Example 2
Suggest whether HDPE or LDPE is better for a plastic film around food, and explain.

1. The film has to be thin and flexible.
2. LDPE has branched chains, which can't pack closely. The dispersion forces between them are weaker, so the chains move past each other easily.
3. LDPE is more flexible, so it is the better choice.

### Example 3
Two samples of polyethene have unbranched chains. In sample A, the average molar mass is 30 000 g mol⁻¹, and in sample B it is 300 000 g mol⁻¹. Predict which is stronger, and explain.

1. The chains of B are 10 times as long.
2. The dispersion forces between two chains act along their whole length, so in total they are stronger in B. Longer chains are also more tangled.
3. More energy is needed to pull the chains of B apart, so B is stronger.

## Watch out
- Melting a thermoplastic doesn't break covalent bonds. It overcomes the forces *between* the chains.
- A cross-link is a covalent bond. Hydrogen bonds between chains aren't cross-links.
- "Stronger bonds" isn't an explanation. Name the force and where it acts.
