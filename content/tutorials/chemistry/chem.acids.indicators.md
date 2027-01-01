---
skill: chem.acids.indicators
status: draft
terms:
  - term: titration
    definition: A method for finding an unknown concentration, in which one solution is added in measured portions to another until they have exactly reacted.
  - term: equivalence point
    definition: The point in a titration at which the acid and the base have reacted in the mole ratio of the equation, with neither left over.
  - term: end point
    definition: The point in a titration at which the indicator changes color.
  - term: titration curve
    definition: A graph of the pH of the mixture against the volume of solution added in a titration.
---
## Key ideas

**An indicator is a weak acid.** An [indicator](/chemistry/learn/chem.solutions.ph-scale) is a weak acid whose conjugate base has a different color. Write it as $\ce{HIn}$:

$$\underset{\text{color 1}}{\ce{HIn(aq)}} + \ce{H2O(l)} \rightleftharpoons \underset{\text{color 2}}{\ce{In-(aq)}} + \ce{H3O+(aq)}$$

- In an *acidic* solution, $[\ce{H3O+}]$ is high. The system [shifts](/chemistry/learn/chem.equilibrium.le-chatelier) to the left, so most of the indicator is $\ce{HIn}$, and we see color 1.
- In a *basic* solution, $\ce{OH-}$ ions remove $\ce{H3O+}$. The system shifts to the right, so most of it is $\ce{In-}$, and we see color 2.

In between, both forms are present in similar amounts, and we see a mixture of the colors. Each indicator has its own $K_a$, so each one changes over its own range of pH.

| Indicator | Color of $\ce{HIn}$ | Range | Color of $\ce{In-}$ |
|---|---|---|---|
| methyl orange | red | 3.1 to 4.4 | yellow |
| bromothymol blue | yellow | 6.0 to 7.6 | blue |
| phenolphthalein | colorless | 8.3 to 10.0 | pink |

Only a few drops are used. The indicator is an acid itself, so a large amount would react with some of the base and change the result.

**Titration.** In a **titration**, a solution of known concentration is added in small portions to another solution until they have exactly reacted.

**Equivalence point and end point.** These are two different things.

- The **equivalence point** is where the acid and the base have reacted in the mole ratio of the equation. Neither is left over. This is what we want to find.
- The **end point** is where the indicator changes color. This is what we see.

With a suitable indicator, the two are practically the same.

**The pH at the equivalence point isn't always 7.** At this point, the flask contains only the salt and water. Its pH depends on whether the ions of the salt [react with water](/chemistry/learn/chem.acids.hydrolysis).

| Titration | Salt | pH at the equivalence point |
|---|---|---|
| strong acid, strong base | $\ce{NaCl}$ | 7 |
| weak acid, strong base | $\ce{CH3COONa}$ | above 7 |
| strong acid, weak base | $\ce{NH4Cl}$ | below 7 |

**Titration curves.** A **titration curve** shows the pH as the solution is added. Here, 0.100 mol L⁻¹ sodium hydroxide is added to 10.0 mL of 0.100 mol L⁻¹ acid, once to hydrochloric acid and once to ethanoic acid.

```diagram
view: [-2.4, 22.6, -2, 15.4]
width: 460
alt: Two titration curves. The curve for hydrochloric acid starts at pH 1, rises slowly, and is almost vertical between about pH 4 and pH 10 at 10 mL. The curve for ethanoic acid starts at pH 2.9, rises to 4.7 at 5 mL, and is almost vertical between about pH 7 and pH 10 at 10 mL. After 10 mL the two curves are the same and level off near 12.5.
axes: { x: '\text{volume of NaOH (mL)}', y: '\text{pH}', ticks: [5, 2] }
grid: true
draw:
  - { type: function, fn: '1 - log((10 - x)/(10 + x))', domain: [0, 9.99], color: bad }
  - { type: segment, from: [9.99, 4.3], to: [10, 7.2], color: bad }
  - { type: segment, from: [0, 2.88], to: [0.4, 3.36], color: accent }
  - { type: function, fn: '4.74 + log(x/(10 - x))', domain: [0.4, 9.97], color: accent }
  - { type: segment, from: [9.97, 7.26], to: [10.03, 10.18], color: accent }
  - { type: function, fn: '13 + log((x - 10)/(10 + x))', domain: [10.03, 21], color: accent }
  - { type: text, at: [4.6, 5.8], text: '\ce{CH3COOH}' }
  - { type: text, at: [5, 2.3], text: '\ce{HCl}' }
```

Read these from a curve:

- *The start:* a weak acid starts at a higher pH than a strong acid of the same concentration.
- *The nearly flat part:* a partly neutralized weak acid contains the weak acid and its conjugate base. It is a buffer, so its pH changes slowly.
- *The steep part:* the equivalence point is in the middle of it. One drop changes the pH by several units.
- *The volume at the equivalence point:* it is the same for both acids. It depends on the *amount* of acid, not on its strength.

**Choosing an indicator.** The range of the indicator must lie within the steep part of the curve, or almost. Then one or two drops take it through its color change, and the end point is at the equivalence point.

| Titration | Steep part (about) | Suitable |
|---|---|---|
| strong acid, strong base | pH 4 to 10 | any of the three |
| weak acid, strong base | pH 7 to 10 | phenolphthalein |
| strong acid, weak base | pH 4 to 7 | methyl orange |
| weak acid, weak base | none | none |

## Method

To choose an indicator and explain the choice:

1. Decide which of the acid and the base is weak. Name the salt that is present at the equivalence point.
2. Write the hydrolysis equation of the ion that reacts with water, and state whether the pH is above or below 7.
3. Choose an indicator whose range includes this pH or lies in the steep part of the curve.
4. State that the end point is then at the equivalence point.

## Worked examples

### Example 1
What color is bromothymol blue in 0.01 mol L⁻¹ hydrochloric acid, and which form of the indicator is present?

1. The pH is 2, which is below the range of 6.0 to 7.6.
2. $[\ce{H3O+}]$ is high, so nearly all of the indicator is $\ce{HIn}$, and the solution is yellow.

### Example 2
Methanoic acid is titrated with potassium hydroxide solution. Choose methyl orange or phenolphthalein, and explain.

1. Methanoic acid is weak and potassium hydroxide is strong. At the equivalence point, the flask contains $\ce{HCOOK}$.
2. The methanoate ion reacts with water: $\ce{HCOO-(aq) + H2O(l) <=> HCOOH(aq) + OH-(aq)}$, so the pH is above 7.
3. Phenolphthalein changes between 8.3 and 10.0, in the steep part of the curve, so it is suitable.
4. Methyl orange would change below pH 4.4, long before the equivalence point.

### Example 3
In a titration of a weak acid, the pH is 8.6 at the equivalence point. A student uses methyl orange. Is the measured volume of base too small or too large?

1. Methyl orange finishes its change at pH 4.4.
2. The pH passes 4.4 before it reaches 8.6, when some of the acid hasn't reacted yet.
3. The end point comes before the equivalence point, so the measured volume is too small.

## Watch out
- "Neutralized" doesn't mean pH 7. At the equivalence point, the pH depends on the salt.
- The strength of an acid doesn't change how much base it needs.
- End point: a color change. Equivalence point: the right mole ratio.
