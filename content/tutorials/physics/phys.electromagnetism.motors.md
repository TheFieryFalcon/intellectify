---
skill: phys.electromagnetism.motors
status: draft
terms:
  - term: DC motor
    definition: A machine that uses a direct current in a magnetic field to turn a coil. It changes electrical energy into kinetic energy.
  - term: commutator
    definition: A metal ring that is split into two halves and turns with the coil of a DC motor. It reverses the current in the coil every half turn, so that the torque keeps the same direction.
  - term: brush
    definition: A fixed contact, often made of carbon, that presses against a turning ring and connects it to a circuit.
  - term: radial field
    definition: A magnetic field that points straight toward or away from an axle, made by curved poles around an iron core.
---
## Key ideas

**A coil in a field.** A **DC motor** has a coil that can turn on an axle between the poles of a magnet. Two sides of the coil are parallel to the axle. The current flows one way in the first of these sides and the opposite way in the second. So the [magnetic forces](/physics/learn/phys.electromagnetism.magnetic-force) on them are equal and opposite. They act on opposite sides of the axle, so both turn the coil the same way.

```diagram
view: [-5.4, 5.4, -2.4, 2.6]
width: 400
alt: A coil seen along its axle, between a north pole on the left and a south pole on the right. The left side has a current out of the page and is pushed up. The right side has a current into the page and is pushed down.
draw:
  - { type: polygon, points: [[-5.2, -1.4], [-3.8, -1.4], [-3.8, 1.4], [-5.2, 1.4]], color: muted }
  - { type: polygon, points: [[3.8, -1.4], [5.2, -1.4], [5.2, 1.4], [3.8, 1.4]], color: muted }
  - { type: text, at: [-4.5, 0], text: '\text{N}' }
  - { type: text, at: [4.5, 0], text: '\text{S}' }
  - { type: segment, from: [-2, 0], to: [2, 0] }
  - { type: point, at: [0, 0], label: '\text{axle}', pos: s }
  - { type: text, at: [-2.4, 0], text: '\odot' }
  - { type: text, at: [2.4, 0], text: '\otimes' }
  - { type: vector, from: [-2.4, 0.35], to: [-2.4, 2], label: 'F' }
  - { type: vector, from: [2.4, -0.35], to: [2.4, -2], label: 'F' }
```

Here the field points to the right. With the right-hand palm rule, the force on the left side is up and the force on the right side is down. The coil turns clockwise.

**The torque.** Let the coil have $N$ turns. The sides parallel to the axle have the length $\ell$ and are $w$ apart. The force on each of them is $F = NBI\ell$, at the distance $r = \dfrac{w}{2}$ from the axle. When the plane of the coil is parallel to the field, each force is at right angles to the line from the axle. The two [torques](/physics/learn/phys.equilibrium-circular.torque) add:

$$\tau = 2rF = 2 \times \frac{w}{2} \times NBI\ell = NBIA,$$

where $A = \ell w$ is the area of the coil. This is the *largest* torque.

The other two sides don't help. The forces on them are zero or point along the axle.

**Through a turn.** The coil turns, but the field and the current in the two sides stay at right angles. So the *forces* stay the same, in size and in direction. The *torque* changes, because the perpendicular distance from the axle to the line of each force changes. If the plane of the coil makes an angle $\theta$ with the field, this distance is $r\cos\theta$:

$$\tau = 2rF\cos\theta = NBIA\cos\theta$$

| Plane of the coil | $\theta$ | Torque |
|---|---|---|
| parallel to the field | 0° | largest, $NBIA$ |
| in between | 60° | half of the largest |
| at right angles to the field | 90° | zero |

**The commutator.** When the coil passes the position where its plane is at right angles to the field, the two sides change places. If the current stayed the same, the forces would now turn the coil *back*. The **commutator** prevents this. It is a ring that is split into two halves, one for each end of the coil. Two fixed **brushes** press against it and connect it to the battery. Each half turn, just when the torque is zero, the halves of the ring move on to the other brush. This **reverses the current in the coil**, so the torque keeps the same direction.

At the moment of zero torque, the coil keeps moving because of its inertia.

**A stronger motor.** The formula $\tau = NBIA$ shows how to make the torque larger:

- more turns, or a coil with a larger area
- a larger current
- a stronger magnet, or an iron core in the coil, which makes the field stronger.

Real motors also use

- *several coils* at different angles, each with its own pair of commutator segments. When the torque on one coil is zero, that on another is large. So the torque is smoother, and the motor can start from any position.
- *curved poles* around an iron core. They make a **radial field**, which points toward or away from the axle. The plane of the coil is then parallel to the field at almost every angle, so the torque stays close to its largest value.

## Method

1. Find the force on one side parallel to the axle: $F = NBI\ell$.
2. Find its perpendicular distance from the axle, $r\cos\theta$, where $\theta$ is the angle between the plane of the coil and the field.
3. Add the torques of the two sides: $\tau = 2rF\cos\theta$. Or use $\tau = NBIA\cos\theta$ straight away.
4. For the direction, use the right-hand palm rule on one side of the coil.

## Worked examples

### Example 1
A coil has 50 turns, each 6.00 cm long (parallel to the axle) and 4.00 cm wide. It has a current of 1.50 A, in a field of 0.200 T. Find the largest torque on it.

1. The area is $A = 0.0600 \times 0.0400 = 2.40 \times 10^{-3}\ \text{m}^2$.
2. $\tau = NBIA = 50 \times 0.200 \times 1.50 \times 2.40 \times 10^{-3} = 0.0360$ N m

### Example 2
Find the torque on the same coil when its plane makes an angle of 35.0° with the field.

1. $\tau = NBIA\cos\theta = 0.0360 \times \cos 35.0° = 0.0295$ N m

### Example 3
Explain why a motor with a single coil may not start when its plane is at right angles to the field.

1. In this position, the lines of both forces pass through the axle, so their perpendicular distance from it is zero.
2. The torque is zero, although the forces are not. The coil is at rest, so it has no motion that could carry it past this position.
3. A second coil at right angles to the first solves the problem, since the torque on it is then the largest.

## Watch out
- The *force* on each side stays the same as the coil turns. The *torque* changes.
- The angle $\theta$ is measured from the field to the *plane* of the coil. The torque is largest when the plane is parallel to the field.
- Count both sides of the coil: $\tau = 2rF$, where $r$ is *half* of the width.
