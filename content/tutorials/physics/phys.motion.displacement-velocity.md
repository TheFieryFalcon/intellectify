---
skill: phys.motion.displacement-velocity
status: draft
terms:
  - term: position
    definition: Where an object is, measured from a chosen origin in a stated direction.
  - term: displacement
    definition: The change in an object's position. It is a vector, from the starting point straight to the finishing point.
  - term: distance
    definition: The length of the path an object travels. It is a scalar.
  - term: velocity
    definition: The rate of change of displacement. It is a vector, measured in m s⁻¹.
  - term: speed
    definition: The rate at which distance is covered. It is a scalar, measured in m s⁻¹.
  - term: average velocity
    definition: The total displacement divided by the total time.
  - term: average speed
    definition: The total distance divided by the total time.
---
## Key ideas

**Change is final minus initial.** The symbol $\Delta$ (delta) means "the change in". For any quantity $x$,

$$\Delta x = x_\text{final} - x_\text{initial}.$$

The order matters, because the sign shows which way the quantity changed. If a phone battery goes from 80% to 65%, the change is $65 - 80 = -15$. The minus sign says that it went down.

**Position and displacement.** The **position** of an object is where it is, measured from a chosen origin. Its **displacement** $s$ is the change in its position: final position minus initial position.

A cat walks along a fence from a post at $+2$ m to a post at $+9$ m. Its displacement is $9 - 2 = +7$ m. If it then walks back to the post at $+5$ m, its displacement for the second part is $5 - 9 = -4$ m. For the whole walk, it is $5 - 2 = +3$ m.

Displacement is a vector. It depends only on where the object starts and finishes, not on the path between.

**Distance.** The **distance** is the length of the path traveled. It is a scalar and is never negative. The cat walked $7 + 4 = 11$ m, although its displacement is only 3 m.

The distance equals the magnitude of the displacement only when the object moves in a straight line without turning back.

```diagram
view: [-0.6, 5, -0.7, 3.9]
width: 300
points: { P: [0, 0], C: [4, 0], Q: [4, 3] }
alt: A path goes right from P to a corner and then up to Q. The displacement is the straight arrow from P to Q.
draw:
  - { type: segment, from: P, to: C, dashed: true }
  - { type: segment, from: C, to: Q, dashed: true }
  - { type: vector, from: P, to: Q, label: '\text{displacement}' }
  - { type: text, at: [2, -0.35], text: '\text{path}' }
  - { type: point, at: P, label: 'P', pos: w }
  - { type: point, at: Q, label: 'Q', pos: n }
```

Around a corner, add the parts of the displacement as [vectors](/physics/learn/phys.motion.vectors). A walk of 400 m east and 300 m north has a distance of 700 m, but a displacement of $\sqrt{400^2 + 300^2} = 500$ m.

**Velocity.** **Velocity** is the rate at which displacement changes. For a whole trip, the **average velocity** is

$$v_\text{av} = \frac{\text{displacement} }{\text{time taken} } = \frac{\Delta s}{\Delta t}.$$

It is a vector in the direction of the displacement. If an object ends where it started, its average velocity is zero, however fast it moved on the way.

**Speed.** **Speed** is the rate at which distance is covered. The **average speed** is

$$\text{average speed} = \frac{\text{distance} }{\text{time taken} }.$$

At any one moment, the speed is the magnitude of the velocity. Over a whole trip this needn't be true: the average speed can be larger than the magnitude of the average velocity, because the distance can be larger than the magnitude of the displacement.

**Average speed isn't the average of the speeds.** A car travels 60 km at 30 km h⁻¹, then 60 km at 60 km h⁻¹. The parts take 2 h and 1 h, so the average speed is $\frac{120}{3} = 40$ km h⁻¹, not 45. The car spends more time at the lower speed, so that speed counts for more. Always go back to total distance and total time.

**Units.** 1 km h⁻¹ is 1000 m in 3600 s, so divide by 3.6 to change km h⁻¹ to m s⁻¹, and multiply by 3.6 to go back.

## Method

1. Choose an origin and a positive direction, or sketch the path.
2. For a displacement, use only the starting and finishing positions. For a distance, add the lengths of every part of the path.
3. Find the total time, including any stops.
4. Divide: displacement by time for average velocity, distance by time for average speed.
5. Give a direction with a displacement or a velocity.

## Worked examples

### Example 1
A lizard runs from a position of $+1.20$ m to a position of $-0.60$ m along a wall. Right is positive. Find its displacement.

1. Displacement is final minus initial: $-0.60 - (+1.20) = -1.80$ m.
2. The minus sign means left, so the displacement is 1.80 m to the left.

### Example 2
A swimmer swims 50.0 m along a pool in 40.0 s, then 20.0 m back in 20.0 s. Find the average speed and the average velocity.

1. The distance is $50.0 + 20.0 = 70.0$ m and the total time is 60.0 s.
2. The average speed is $\dfrac{70.0}{60.0} = 1.17\ \text{m s}^{-1}$.
3. The displacement is $50.0 - 20.0 = 30.0$ m in the first direction.
4. The average velocity is $\dfrac{30.0}{60.0} = 0.500\ \text{m s}^{-1}$ in the first direction.

### Example 3
A delivery van travels 18.0 km at 45.0 km h⁻¹, stops for 0.100 h, then travels 12.0 km at 60.0 km h⁻¹. Find its average speed for the whole trip.

1. Find the time for each part: $\dfrac{18.0}{45.0} = 0.400$ h and $\dfrac{12.0}{60.0} = 0.200$ h.
2. Add the stop: $0.400 + 0.100 + 0.200 = 0.700$ h.
3. The total distance is 30.0 km, so the average speed is $\dfrac{30.0}{0.700} = 42.9\ \text{km h}^{-1}$.

## Watch out
- A round trip has zero displacement, so its average velocity is zero but its average speed isn't.
- Include the time spent standing still in the total time.
