---
skill: chem.synthesis.reaction-sequences
status: draft
terms:
  - term: chemical synthesis
    definition: Making a chosen compound from simpler or cheaper ones by planned chemical reactions.
  - term: reaction sequence
    definition: Several reactions in a row, in which the product of each one is a reactant in the next.
  - term: intermediate
    definition: A compound that is made in one step of a reaction sequence and used up in a later one.
  - term: hydration
    definition: The addition of water to a double bond.
---
## Key ideas

**One step is often not enough.** **Chemical synthesis** means making a chosen compound from others. Often no single reaction leads from the starting material to the product. Then several are needed, one after another: a **reaction sequence**. A compound that is made on the way and used up again is an **intermediate**.

$$\text{starting material} \;\longrightarrow\; \text{intermediate} \;\longrightarrow\; \text{product}$$

**A map of reactions.** These are the reactions that connect the classes of compounds:

```diagram
view: [-1.6, 9.8, -3.3, 1.3]
width: 520
alt: A map of reactions. An arrow leads from alkene to alcohol, labeled steam and acid catalyst. From alcohol, one arrow leads to aldehyde and on to carboxylic acid, and another leads down to ketone. An arrow from carboxylic acid and an arrow from alcohol lead to ester.
draw:
  - { type: text, at: [-0.4, 0], text: '\text{alkene}' }
  - { type: vector, from: [0.5, 0], to: [1.9, 0], color: accent }
  - { type: text, at: [1.2, 0.45], text: '1' }
  - { type: text, at: [2.8, 0], text: '\text{alcohol}' }
  - { type: vector, from: [3.7, 0], to: [4.7, 0], color: accent }
  - { type: text, at: [4.2, 0.45], text: '2' }
  - { type: text, at: [5.7, 0], text: '\text{aldehyde}' }
  - { type: vector, from: [6.7, 0], to: [7.6, 0], color: accent }
  - { type: text, at: [7.15, 0.45], text: '2' }
  - { type: text, at: [8.5, 0], text: '\text{acid}' }
  - { type: vector, from: [2.6, -0.4], to: [1.4, -2.2], color: accent }
  - { type: text, at: [1.6, -1.2], text: '3' }
  - { type: text, at: [1.2, -2.7], text: '\text{ketone}' }
  - { type: vector, from: [3.2, -0.4], to: [5.3, -2.3], color: accent }
  - { type: vector, from: [8.3, -0.4], to: [6.5, -2.3], color: accent }
  - { type: text, at: [5.9, -1.6], text: '4' }
  - { type: text, at: [5.9, -2.7], text: '\text{ester}' }
```

| Arrow | Reaction | Reagents and conditions |
|---|---|---|
| 1 | [addition](/chemistry/learn/chem.organic.organic-reactions) of water (**hydration**) | steam, acid catalyst (such as phosphoric acid), about 300°C, high pressure |
| 2 | oxidation of a *primary* alcohol | acidified $\ce{MnO4-}$ or $\ce{Cr2O7^2-}$ in excess, heat, for the acid |
| 3 | oxidation of a *secondary* alcohol | acidified $\ce{MnO4-}$ or $\ce{Cr2O7^2-}$, heat |
| 4 | [esterification](/chemistry/learn/chem.organic.esters) | an alcohol and an acid, a few drops of concentrated $\ce{H2SO4}$, heat under reflux |

To stop at the aldehyde, the oxidizing agent is added slowly to the hot alcohol, and the aldehyde is distilled off as soon as it forms.

**The carbon chain stays.** None of these reactions makes a carbon chain longer or shorter. So the starting material must already have the right chain. An ester is the exception: it joins *two* chains through an oxygen atom.

**From ethene to ethyl ethanoate.** All four carbon atoms of ethyl ethanoate can come from ethene. The ethanol made in the first step is divided into two portions. One is oxidized, and the other is kept.

1. Hydration: $\ce{CH2=CH2 + H2O -> CH3CH2OH}$
2. Oxidation of one portion: $\ce{CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-}$
3. Esterification with the other portion: $\ce{CH3COOH + CH3CH2OH <=> CH3COOCH2CH3 + H2O}$

**Work backwards.** The product tells you more than the starting material. Ask "What could this be made from in *one* step?", and repeat until you reach something you have:

$$\text{ester} \;\Leftarrow\; \text{alcohol} + \text{acid} \;\Leftarrow\; \text{alcohol} \;\Leftarrow\; \text{alkene}$$

**Choosing between sequences.** When there are several ways, chemists prefer the one with

- fewer steps, because some material is lost in each
- cheap and safe reagents
- few other products that have to be separated or thrown away.

## Method

To plan a sequence:

1. Write the structures of the starting material and the product. Compare the functional groups and the carbon chains.
2. Work backwards from the product, one step at a time.
3. Write the reagents and conditions over each arrow.
4. Check each step: does the reagent also react with another group in the molecule? Does another product form?

## Worked examples

### Example 1
Name the reagents and conditions for turning pentan-3-ol into pentan-3-one.

1. A secondary alcohol becomes a ketone, so this is an oxidation.
2. Use acidified potassium dichromate solution and heat. An excess does no harm, because a ketone isn't oxidized further.

### Example 2
Plan the synthesis of butanone from but-2-ene.

1. Butanone, $\ce{CH3COCH2CH3}$, is a ketone. It can be made by oxidizing the secondary alcohol with the same chain, butan-2-ol.
2. Butan-2-ol can be made by adding water to but-2-ene.
3. Step 1: steam and an acid catalyst at a high temperature and pressure, $\ce{CH3CH=CHCH3 + H2O -> CH3CH2CH(OH)CH3}$
4. Step 2: heat with acidified dichromate.

### Example 3
Plan the synthesis of methyl propanoate from methanol and propan-1-ol.

1. The ester is made from methanol and propanoic acid. Methanol is available.
2. Propanoic acid has 3 carbon atoms, so it can be made from propan-1-ol: heat it with excess acidified permanganate.
3. Separate the acid by distillation. Heat it with methanol and a few drops of concentrated sulfuric acid under reflux: $\ce{CH3CH2COOH + CH3OH <=> CH3CH2COOCH3 + H2O}$

## Watch out
- Give the conditions as well as the reagents: "acidified", "excess", "heat under reflux".
- Only a *primary* alcohol leads to a carboxylic acid.
- Adding water to an alkene such as propene gives two alcohols, which have to be separated.
