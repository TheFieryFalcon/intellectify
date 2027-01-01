---
skill: phys.electromagnetism.electric-work
status: draft
terms: []
---
## Key ideas

**The field does work.** Release a proton between two charged plates. The [electric field](/physics/learn/phys.electromagnetism.electric-fields) pushes it toward the negative plate, and it speeds up. The force moves the proton, so the field does [work](/physics/learn/phys.energy.work) on it, just as a gravitational field does work on a falling stone.

To move the proton back to the positive plate, *you* would have to do the same amount of work against the field.

**Work and potential difference.** The [potential difference](/physics/learn/phys.electricity.potential-difference) $V$ between two points is the work done on each coulomb that moves from one to the other. So for a charge $q$,

$$W = qV.$$

This is true for every electric field, uniform or not. Only the two end points count, not the path between them. If the start and the end have no potential difference, the total work is zero.

**In a uniform field.** Between parallel plates, the force $qE$ is constant. When the charge moves a distance $d$ in the direction of the force, the work is

$$W = qEd.$$

Compare this with $W = qV$, and you get $E = \dfrac{V}{d}$, the formula for the field between plates.

Only the distance *along* the field lines counts. A charge that moves at right angles to the field has no work done on it.

**Gaining and losing energy.** The sign depends on the charge and on the direction.

| Charge | Speeds up when it moves toward the |
|---|---|
| Positive | negative plate |
| Negative | positive plate |

If a charge moves the other way, the field does negative work, and the charge slows down.

**Speed gained.** In a vacuum, the electrostatic force is the only force that matters. The work becomes kinetic energy. For a charge that starts from rest,

$$qV = \frac{1}{2}mv^2 \qquad\text{so}\qquad v = \sqrt{\frac{2qV}{m} }.$$

If the charge is already moving at $u$, use the change in kinetic energy:

$$qV = \frac{1}{2}mv^2 - \frac{1}{2}mu^2$$

The distance between the plates isn't in these formulas. If the plates are further apart, the force is smaller but acts over a longer distance, and the work is the same.

These formulas are for speeds much lower than the speed of light. If they give more than about $0.1c$, special relativity is needed for an accurate result.

**Electronvolts.** The energy of one electron or proton is tiny when it is measured in joules. A handy unit is the [electronvolt](/physics/learn/phys.nuclear.binding-energy) (eV): the energy that a charge of size $e$ gains when it moves through a potential difference of 1 V.

$$1\ \text{eV} = 1.60 \times 10^{-19}\ \text{C} \times 1\ \text{V} = 1.60 \times 10^{-19}\ \text{J}$$

This makes many calculations easy. An electron that is accelerated through 500 V gains 500 eV. An ion with a charge of $+2e$ gains twice as much, 1000 eV.

- From eV to J: multiply by $1.60 \times 10^{-19}$.
- From J to eV: divide by $1.60 \times 10^{-19}$.

## Method

1. Find the charge in coulombs, as a multiple of $e$ if it is a particle.
2. Use $W = qV$, or $W = qEd$ in a uniform field with $d$ measured along the field lines.
3. Decide whether the charge gains or loses kinetic energy.
4. For a speed, set the work equal to the change in kinetic energy, in joules.

## Worked examples

### Example 1
Find the work done by an electric field on a charge of $+3.00\ \mu\text{C}$ that moves through a potential difference of 40.0 V.

1. $W = qV = 3.00 \times 10^{-6} \times 40.0 = 1.20 \times 10^{-4}$ J

### Example 2
A proton starts from rest and is accelerated through 1.50 kV. Find its kinetic energy in electronvolts and its speed.

1. The proton has the charge $+e$, so it gains 1500 eV.
2. In joules, this is $1500 \times 1.60 \times 10^{-19} = 2.40 \times 10^{-16}$ J.
3. $v = \sqrt{\dfrac{2 \times 2.40 \times 10^{-16} }{1.67 \times 10^{-27} } } = 5.36 \times 10^5\ \text{m s}^{-1}$

### Example 3
An electron moves at $6.00 \times 10^6\ \text{m s}^{-1}$ through a hole in a positive plate, toward a negative plate. The potential difference is 60.0 V. Find its speed when it reaches the negative plate.

1. The electron is repelled by the negative plate, so it slows down. The field takes away $1.60 \times 10^{-19} \times 60.0 = 9.60 \times 10^{-18}$ J.
2. The kinetic energy at the start is $\frac{1}{2} \times 9.11 \times 10^{-31} \times (6.00 \times 10^6)^2 = 1.640 \times 10^{-17}$ J.
3. At the end, it is $1.640 \times 10^{-17} - 9.60 \times 10^{-18} = 6.80 \times 10^{-18}$ J.
4. $v = \sqrt{\dfrac{2 \times 6.80 \times 10^{-18} }{9.11 \times 10^{-31} } } = 3.86 \times 10^6\ \text{m s}^{-1}$

## Watch out
- Change electronvolts to joules before you calculate a speed.
- An electron gains energy when it moves toward the *positive* plate.
