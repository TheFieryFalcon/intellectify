---
skill: phys.equilibrium-circular.torque
status: draft
terms:
  - term: pivot
    definition: The point or line that an object turns about, such as a hinge or an axle.
  - term: torque
    definition: The turning effect of a force about a point, τ = rF sin θ, measured in newton meters (N m).
  - term: line of action
    definition: The straight line through the point where a force acts, in the direction of the force.
  - term: net torque
    definition: The sum of all the torques on an object about one point, with clockwise and anticlockwise torques given opposite signs.
---
## Key ideas

**What makes something turn.** Push a door close to its hinges and it hardly moves. Push just as hard at the handle and it swings open. So the turning effect depends on *where* the force acts, not only on its size. The point or line that an object turns about, here the hinges, is called the **pivot**.

The turning effect of a force is its **torque**, $\tau$ (the Greek letter tau). For a force at right angles to the line from the pivot,

$$\tau = rF,$$

where $r$ is the distance from the pivot to the point where the force acts. With $r$ in meters and $F$ in newtons, torque is in newton meters (N m). A push of 20 N on a door, 0.80 m from its hinges, has a torque of $0.80 \times 20 = 16$ N m.

Twice the distance gives twice the torque for the same force. This is why a long wrench loosens a tight nut more easily than a short one.

**Forces at an angle.** Suppose that a force $F$ acts at an angle $\theta$ to the line from the pivot. Split it into two components:

- $F\cos\theta$ along the line. This only pulls the object away from the pivot or pushes it toward the pivot. It has no turning effect.
- $F\sin\theta$ at right angles to the line. This does all of the turning.

```diagram
view: [-0.8, 7.4, -0.9, 4.2]
width: 380
alt: A bar goes from a pivot at the left to a point at the right. A force F acts at the end of the bar, at an angle theta to the direction of the bar. Its component along the bar is F cos theta, and its component at right angles to the bar is F sin theta.
draw:
  - { type: segment, from: [0, 0], to: [4, 0] }
  - { type: point, at: [0, 0], label: '\text{pivot}' }
  - { type: text, at: [2, -0.45], text: 'r' }
  - { type: vector, from: [4, 0], to: [6.2, 3], color: accent, label: 'F' }
  - { type: segment, from: [4, 0], to: [6.2, 0], dashed: true }
  - { type: segment, from: [6.2, 0], to: [6.2, 3], dashed: true }
  - { type: text, at: [5.2, -0.45], text: 'F\cos\theta' }
  - { type: text, at: [6.85, 1.4], text: 'F\sin\theta' }
  - { type: text, at: [4.75, 0.35], text: '\theta' }
```

So the torque is

$$\tau = rF\sin\theta.$$

Here $\theta$ is the angle between the force and the line from the pivot to the point where the force acts. It is largest for $\theta = 90°$, where $\sin\theta = 1$.

**Perpendicular distance.** There is a second way to see the same formula. The **line of action** of a force is the straight line along which it acts, extended both ways. The *perpendicular distance* from the pivot to this line is $r\sin\theta$. So

$$\tau = \text{force} \times \text{perpendicular distance from the pivot to its line of action}.$$

This is often quicker. For a weight, which acts vertically, the perpendicular distance is simply the *horizontal* distance from the pivot to the center of mass.

If the line of action passes through the pivot, the perpendicular distance is zero and so is the torque. Pushing on the edge of a door, straight toward its hinges, doesn't turn it, however hard you push.

**Clockwise and anticlockwise.** A torque turns an object one way or the other about a pivot. Imagine the pivot held in place, and ask which way the force alone would turn the object: with the hands of a clock, or against them.

To add several torques, choose one direction as positive. The **net torque** is the sum with these signs. The object starts to turn in the direction of the net torque.

**The point matters.** A torque is always *about* a point. The same force has different torques about different points, so say which point you use.

## Method

1. Mark the pivot, and the point where each force acts. The weight of an object acts at its [center of mass](/physics/learn/phys.equilibrium-circular.center-of-mass).
2. For each force, find $r$ in meters and the angle $\theta$ between the force and the line from the pivot. Or find the perpendicular distance to the line of action.
3. Calculate $\tau = rF\sin\theta$, and decide whether it is clockwise or anticlockwise.
4. For the net torque, add the torques with opposite signs for opposite directions. State the direction of the answer.

## Worked examples

### Example 1
A mechanic pulls on the end of a wrench 0.350 m long with a force of 120 N, at 65.0° to the handle. Find the torque about the nut.

1. The angle between the force and the line from the nut is 65.0°.
2. $\tau = rF\sin\theta = 0.350 \times 120 \times \sin 65.0° = 38.1$ N m.

### Example 2
A uniform flagpole 6.00 m long has a mass of 18.0 kg. It leans at 70.0° to the horizontal, with its lower end on the ground. Find the torque of its weight about the lower end.

1. The pole is uniform, so its weight acts at its middle, 3.00 m along the pole.
2. The weight is $18.0 \times 9.80 = 176.4$ N, vertically down.
3. The horizontal distance from the lower end to the center of mass is $3.00\cos 70.0° = 1.026$ m. This is the perpendicular distance to the line of action.
4. $\tau = 176.4 \times 1.026 = 181$ N m, in the direction in which the pole leans.

### Example 3
A horizontal rod can turn about a pivot at its left-hand end. A force of 40.0 N acts vertically down on it, 0.500 m from the pivot. A second force of 35.0 N acts upward, 0.900 m from the pivot, at 50.0° to the rod. Ignore the weight of the rod. Find the net torque about the pivot.

1. The first force turns the rod clockwise: $\tau_1 = 0.500 \times 40.0 = 20.0$ N m.
2. The second force turns it anticlockwise: $\tau_2 = 0.900 \times 35.0 \times \sin 50.0° = 24.13$ N m.
3. The net torque is $24.13 - 20.0 = 4.13$ N m anticlockwise, so the rod starts to turn anticlockwise.

## Watch out
- $\theta$ is the angle to the line *from the pivot*. If the angle is given from the vertical or from another line, find the right one first.
- Convert centimeters to meters.
- A newton meter of torque isn't a joule, although both are N × m. Torque isn't energy.
