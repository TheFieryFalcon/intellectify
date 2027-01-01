---
skill: meth.trigonometry.radians
status: draft
terms:
  - term: radian
    definition: The angle at the center of a circle that cuts off an arc one radius long, about 57.3°.
  - term: arc
    definition: A part of the edge of a circle between two points.
  - term: sector
    definition: The region between two radii of a circle and the arc that joins them, like a slice of pizza.
  - term: chord of a circle
    definition: A straight line segment that joins two points on a circle.
  - term: segment of a circle
    definition: The region between a chord and an arc.
---
## Key ideas

**Measuring an angle with a length.** Degrees come from cutting a full turn into 360 equal parts. The number 360 is only a choice. Radians use the circle itself.

Take a circle with radius $r$, and lay a piece of string of length $r$ along its edge. The angle that this **arc** makes at the center is 1 **radian**. An arc of length $2r$ makes an angle of 2 radians, and so on. So the size of an angle in radians is the number of radius lengths in its arc:

$$\theta = \frac{\text{arc length}}{\text{radius}}.$$

The size of the circle makes no difference. A circle twice as large has an arc twice as long and a radius twice as long, so the ratio is the same.

```diagram
view: [-1.3, 1.6, -1.25, 1.25]
width: 260
alt: "A circle with two radii and the arc between them, all of the same length, making an angle of 1 radian at the center"
points: { O: [0, 0], A: [1, 0], B: [0.5403, 0.8415] }
draw:
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: segment, from: O, to: A, label: r, side: right }
  - { type: segment, from: O, to: B, label: r }
  - { type: parametric, x: 'cos(t)', y: 'sin(t)', t: [0, 1], color: accent }
  - { type: angle, at: O, from: A, to: B, label: '1', radius: 18 }
  - { type: text, at: [1.05, 0.55], text: r, pos: c }
```

**Converting.** The whole edge of a circle has length $2\pi r$, which is $2\pi$ radius lengths. So a full turn is $2\pi$ radians, and

$$360° = 2\pi \text{ radians}, \qquad 180° = \pi \text{ radians}.$$

Everything follows from $180° = \pi$.

- Degrees to radians: multiply by $\dfrac{\pi}{180}$.
- Radians to degrees: multiply by $\dfrac{180}{\pi}$.

One radian is $\dfrac{180°}{\pi} \approx 57.3°$. These angles appear often:

| Degrees | $30°$ | $45°$ | $60°$ | $90°$ | $120°$ | $180°$ | $270°$ | $360°$ |
|---|---|---|---|---|---|---|---|---|
| Radians | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

An angle in radians has no symbol. If an angle is written without a degree sign, it is in radians: $\sin 2$ means the sine of 2 radians.

**Arc length.** Rearrange the definition of the angle. For an angle $\theta$ in radians,

$$\ell = r\theta.$$

**Area of a sector.** A **sector** is the region between two radii and an arc. Its angle is $\theta$ out of a full turn of $2\pi$, so it is the fraction $\dfrac{\theta}{2\pi}$ of the circle:

$$\text{Area} = \frac{\theta}{2\pi} \times \pi r^2 = \frac{1}{2}r^2\theta.$$

Both formulas are true only when $\theta$ is in radians. With degrees, each would need an extra factor of $\dfrac{\pi}{180}$. This is the main reason for using radians.

**Area of a segment.** A **chord of a circle** joins two points on it. The region between a chord and an arc is a **segment of a circle**. To find its area, start with the sector, then take away the triangle made by the chord and the two radii.

```diagram
view: [-1.4, 1.4, -1.25, 1.25]
width: 260
alt: "A circle with a sector of angle theta. The chord joining the ends of the two radii splits the sector into a triangle and a segment"
points: { O: [0, 0], A: [0.9, 0.4359], B: [-0.6, 0.8] }
draw:
  - { type: circle, center: O, radius: 1, color: muted }
  - { type: segment, from: O, to: A, label: r, side: right }
  - { type: segment, from: O, to: B, label: r }
  - { type: segment, from: A, to: B, color: accent }
  - { type: angle, at: O, from: A, to: B, label: '\theta', radius: 16 }
  - { type: text, at: [0.24, 0.79], text: '\text{segment}', pos: c }
```

The triangle has two sides of length $r$ with $\theta$ between them. So its area is $\dfrac{1}{2}r^2\sin\theta$, from the [area formula](/methods/learn/meth.trigonometry.triangles), and

$$\text{Area of segment} = \frac{1}{2}r^2\theta - \frac{1}{2}r^2\sin\theta = \frac{1}{2}r^2(\theta - \sin\theta).$$

A chord cuts a circle into two segments. This formula gives the smaller one when $\theta < \pi$. For the larger one, take the smaller away from the whole circle.

## Method

1. Change the angle to radians.
2. Draw the radii to the ends of the arc or chord, and mark the angle at the center.
3. Break the region into sectors and triangles, to add or take away.
4. For a perimeter, list every edge: arcs, chords and radii.
5. Leave $\pi$ in an exact answer. For a decimal with $\sin\theta$, set the calculator to radians.

If you know the chord but not the angle, draw the line from the center to the middle of the chord. It is perpendicular to the chord and cuts the angle in half, so it makes two right-angled triangles.

## Worked examples

### Example 1
Write $135°$ in radians and $\dfrac{5\pi}{9}$ in degrees.

1. Multiply by $\dfrac{\pi}{180}$: $135 \times \dfrac{\pi}{180} = \dfrac{3\pi}{4}$.
2. Replace $\pi$ with $180°$: $\dfrac{5 \times 180°}{9} = 100°$.

### Example 2
A sector has a radius of 5 cm and an area of 20 cm². Find its angle and its perimeter.

1. Use the area: $\dfrac{1}{2} \times 5^2 \times \theta = 20$, so $\theta = 1.6$ radians.
2. The arc is $\ell = r\theta = 5 \times 1.6 = 8$ cm.
3. The perimeter is the arc and two radii: $8 + 5 + 5 = 18$ cm.

### Example 3
A chord 8 cm long is drawn in a circle with a radius of 5 cm. Find the area of the smaller segment, correct to 2 decimal places.

1. The line from the center to the middle of the chord makes a right-angled triangle, with hypotenuse 5 and one side 4. So $\sin\dfrac{\theta}{2} = \dfrac{4}{5}$.
2. In radians, $\dfrac{\theta}{2} \approx 0.9273$, so $\theta \approx 1.8546$.
3. The area is $\dfrac{1}{2} \times 5^2 \times (\theta - \sin\theta) \approx 12.5 \times (1.8546 - 0.96) \approx 11.18$ cm².

## Watch out
- $\ell = r\theta$ and $\frac{1}{2}r^2\theta$ don't work with degrees.
- Check the calculator's mode. $\sin 2$ is about $0.909$ in radians and $0.035$ in degrees.
- The perimeter of a sector includes the two radii.
