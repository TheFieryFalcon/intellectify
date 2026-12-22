---
skill: chem.gases.chromatography
status: draft
terms:
  - term: chromatography
    definition: A way of separating a mixture, in which its components move at different speeds because they are attracted differently to two phases.
  - term: stationary phase
    definition: The phase in chromatography that stays in place. It is a solid, or a liquid coated on a solid.
  - term: mobile phase
    definition: The phase in chromatography that moves and carries the components of the mixture. It is a liquid or a gas.
  - term: retardation factor
    definition: The R_f value of a spot, which is the distance it has moved divided by the distance moved by the solvent, both measured from the base line.
  - term: retention time
    definition: The time that a component takes to pass through a column.
  - term: chromatogram
    definition: "The result of chromatography: the finished plate, or a graph of the detector's signal against time."
---
## Key ideas

**Two phases.** **Chromatography** separates the components of a mixture. Every kind has two phases.

- The **stationary phase** stays in place.
- The **mobile phase** moves over or through it, and carries the mixture along.

Each component is attracted to both phases by [intermolecular forces](/chemistry/learn/chem.gases.intermolecular-forces). At any moment, some of its molecules are held by the stationary phase and the others are moving with the mobile phase. A component that is strongly attracted to the stationary phase spends more time standing still, so it moves slowly. One that is more strongly attracted to the mobile phase moves quickly. Different components move at different speeds, so they separate.

| | Stationary phase | Mobile phase |
|---|---|---|
| thin layer (TLC) | thin layer of a solid, such as silica, on a plate | liquid solvent that rises up the plate |
| gas (GC) | liquid or solid coating inside a long, narrow tube | gas that doesn't react, such as helium |
| high-performance liquid (HPLC) | very small solid particles, packed in a tube | liquid pumped through at high pressure |

**Thin layer chromatography.** A small spot of the mixture is put on a base line near the bottom of the plate. The plate stands in a little solvent, below the level of the base line. The solvent rises and carries the components with it.

```diagram
view: [-1.9, 5.2, -0.7, 6.9]
width: 256
alt: 'A thin layer plate. The mixture has spots 1.5 cm and 4.0 cm above the base line. Substance X has one spot 4.0 cm above it. The solvent front is 5.0 cm above the base line.'
draw:
  - { type: polygon, points: [[0, 0], [3.0, 0], [3.0, 6.6], [0, 6.6]], color: muted }
  - { type: segment, from: [0, 1], to: [3.0, 1], color: muted }
  - { type: segment, from: [0, 6], to: [3.0, 6], dashed: true, color: muted }
  - { type: text, at: [-1.05, 1], text: '\text{base line}' }
  - { type: text, at: [4.2, 6], text: '\text{solvent front}' }
  - { type: text, at: [0.85, -0.35], text: '\text{mixture}' }
  - { type: circle, center: [0.85, 2.50], radius: 0.17, color: accent, fill: true }
  - { type: circle, center: [0.85, 5.00], radius: 0.17, color: accent, fill: true }
  - { type: text, at: [2.15, -0.35], text: '\text{X}' }
  - { type: circle, center: [2.15, 5.00], radius: 0.17, color: accent, fill: true }
```

The **retardation factor**, or $R_f$ value, describes how far a spot has moved:

$$R_f = \frac{\text{distance moved by the spot}}{\text{distance moved by the solvent}}$$

Both distances start at the base line, so $R_f$ is between 0 and 1. In the diagram, the upper spot has $R_f = \frac{4.0}{5.0} = 0.80$.

Silica is polar. So on silica, polar substances are held more strongly and have *smaller* $R_f$ values.

A substance has the same $R_f$ only if the plate, the solvent and the temperature are the same. To identify a spot, run a known substance on the same plate. In the diagram, the upper spot of the mixture matches X.

**Gas chromatography.** The mixture is injected into a hot column, where it turns into a gas. The mobile phase carries it through the column to a detector. The time that a component takes is its **retention time**. A component stays longer in the column if it has

- a higher boiling point, because it spends less time as a gas, or
- a stronger attraction to the stationary phase.

GC works only for substances that turn into a gas without decomposing.

**High-performance liquid chromatography.** A pump pushes a liquid through a tightly packed column. The particles are very small, so the components meet a large surface and separate well. Nothing has to be turned into a gas, so HPLC is used for substances with high boiling points, or that decompose when heated, such as sugars and many medicines.

**Reading a chromatogram.** In GC and HPLC, the **chromatogram** is a graph of the detector's signal against time.

```diagram
view: [-0.6, 10.6, -0.9, 4.6]
width: 360
alt: 'A chromatogram with three peaks, at 2, 5 and 8 minutes. The peak at 5 minutes is the largest and the one at 8 minutes is the smallest.'
axes: { x: '\text{time (min)}', y: '\text{signal}', ticks: [1, 10] }
draw:
  - { type: function, fn: '1.6e^(-14(x - 2)^2) + 3.6e^(-10(x - 5)^2) + 0.8e^(-8(x - 8)^2)', domain: [0, 10] }
```

- *Number of peaks:* the smallest number of components. This mixture has at least three.
- *Retention time:* helps to identify a component, by comparison with a known substance under the same conditions.
- *Area of a peak:* shows how much of the component there is. For one substance, the area is proportional to its concentration, so a [calibration curve](/chemistry/learn/chem.atoms.spectroscopy) gives an unknown concentration.

**Purity.** A pure substance gives one spot or one peak. Extra spots or peaks show impurities. If all components give the same signal for the same mass, the area of a peak as a percentage of the total area is the percentage of that component in the mixture.

## Method

To explain a result:

1. Name the two phases, and say which is more polar if you can.
2. Compare how strongly each component is attracted to them. Name the intermolecular forces.
3. Link a stronger attraction to the stationary phase to slower movement.
4. Link this to a smaller $R_f$ value or a longer retention time.

## Worked examples

### Example 1
A dye moves 2.10 cm from the base line, and the solvent moves 6.00 cm. Calculate its $R_f$ value.

1. Both distances are measured from the base line.
2. $R_f = \dfrac{2.10}{6.00} = 0.350$

### Example 2
Hexane and hexan-1-ol, $\ce{CH3(CH2)5OH}$, are spotted on a silica plate, with a non-polar solvent. Explain which has the smaller $R_f$ value.

1. The stationary phase, silica, is polar, and the mobile phase is non-polar.
2. Hexan-1-ol has an $\ce{O-H}$ group, so it forms hydrogen bonds with the silica. Hexane is non-polar and is attracted to it only by weak dispersion forces.
3. Hexan-1-ol is held more strongly by the stationary phase, so it moves more slowly.
4. Hexan-1-ol has the smaller $R_f$ value.

### Example 3
In HPLC, a solution with 40.0 mg L⁻¹ of a medicine gives a peak of area 250 units. A sample of blood plasma gives a peak of area 175 units at the same retention time. Calculate the concentration of the medicine in the plasma.

1. The retention times are the same, so the peak is due to the medicine.
2. The area is proportional to the concentration.
3. The concentration is $\dfrac{175}{250} \times 40.0 = 28.0$ mg L⁻¹.

## Watch out
- Measure from the base line, not from the bottom of the plate.
- A match in $R_f$ or retention time is evidence, not proof. Two substances can have the same value.
- The base line must be above the solvent, or the spots dissolve in the solvent instead of rising up the plate.
