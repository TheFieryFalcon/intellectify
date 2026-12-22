---
skill: phys.waves.wave-properties
status: draft
terms:
  - term: displacement-distance graph
    definition: A graph of the displacement of every particle of a wave at one moment, against distance along the wave.
  - term: amplitude
    definition: The greatest displacement of a particle from its rest position.
  - term: wavelength
    definition: The distance between two neighboring points of a wave that move in step, such as two crests. Its symbol is λ.
  - term: period
    definition: The time for one complete oscillation. Its symbol is T.
  - term: frequency
    definition: The number of complete oscillations each second, in hertz (Hz). Its symbol is f.
  - term: in phase
    definition: Moving in step, with the same displacement and the same velocity at every moment.
  - term: out of phase
    definition: Not moving in step. Two points are completely out of phase when their displacements are always equal and opposite.
---
## Key ideas

**Two graphs of one wave.** A wave changes in space and in time, so it takes two graphs to describe it.

A **displacement-distance graph** is like a photograph. It shows *every* particle at *one* moment.

```diagram
view: [-0.7, 9.6, -3.4, 4.1]
width: 380
axes: { x: 'x\ (\text{m})', y: 'y\ (\text{cm})', ticks: [1, 1] }
alt: A displacement-distance graph with an amplitude of 2 cm. Crests are at 1 m and 5 m, and the distance between them is marked as the wavelength.
draw:
  - { type: function, fn: '2sin(pi*x/2)', domain: [0, 8] }
  - { type: segment, from: [1, 2.6], to: [5, 2.6], label: '\lambda' }
  - { type: segment, from: [3, 0], to: [3, -2], dashed: true, label: 'A', side: right }
```

A displacement-time graph follows *one* particle as time passes.

```diagram
view: [-0.7, 9.6, -3.4, 4.1]
width: 380
axes: { x: 't\ (\text{s})', y: 'y\ (\text{cm})', ticks: [1, 1] }
alt: A displacement-time graph with an amplitude of 2 cm. The particle is at its highest at 2 s and at 8 s, and the time between them is marked as the period.
draw:
  - { type: function, fn: '2sin(pi*(x-0.5)/3)', domain: [0, 9.2] }
  - { type: segment, from: [2, 2.6], to: [8, 2.6], label: 'T' }
```

They look alike, so read the label on the horizontal axis first. These graphs also work for longitudinal waves, where the displacement is along the direction of the wave.

**Amplitude.** The **amplitude** $A$ is the greatest displacement from the rest position. Measure it from the *middle* to a crest, not from a trough to a crest. Both graphs show it: here it is 2 cm. A larger amplitude means that the wave carries more energy.

**Wavelength.** The **wavelength** $\lambda$ is the length of one complete wave: from a crest to the next crest, or from a trough to the next trough. Only a displacement-*distance* graph shows it. In the first graph, $\lambda = 4$ m. In a longitudinal wave, it is the distance from one compression to the next.

**Period and frequency.** The **period** $T$ is the time for one complete oscillation. Only a displacement-*time* graph shows it. In the second graph, $T = 6$ s.

The **frequency** $f$ is the number of oscillations each second. Its unit is the hertz (Hz), and 1 Hz is one oscillation per second. If each oscillation takes 0.1 s, then 10 of them fit into a second. So

$$f = \frac{1}{T} \qquad \text{and} \qquad T = \frac{1}{f}.$$

**The wave equation.** Watch one crest. By the time the next crest arrives where it was, two things have happened: one period has passed, and the first crest has moved on by one wavelength. So the speed of the wave is

$$v = \frac{\text{distance}}{\text{time}} = \frac{\lambda}{T}.$$

Since $\dfrac{1}{T} = f$, this is the same as

$$v = f\lambda.$$

Here $v$ is the speed of the wave in $\text{m s}^{-1}$, $f$ is the frequency in Hz and $\lambda$ is the wavelength in m.

**What decides each quantity.** The *source* decides the frequency: the medium oscillates as often as the source does. The *medium* decides the speed. Sound of any frequency travels at the same speed through the same air. The wavelength then follows from $\lambda = \dfrac{v}{f}$. So in one medium, doubling the frequency halves the wavelength.

**The speed of the wave isn't the speed of the particles.** The wave moves steadily along. Each particle only oscillates, fastest as it passes its rest position and at rest for an instant at a crest or a trough.

**In phase and out of phase.** Two particles one wavelength apart always move in step. They are **in phase**. So are particles $2\lambda$, $3\lambda$ and so on apart. Particles half a wavelength apart always have opposite displacements, so they are completely **out of phase**. So are particles $1\tfrac{1}{2}\lambda$, $2\tfrac{1}{2}\lambda$ and so on apart.

## Method

1. Read the horizontal axis. A distance gives you $\lambda$, and a time gives you $T$.
2. To be accurate, measure over several waves and divide by the number of waves.
3. Change to meters, seconds and hertz. Prefixes: kHz is $10^3$ Hz and MHz is $10^6$ Hz.
4. Use $f = \dfrac{1}{T}$ and $v = f\lambda$.
5. For motion from one moment to another, move the whole wave a distance $vt$ along and compare.

## Worked examples

### Example 1
A wave has a wavelength of 0.850 m and a frequency of 400 Hz. Calculate its speed.

1. $v = f\lambda = 400 \times 0.850 = 340\ \text{m s}^{-1}$.

### Example 2
The two graphs above show the same wave. Calculate its speed.

1. The displacement-distance graph gives $\lambda = 4$ m.
2. The displacement-time graph gives $T = 6$ s.
3. $v = \dfrac{\lambda}{T} = \dfrac{4}{6} = 0.667\ \text{m s}^{-1}$.

### Example 3
A rope is shaken at 2.50 Hz. The distance from the 1st crest to the 5th crest is 7.20 m. Calculate the time that a crest takes to travel 12.0 m.

1. From the 1st crest to the 5th there are 4 wavelengths, so $\lambda = \dfrac{7.20}{4} = 1.80$ m.
2. $v = f\lambda = 2.50 \times 1.80 = 4.50\ \text{m s}^{-1}$.
3. $t = \dfrac{12.0}{4.50} = 2.67$ s.

## Watch out
- From the 1st crest to the 5th there are 4 waves, not 5.
- The distance along a displacement-time graph is a time. It is never a wavelength.
