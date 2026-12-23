---
skill: phys.electromagnetism.induction
status: draft
terms:
  - term: magnetic flux
    definition: The magnetic flux density multiplied by the area that the field passes through at right angles, Φ = BA. It is measured in webers (Wb).
  - term: electromagnetic induction
    definition: The production of an emf by a change of magnetic flux.
  - term: Faraday's law
    definition: The average emf induced in a coil is the number of turns multiplied by the rate of change of the magnetic flux through it.
  - term: generator
    definition: A machine that turns kinetic energy into electrical energy with a coil and a magnetic field that move with respect to each other.
  - term: alternating current
    definition: A current that changes its direction again and again, AC for short.
  - term: slip rings
    definition: Two full metal rings that turn with the coil of an AC generator. Each connects one end of the coil to its own brush.
  - term: rms value
    definition: The constant voltage or current that would give the same average power in a resistor as the alternating one. For a sine curve, it is the peak value divided by the square root of 2.
---
## Key ideas

**Magnetic flux.** Hold a coil in a magnetic field. The **magnetic flux** $\Phi$ (the Greek letter phi) measures how much field passes through it. If the field $B$ is at right angles to the area $A$ of the coil,

$$\Phi = BA.$$

The unit is the weber: $1\ \text{Wb} = 1\ \text{T m}^2$. You can picture the flux as the number of field lines that pass through the coil.

If the coil is tilted, fewer lines pass through it. Only the component of the field at right angles to the plane of the coil counts. If $\theta$ is the angle between the field and the *plane* of the coil,

$$\Phi = BA\sin\theta.$$

When the plane is parallel to the field, no lines pass through the coil, and the flux is zero.

**A changing flux makes an emf.** Push a magnet into a coil, and a voltmeter connected to the coil shows an [emf](/physics/learn/phys.electromagnetism.moving-conductor). Hold the magnet still inside the coil, and the emf is zero, however strong the magnet is. What counts is the *change* of the flux. This is **electromagnetic induction**, and **Faraday's law** gives the average emf in a coil with $N$ turns:

$$\varepsilon = -N\frac{\Delta\Phi}{\Delta t}$$

$\Delta\Phi$ is the change of the flux through one turn, and $\Delta t$ is the time that it takes. The minus sign is about the direction of the emf, which is explained in the next skill. For the size, leave it out.

The flux changes if the field gets stronger or weaker, if the area in the field changes, or if the coil turns. A faster change makes a larger emf.

**The AC generator.** Turn a coil in a uniform field, and its flux changes all the time. This is a **generator**. Two **slip rings** connect the ends of the coil to the circuit, each to its own brush. The emf changes its direction every half turn, so it drives an **alternating current**.

```diagram
view: [-0.8, 9.6, -2.9, 3.2]
width: 420
axes: { x: 't', y: '\Phi,\ \varepsilon' }
alt: Two graphs against time. The flux starts at its largest value and follows a cosine curve. The emf starts at zero and follows a sine curve, so it is largest whenever the flux is zero.
draw:
  - { type: function, fn: '2cos(pi*x/4)', domain: [0, 9], color: muted, dashed: true, label: '\Phi', labelAt: 8 }
  - { type: function, fn: '2sin(pi*x/4)', domain: [0, 9], label: '\varepsilon', labelAt: 2 }
```

Compare the two curves:

| Plane of the coil | Flux | Emf |
|---|---|---|
| at right angles to the field | largest | zero |
| parallel to the field | zero | largest |

When the plane is parallel to the field, the flux is zero *at that moment*, but it changes fastest. The sides of the coil move straight across the field lines.

**The peak emf.** Let the two sides parallel to the axle have the length $\ell$ and move at the speed $v$. In the position of the largest emf, each cuts straight across the field, so each of the $N$ turns has the emf $2\ell vB$. If the coil makes $f$ turns per second and has the area $A$, this becomes

$$\varepsilon_\text{max} = 2N\ell vB = 2\pi NBAf.$$

Faster turning makes the emf larger, *and* its period shorter.

**The DC generator.** Use a [commutator](/physics/learn/phys.electromagnetism.motors) in place of the slip rings. It swaps the connections every half turn, just when the emf changes its direction. So the output always has the same direction, although it still rises and falls to zero twice in every turn. Several coils at different angles make it smoother.

**Peak and rms.** An alternating voltage is zero at some moments and has its peak at others. What single number describes it best? A heater doesn't care about the direction of the current, only about the power. The **rms value** is the constant voltage that would give the *same average power*. For a sine curve,

$$V_\text{rms} = \frac{V_\text{peak} }{\sqrt{2} } \qquad\text{and}\qquad I_\text{rms} = \frac{I_\text{peak} }{\sqrt{2} }.$$

Power formulas such as $P = V_\text{rms}I_\text{rms}$ give the average power. The voltage of a wall socket in Australia is given as 230 V. This is the rms value, and the peak is about 325 V.

## Method

1. For an average emf, find the flux at the start and at the end, then $\Delta\Phi$. If a coil is turned over, the flux goes from $BA$ to $-BA$, so the change is $2BA$.
2. Use $\varepsilon = N\dfrac{\Delta\Phi}{\Delta t}$ for its size.
3. For a generator, use $\varepsilon_\text{max} = 2\pi NBAf$, with $f$ in turns per second.
4. Divide a peak value by $\sqrt{2}$ to get the rms value. Use rms values for power.

## Worked examples

### Example 1
A coil has 200 turns with an area of 15.0 cm². It is at right angles to a field of 0.0800 T. The field is switched off and falls to zero in 0.0400 s. Find the average emf.

1. $\Phi = BA = 0.0800 \times 15.0 \times 10^{-4} = 1.20 \times 10^{-4}$ Wb, and it falls to zero.
2. $\varepsilon = N\dfrac{\Delta\Phi}{\Delta t} = 200 \times \dfrac{1.20 \times 10^{-4} }{0.0400} = 0.600$ V

### Example 2
A generator has a coil with 150 turns and an area of $0.0200\ \text{m}^2$, in a field of 0.250 T. It makes 40.0 turns per second. Find the peak emf and the rms value.

1. $\varepsilon_\text{max} = 2\pi NBAf = 2\pi \times 150 \times 0.250 \times 0.0200 \times 40.0 = 188$ V
2. $\varepsilon_\text{rms} = \dfrac{188.5}{\sqrt{2} } = 133$ V

### Example 3
Find the average emf of the same generator while the coil turns from the position with the largest flux to the position with no flux.

1. This is a quarter of a turn, so $\Delta t = \dfrac{1}{4 \times 40.0} = 6.25 \times 10^{-3}$ s.
2. $\Delta\Phi = BA = 0.250 \times 0.0200 = 5.00 \times 10^{-3}$ Wb
3. $\varepsilon = 150 \times \dfrac{5.00 \times 10^{-3} }{6.25 \times 10^{-3} } = 120$ V. This is less than the peak, because it is an average.

## Watch out
- A large flux doesn't mean a large emf. Only the *rate of change* counts.
- When a coil is turned over, the change of flux is $2BA$, not zero.
- Areas in cm² have to be multiplied by $10^{-4}$ to get m².
- Use rms values, not peak values, for the power.
