---
skill: chem.synthesis.soaps
status: draft
terms:
  - term: saponification
    definition: The reaction of a fat or oil with a strong base, which gives glycerol and the salts of long-chain carboxylic acids.
  - term: soap
    definition: The sodium or potassium salt of a long-chain carboxylic acid.
  - term: detergent
    definition: A cleaning substance whose ions or molecules have a long non-polar tail and a polar or charged head. In this course, the word is used for synthetic ones, such as sulfates and sulfonates, and not for soap.
  - term: hydrophilic
    definition: Attracted to water, like ions and polar groups.
  - term: hydrophobic
    definition: Not attracted to water but to non-polar substances, like a hydrocarbon chain.
  - term: micelle
    definition: A tiny ball of soap or detergent ions in water, with the tails inside and the heads on the surface.
  - term: hard water
    definition: Water that contains a high concentration of calcium or magnesium ions.
  - term: scum
    definition: The insoluble calcium and magnesium salts that form when soap is used in hard water.
---
## Key ideas

**Soap is made from fat.** A fat is a [triglyceride](/chemistry/learn/chem.synthesis.industrial-processes): three long-chain acids, joined to glycerol by three [ester](/chemistry/learn/chem.organic.esters) groups. Hot sodium hydroxide solution splits the ester groups. This reaction is called **saponification**.

$$\ce{(C17H35COO)3C3H5 + 3NaOH -> 3C17H35COONa + C3H5(OH)3}$$

One triglyceride needs 3 hydroxide ions, one for each ester group. It gives 1 molecule of glycerol and 3 formula units of **soap**, here sodium stearate.

Why a salt and not the acid? The acid that is set free reacts with the base at once. This is also why the reaction isn't reversible: a carboxylate ion doesn't react with an alcohol.

A soap is an organic salt, so its formula ends with the metal: $\ce{C17H35COONa}$. Many students lose points by writing the metal first.

**Two ends that behave differently.** In water, soap separates into metal ions and long negative ions, such as $\ce{C17H35COO-}$. This ion has two parts:

- *The head,* $\ce{-COO-}$, is charged. It is **hydrophilic**: it is attracted to water by [ion-dipole interactions](/chemistry/learn/chem.solutions.solubility).
- *The tail,* $\ce{C17H35}\text{–}$, is a non-polar chain. It is **hydrophobic**: it can't form hydrogen bonds with water, and it is attracted to grease by dispersion forces.

A **detergent** has the same design with another head, such as a sulfate or a sulfonate group:

| | Formula of the salt | Head |
|---|---|---|
| Soap | $\ce{C17H35COONa}$ | $\ce{-COO-}$ |
| Detergent (a sulfate) | $\ce{C12H25OSO3Na}$ | $\ce{-OSO3-}$ |
| Detergent (a sulfonate) | $\ce{C12H25C6H4SO3Na}$ | $\ce{-SO3-}$ |

Soap is made from fats, which are renewable. Most detergents are made from crude oil.

**How soap cleans.** Water doesn't remove grease, because grease is non-polar. Soap connects the two.

1. The tails go into the grease, to which they are attracted by dispersion forces. The heads stay in the water.
2. Rubbing or stirring breaks the grease into small drops. Each is covered with soap ions, with the heads outside.
3. A drop of grease surrounded by soap ions is called a **micelle**. (Micelles also form without grease.) Its surface is charged, so water attracts it.
4. All micelles have a negative surface, so they repel each other. The drops can't join again, and they are rinsed away.

