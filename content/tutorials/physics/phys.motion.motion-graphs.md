---
skill: phys.motion.motion-graphs
status: draft
terms:
  - term: displacement-time graph
    definition: A graph of an object's displacement from a fixed point against time. Its gradient is the velocity.
  - term: velocity-time graph
    definition: A graph of an object's velocity against time. Its gradient is the acceleration, and the area under it is the change in displacement.
  - term: acceleration-time graph
    definition: A graph of an object's acceleration against time. The area under it is the change in velocity.
---
## Key ideas

**Displacement-time graphs.** The gradient of a graph is the rise divided by the run. On a **displacement-time graph** the rise is a change in displacement and the run is a time, so

$$\text{gradient} = \frac{\Delta s}{\Delta t} = \text{velocity}.$$

- A steeper line means a faster object.
- A horizontal line has a gradient of zero, so the object is at rest.
- A line that goes down has a negative gradient, so the object is moving in the negative direction.

**Curved graphs.** When the graph curves, the velocity is changing. The gradient of the line that joins two points gives the *average* velocity between them. The velocity at *one moment* is the gradient of the tangent there, the straight line that just touches the curve.

```diagram
view: [-0.8, 7.2, -1.2, 9.6]
width: 300
axes: { x: 't\ (\text{s})', y: 's\ (\text{m})', ticks: 2 }
alt: A curve that gets steeper from the origin, with a tangent at t = 4 that passes through (2, 0) and (6, 8).
draw:
  - { type: function, fn: '0.25x^2', domain: [0, 6] }
  - { type: segment, from: [2, 0], to: [6.4, 8.8], dashed: true }
  - { type: point, at: [4, 4] }
```

This curve gets steeper, so the object is speeding up. The tangent at $t = 4$ s passes through $(2, 0)$ and $(6, 8)$. The velocity at that moment is $\frac{8 - 0}{6 - 2} = 2\ \text{m s}^{-1}$.

**The gradient of a velocity-time graph.** On a **velocity-time graph** the rise is a change in velocity, so the gradient is the **acceleration**. A straight line means a uniform acceleration. A horizontal line means a constant velocity, *not* that the object is at rest. The object is at rest only where the graph meets the time axis.

**The area under a velocity-time graph.** At a constant $5\ \text{m s}^{-1}$ for 4 s, an object moves $5 \times 4 = 20$ m. On the graph, this is the area of a rectangle with height 5 and width 4. The area between any velocity-time graph and the time axis gives the change in displacement, even when the velocity changes. In a very short time the velocity hardly changes, so the area can be cut into thin rectangles, and each gives a small displacement.

Area *below* the time axis counts as negative, because the velocity there is negative.

```diagram
view: [-0.9, 9.8, -4.4, 7.4]
width: 340
axes: { x: 't\ (\text{s})', y: 'v\ (\text{m s}^{-1})', ticks: 2 }
alt: A velocity-time graph that falls in a straight line from 6 at t = 0 to zero at t = 6 and −2 at t = 8. The area above the axis and the area below it are shaded.
draw:
  - { type: region, fn: '6 - x', from: 0, to: 6, color: good }
  - { type: region, fn: '6 - x', from: 6, to: 8, color: bad }
  - { type: function, fn: '6 - x', domain: [0, 8] }
```

Here the object moves forward until $t = 6$ s and then backward. The areas are $\frac{1}{2} \times 6 \times 6 = 18$ and $\frac{1}{2} \times 2 \times 2 = 2$.

- The **displacement** is $18 - 2 = 16$ m.
- The **distance** is $18 + 2 = 20$ m.

**Acceleration-time graphs.** The area under an **acceleration-time graph** is acceleration multiplied by time, which is the *change* in velocity. It doesn't give the velocity itself. Add the change to the initial velocity.

**From one graph to another.** Going from displacement to velocity to acceleration, read **gradients**. Going the other way, read **areas**.

| Displacement-time | Velocity-time | Acceleration-time |
|---|---|---|
| Horizontal line | On the time axis | Zero |
| Sloping straight line | Horizontal line | Zero |
| Curve that gets steeper or less steep steadily | Sloping straight line | Horizontal line |

To draw one graph from another, split the motion at every point where the graph changes direction or shape. Work out the new graph one section at a time.

An object's displacement can't jump, so a displacement-time graph has no breaks. Its velocity can change very quickly, but in reality never instantly.

## Method

1. Read the label on the vertical axis first. The same shape means different things on different graphs.
2. Decide whether you need a gradient or an area.
3. For a gradient, use two points on the line that are far apart. For a curve, use the tangent.
4. For an area, split it into rectangles, triangles and trapeziums. Subtract areas below the axis for a displacement, and add them for a distance.
5. Check the unit: rise ÷ run for a gradient, height × width for an area.

## Worked examples

### Example 1
On a displacement-time graph, a straight line goes from $(2.0\ \text{s}, 9.0\ \text{m})$ to $(8.0\ \text{s}, 3.0\ \text{m})$. Find the velocity.

1. The velocity is the gradient: $\dfrac{3.0 - 9.0}{8.0 - 2.0} = -1.00\ \text{m s}^{-1}$.
2. The minus sign means that the object moves in the negative direction.

### Example 2
A lift's velocity rises in a straight line from 0 to $3.0\ \text{m s}^{-1}$ in 2.0 s, stays at $3.0\ \text{m s}^{-1}$ for 6.0 s, then falls in a straight line to 0 in 1.0 s. Find how far the lift moves.

1. The distance is the area under the velocity-time graph, which is a trapezium.
2. Its parallel sides are the total time, $9.0$ s, and the time at constant velocity, $6.0$ s. Its height is $3.0\ \text{m s}^{-1}$.
3. The area is $\frac{1}{2} \times (9.0 + 6.0) \times 3.0 = 22.5$ m.

### Example 3
A cart moves at $+5.0\ \text{m s}^{-1}$. Its acceleration is $+2.0\ \text{m s}^{-2}$ for 3.0 s, then $-4.0\ \text{m s}^{-2}$ for 4.0 s. Find its final velocity, and describe its velocity-time graph.

1. The first change in velocity is an area of $2.0 \times 3.0 = +6.0$, so the velocity rises to $11.0\ \text{m s}^{-1}$.
2. The second change is $-4.0 \times 4.0 = -16.0$, so the final velocity is $11.0 - 16.0 = -5.00\ \text{m s}^{-1}$.
3. The velocity-time graph is a straight line from 5.0 up to 11.0 at $t = 3.0$ s, then a steeper straight line down to $-5.0$ at $t = 7.0$ s. It crosses the time axis on the way, where the cart turns around.

## Watch out
- Where two displacement-time graphs cross, the objects are at the same place. Where two velocity-time graphs cross, they have the same velocity but may be far apart.
- A velocity-time graph that slopes down toward the time axis shows an object slowing down, not one moving backward.
