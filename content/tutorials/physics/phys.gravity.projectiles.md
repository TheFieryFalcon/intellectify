---
skill: phys.gravity.projectiles
status: draft
terms:
  - term: projectile
    definition: An object that moves through the air with only gravity acting on it, once it has been launched.
  - term: range
    definition: The horizontal distance that a projectile travels before it lands.
---
## Key ideas

**Two motions at once.** A **projectile** is an object that has been thrown, hit or dropped, and then moves with only gravity acting on it. Air resistance is ignored unless a question mentions it.

Gravity pulls straight down. It has no horizontal component, so it can't change the horizontal velocity. This splits the motion into two parts that don't affect each other:

- **horizontally**, no force acts, so the velocity is constant
- **vertically**, the acceleration is $9.80\ \text{m s}^{-2}$ down, as in [vertical motion](/physics/learn/phys.motion.vertical-motion).

Only the *time* is the same in both.

Drop one ball, and at the same moment push another sideways off the same table. They hit the floor together. The sideways push makes no difference to the vertical motion.

**Components of the launch.** A projectile is launched at a speed $u$, at an angle $\theta$ above the horizontal. Split its velocity into [components](/physics/learn/phys.motion.vectors):

$$u_x = u\cos\theta, \qquad u_y = u\sin\theta$$

Then use a separate equation for each direction. With up as positive and $a = -9.80\ \text{m s}^{-2}$:

| | Horizontal | Vertical |
|---|---|---|
| Velocity | $v_x = u_x$ | $v_y = u_y + at$ |
| Displacement | $s_x = u_xt$ | $s_y = u_yt + \frac{1}{2}at^2$ |
| Without the time | | $v_y^2 = u_y^2 + 2as_y$ |

For a horizontal launch, $u_y = 0$.

```diagram
view: [-0.9, 9.4, -1, 4.4]
width: 420
alt: The curved path of a projectile. At the start, the velocity points up and to the right. At the top, the velocity is horizontal. At the end, it points down and to the right. The horizontal component is the same at all three points.
draw:
  - { type: segment, from: [-0.6, 0], to: [9.2, 0], color: muted }
  - { type: function, fn: '3x/2 - 3x^2/16', domain: [0, 8], color: accent }
  - { type: vector, from: [0, 0], to: [1.3, 1.95] }
  - { type: vector, from: [0, 0], to: [1.3, 0], label: 'u_x' }
  - { type: vector, from: [0, 0], to: [0, 1.95], label: 'u_y' }
  - { type: vector, from: [4, 3], to: [5.3, 3], label: 'u_x' }
  - { type: point, at: [4, 3] }
  - { type: text, at: [4, 3.7], text: 'v_y = 0' }
  - { type: vector, from: [7, 1.31], to: [8.3, 1.31] }
  - { type: vector, from: [7, 1.31], to: [8.3, -0.16] }
```

**The highest point.** At the top, the vertical velocity is zero for a moment. The projectile isn't at rest, because it still has its horizontal velocity $u_x$. Its acceleration is still $9.80\ \text{m s}^{-2}$ down.

**Level ground.** If a projectile lands at the height from which it was launched, the path is symmetrical. The way down takes as long as the way up, and it lands with the launch speed at the same angle below the horizontal. The horizontal distance is the **range**.

For a fixed speed, the range on level ground is the largest at 45°. Two angles that add to 90°, such as 30° and 60°, give the same range.

**Landing at a different height.** From a cliff, or onto a roof, the path isn't symmetrical. Use $s_y = u_yt + \frac{1}{2}at^2$ for the whole flight, with $s_y$ negative if it lands lower. This is a quadratic in $t$. Solve it with a calculator and keep the solution that fits.

**Velocity at a point.** Find $v_x$ and $v_y$ at that moment, then combine them:

$$v = \sqrt{v_x^2 + v_y^2}, \qquad \tan\alpha = \frac{v_y}{v_x}$$

Give the angle with a direction, such as "40° below the horizontal".

**Energy.** If you need only a speed and a height, energy is quicker:

$$\frac{1}{2}mv^2 + mgh = \frac{1}{2}mu^2 + mgh_0$$

The mass cancels. The angle doesn't appear, so all launches at the same speed from the same height reach the ground at the same speed. Energy can't tell you the direction or the time.

**With air resistance.** Air resistance acts against the motion. It reduces the horizontal velocity all the way, so the range and the height are smaller, and the way down is steeper than the way up.

## Method

1. Choose the positive directions. Write down $u_x$ and $u_y$.
2. List what you know horizontally and vertically, in two columns.
3. Find the time from the direction in which you know enough, usually the vertical one.
4. Use this time in the other direction.
5. For a velocity, combine the two components at the end.

## Worked examples

### Example 1
A ball rolls off a table 0.800 m high at $2.50\ \text{m s}^{-1}$. Find how far from the table it lands.

1. Vertically, from rest: $0.800 = \frac{1}{2} \times 9.80 \times t^2$, so $t = 0.4041$ s.
2. Horizontally: $s_x = 2.50 \times 0.4041 = 1.01$ m.

### Example 2
A football is kicked at $20.0\ \text{m s}^{-1}$, at 35.0° above level ground. Find its range.

1. $u_x = 20.0\cos 35.0° = 16.38\ \text{m s}^{-1}$ and $u_y = 20.0\sin 35.0° = 11.47\ \text{m s}^{-1}$
2. It lands at the same height: $0 = 11.47t - 4.90t^2$, so $t = \dfrac{11.47}{4.90} = 2.341$ s.
3. $s_x = 16.38 \times 2.341 = 38.4$ m

### Example 3
A stone is thrown at $15.0\ \text{m s}^{-1}$, at 30.0° above the horizontal, from a cliff 25.0 m above the sea. Find the time until it reaches the water, and its speed there.

1. $u_y = 15.0\sin 30.0° = 7.50\ \text{m s}^{-1}$. The water is 25.0 m *below*, so $s_y = -25.0$ m.
2. $-25.0 = 7.50t - 4.90t^2$. The solutions are $t = 3.15$ s and $t = -1.62$ s. The time is 3.15 s.
3. Energy gives the speed: $v^2 = 15.0^2 + 2 \times 9.80 \times 25.0 = 715$, so $v = 26.7\ \text{m s}^{-1}$.

## Watch out
- Never mix horizontal and vertical values in one equation of motion. Only the time belongs in both.
- The speed at the highest point is $u\cos\theta$, not zero.
- Check the sign of $s_y$ when the landing point is lower than the launch.
