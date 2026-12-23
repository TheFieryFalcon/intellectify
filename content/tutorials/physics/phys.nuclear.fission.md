---
skill: phys.nuclear.fission
status: draft
terms:
  - term: nuclear fission
    definition: The splitting of a heavy nucleus into two smaller nuclei, usually after it has absorbed a neutron.
  - term: chain reaction
    definition: A series of fissions in which neutrons from each fission cause the next ones.
  - term: critical mass
    definition: The smallest mass of a material in which a chain reaction can keep going by itself.
  - term: moderator
    definition: A material in a reactor, such as water or graphite, that slows down fast neutrons without absorbing many of them.
  - term: control rod
    definition: A rod in a reactor that absorbs neutrons. Moving it in or out controls how many fissions there are.
  - term: coolant
    definition: A fluid, such as water, that carries heat out of the core of a reactor.
---
## Key ideas

**Splitting a nucleus.** A nucleus of uranium-235 can absorb a slow neutron. The new nucleus, uranium-236, has extra energy. It wobbles and stretches like a drop of water. The [strong nuclear force](/physics/learn/phys.nuclear.nucleus) has a short range, so once the shape is long enough, the repulsion between the protons wins. The nucleus splits into two parts, which fly apart. This is **nuclear fission**.

```diagram
view: [-1.2, 15.4, -2.6, 2.7]
width: 420
alt: A neutron moves toward a round uranium-235 nucleus. Next, a stretched uranium-236 nucleus with a narrow waist. Then two smaller nuclei move apart, with three neutrons.
draw:
  - { type: circle, center: [-0.7, 0], radius: 0.18, color: accent, fill: true }
  - { type: vector, from: [-0.4, 0], to: [0.7, 0] }
  - { type: circle, center: [2.1, 0], radius: 1.2 }
  - { type: text, at: [2.1, 0], text: '\text{U-235}' }
  - { type: vector, from: [3.7, 0], to: [4.8, 0], color: muted }
  - { type: circle, center: [6.1, 0], radius: 0.95 }
  - { type: circle, center: [7.7, 0], radius: 0.85 }
  - { type: text, at: [6.9, -1.6], text: '\text{U-236}' }
  - { type: vector, from: [9.0, 0], to: [10.1, 0], color: muted }
  - { type: circle, center: [11.9, 1.2], radius: 0.95 }
  - { type: circle, center: [11.9, -1.2], radius: 0.85 }
  - { type: circle, center: [13.6, 0.8], radius: 0.18, color: accent, fill: true }
  - { type: circle, center: [13.9, 0], radius: 0.18, color: accent, fill: true }
  - { type: circle, center: [13.6, -0.8], radius: 0.18, color: accent, fill: true }
```

One possible result is

$$\ce{^{235}_{92}U + ^{1}_{0}n -> ^{141}_{56}Ba + ^{92}_{36}Kr + 3 ^{1}_{0}n}$$

The same uranium can split in many different ways. The two parts are usually unequal, and 2 or 3 neutrons are set free. As in every nuclear reaction, the [numbers of nucleons and the charges balance](/physics/learn/phys.nuclear.decay).

**The parts are radioactive.** A heavy nucleus has a high ratio of neutrons to protons, and the two parts keep it. This is too high for smaller nuclei, so they decay, mostly by beta minus decay. This is why used fuel is dangerous.

**Energy.** The parts have a higher [binding energy per nucleon](/physics/learn/phys.nuclear.binding-energy) than uranium, so the total mass falls. Each fission releases about 200 MeV, or $3.2 \times 10^{-11}$ J. Most of this is the kinetic energy of the two parts. They collide with atoms around them, and the fuel becomes hot.

**Chain reactions.** The neutrons from one fission can cause more fissions. This is a **chain reaction**. What happens depends on how many neutrons from each fission, on average, go on to cause another.

| Neutrons that cause another fission | Result |
|---|---|
| fewer than 1 | the reaction dies out |
| exactly 1 | *controlled:* the power stays constant |
| more than 1 | *uncontrolled:* the power grows faster and faster |

The other neutrons escape from the surface or are absorbed without fission. In a small piece of uranium, too many escape. The **critical mass** is the smallest mass in which the chain reaction can keep going. In a nuclear bomb, almost pure uranium-235 or plutonium-239 is quickly pushed together to more than the critical mass.

**Controlling a reactor.** A reactor keeps the average at exactly 1.

- **Fuel.** Natural uranium has only 0.7% uranium-235. The fuel for most reactors is enriched to 3 to 5%.
- **Moderator.** Neutrons from fission are fast, but uranium-235 absorbs slow ones much more easily. The **moderator**, often water or graphite, slows them down. The neutrons lose energy in collisions with its light nuclei.
- **Control rods.** A **control rod** contains boron or cadmium, which absorbs neutrons. Pushing the rods in lowers the power, and pulling them out raises it. To shut down the reactor, all of them are pushed in.
- **Coolant.** The **coolant** carries the heat away, to make steam for turbines.
- **Shielding.** Thick concrete absorbs neutrons and gamma rays.

## Method

**Energy and power**

1. Find the energy of one fission from the masses, or use the given value. Change MeV into J if needed.
2. Number of fissions per second = power ÷ energy of one fission.
3. Mass of fuel = number of fissions × mass of one nucleus.

## Worked examples

### Example 1
Complete the equation: $\ce{^{235}_{92}U + ^{1}_{0}n -> ^{139}_{53}I + X + 2 ^{1}_{0}n}$.

1. Nucleons: $235 + 1 = 236$ before, and $139 + 2 = 141$ after without X. So X has $236 - 141 = 95$.
2. Charge: $92 - 53 = 39$.
3. X has 39 protons, so it is yttrium: $\ce{^{95}_{39}Y}$.

### Example 2
A small reactor releases energy at a rate of $6.4 \times 10^7$ W. Each fission releases $3.2 \times 10^{-11}$ J. Calculate the number of fissions per second.

1. In one second, the energy is $6.4 \times 10^7$ J.
2. $\dfrac{6.4 \times 10^7}{3.2 \times 10^{-11}} = 2.0 \times 10^{18}$

### Example 3
Explain what happens in a reactor when the control rods are pulled out a little way.

1. The rods absorb fewer neutrons.
2. So on average more than 1 neutron from each fission causes another fission.
3. The number of fissions per second rises, and so does the power. To hold it at the new level, the rods are pushed back in slightly, until the average is exactly 1 again.

## Watch out
- The moderator *slows* neutrons, and the control rods *absorb* them.
- Slow neutrons cause more fissions than fast ones, not fewer.
