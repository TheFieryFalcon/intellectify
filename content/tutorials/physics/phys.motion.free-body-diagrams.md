---
skill: phys.motion.free-body-diagrams
status: draft
terms:
  - term: force
    definition: A push or a pull of one object on another. It is a vector, measured in newtons (N).
  - term: free body diagram
    definition: A diagram of one object alone, with an arrow for every force that acts on it.
  - term: net force
    definition: The vector sum of all the forces on an object, also called the resultant force.
  - term: weight
    definition: The force of gravity on an object. It acts straight down.
  - term: normal force
    definition: The push of a surface on an object that touches it, at right angles to the surface.
  - term: friction
    definition: The force of a surface on an object along the surface, opposite to the way the object slides or tends to slide.
  - term: tension
    definition: The pull of a rope, string or cable on an object, along the rope and away from the object.
---
## Key ideas

**Every force comes from another object.** A **force** is a push or a pull of one object *on* another. If you can't name the object that causes it, it isn't a force. A ball flying through the air has no "force of the throw" on it. The hand that threw it stopped pushing when the ball left it.

**The common forces.** Gravity acts on an object from a distance. Every other force here needs contact.

| Force | Caused by | Direction |
|---|---|---|
| **Weight** ($W$) | The Earth | Straight down |
| **Normal force** ($N$) | A surface that the object touches | At right angles to the surface, away from it |
| **Friction** ($F_f$) | A surface that the object touches | Along the surface, opposite to sliding |
| **Tension** ($T$) | A rope, string or cable | Along the rope, away from the object |
| Air resistance | The air | Opposite to the motion |
| Applied force | A person, an engine, another object | The way it pushes or pulls |

"Normal" here means "at right angles". On a slope, the normal force isn't vertical.

**Free body diagrams.** A **free body diagram** shows *one* object, usually as a dot or a box, with an arrow for every force *on* it. Leave out the forces that the object exerts on other things. Leave out its velocity too, since that isn't a force.

Each arrow starts at the object, points the way the force acts and has a label. A longer arrow shows a larger force.

```diagram
view: [-4, 4.4, -3.2, 3.2]
width: 320
alt: A box with four forces. Weight W points down, the normal force N points up, a rope's tension T points right and up, and friction points left.
draw:
  - { type: polygon, points: [[-0.6, -0.4], [0.6, -0.4], [0.6, 0.4], [-0.6, 0.4]], fill: true }
  - { type: vector, from: [0, -0.4], to: [0, -2.8], label: 'W' }
  - { type: vector, from: [0, 0.4], to: [0, 1.9], label: 'N' }
  - { type: vector, from: [0.6, 0.2], to: [3, 1.6], label: 'T' }
  - { type: vector, from: [-0.6, 0], to: [-2.4, 0], label: 'F_f' }
```

This is a box being pulled along rough ground by a rope at an angle. The four things that act on it are the Earth, the ground (twice: a normal force and friction) and the rope.

**Net force.** The **net force** is the vector sum of all the forces on the object. Find it from the diagram as you would add any [vectors](/physics/learn/phys.motion.vectors):

- split any force at an angle into components
- add the horizontal components, and add the vertical ones
- combine the two totals if neither is zero.

If the box stays on level ground, its vertical forces must balance. The rope pulls partly upward, so the ground doesn't have to push as hard. Here $N$ is *less* than $W$. Don't assume that the normal force equals the weight: work it out from the vertical forces.

**When the net force is zero.** For an object at rest that stays at rest, the forces balance in every direction. This lets you find an unknown force.

**Choosing the object.** When several things touch each other, choose one of them, or a group, and draw only the forces on it from *outside*. Forces between the members of a group don't appear on the group's diagram. Choosing a different object often makes a hard problem easy.

## Method

1. Choose one object, or a group that you treat as one.
2. Draw its weight straight down.
3. Go around it. For each thing that touches it, draw the force from that thing.
4. Check each arrow by asking "what causes this?". Remove any that have no answer.
5. Choose two perpendicular directions, split the forces into components, and add in each direction.

## Worked examples

### Example 1
A fish hangs at rest from a fishing line. Its weight is 32 N. Name the forces on it, and give their sizes.

1. The Earth pulls it down with its weight, 32 N.
2. The line pulls it up with a tension.
3. It stays at rest, so the net force is zero, and the tension is 32 N.

### Example 2
A trolley has a weight of 90.0 N. It is pulled along level ground by a force of 40.0 N at 35.0° above the horizontal, and friction on it is 12.0 N. Find the normal force and the net force.

1. The pull has components $40.0\cos 35.0^\circ = 32.8$ N horizontally and $40.0\sin 35.0^\circ = 22.9$ N upward.
2. The vertical forces balance: $N + 22.9 = 90.0$, so $N = 67.1$ N.
3. The net force is horizontal: $32.8 - 12.0 = 20.8$ N in the direction of the pull.

### Example 3
Two boxes are stacked on the floor. The upper box has a weight of 50 N and the lower one 80 N. Find the force from the floor on the lower box.

1. Take both boxes together as one object. The forces from outside are the total weight, $50 + 80 = 130$ N down, and the push of the floor, up.
2. The boxes stay at rest, so the push of the floor is 130 N up.
3. Check with the lower box alone: its weight (80 N) and the push of the upper box (50 N) act down, and 130 N acts up. They balance.

## Watch out
- Don't draw a force just because the object is moving. Motion doesn't need a force in the same direction.
- Don't draw both a force and its components as separate forces. Use one or the other.
