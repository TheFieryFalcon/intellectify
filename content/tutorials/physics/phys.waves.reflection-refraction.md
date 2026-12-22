---
skill: phys.waves.reflection-refraction
status: draft
terms:
  - term: wavefront
    definition: A line or surface that joins points of a wave that are in phase, such as all the points along one crest.
  - term: boundary
    definition: The place where one medium ends and another begins.
  - term: reflection
    definition: The bouncing back of a wave when it meets a boundary.
  - term: angle of incidence
    definition: The angle between the direction of an arriving wave and the line at right angles to the boundary.
  - term: angle of reflection
    definition: The angle between the direction of a reflected wave and the line at right angles to the boundary.
  - term: echo
    definition: A sound that is heard again after it has been reflected.
  - term: refraction
    definition: The change in the speed of a wave when it passes from one medium into another. Its direction usually changes too.
  - term: P-wave
    definition: A longitudinal seismic wave. It travels through solids and liquids and is the first to arrive.
  - term: S-wave
    definition: A transverse seismic wave. It is slower than a P-wave and travels only through solids.
---
## Key ideas

**Wavefronts.** Look down on the sea from a cliff, and you see long lines of crests. Each line is a **wavefront**. The wave travels at right angles to its wavefronts. Neighboring crests are one wavelength apart, so wavefronts drawn close together mean a short wavelength.

**Two things happen at a boundary.** A **boundary** is where one medium ends and another begins, such as the surface where air meets a cliff. When a wave arrives there, part of its energy goes back into the first medium. This is **reflection**. The rest goes on into the second medium.

**Reflection.** Draw a line at right angles to the boundary, called the *normal*. Measure angles from this line, not from the boundary. The **angle of incidence** is between the normal and the arriving wave, and the **angle of reflection** is between the normal and the reflected wave.

$$\text{angle of reflection} = \text{angle of incidence}$$

The reflected wave is still in the same medium, so its speed doesn't change. Its frequency and wavelength don't change either.

**Echoes.** An **echo** is a reflected sound. The sound travels to the reflector *and back*, so if the reflector is a distance $d$ away,

$$2d = vt.$$

Ships find the depth of the sea in this way, and doctors find the depth of organs in the body. Both use sound with a very high frequency, called ultrasound.

**Refraction.** A wave has a different speed in a different medium. This change of speed at a boundary is **refraction**.

The *frequency stays the same*. Each crest that arrives at the boundary makes one crest that leaves it, so just as many leave each second as arrive. Since $v = f\lambda$, the wavelength changes in the same ratio as the speed:

$$\frac{\lambda_1}{\lambda_2} = \frac{v_1}{v_2}.$$

For example, water waves slow down when the water becomes shallow. The crests then get closer together.

**Why the direction changes.** Suppose that a wave meets the boundary at an angle, and it is slower in the second medium.

```diagram
view: [-4.2, 4.6, -3.2, 3.4]
width: 340
alt: Wavefronts come down from the upper left to a horizontal boundary. Below the boundary they are closer together and less steep, and the direction of travel is closer to the vertical dashed line.
draw:
  - { type: line, y: 0, color: ink }
  - { type: segment, from: [0, 3], to: [0, -3], dashed: true, color: muted }
  - { type: segment, from: [-1.5, 0], to: [1.0, 2.5], color: accent }
  - { type: segment, from: [-1.5, 0], to: [-3.9, -1.133], color: accent }
  - { type: segment, from: [0, 0], to: [2.5, 2.5], color: accent }
  - { type: segment, from: [0, 0], to: [-2.4, -1.133], color: accent }
  - { type: segment, from: [1.5, 0], to: [4.0, 2.5], color: accent }
  - { type: segment, from: [1.5, 0], to: [-0.9, -1.133], color: accent }
  - { type: vector, from: [-2.4, 2.9], to: [-1.2, 1.7], color: ink }
  - { type: vector, from: [0.9, -1.1], to: [1.55, -2.48], color: ink }
  - { type: text, at: [3.7, 0.5], text: '\text{fast}' }
  - { type: text, at: [3.7, -0.5], text: '\text{slow}' }
```

One end of each wavefront reaches the boundary first and slows down. The other end is still in the fast medium, so it moves further in the same time. The wavefront swings around, like a car that turns when the wheels on one side run into sand.

- A wave that **slows down** bends **toward** the normal.
- A wave that **speeds up** bends **away from** the normal.
- A wave that arrives straight along the normal changes its speed and wavelength but not its direction. The whole wavefront slows down at the same time.

If the speed changes gradually, the direction also changes gradually, and the wave follows a curve.

**Seismic waves.** An earthquake sends waves through the Earth in all directions. There are two main types.

| | **P-wave** | **S-wave** |
|---|---|---|
| Type | Longitudinal | Transverse |
| Speed | Faster, so it arrives first | Slower |
| Travels through | Solids and liquids | Solids only |

The time between the two arrivals grows with distance, so it tells us how far away the earthquake was.

Both types reflect and refract inside the Earth. Rock is under more pressure deeper down, and the waves are faster there, so their paths curve back toward the surface. Seismic stations on the far side of the Earth receive no S-waves directly. Transverse mechanical waves can't travel through the inside of a liquid, so this shows that the outer core of the Earth is liquid.

## Method

1. For an echo, use the *total* path, there and back.
2. For refraction, write down the frequency first. It is the same on both sides.
3. Then use $v = f\lambda$ on each side, or the ratio $\dfrac{\lambda_1}{\lambda_2} = \dfrac{v_1}{v_2}$.
4. For the direction, ask which end of the wavefront changes speed first.
5. For P- and S-waves, write the travel time of each as $\dfrac{d}{v}$ and subtract.

## Worked examples

### Example 1
Sound travels at $1520\ \text{m s}^{-1}$ in sea water. A pulse from a ship returns from the seabed after 0.250 s. Calculate the depth.

1. The pulse travels $1520 \times 0.250 = 380$ m, down and back up.
2. The depth is half of this, 190 m.

### Example 2
A sound wave with a wavelength of 0.680 m in air passes into water. Its speed changes from $340\ \text{m s}^{-1}$ to $1480\ \text{m s}^{-1}$. Calculate its wavelength in the water.

1. In air, $f = \dfrac{v}{\lambda} = \dfrac{340}{0.680} = 500$ Hz.
2. The frequency is the same in the water, so $\lambda = \dfrac{1480}{500} = 2.96$ m.

### Example 3
P-waves travel at $8.00\ \text{km s}^{-1}$ and S-waves at $4.50\ \text{km s}^{-1}$ through some rock. Find how long after the P-wave the S-wave arrives at a station 360 km from an earthquake.

1. The P-wave takes $\dfrac{360}{8.00} = 45.0$ s.
2. The S-wave takes $\dfrac{360}{4.50} = 80.0$ s.
3. The S-wave arrives $80.0 - 45.0 = 35.0$ s later.

## Watch out
- Refraction changes the speed and the wavelength, never the frequency.
- Angles are measured from the normal. A wave at 20° to a wall has an angle of incidence of 70°.
