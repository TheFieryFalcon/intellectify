---
skill: phys.quantum.light-waves
status: draft
terms:
  - term: diffraction
    definition: The spreading of a wave when it passes through a gap or around an edge.
  - term: monochromatic light
    definition: Light of a single wavelength, and so of a single color.
  - term: double slit
    definition: Two narrow, parallel gaps close together. Light that passes through both makes a pattern of bright and dark bands on a screen.
  - term: polarized light
    definition: Light whose electric field oscillates along one line only, at right angles to the direction in which the light travels.
  - term: polarizing filter
    definition: A sheet that lets through only the light whose electric field oscillates along one direction, its axis.
  - term: electromagnetic wave
    definition: A transverse wave made of an oscillating electric field and an oscillating magnetic field, at right angles to each other. In a vacuum it travels at the speed of light.
  - term: electromagnetic spectrum
    definition: All electromagnetic waves in order of wavelength or frequency, from radio waves to gamma rays.
---
## Key ideas

**Diffraction.** Sea waves that pass through a gap in a harbor wall don't go straight on in a narrow beam. They spread out behind the wall. This is **diffraction**: a wave spreads when it passes through a gap or around an edge.

How much it spreads depends on the gap and on the [wavelength](/physics/learn/phys.waves.wave-properties):

- gap much wider than the wavelength: almost no spreading
- gap about as wide as the wavelength: strong spreading.

The wavelength of visible light is between about 400 nm (violet) and 700 nm (red), where 1 nm is $10^{-9}$ m. A doorway is more than a million times wider, so light passes straight through it. But in a very narrow slit, light does spread. A narrower slit makes the bright patch on a screen *wider*. A stream of particles that move in straight lines wouldn't do this. Diffraction shows that light behaves as a wave.

**Two slits.** Shine **monochromatic light**, which has a single wavelength, on a **double slit**. Light spreads out from both slits, and the two waves overlap on a screen behind them. You see evenly spaced bright and dark bands.

```diagram
view: [-1.2, 8.6, -3, 3.2]
width: 380
alt: Two slits one above the other on the left, and a screen on the right. Two lines run from the slits to the same point P on the screen. The line from the lower slit is longer.
points: { A: [0, 0.6], B: [0, -0.6], P: [7.5, 2.1] }
draw:
  - { type: segment, from: [0, 2.8], to: [0, 0.75] }
  - { type: segment, from: [0, 0.45], to: [0, -0.45] }
  - { type: segment, from: [0, -0.75], to: [0, -2.8] }
  - { type: segment, from: [7.5, -2.8], to: [7.5, 3] }
  - { type: segment, from: A, to: P, color: accent }
  - { type: segment, from: B, to: P, color: accent }
  - { type: point, at: P, label: 'P', pos: e }
  - { type: text, at: [-0.6, 0.6], text: 'S_1' }
  - { type: text, at: [-0.6, -0.6], text: 'S_2' }
```

This is [interference](/physics/learn/phys.waves.standing-waves), as with the sound of two speakers. The waves leave the slits in phase. What happens at a point P depends on the **path difference** $S_2P - S_1P$:

| Path difference | Waves arrive | At P |
|---|---|---|
| $0, \lambda, 2\lambda, 3\lambda, \dots$ | in phase | bright (constructive) |
| $\frac{1}{2}\lambda, \frac{3}{2}\lambda, \frac{5}{2}\lambda, \dots$ | completely out of phase | dark (destructive) |

The bright band in the middle is where the path difference is 0. The bands are further apart if

- the wavelength is longer
- the slits are closer together
- the screen is further away.

Particles can't do this. Light added to light gives *darkness* at some places, and only waves can cancel.

**Polarization.** Is light transverse or longitudinal? Ordinary light, from the Sun or a lamp, oscillates in all directions at right angles to its path. A **polarizing filter** lets through only the oscillations along one direction, its axis. What comes out is **polarized light**.

Put a second filter behind the first. If the axes are parallel, the light passes through. Turn the second one by 90°, and no light passes at all.

A longitudinal wave oscillates only along its own path. Turning a filter around this path would change nothing. So polarization shows that light is a **transverse wave**.

