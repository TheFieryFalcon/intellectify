---
skill: meth.trigonometry.modeling
status: draft
terms:
  - term: trigonometric model
    definition: A sine or cosine function used to describe a quantity that rises and falls in a regular cycle.
---
## Key ideas

**Quantities that go in cycles.** The depth of water in a harbor, the hours of daylight through a year and the height of a seat on a Ferris wheel all rise and fall in a pattern that repeats. A sine or cosine graph has this shape. So we can use one as a **trigonometric model**:

$$y = a\cos b(t - c) + d \qquad \text{or} \qquad y = a\sin b(t - c) + d.$$

Here $t$ is usually the time, and the angle $b(t - c)$ is in radians. We take $a > 0$ and $b > 0$.

**What each number says about the situation.** These are the numbers from the [graphs of sine and cosine](/methods/learn/meth.trigonometry.graphs).

- $d$ is the middle value, halfway between the highest and the lowest.
- $a$, the amplitude, is how far the quantity goes above and below the middle value. So the highest value is $d + a$ and the lowest is $d - a$.
- The time for one full cycle is the period, $\dfrac{2\pi}{b}$. So $b = \dfrac{2\pi}{\text{period}}$.
- $c$ fixes when the cycle starts. The cosine form is at its highest at $t = c$. The sine form is at its middle value at $t = c$, and rising.

```diagram
view: [-1.2, 15.5, -0.8, 7]
width: 400
axes: { x: 't', y: 'y', ticks: [2, 1] }
alt: "The graph of y = 2 cos(pi/6 (t - 3)) + 4, with its highest point at t = 3, its lowest at t = 9, and a dashed line at the middle value 4"
points: { H: [3, 6], L: [9, 2] }
draw:
  - { type: function, fn: '2cos(pi/6*(x - 3)) + 4', domain: [0, 15], color: accent }
  - { type: line, y: 4, dashed: true, color: muted }
  - { type: point, at: H, label: '\text{highest}', pos: n }
  - { type: point, at: L, label: '\text{lowest}', pos: s }
```

In this graph $d = 4$, $a = 2$ and $c = 3$. From the highest point to the next lowest is 6 units of time. That is half a cycle, so the period is 12 and $b = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$.

**Finding the period from a description.** One full cycle takes you back to the same place, moving in the same direction. Watch for descriptions that give only a part of it:

- from a highest value to the next lowest value is half a period
- from the middle value to the next highest value is a quarter of a period.

**Which form to use.** Look at what you know about the start of the cycle.

| At time $c$, the quantity is | Use |
|---|---|
| at its highest | $a\cos b(t - c) + d$ |
| at its lowest | $-a\cos b(t - c) + d$ |
| at its middle value and rising | $a\sin b(t - c) + d$ |
| at its middle value and falling | $-a\sin b(t - c) + d$ |

A minus sign in front turns the wave upside down. That is why it starts at the lowest value, or falls first.

Different equations can describe the same wave, because sine and cosine are the same curve moved sideways. Any correct form is fine.

**When does the model reach a value?** Put the value in place of $y$ and solve the [trigonometric equation](/methods/learn/meth.trigonometry.equations). In each cycle there are usually two times, one on the way up and one on the way down.

**When is it above a value?** Find the two times first. Then use the shape of the graph to decide whether the quantity is above the value between those times or outside them. The highest point is always in the middle of the time above.

**How far to trust a model.** A model is a simplification. Real tides aren't all the same height, and one day can be hotter than the day before. So a model gives a good estimate near the data it was made from, and it can be wrong far from there. If the time is a whole number of days, a graph of the model is only a guide between those days.

## Method

To build a model:

1. Find the highest and lowest values. Then $d$ is halfway between them, and $a$ is half the difference.
2. Find the period. Then $b = \dfrac{2\pi}{\text{period}}$.
3. Choose the form from the table, and read $c$.
4. Check the model at another time you know.

To use a model:

1. For the value at a time, substitute $t$. Set the calculator to radians.
2. For the time of a value, solve the equation, and list every solution in the time you were given.
3. Answer the question that was asked: a clock time, a length of time or a number of days, with units.

## Worked examples

### Example 1
The height of a drone is $h = 9 + 4\sin\dfrac{\pi t}{10}$ meters after $t$ seconds. Find its greatest height and the time for one cycle.

1. The middle value is 9 and the amplitude is 4, so the greatest height is $9 + 4 = 13$ m.
2. The period is $2\pi \div \dfrac{\pi}{10} = 20$ s.

### Example 2
The water in a harbor is 9 m deep at high tide, at 1 am. At the next low tide, at 7 am, it is 3 m deep. Find a model for the depth $D$ in meters, $t$ hours after midnight.

1. The middle value is $d = \dfrac{9 + 3}{2} = 6$, and the amplitude is $a = \dfrac{9 - 3}{2} = 3$.
2. From high to low is half a period, 6 hours. So the period is 12 hours, and $b = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$.
3. We know when the depth is highest, at $t = 1$. So use a cosine with $c = 1$: $D = 3\cos\dfrac{\pi}{6}(t - 1) + 6$.
4. Check at $t = 7$: $3\cos\pi + 6 = 3$. ✓

### Example 3
For how long in each cycle is the harbor in Example 2 less than 4.5 m deep?

1. Find when the depth is exactly 4.5 m: $3\cos\dfrac{\pi}{6}(t - 1) + 6 = 4.5$, so $\cos\dfrac{\pi}{6}(t - 1) = -\dfrac{1}{2}$.
2. In the first turn, the angle is $\dfrac{2\pi}{3}$ or $\dfrac{4\pi}{3}$. So $t - 1 = 4$ or $8$, and $t = 5$ or $9$.
3. Low tide is at $t = 7$, between these times. So the water is less than 4.5 m deep from 5 am to 9 am, which is 4 hours in each cycle.

## Watch out
- $b$ isn't the period. It is $\frac{2\pi}{\text{period}}$.
- A diameter is twice the amplitude, not the amplitude.
- Give the time that was asked for: a solution $t = 5$ may mean 5 am, or 5 hours after something else.
