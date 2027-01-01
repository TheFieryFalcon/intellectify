---
skill: phys.equilibrium-circular.center-of-mass
status: draft
terms:
  - term: center of mass
    definition: The point of an object where its whole weight seems to act. The object balances if it is held up at or directly below this point.
  - term: base
    definition: The area under an object, bounded by its outermost points of contact with the ground.
  - term: stable
    definition: Describes an object that returns to its position after a small tilt.
---
## Key ideas

**Center of mass.** Gravity pulls on every part of an object. For working out how the object balances, all of these small forces can be replaced by one force: the whole weight, acting at a single point. This point is the **center of mass**.

Balance a ruler on your finger. It stays level only when your finger is under the middle, because that is where its weight seems to act.

**Where it is.** In a *uniform* object, the mass is spread evenly. If a uniform object is symmetrical, its center of mass is at its center: the middle of a ruler, or the point where the diagonals of a door cross.

- If one end is heavier, the center of mass is closer to that end. A hammer balances close to its head.
- The center of mass can be at a point where there is no material. For a uniform ring, it is at the center of the hole.
- It moves when mass is moved or added. Raise your arms and your center of mass rises.

**Hanging objects.** Hang an object from a pin so that it can swing freely. It comes to rest with its center of mass directly below the pin. In any other position, the weight acts to one side of the pin and swings the object back.

This gives a way to find the center of mass of a flat shape. Hang it from one point and draw a vertical line down from the pin. Do the same from a second point. The center of mass is on both lines, so it is where they cross.

**Toppling.** The **base** of an object is the area bounded by its outermost points of contact with the ground. For a chair, this is the whole rectangle between its four legs, not only the feet.

Tilt a box about one edge. The edge on the ground is now the point that it turns about, and the weight acts vertically down from the center of mass.

```diagram
view: [-1.4, 9.2, -0.9, 4.2]
width: 420
alt: Two tilted boxes. The left box is tilted a little, and the vertical line down from its center of mass meets the ground on the box's side of the edge it rests on. The right box is tilted a lot, and the vertical line falls outside that edge.
draw:
  - { type: segment, from: [-1.3, 0], to: [9.1, 0], color: muted }
  - { type: polygon, points: [[0, 0], [1.93, 0.52], [1.16, 3.42], [-0.78, 2.9]], fill: true }
  - { type: point, at: [0.58, 1.71] }
  - { type: vector, from: [0.58, 1.71], to: [0.58, 0], color: accent }
  - { type: text, at: [0.6, -0.5], text: '\text{falls back}' }
  - { type: polygon, points: [[6.6, 0], [8.01, 1.41], [5.89, 3.54], [4.48, 2.12]], fill: true }
  - { type: point, at: [6.25, 1.77] }
  - { type: vector, from: [6.25, 1.77], to: [6.25, 0], color: accent }
  - { type: text, at: [6.6, -0.5], text: '\text{topples}' }
```

- **On the left**, the vertical line through the center of mass still passes *inside* the base, on the box's side of the edge. The weight turns the box back to where it was.
- **On the right**, the line passes *outside* the base. The weight turns the box further over, and it topples.

An object is about to topple when its center of mass is directly above the edge that it is turning about.

**The largest tilt.** Let the center of mass be a height $h$ above the base, and a horizontal distance $d$ from the edge, measured when the object stands upright. At the moment when it is about to topple, it has turned through the angle $\theta$ with

$$\tan\theta = \frac{d}{h}.$$

This comes from the right-angled triangle between the edge, the center of mass and the foot of the line from the center of mass to the base. The larger this angle, the more the object can be tilted before it topples. The same angle is the steepest slope that the object can stand on, if it doesn't slide.

**What makes an object stable.** An object is **stable** if it returns to its position after a small tilt. It is more stable when it can be tilted further. From $\tan\theta = \dfrac{d}{h}$, there are two ways to make this happen:

- a **wider base** (larger $d$)
- a **lower center of mass** (smaller $h$).

A racing car has both. The mass alone doesn't matter: a heavy box and a light box of the same shape topple at the same angle.

## Method

1. Find the center of mass. Use symmetry for a uniform object.
2. Find the edge of the base that the object would turn about.
3. Imagine a vertical line down from the center of mass. Inside the base, the object returns or stays. Outside, it topples.
4. For the largest tilt, use $\tan\theta = \dfrac{d}{h}$, with $d$ measured from the center of mass to that edge, not across the whole base.

## Worked examples

### Example 1
A uniform crate is 0.80 m wide and 1.50 m tall. Find the largest angle through which it can be tilted about a lower edge without toppling.

1. The crate is uniform, so its center of mass is at its center: $h = 0.75$ m above the base and $d = 0.40$ m from the edge.
2. $\tan\theta = \dfrac{0.40}{0.75}$, so $\theta = 28.1°$.

### Example 2
A tourist bus has wheels 2.10 m apart. It mustn't topple on a sideways slope of up to 35.0°. Find the greatest height of its center of mass above the road. Assume that this point is midway between the wheels.

1. The center of mass is $d = \dfrac{2.10}{2} = 1.05$ m from the line of the lower wheels.
2. At the largest angle, $\tan 35.0° = \dfrac{1.05}{h}$.
3. $h = \dfrac{1.05}{\tan 35.0°} = 1.50$ m.

### Example 3
Passengers on a double-decker bus are asked to fill the lower deck before the upper one. Explain why.

1. Passengers on the upper deck raise the center of mass of the bus and its passengers. Passengers on the lower deck keep it low.
2. The base is the same, so a lower center of mass means a larger angle $\theta$ in $\tan\theta = \dfrac{d}{h}$.
3. So with the lower deck full, the bus can lean further before the vertical line through its center of mass passes outside its wheels. It is less likely to topple.

## Watch out
- Use half the width of a symmetrical object for $d$, not the whole width.
- The center of mass doesn't have to be above the middle of the base, or even inside the object.
- "It topples because it is heavy" isn't an explanation. Say where the vertical line through the center of mass passes.