Light that is reflected from water or a road is partly polarized, with horizontal oscillations. Polarizing sunglasses have a vertical axis, so they block most of this glare.

**What oscillates?** Light needs no medium. It crosses the vacuum between the Sun and the Earth. What oscillates is an electric field together with a magnetic field. This is an **electromagnetic wave**.

```diagram
projection: { azimuth: 25, elevation: 22 }
width: 400
alt: An electromagnetic wave. The electric field oscillates vertically and the magnetic field horizontally, both at right angles to the direction of travel. They reach their largest values at the same places.
draw:
  - { type: vector, from: [0, 0, 0], to: [0, 7.4, 0], color: ink, label: '\text{travel}' }
  - { type: parametric, x: '0', y: 't', z: '1.3sin(t)', t: [0, 6.283] }
  - { type: parametric, x: '1.3sin(t)', y: 't', z: '0', t: [0, 6.283], color: good }
  - { type: vector, from: [0, 1.571, 0], to: [0, 1.571, 1.3], label: 'E' }
  - { type: vector, from: [0, 1.571, 0], to: [1.3, 1.571, 0], color: good, label: 'B' }
```

- The two fields are at right angles to each other, and both are at right angles to the direction of travel.
- They are in phase: both are largest at the same place and time.
- A changing magnetic field makes an electric field, as in [induction](/physics/learn/phys.electromagnetism.induction). A changing electric field makes a magnetic field too. So the two keep each other going.

All electromagnetic waves travel at $c = 3.00 \times 10^8\ \text{m s}^{-1}$ in a vacuum, so

$$c = f\lambda.$$

Together they form the **electromagnetic spectrum**. From the longest wavelength to the shortest: radio waves, microwaves, infrared, visible light (red to violet), ultraviolet, X-rays, gamma rays.

**Oscillating charges.** A charge at rest has a constant electric field. A constant current has a constant magnetic field. Neither makes a wave. But when a charge *oscillates*, or accelerates in any way, the fields around it change, and the change travels outward as an electromagnetic wave.

- In a transmitting antenna, an alternating current moves electrons up and down. They give out radio waves with the *same frequency*.
- The electric field of the wave oscillates along the line in which the charges move, so the wave is polarized.
- In a receiving antenna, the electric field of the wave pushes the electrons back and forth. This works best if the antenna is parallel to the electric field.

## Method

1. *Frequency or wavelength:* use $c = f\lambda$ in a vacuum or air, with the wavelength in meters.
2. *Two slits:* find the path difference and divide it by the wavelength. A whole number means bright. A whole number and a half means dark.
3. *Diffraction:* compare the gap with the wavelength.
4. *Polarization:* find the direction of the electric field and compare it with the axis of the filter or the antenna.

## Worked examples

### Example 1
Find the frequency of green light with a wavelength of 530 nm.

1. $\lambda = 530 \times 10^{-9} = 5.30 \times 10^{-7}$ m
2. $f = \dfrac{c}{\lambda} = \dfrac{3.00 \times 10^8}{5.30 \times 10^{-7} } = 5.66 \times 10^{14}$ Hz

### Example 2
Light of 600 nm passes through a double slit. A point P on the screen is 2100 nm further from one slit than from the other. Find out whether P is bright or dark.

1. The path difference is $\dfrac{2100}{600} = 3.5$ wavelengths.
2. This is a whole number and a half, so the waves arrive completely out of phase.
3. They cancel, and P is **dark**.

### Example 3
A radio station transmits at 95.0 MHz from a vertical antenna. Find the wavelength, and say how a straight receiving antenna should be held.

1. $\lambda = \dfrac{c}{f} = \dfrac{3.00 \times 10^8}{95.0 \times 10^6} = 3.16$ m
2. The electrons in the transmitting antenna move up and down, so the electric field of the wave is vertical.
3. The receiving antenna should be **vertical** too. Then the field pushes its electrons along its whole length.

## Watch out
- A *narrower* gap gives *more* spreading, not less.
- Two slits give bright bands where the path difference is a whole number of wavelengths, not where the paths are equal only.
- A constant current makes no electromagnetic wave. The charges have to accelerate.
