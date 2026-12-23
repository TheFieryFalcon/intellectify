---
skill: phys.equilibrium-circular.static-equilibrium
status: draft
terms:
  - term: rigid body
    definition: An object that doesn't bend or change its shape when forces act on it.
  - term: static equilibrium
    definition: The state of an object at rest with zero net force and zero net torque.
  - term: cantilever
    definition: A beam that is held at one end only and sticks out freely at the other.
---
## Key ideas

**Two conditions.** An object at rest can start to move in two ways: it can move along, or it can turn. A **rigid body**, which keeps its shape, stays at rest only if nothing makes it do either. It is then in **static equilibrium**, and

- the **net force** is zero, so it doesn't start to move along: $\sum F = 0$
- the **net torque** about any point is zero, so it doesn't start to turn: $\sum\tau = 0$.

Both are needed. Push the two sides of a book with equal forces in opposite directions, but not along the same line. The net force is zero, and the book still turns.

In practice, this gives three equations:

$$\text{forces up} = \text{forces down}, \qquad \text{forces left} = \text{forces right}$$

$$\text{clockwise torques} = \text{anticlockwise torques}$$

**You choose the point.** An object in equilibrium isn't turning about *any* point. So the net [torque](/physics/learn/phys.equilibrium-circular.torque) is zero about every point, and you can use whichever one you like. Choose a point where an unknown force acts. That force has no torque about the point, so it disappears from the equation.

**Beams and bridges.** A beam on two supports has two unknown upward forces. Take torques about one support to find the force at the other. Then the forces up and down give the first one.

The closer a load is to a support, the more of its weight that support carries.

**Cantilevers.** A **cantilever** is a beam held at one end, such as a balcony or a diving board. A diving board has two supports close together at one end, and the diver stands far out at the other. The support nearer to the diver pushes *up*. The board tries to turn about it, so the other support has to pull the board *down*.

If you aren't sure of the direction of a force, guess. A negative answer means that it acts the other way.

**About to topple or lift.** When a beam is about to tip about one support, it is just leaving the other one. The force at that other support is then zero.

**Signs and cables.** A sign often hangs from a horizontal beam, with one end hinged to a wall and a sloping cable to hold up the other. Only the vertical component of the tension, $T\sin\theta$, holds the beam up. So the tension is larger than you might expect, and it is very large when the cable is nearly horizontal.

```diagram
view: [-1.2, 7, -2.4, 4.4]
width: 340
alt: A horizontal beam is hinged to a wall at its left end. A cable goes from its right end up to the wall at an angle theta to the beam. A sign hangs from the right end.
draw:
  - { type: segment, from: [0, -2.2], to: [0, 4.2] }
  - { type: segment, from: [0, 0], to: [5, 0], color: accent }
  - { type: segment, from: [5, 0], to: [0, 3.4] }
  - { type: segment, from: [5, 0], to: [5, -1] }
  - { type: polygon, points: [[4, -2.1], [6, -2.1], [6, -1], [4, -1]], fill: true }
  - { type: point, at: [0, 0] }
  - { type: text, at: [-0.7, 0], text: '\text{hinge}' }
  - { type: text, at: [3.9, 0.35], text: '\theta' }
  - { type: text, at: [3, 2], text: 'T' }
```

**Force at a pivot.** A hinge or pivot can push or pull in any direction. Its force has a horizontal and a vertical component, and you find each from the forces, not from the torques:

- the horizontal component balances all the other horizontal forces
- the vertical component balances all the other vertical forces.

Combine the two with Pythagoras and $\tan^{-1}$.

**Ladders.** A ladder leans against a *smooth* wall. Four forces act on it: its weight, a normal force from the ground, friction from the ground, and a horizontal normal force from the wall. A smooth wall has no friction, so it pushes only at right angles to itself. Friction at the ground must balance the push of the wall. If the friction that is needed is more than $\mu_s N$, the ladder slips.

## Method

1. Choose the object, and draw its free body diagram. Put the weight of a uniform beam at its middle.
2. Choose a point where an unknown force acts, usually the hinge, the support or the foot of the ladder.
3. Set the clockwise torques about it equal to the anticlockwise torques. Solve for the first unknown.
4. Use the vertical and horizontal forces to find the others.

## Worked examples

### Example 1
A uniform bridge has a mass of 900 kg and rests on supports A and B at its ends, 12.0 m apart. A car with a mass of 1500 kg is 4.00 m from A. Find the force of each support.

1. The weights are $900 \times 9.80 = 8820$ N, at 6.00 m from A, and $1500 \times 9.80 = 14\,700$ N, at 4.00 m from A.
2. Torques about A: $F_B \times 12.0 = 8820 \times 6.00 + 14\,700 \times 4.00 = 111\,720$, so $F_B = 9.31 \times 10^3$ N up.
3. Vertically: $F_A = 8820 + 14\,700 - 9310 = 1.42 \times 10^4$ N up.

### Example 2
A uniform beam 2.00 m long, with a mass of 8.00 kg, is hinged to a wall at one end and is horizontal. A cable joins its other end to the wall, at 30.0° to the beam. Find the tension in the cable and the force of the hinge on the beam.

1. The weight is $8.00 \times 9.80 = 78.4$ N, at 1.00 m from the hinge.
2. Torques about the hinge: $T\sin 30.0° \times 2.00 = 78.4 \times 1.00$, so $T = 78.4$ N.
3. Horizontally, the hinge balances the pull of the cable toward the wall: $H = 78.4\cos 30.0° = 67.9$ N, away from the wall.
4. Vertically: $V + 78.4\sin 30.0° = 78.4$, so $V = 39.2$ N up.
5. The force of the hinge is $\sqrt{67.9^2 + 39.2^2} = 78.4$ N, at $\tan^{-1}\dfrac{39.2}{67.9} = 30.0°$ above the horizontal, away from the wall.

### Example 3
A uniform ladder 4.00 m long has a mass of 14.0 kg. It leans against a smooth wall at 65.0° to the level ground. Find the friction of the ground on it.

1. The weight is $14.0 \times 9.80 = 137.2$ N. Its line of action is $2.00\cos 65.0° = 0.8452$ m from the foot of the ladder.
2. The push of the wall, $F$, is horizontal, at a height of $4.00\sin 65.0° = 3.625$ m.
3. Torques about the foot: $F \times 3.625 = 137.2 \times 0.8452$, so $F = 32.0$ N.
4. Horizontally, friction balances this: 32.0 N toward the wall.

## Watch out
- Don't leave out the weight of the beam or ladder, unless it is called light.
- The force of a hinge doesn't usually act along the beam.
- Measure every distance from the same point.
