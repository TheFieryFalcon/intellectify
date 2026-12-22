---
skill: phys.motion.vectors
status: draft
terms:
  - term: scalar
    definition: A quantity with a size but no direction, such as mass or time.
  - term: vector
    definition: A quantity with both a size and a direction, such as force or velocity.
  - term: magnitude
    definition: The size of a vector, without its direction. It is never negative.
  - term: resultant
    definition: The single vector that has the same effect as two or more vectors added together.
  - term: component
    definition: The part of a vector that acts along a chosen direction. A vector is the sum of its two perpendicular components.
---
## Key ideas

**Scalars and vectors.** A **scalar** has only a size. Mass, time, temperature, distance, speed and energy are scalars. A **vector** has a size and a direction. Force, velocity and acceleration are vectors. "A force of 20 N" isn't complete until you say which way it pushes.

The size of a vector is called its **magnitude**. A vector is drawn as an arrow: its length shows the magnitude and its head shows the direction.

A minus sign alone doesn't make something a vector. A temperature of $-5$ °C is below zero on a scale, but it doesn't point anywhere.

**Vectors along a line.** Along a straight line there are only two directions. Choose one as positive, and give vectors in the other direction a minus sign. Then add as usual.

If right is positive, forces of 30 N to the right and 50 N to the left add to $30 + (-50) = -20$ N. The **resultant**, the single vector with the same effect, is 20 N to the left.

**Adding vectors in two dimensions.** Draw the vectors **head to tail**: start the second where the first ends. The resultant goes from the tail of the first to the head of the last.

```diagram
view: [-0.6, 5.2, -0.7, 3.7]
width: 300
points: { O: [0, 0], A: [4, 0], B: [4, 3] }
alt: A vector a points right and a vector b points up from its head. The resultant goes from the start of a to the head of b.
draw:
  - { type: vector, from: O, to: A, label: 'a', side: right }
  - { type: vector, from: A, to: B, label: 'b', side: right }
  - { type: vector, from: O, to: B, label: 'a + b', color: good }
  - { type: angle, at: A, from: B, to: O, right: true }
```

When the two vectors are perpendicular, the triangle has a right angle. Pythagoras gives the magnitude and tan gives the direction. For 4.0 N to the right and 3.0 N up:

$$R = \sqrt{4.0^2 + 3.0^2} = 5.0\ \text{N}, \qquad \theta = \tan^{-1}\!\left(\frac{3.0}{4.0}\right) = 36.9^\circ \text{ above the horizontal}$$

The magnitudes don't simply add: $4 + 3$ isn't 5. They add only when the vectors point the same way.

**Naming a direction.** "20.0° north of east" means: face east, then turn 20.0° toward north. "West of south" means: face south, then turn toward west. Directions can also be given as an angle to the horizontal.

**Components.** Any vector can be replaced by two perpendicular vectors that add to it. These are its **components**. A vector of magnitude $F$ at an angle $\theta$ to the horizontal has

$$F_x = F\cos\theta \quad \text{(horizontal)}, \qquad F_y = F\sin\theta \quad \text{(vertical)}.$$

```diagram
view: [-0.6, 5.4, -0.8, 3.4]
width: 300
points: { O: [0, 0], X: [4.2, 0], P: [4.2, 2.7] }
alt: A vector F at an angle theta to the horizontal, with a horizontal component along the base and a vertical component up the side.
draw:
  - { type: vector, from: O, to: P, label: 'F' }
  - { type: vector, from: O, to: X, label: 'F\cos\theta', side: right, dashed: true, color: ink }
  - { type: vector, from: X, to: P, label: 'F\sin\theta', side: right, dashed: true, color: ink }
  - { type: angle, at: O, from: X, to: P, label: '\theta', radius: 28 }
```

This is right-angled trigonometry: $F$ is the hypotenuse. The component **next to** the angle uses cos, and the one **opposite** it uses sin. If the angle is measured from the vertical, the vertical component is the one with cos.

**Adding by components.** When vectors aren't perpendicular, split each into components. Add all the horizontal components, with signs, and all the vertical ones. This leaves two perpendicular vectors, which you can combine with Pythagoras.

**Subtracting vectors.** The vector $-\mathbf{b}$ has the same magnitude as $\mathbf{b}$ and points the opposite way. To subtract, add the opposite:

$$\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b}).$$

A ball moves at 6 m s⁻¹ to the right, hits a wall, and moves at 4 m s⁻¹ to the left. With right as positive, its velocity goes from $+6$ to $-4$. The change is $-4 - (+6) = -10$, which is 10 m s⁻¹ to the left, not 2.

In two dimensions, reverse the arrow of the vector you are subtracting, then add head to tail.

## Method

1. Sketch the vectors, and choose positive directions (for example, east and north).
2. If they are along one line, add them with signs.
3. If there are two perpendicular vectors, use Pythagoras and tan.
4. Otherwise, find the components of each vector, add them in each direction, then use Pythagoras and tan.
5. To subtract a vector, reverse it and add.
6. State the magnitude, the unit and the direction.

## Worked examples

### Example 1
A sled is pulled with a force of 90.0 N by a rope at 25.0° above the horizontal. Find the horizontal component of the force.

1. The horizontal component is next to the angle, so use cos.
2. $F_x = 90.0 \cos 25.0^\circ = 81.6$ N in the direction of the pull.

### Example 2
A bird flies at 12.0 m s⁻¹ east, then turns and flies at 9.00 m s⁻¹ north. Find the change in its velocity.

1. The change is final minus initial: 9.00 north minus 12.0 east.
2. Reverse the vector being subtracted: add 9.00 north and 12.0 **west**.
3. These are perpendicular, so the magnitude is $\sqrt{9.00^2 + 12.0^2} = 15.0\ \text{m s}^{-1}$.
4. The direction is $\tan^{-1}\!\left(\dfrac{9.00}{12.0}\right) = 36.9^\circ$ north of west.

### Example 3
Two tugs pull a ship. One pulls with 40.0 kN east and the other with 30.0 kN at 50.0° north of east. Find the resultant force.

1. The second force has components $30.0\cos 50.0^\circ = 19.28$ kN east and $30.0 \sin 50.0^\circ = 22.98$ kN north.
2. Add them: east $40.0 + 19.28 = 59.28$ kN, north $22.98$ kN.
3. The magnitude is $\sqrt{59.28^2 + 22.98^2} = 63.6$ kN.
4. The direction is $\tan^{-1}\!\left(\dfrac{22.98}{59.28}\right) = 21.2^\circ$ north of east.

## Watch out
- Check which side of the triangle the angle is next to before choosing sin or cos.
- A change in velocity can be large even when the speed stays the same, because the direction can change.
