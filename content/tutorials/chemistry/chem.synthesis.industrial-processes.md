---
skill: chem.synthesis.industrial-processes
status: draft
terms:
  - term: Haber process
    definition: The industrial production of ammonia from nitrogen and hydrogen, with an iron catalyst.
  - term: Contact process
    definition: The industrial production of sulfuric acid from sulfur, oxygen and water, with sulfur dioxide and sulfur trioxide as intermediates.
  - term: oleum
    definition: The liquid that forms when sulfur trioxide dissolves in concentrated sulfuric acid. It contains H₂S₂O₇.
  - term: triglyceride
    definition: A molecule of a fat or an oil, a triple ester of glycerol and three long-chain carboxylic acids.
  - term: glycerol
    definition: The alcohol propane-1,2,3-triol, with three –OH groups.
  - term: biodiesel
    definition: A fuel that consists of methyl (or ethyl) esters of long-chain carboxylic acids, made from fats and oils.
  - term: transesterification
    definition: A reaction in which an ester and an alcohol form a different ester and a different alcohol.
---
## Key ideas

**Three questions for every process.** A chemical plant has to sell its product for more than it costs. So its chemists ask:

- *Rate:* how much product forms in each hour?
- *Yield:* how much of the reactants becomes product?
- *Cost:* what do the reactants, the energy and the equipment cost?

[Le Châtelier's principle](/chemistry/learn/chem.equilibrium.le-chatelier) answers the question about yield, and [collision theory](/chemistry/learn/chem.rates.collision-theory) the one about rate. When they disagree, the plant uses [compromise conditions](/chemistry/learn/chem.equilibrium.le-chatelier).

**The Haber process: ammonia.** The **Haber process** makes ammonia, mostly for fertilizers.

$$\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \qquad \Delta H = -92\ \text{kJ}$$

Nitrogen comes from the air. Hydrogen is made from natural gas and steam.

| Condition | Rate | Yield | Choice |
|---|---|---|---|
| temperature | higher when hot | higher when cold (exothermic) | about 450°C, a compromise |
| pressure | higher at high pressure | higher at high pressure (4 gas molecules become 2) | about 20 MPa, limited by the cost |
| iron catalyst | higher | no effect | used in small pieces with a large surface area |

Only a part of the gas reacts each time it passes through the reactor. The mixture is cooled, liquid ammonia is taken out, and the nitrogen and hydrogen that are left are sent through again.

**The Contact process: sulfuric acid.** The **Contact process** has four steps:

1. Sulfur is burned in air: $\ce{S + O2 -> SO2}$
2. Sulfur dioxide reacts with more oxygen: $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, $\Delta H = -198$ kJ
3. Sulfur trioxide is dissolved in concentrated sulfuric acid, which gives **oleum**: $\ce{SO3 + H2SO4 -> H2S2O7}$
4. Water is added to the oleum: $\ce{H2S2O7 + H2O -> 2H2SO4}$

Why not add water to $\ce{SO3}$ directly? That reaction releases so much heat that the acid turns into a mist of tiny drops, which is hard to collect.

Step 2 is the one that limits the yield, because it is reversible.

- *Temperature:* about 450°C, a compromise, as for ammonia.
- *Pressure:* only slightly above 100 kPa. A high pressure would favor $\ce{SO3}$, since 3 gas molecules become 2. But more than 95% of the $\ce{SO2}$ reacts even without it, so the cost isn't worth it.
- *Catalyst:* vanadium(V) oxide, $\ce{V2O5}$.
- *Excess oxygen:* air is cheap. Extra oxygen shifts the system to the right.

**Biodiesel: from oil to fuel.** Fats and oils consist of **triglycerides**. A triglyceride is a triple [ester](/chemistry/learn/chem.organic.esters) of **glycerol**, $\ce{HOCH2CH(OH)CH2OH}$, and three long-chain acids. Its molecules are too large for a diesel engine: the oil is too viscous.

With methanol, each of the three ester groups changes partners. The long chains leave glycerol and form esters with methanol. This is **transesterification**, and the methyl esters are **biodiesel**.

$$\ce{(RCOO)3C3H5 + 3CH3OH <=> 3RCOOCH3 + C3H5(OH)3}$$

Here, R is a long hydrocarbon chain. One large molecule becomes three smaller ones.

- *Catalyst:* a strong base, sodium or potassium hydroxide.
- *Temperature:* about 60°C, just below the boiling point of methanol (65°C).
- *Excess methanol:* about twice as much as the equation requires. It shifts the system to the right.
- *Stirring:* oil and methanol don't mix, so stirring increases the contact between them.

Glycerol is polar and denser than biodiesel, so it sinks to the bottom and can be drained off.

**A side reaction: soap.** The base can also react with the oil itself or with free long-chain acids, which old cooking oil contains:

$$\ce{RCOOH + KOH -> RCOOK + H2O}$$

The product, $\ce{RCOOK}$, is a soap. It uses up the catalyst, and it makes biodiesel, glycerol and water mix, so that they are hard to separate. So the oil and the methanol must be dry, and the oil should contain few free acids. The formula of an organic salt is written like the acid, with the metal *last*, where the hydrogen was.

## Method

To explain or choose a condition:

1. Write the equation. Note the sign of $\Delta H$ and the number of gas molecules on each side.
2. *Yield:* say which way the system shifts, and why.
3. *Rate:* say what happens to the frequency of collisions, or to the fraction of them that have the activation energy.
4. *Cost:* fuel, compression, strong equipment, catalyst, safety.
5. Say whether these agree or conflict, and then name the choice.

## Worked examples

### Example 1
State the effect of a finer iron catalyst on the rate and on the yield of the Haber process.

1. A finer catalyst has a larger surface area, so the rate is higher.
2. The forward and the reverse rate rise equally. The yield at equilibrium stays the same.

### Example 2
Methanol is made at about 250°C and 7 MPa: $\ce{CO(g) + 2H2(g) <=> CH3OH(g)}$, $\Delta H = -91$ kJ. Explain the choice of temperature.

1. *Yield:* the forward reaction is exothermic, so a lower temperature shifts the system to the right.
2. *Rate:* at a lower temperature, a smaller fraction of collisions have the activation energy, so the rate is lower.
3. The two conflict, so 250°C is a compromise: an acceptable yield at an acceptable rate.

### Example 3
Calculate the mass of sulfuric acid that can be made from 1.00 t of sulfur if no material is lost.

1. Each sulfur atom ends up in one molecule of $\ce{H2SO4}$, so the ratio is 1 : 1. (The acid used in step 3 is formed again in step 4.)
2. $n(\ce{S}) = \dfrac{m}{M} = \dfrac{1.00 \times 10^6}{32.06} = 3.119 \times 10^4$ mol
3. $n(\ce{H2SO4}) = n(\ce{S}) = 3.119 \times 10^4$ mol
4. $m(\ce{H2SO4}) = nM = 3.119 \times 10^4 \times 98.08 = 3.06 \times 10^6$ g $= 3.06$ t

## Watch out
- A catalyst raises the rate, not the yield at equilibrium.
- Say why higher pressure isn't used: the cost, not the chemistry.
- Biodiesel is a mixture of *esters*, not of hydrocarbons like ordinary diesel.
