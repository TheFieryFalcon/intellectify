---
skill: phys.electromagnetism.magnetic-fields
status: draft
terms:
  - term: magnetic field
    definition: The region around a magnet or an electric current in which another magnet feels a force. Its direction is the direction in which the north pole of a compass needle points.
  - term: magnetic flux density
    definition: The strength of a magnetic field, also called magnetic field strength. Its symbol is B and its unit is the tesla (T).
  - term: right-hand grip rule
    definition: Point the thumb of the right hand in the direction of the conventional current. The curled fingers show the direction of the magnetic field around the wire.
  - term: solenoid
    definition: A long coil of wire with many turns. A current in it makes a magnetic field like that of a bar magnet.
  - term: electromagnet
    definition: A coil around an iron core that is a strong magnet only while a current flows.
---
## Key ideas

**Magnetic fields.** Every magnet has a north pole and a south pole. Like poles repel, and opposite poles attract. Around a magnet there is a **magnetic field**. Its direction at a point is the direction in which the *north* pole of a compass needle points.

Magnetic field lines

- leave a magnet at its north pole and enter it at its south pole
- continue *inside* the magnet from south to north, so every line is a closed loop
- are closer together where the field is stronger
- never cross.

The strength of the field is the **magnetic flux density** $B$. Its unit is the tesla, T. The field of a refrigerator magnet is about 0.005 T.

**Drawing a field into or out of the page.** A dot ⊙ is a field that points out of the page, toward you, like the tip of an arrow. A cross ⊗ is a field that points into the page, like the tail of an arrow.

**Conventional current.** The rules for magnetic fields use the [conventional current](/physics/learn/phys.electricity.charge-current), the direction in which positive charge would flow. In a wire, the electrons move the opposite way. If electrons move to the left, the conventional current is to the right.

**The field around a straight wire.** An electric current makes a magnetic field. Around a long, straight wire, the field lines are circles with the wire in their center. The **right-hand grip rule** gives the direction: point your right thumb along the conventional current, and your curled fingers show the direction of the field.

```diagram
view: [-6.2, 6.2, -3, 3]
width: 420
alt: Two wires seen from the end. On the left, the current comes out of the page and the circular field lines go counterclockwise. On the right, the current goes into the page and the field lines go clockwise.
draw:
  - { type: circle, center: [-3.1, 0], radius: 1.1, color: accent }
  - { type: circle, center: [-3.1, 0], radius: 2.3, color: accent }
  - { type: point, at: [-3.1, 0] }
  - { type: vector, from: [-2.8, 1.1], to: [-3.4, 1.1] }
  - { type: vector, from: [-2.8, 2.3], to: [-3.4, 2.3] }
  - { type: circle, center: [3.1, 0], radius: 1.1, color: accent }
  - { type: circle, center: [3.1, 0], radius: 2.3, color: accent }
  - { type: text, at: [3.1, 0], text: '\times' }
  - { type: vector, from: [2.8, 1.1], to: [3.4, 1.1] }
  - { type: vector, from: [2.8, 2.3], to: [3.4, 2.3] }
  - { type: text, at: [-3.1, -2.75], text: '\text{current out of the page}' }
  - { type: text, at: [3.1, -2.75], text: '\text{current into the page}' }
```

**How strong is it?** At a distance $r$ from a long, straight wire with a current $I$,

$$B = \frac{\mu_0}{2\pi}\frac{I}{r}.$$

The constant $\mu_0 = 4\pi \times 10^{-7}\ \text{T m A}^{-1}$ belongs to a vacuum, and air is almost the same. So $\dfrac{\mu_0}{2\pi} = 2.00 \times 10^{-7}\ \text{T m A}^{-1}$.

This is *not* an inverse square law. At twice the distance, the field is **half** as strong.

**Several fields.** Magnetic fields add as vectors. Between two parallel wires with currents in the *same* direction, the two fields are opposite. If the currents are in *opposite* directions, the fields between the wires point the same way and add.

**Solenoids.** Wind a wire into a long coil, a **solenoid**. The fields of all of its turns add up. Inside, the field is strong and almost uniform. Outside, it looks like the field of a bar magnet, with a north pole at one end. To find this end, curl the fingers of your right hand in the direction of the conventional current. Your thumb points to the north pole.

The field is stronger with

- a larger current
- more turns in the same length
- a core of soft iron inside, which becomes a magnet itself.

A coil with an iron core is an **electromagnet**. Soft iron loses almost all of its magnetism when the current stops, so the magnet can be switched on and off. A steel core would stay magnetic.

**The Earth's field.** The Earth has a field like that of a huge bar magnet. The north pole of a compass needle points north, and opposite poles attract. So there is a magnetic *south* pole near the geographic north pole.

The field lines leave the Earth in the south and enter it in the north. So in the southern hemisphere, the field points north and **up**, out of the ground. In Perth, it is much steeper than 45°. At the equator, it is almost horizontal. A normal compass shows only the horizontal component. The strength is roughly $5 \times 10^{-5}$ T.

## Method

1. Find the direction of the conventional current. Reverse the motion of electrons.
2. Use the right-hand grip rule for the direction of the field at the point in the question.
3. Use $B = \dfrac{\mu_0}{2\pi}\dfrac{I}{r}$ for its strength, with $r$ in meters.
4. If there are several fields, find each with its direction, and add them as vectors.

## Worked examples

### Example 1
Find the magnetic flux density 4.00 cm from a long, straight wire with a current of 6.00 A.

1. $B = \dfrac{\mu_0}{2\pi}\dfrac{I}{r} = \dfrac{2.00 \times 10^{-7} \times 6.00}{0.0400} = 3.00 \times 10^{-5}$ T

### Example 2
A horizontal wire has a current to the east. Find the direction of its magnetic field directly below the wire.

1. Point the right thumb to the east and curl the fingers around the wire.
2. The fingers pass over the top of the wire toward the south, go down on its south side, and come back below it toward the north.
3. So directly below the wire, the field points **north**. (Directly above it, the field points south.)

### Example 3
Two long, parallel wires are 10.0 cm apart. They have currents of 5.00 A and 3.00 A in the same direction. Find the magnetic flux density halfway between them.

1. The point is 0.0500 m from each wire: $B_1 = \dfrac{2.00 \times 10^{-7} \times 5.00}{0.0500} = 2.00 \times 10^{-5}$ T and $B_2 = \dfrac{2.00 \times 10^{-7} \times 3.00}{0.0500} = 1.20 \times 10^{-5}$ T.
2. The currents have the same direction, so between the wires the fields are opposite.
3. $B = 2.00 \times 10^{-5} - 1.20 \times 10^{-5} = 8.00 \times 10^{-6}$ T, in the direction of the field of the 5.00 A wire

## Watch out
- Use the right hand and the conventional current, not the motion of the electrons.
- The field of a wire is proportional to $\dfrac{1}{r}$, not to $\dfrac{1}{r^2}$.
