---
skill: phys.electromagnetism.magnetic-force
status: draft
terms:
  - term: magnetic force
    definition: The force that a magnetic field exerts on a moving charge or on a wire with a current. It is at right angles to both the field and the motion or current.
  - term: right-hand palm rule
    definition: Hold the right hand flat. Point the fingers along the magnetic field and the thumb along the conventional current. The palm pushes in the direction of the magnetic force.
---
## Key ideas

**A force on moving charges.** A [magnetic field](/physics/learn/phys.electromagnetism.magnetic-fields) exerts a force on a charge that *moves* through it. A charge $q$ with the speed $v$, at right angles to a field $B$, feels the **magnetic force**

$$F = qvB.$$

- A charge at rest feels no magnetic force.
- A charge that moves *along* the field lines feels none either.

**A force on a wire.** A current is a flow of charges. In a magnetic field, each of them is pushed, and together they push the wire. For a straight wire at right angles to the field,

$$F = BI\ell,$$

where $\ell$ is the length of the wire that is *in the field*, in meters. If $N$ wires lie side by side, each feels this force, and the total is $NBI\ell$.

This shows what a tesla is: in a field of 1 T, a wire 1 m long with a current of 1 A feels a force of 1 N.

**The direction.** The force is at right angles to the field *and* to the current. The **right-hand palm rule** shows which way it points. Hold your right hand flat:

- **fingers** along the magnetic field
- **thumb** along the conventional current
- the **palm** pushes in the direction of the force.

```diagram
view: [-4, 4, -2.4, 2.6]
width: 340
alt: A horizontal wire with a current to the right, in a field into the page that is drawn as crosses. The force on the wire points up the page.
draw:
  - { type: text, at: [-3, 1.6], text: '\times' }
  - { type: text, at: [-1, 1.6], text: '\times' }
  - { type: text, at: [1, 1.6], text: '\times' }
  - { type: text, at: [3, 1.6], text: '\times' }
  - { type: text, at: [-3, -1.2], text: '\times' }
  - { type: text, at: [-1, -1.2], text: '\times' }
  - { type: text, at: [1, -1.2], text: '\times' }
  - { type: text, at: [3, -1.2], text: '\times' }
  - { type: vector, from: [-3.6, 0], to: [3.6, 0], label: 'I', side: right, color: ink }
  - { type: vector, from: [0, 0], to: [0, 2.1], label: 'F' }
```

Try it with this picture. The crosses are a field into the page, so your fingers point into the page. Your thumb points to the right. The palm then faces **up** the page.

If you reverse the current *or* the field, the force is reversed. If you reverse both, it stays the same.

**Positive and negative charges.** For a single charge, the thumb points along the conventional current. For a positive charge, this is the direction in which it moves. A negative charge that moves to the right is a conventional current to the *left*. So for an electron, point the thumb **opposite** to its motion.

**At an angle.** Only the component of the field at right angles to the wire makes a force. If the angle between the wire and the field is $\theta$, this component is $B\sin\theta$, so

$$F = BI\ell\sin\theta.$$

For a charge that moves at the angle $\theta$ to the field, $F = qvB\sin\theta$. The force is largest at 90° and zero at 0°. Its direction is still at right angles to both the wire and the field.

**No work.** The magnetic force on a moving charge is always at right angles to its velocity. So it does no work on the charge. It changes the direction of the motion, but never the speed.

## Method

1. Sketch the field, the current or the velocity, and mark their directions.
2. Find the angle $\theta$ between the wire (or the velocity) and the field.
3. Calculate the force with $F = BI\ell\sin\theta$ or $F = qvB\sin\theta$. At right angles, $\sin\theta = 1$.
4. Find its direction with the right-hand palm rule. For a negative charge, point the thumb opposite to the motion.
5. If there are other forces, draw a free body diagram and use Newton's laws.

## Worked examples

### Example 1
A wire has a current of 5.00 A to the north. The magnetic field is 0.200 T to the east, and 0.300 m of the wire is in it. Find the force on the wire.

1. The wire is at right angles to the field: $F = BI\ell = 0.200 \times 5.00 \times 0.300 = 0.300$ N.
2. Point the fingers to the east and the thumb to the north. The palm faces down.
3. So the force is 0.300 N **downward**.

### Example 2
An electron moves to the right at $4.00 \times 10^6\ \text{m s}^{-1}$ in a field of 0.0500 T into the page. Find the force on it.

1. $F = qvB = 1.60 \times 10^{-19} \times 4.00 \times 10^6 \times 0.0500 = 3.20 \times 10^{-14}$ N
2. The electron is negative, so the conventional current is to the *left*. Point the thumb to the left and the fingers into the page. The palm faces down the page.
3. So the force is $3.20 \times 10^{-14}$ N **down the page**.

### Example 3
A horizontal wire with a mass of 12.0 g and a length of 0.250 m is at right angles to a horizontal field of 0.400 T. Find the current for which the magnetic force holds the wire up.

1. The magnetic force must be upward and equal to the weight: $BI\ell = mg$.
2. $I = \dfrac{mg}{B\ell} = \dfrac{0.0120 \times 9.80}{0.400 \times 0.250} = 1.18$ A

### Example 4
A wire with a current of 8.00 A makes an angle of 30.0° with a field of 0.0600 T. Find the force on 0.500 m of the wire.

1. $F = BI\ell\sin\theta = 0.0600 \times 8.00 \times 0.500 \times \sin 30.0° = 0.120$ N

## Watch out
- Use the *right* hand and the conventional current. For an electron, the thumb points opposite to the motion.
- The angle $\theta$ is between the wire and the *field*. A wire along the field feels no force.
- Count only the length of wire that is in the field.
