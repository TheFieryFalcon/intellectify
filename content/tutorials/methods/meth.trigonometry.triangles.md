---
skill: meth.trigonometry.triangles
status: draft
terms:
  - term: hypotenuse
    definition: The longest side of a right-angled triangle, opposite the right angle.
  - term: angle of elevation
    definition: The angle measured up from the horizontal to a line of sight.
  - term: angle of depression
    definition: The angle measured down from the horizontal to a line of sight.
  - term: angle of inclination
    definition: The angle from the positive direction of the x-axis, counterclockwise, to a line. It is between 0° and 180°.
  - term: sine rule
    definition: In any triangle, each side divided by the sine of the opposite angle gives the same number.
  - term: cosine rule
    definition: In any triangle, a² = b² + c² − 2bc cos A, where a is the side opposite A.
  - term: ambiguous case
    definition: Two sides and an angle that isn't between them, which can fit two different triangles.
---
## Key ideas

**Right-angled triangles.** In a right-angled triangle, the **hypotenuse** is the side opposite the right angle. Choose one of the other angles, $\theta$. The three ratios compare the sides as seen from $\theta$:

$$\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}.$$

To find an angle from a ratio, use the inverse keys on the calculator. If $\sin\theta = 0.6$, then $\theta = \sin^{-1} 0.6 \approx 36.9°$.

An **angle of elevation** is measured up from the horizontal, and an **angle of depression** is measured down from the horizontal.

**Gradient and angle of inclination.** The **angle of inclination** of a line is the angle $\theta$ measured counterclockwise from the positive direction of the $x$-axis to the line. If the line rises, draw a right-angled triangle under it. The rise is opposite $\theta$ and the run is adjacent to it, so

$$m = \frac{\text{rise}}{\text{run}} = \tan\theta.$$

If the gradient is negative, the angle is obtuse. Find the acute angle that the line makes with the $x$-axis, then take it from $180°$. For $m = -1$ the acute angle is $45°$, so $\theta = 135°$.

**Obtuse angles.** A triangle can have an obtuse angle, so we need sines and cosines for these too. A calculator gives them, and they follow two rules:

$$\sin(180° - \theta) = \sin\theta, \qquad \cos(180° - \theta) = -\cos\theta.$$

So $\sin 150° = \sin 30°$, but $\cos 150° = -\cos 30°$. An angle and the angle that adds to $180°$ with it have the same sine. The cosine tells them apart: it is positive for acute angles and negative for obtuse ones.

**Naming a triangle.** In triangle $ABC$, side $a$ is opposite angle $A$, side $b$ is opposite $B$, and side $c$ is opposite $C$.

```diagram
view: [-0.8, 6.8, -0.8, 4]
width: 320
alt: "Triangle ABC with base AB of length c, sides a and b, and a dashed height h from C to AB"
points: { A: [0, 0], B: [6, 0], C: [2, 3.2], F: [2, 0] }
draw:
  - { type: polygon, points: [A, B, C] }
  - { type: segment, from: C, to: F, dashed: true, label: h }
  - { type: angle, at: F, from: B, to: C, right: true }
  - { type: text, at: [3.6, -0.4], text: c, pos: c }
  - { type: text, at: [4.3, 1.9], text: a, pos: c }
  - { type: text, at: [0.7, 1.9], text: b, pos: c }
  - { type: point, at: A, label: A, pos: sw }
  - { type: point, at: B, label: B, pos: se }
  - { type: point, at: C, label: C, pos: n }
```

**Area.** Draw the height $h$ from $C$ to $AB$. In the left triangle, $\sin A = \dfrac{h}{b}$, so $h = b\sin A$. Then the area, half of base times height, is

$$\text{Area} = \frac{1}{2}bc\sin A.$$

Here $b$ and $c$ are two sides and $A$ is the angle **between** them. If $A$ is obtuse, the height falls outside the triangle, but $\sin(180° - A) = \sin A$ makes the formula work in the same way.

**The sine rule.** The same height can be written from the right triangle: $h = a\sin B$. So $b\sin A = a\sin B$. Divide both sides by $\sin A\sin B$, and do the same with another height, to get the **sine rule**:

$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}.$$

Use it when you know one side and the angle opposite it.

**The cosine rule.** Let $F$ be the foot of the height, with $AF = x$, so $FB = c - x$. Pythagoras in each small triangle gives