```diagram
view: [-4.2, 6.6, -3.1, 3.1]
width: 440
alt: A micelle. Twelve soap ions are arranged in a circle. Their round heads are on the outside, in the water, and their tails point inward into a drop of grease in the center. Beside it, one ion is drawn larger, with its head and its tail labeled.
draw:
  - { type: circle, center: [0, 0], radius: 1.15, color: muted, fill: true }
  - { type: segment, from: [2.03, 0.27], to: [0.69, 0.09] }
  - { type: circle, center: [2.23, 0.29], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [1.63, 1.25], to: [0.56, 0.43] }
  - { type: circle, center: [1.79, 1.37], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [0.79, 1.89], to: [0.27, 0.65] }
  - { type: circle, center: [0.86, 2.08], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [-0.27, 2.03], to: [-0.09, 0.69] }
  - { type: circle, center: [-0.29, 2.23], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [-1.25, 1.63], to: [-0.43, 0.56] }
  - { type: circle, center: [-1.37, 1.79], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [-1.89, 0.79], to: [-0.65, 0.27] }
  - { type: circle, center: [-2.08, 0.86], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [-2.03, -0.27], to: [-0.69, -0.09] }
  - { type: circle, center: [-2.23, -0.29], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [-1.63, -1.25], to: [-0.56, -0.43] }
  - { type: circle, center: [-1.79, -1.37], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [-0.79, -1.89], to: [-0.27, -0.65] }
  - { type: circle, center: [-0.86, -2.08], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [0.27, -2.03], to: [0.09, -0.69] }
  - { type: circle, center: [0.29, -2.23], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [1.25, -1.63], to: [0.43, -0.56] }
  - { type: circle, center: [1.37, -1.79], radius: 0.2, color: accent, fill: true }
  - { type: segment, from: [1.89, -0.79], to: [0.65, -0.27] }
  - { type: circle, center: [2.08, -0.86], radius: 0.2, color: accent, fill: true }
  - { type: circle, center: [4.2, 1.2], radius: 0.25, color: accent, fill: true }
  - { type: segment, from: [4.45, 1.2], to: [6.2, 1.2] }
  - { type: text, at: [4.2, 1.8], text: '\text{head}' }
  - { type: text, at: [5.5, 0.75], text: '\text{tail}' }
  - { type: text, at: [0, 0], text: '\text{grease}' }
  - { type: text, at: [4.6, -1.6], text: '\text{water}' }
```

**Hard water.** **Hard water** contains many $\ce{Ca^2+}$ or $\ce{Mg^2+}$ ions, from rocks that it has flowed through. They form a precipitate with soap, called **scum**:

$$\ce{Ca^2+(aq) + 2C17H35COO-(aq) -> (C17H35COO)2Ca(s)}$$

This has two effects. The scum sticks to clothes and baths. And soap is wasted: it can't clean before all of the calcium ions are used up.

The calcium and magnesium salts of *detergents* are soluble. So detergents form no scum and clean well in hard water. This is their main advantage over soap.

**Softening water.** Hard water can be made soft by removing the calcium and magnesium ions before washing. Washing powder often contains sodium carbonate, which precipitates them:

$$\ce{Ca^2+(aq) + CO3^2-(aq) -> CaCO3(s)}$$

## Method

To explain the cleaning action in full:

1. Name the two parts, "hydrophilic head" and "hydrophobic tail", and say what each consists of.
2. Name the force for each: ion-dipole interactions between head and water, dispersion forces between tail and grease.
3. Describe the micelle: tails in the grease, heads in the water.
4. Say why the drops stay apart and are washed away.

To explain hard water, name the ions, write the equation for the precipitate, and compare with the detergent.

## Worked examples

### Example 1
Write the formulas of the products when $\ce{(C15H31COO)3C3H5}$ is heated with potassium hydroxide solution.

1. Each of the three ester groups is split. The acid parts become potassium salts, with the metal last: $\ce{C15H31COOK}$.
2. The other product is glycerol, $\ce{C3H5(OH)3}$.

### Example 2
Calculate the mass of sodium hydroxide needed to saponify 100.0 g of $\ce{(C17H35COO)3C3H5}$ ($M = 891.5$ g mol⁻¹).

1. $n(\text{fat}) = \dfrac{m}{M} = \dfrac{100.0}{891.5} = 0.1122$ mol
2. $n(\ce{NaOH}) = 3 \times n(\text{fat}) = 0.3365$ mol
3. $m(\ce{NaOH}) = nM = 0.3365 \times 40.00 = 13.5$ g

### Example 3
Explain why soap doesn't form a lather in sea water.

1. Sea water contains many $\ce{Mg^2+}$ and $\ce{Ca^2+}$ ions.
2. They react with the soap ions: $\ce{Mg^2+(aq) + 2C17H35COO-(aq) -> (C17H35COO)2Mg(s)}$
3. The soap becomes insoluble scum, so hardly any soap ions are left in the solution to form a lather.

## Watch out
- One fat molecule needs *three* hydroxide ions.
- The head is attracted to water and the tail to grease, not the other way round.
- Calcium ions don't react with detergents "less strongly". The calcium salt forms ions in water, because it is soluble.
