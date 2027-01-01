---
skill: phys.quantum.photons
status: draft
terms:
  - term: quantized
    definition: Limited to certain separate values, with nothing in between, like the steps of a staircase.
  - term: black body
    definition: An object that absorbs all the radiation that falls on it. The radiation that it gives out depends only on its temperature.
  - term: photon
    definition: A single packet of electromagnetic radiation. Its energy is hf, and it can only be given out or absorbed whole.
  - term: Planck's constant
    definition: The constant h that links the energy of a photon to its frequency, 6.63 × 10⁻³⁴ J s.
---
## Key ideas

**Hot objects glow.** Every object gives out [electromagnetic waves](/physics/learn/phys.quantum.light-waves), because the charges in it move. At room temperature, this is infrared. A steel bar at 1000 K glows red. The filament of a lamp at 2800 K is yellow-white.

A **black body** absorbs all the radiation that falls on it. A small hole in the side of a hot oven is a good example: light that goes in hardly ever comes out again. The radiation from a black body depends *only on its temperature*. Stars are almost black bodies too.

```diagram
view: [-1.6, 21.5, -2.2, 14]
width: 420
axes: { x: '\lambda\ (100\ \text{nm})', y: '\text{intensity}', ticks: [5, 20] }
alt: Intensity against wavelength for black bodies at three temperatures. The hottest has the highest peak, at the shortest wavelength.
draw:
  - { type: function, fn: '12*142.3*(4.83/x)^5/(e^(24/x) - 1)', domain: [0.9, 21], label: '6000\ \text{K}', labelAt: 7.6 }
  - { type: function, fn: '12*142.3*(4.83/x)^5/(e^(28.8/x) - 1)', domain: [0.9, 21], color: good, label: '5000\ \text{K}', labelAt: 8.6 }
  - { type: function, fn: '12*142.3*(4.83/x)^5/(e^(36/x) - 1)', domain: [0.9, 21], color: ink, label: '4000\ \text{K}', labelAt: 14 }
```

When the temperature rises,

- the object gives out more radiation at *every* wavelength
- the peak moves to a *shorter* wavelength. So a blue-white star is hotter than a red one.

**The problem.** In the wave model, the charges in the walls of the oven can oscillate with any energy, however small. This predicts more and more radiation at shorter wavelengths, without limit. Every hot object would give out enormous amounts of ultraviolet light and X-rays. The measured curve does the opposite: it falls back to zero.

**Planck's idea.** In 1900, Max Planck found a formula that fits the curve exactly. He had to assume that a charge that oscillates with the frequency $f$ can't have just any energy. It can give out or absorb energy only in whole packets of the size

$$E = hf,$$

where $h = 6.63 \times 10^{-34}$ J s is **Planck's constant**. Energy that comes only in certain separate amounts is **quantized**. It is like a staircase: you can stand on a step, but not between two steps.

This removes the problem. At a high frequency, one packet is large. At a given temperature, few charges have enough energy to give out even one. So there is little radiation at very short wavelengths.

In everyday life, $h$ is so small that the steps can't be noticed.

**Photons.** Einstein went further: light itself travels as packets. One packet is a **photon**. With $f = \dfrac{c}{\lambda}$, its energy is

$$E = hf = \frac{hc}{\lambda}.$$

A shorter wavelength means a higher frequency and *more* energy for each photon. A photon of blue light has more energy than a photon of red light. X-ray photons have thousands of times more.

The energies are tiny, so they are often given in [electronvolts](/physics/learn/phys.electromagnetism.electric-work). Photons of visible light have between about 1.8 eV (red) and 3.1 eV (violet).

**Bright or energetic?** These are different things. A brighter lamp of the same color sends out *more* photons each second, each with the same energy. A change of color changes the energy of *each* photon.

If a source has the power $P$ and gives out $N$ photons in the time $t$, then

$$P = \frac{N \times hf}{t}.$$

A laser pointer of only 1 mW gives out about $3 \times 10^{15}$ photons each second. So we never notice single photons in everyday light.

**Momentum of a photon.** A photon has no mass, but it does have momentum. For something without mass, [total energy and momentum](/physics/learn/phys.particles.relativistic-energy) are linked by $E = pc$. So

$$p = \frac{E}{c} = \frac{hf}{c} = \frac{h}{\lambda}.$$

When a surface absorbs light, it takes over the momentum of the photons, so light pushes on it. If the surface reflects the light straight back, the momentum of each photon changes by $2p$, and the push is twice as large. This push is very small, but in space it can move a light sail.

**From LEDs to Planck's constant.** An LED is a lamp that starts to glow when the voltage across it is just large enough to give each electron the energy of one photon. So, approximately, $eV = \dfrac{hc}{\lambda}$. Measuring this voltage for LEDs of known wavelength gives a value for $h$.

## Method

1. Change the wavelength to meters. 1 nm is $10^{-9}$ m.
2. *Energy of one photon:* $E = hf$ or $E = \dfrac{hc}{\lambda}$. To get eV, divide by $1.60 \times 10^{-19}$.
3. *Number of photons:* divide the total energy by the energy of one photon. For a rate, divide the power by it.
4. *Momentum:* $p = \dfrac{h}{\lambda} = \dfrac{E}{c}$. For a force, multiply the change in the momentum of one photon by the number of photons per second.

## Worked examples

### Example 1
Find the energy of a photon of yellow light with a wavelength of 589 nm, in joules and in electronvolts.

1. $E = \dfrac{hc}{\lambda} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{589 \times 10^{-9} } = 3.38 \times 10^{-19}$ J
2. $\dfrac{3.377 \times 10^{-19} }{1.60 \times 10^{-19} } = 2.11$ eV

### Example 2
A lamp gives out 3.00 W of light with a frequency of $5.00 \times 10^{14}$ Hz. Find the number of photons that it gives out each second.

1. One photon: $E = hf = 6.63 \times 10^{-34} \times 5.00 \times 10^{14} = 3.315 \times 10^{-19}$ J
2. In one second, the lamp gives out 3.00 J: $N = \dfrac{3.00}{3.315 \times 10^{-19} } = 9.05 \times 10^{18}$

### Example 3
Find the momentum of a photon with a wavelength of 450 nm. Then find the force on a black surface that absorbs $2.00 \times 10^{20}$ of these photons each second.

1. $p = \dfrac{h}{\lambda} = \dfrac{6.63 \times 10^{-34} }{450 \times 10^{-9} } = 1.473 \times 10^{-27}\ \text{kg m s}^{-1}$
2. Each photon gives its whole momentum to the surface. The force is the momentum given each second: $F = 2.00 \times 10^{20} \times 1.473 \times 10^{-27} = 2.95 \times 10^{-7}$ N

## Watch out
- A longer wavelength means *less* energy for each photon.
- Brighter light has more photons, not photons with more energy.
- Change nanometers to meters, and joules to electronvolts, before you compare.