$$h^2 = b^2 - x^2 \qquad \text{and} \qquad a^2 = h^2 + (c - x)^2.$$

Substitute the first into the second: $a^2 = b^2 - x^2 + c^2 - 2cx + x^2 = b^2 + c^2 - 2cx$. Since $x = b\cos A$, this is the **cosine rule**:

$$a^2 = b^2 + c^2 - 2bc\cos A.$$

It is Pythagoras with a correction for angles that aren't $90°$. If $A$ or $B$ is obtuse, the height falls outside the triangle, but the same steps give the same rule, because $\cos(180° - A) = -\cos A$.

To find an angle from three sides, rearrange it:

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc}.$$

**The ambiguous case.** Suppose you know two sides and an angle that isn't between them: $A = 40°$, $a = 5$ and $b = 7$. The sine rule gives $\sin B = \dfrac{7\sin 40°}{5} \approx 0.8999$. Two angles have this sine: $B \approx 64.1°$ and $B \approx 180° - 64.1° = 115.9°$. Both leave room for a third angle, so there are two triangles.

```diagram
view: [-0.8, 9.6, -0.9, 5.3]
width: 360
alt: "Side AC at 40 degrees to a horizontal ray from A. Two equal segments from C meet the ray at two different points, B1 and B2"
points: { A: [0, 0], C: [5.362, 4.4995], P: [3.1818, 0], Q: [7.5422, 0], R: [9.3, 0] }
draw:
  - { type: segment, from: A, to: R, color: muted }
  - { type: segment, from: A, to: C, label: '7' }
  - { type: segment, from: C, to: P, color: accent, label: '5', side: right }
  - { type: segment, from: C, to: Q, color: accent, label: '5' }
  - { type: angle, at: A, from: R, to: C, label: '40°', radius: 24 }
  - { type: point, at: A, label: A, pos: sw }
  - { type: point, at: C, label: C, pos: n }
  - { type: point, at: P, label: 'B_2', pos: s }
  - { type: point, at: Q, label: 'B_1', pos: s }
```

This is the **ambiguous case**. The side $a$ can swing to meet the base at two points. If $a \ge b$, only one triangle fits. If $a$ is too short to reach the base, none does.

## Method

Draw the triangle and mark what you know. Then choose:

| You know | Use |
|---|---|
| a right angle | sin, cos, tan or Pythagoras |
| a side and its opposite angle, and one more side or angle | the sine rule |
| two sides and the angle between them | the cosine rule for the third side |
| three sides | the cosine rule for an angle |
| two sides and the angle between them, and you want the area | $\frac{1}{2}bc\sin A$ |

If you find an angle with the sine rule, check whether the obtuse angle also fits. Keep full calculator values until the last step.

## Worked examples

### Example 1
In triangle $ABC$, $A = 50°$, $B = 60°$ and $a = 8$ cm. Find $b$.

1. We know $a$ and its opposite angle, so use the sine rule: $\dfrac{b}{\sin 60°} = \dfrac{8}{\sin 50°}$.
2. Multiply by $\sin 60°$: $b = \dfrac{8\sin 60°}{\sin 50°} \approx 9.04$ cm.

### Example 2
Two sides of a triangle are 6 cm and 10 cm, with an angle of $110°$ between them. Find the third side and the area.

1. The angle is between the known sides, so use the cosine rule: $c^2 = 6^2 + 10^2 - 2 \times 6 \times 10 \times \cos 110°$.
2. $\cos 110°$ is negative, so the last term adds: $c^2 \approx 136 + 41.04 = 177.04$, and $c \approx 13.31$ cm.
3. The area is $\dfrac{1}{2} \times 6 \times 10 \times \sin 110° \approx 28.19$ cm².

### Example 3
In triangle $ABC$, $A = 32°$, $a = 6$ cm and $b = 9$ cm. Find the possible sizes of $B$.

1. By the sine rule, $\sin B = \dfrac{9\sin 32°}{6} \approx 0.7949$.
2. The acute solution is $B \approx 52.6°$. The other is $180° - 52.6° = 127.4°$.
3. Check the angle sum. $32° + 127.4° = 159.4°$ is less than $180°$, so the obtuse angle also fits. $B$ is about $52.6°$ or $127.4°$.

## Watch out
- The angle in the area formula and in $b^2 + c^2 - 2bc\cos A$ must be between the two sides.
- Set the calculator to degrees.
- The sine rule never tells you that an angle is obtuse. Check, or use the cosine rule.
