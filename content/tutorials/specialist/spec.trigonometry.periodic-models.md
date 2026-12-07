---
skill: spec.trigonometry.periodic-models
status: draft
terms:
  - term: sinusoidal model
    definition: A model of the form y = A sin(k(t − h)) + D or y = A cos(k(t − h)) + D for a quantity that rises and falls in a regular cycle.
  - term: frequency
    definition: The number of cycles in one unit of time; it is 1 divided by the period.
---
## Key ideas

**The model.** Many quantities rise and fall in a regular cycle: the depth of water at a harbor, the hours of daylight through a year, the height of a seat on a Ferris wheel. A **sinusoidal model** describes them with a transformed sine or cosine:
$$y = A\cos(k(t - h)) + D$$
or
$$y = A\sin(k(t - h)) + D.$$
Here $t$ is usually time, and the angle $k(t - h)$ is in radians. We take $A > 0$ and $k > 0$.

**What each number means.** Each number controls one feature of the cycle.
- **$D$ gives the mean line** $y = D$, the average level the quantity swings around. Cosine and sine run from $-1$ to $1$, so $y$ runs from $D - A$ to $D + A$. The mean line is halfway between: $D = \dfrac{\text{max} + \text{min}}{2}$.
- **$A$ is the amplitude**, how far the quantity swings above or below the mean line. It is half the gap between the highest and lowest values: $A = \dfrac{\text{max} - \text{min}}{2}$.
- **$k$ sets how fast it cycles.** One full cycle is when the angle $k(t - h)$ grows by $2\pi$. That happens when $t$ grows by $\dfrac{2\pi}{k}$, so the period is $T = \dfrac{2\pi}{k}$. Turned around, $k = \dfrac{2\pi}{T}$.
- **$h$ sets when the cycle starts.** At $t = h$ the angle is 0. Since $\cos 0 = 1$, the cos model is at a **maximum** at $t = h$. Since $\sin 0 = 0$ and sine is increasing there, the sin model is **on the mean line, going up** at $t = h$.

So choose the cos form when you know when a maximum happens, and the sin form when you know when the quantity crosses its average going up. If you know when a minimum happens, use the cos form with $-A$ in front: $y = -A\cos(k(t - h)) + D$ is at its lowest at $t = h$.

**Frequency.** The **frequency** is the number of cycles in one unit of time, $\dfrac{1}{T}$. A period of 12 hours is a frequency of $\dfrac{1}{12}$ cycle per hour.

**Useful facts about one cycle.** A maximum and the next minimum are half a period apart. The quantity crosses the mean line a quarter period after a maximum. So if a question gives a high and the following low, the period is twice the time between them.

```diagram
view: [-1, 15, -1, 6.5]
width: 300
axes: { x: 't', y: 'd', ticks: [2, 1] }
alt: "d = 2 cos(pi/6 (t - 2)) + 3: maximum 5 at t = 2, minimum 1 at t = 8, mean line d = 3, period 12"
draw:
  - { type: function, fn: '2cos(pi/6*(x - 2)) + 3', domain: [0, 14] }
  - { type: line, y: 3, dashed: true, color: muted }
```

The graph shows the model from Example 1: a maximum of 5 at $t = 2$, a minimum of 1 at $t = 8$ (half a period later), and the mean line $d = 3$ dashed.

## Method

1. Find the maximum and minimum values, then $D$ and $A$.
2. Find the period $T$ from two matching points (two maximums, or twice the time from a maximum to a minimum), then $k = \dfrac{2\pi}{T}$.
3. Choose cos (if you know a maximum) or sin (if you know a mean line crossing going up), and read off $h$.
4. Check the model at a point you were given.
5. For "when is $y$ above some level", solve the equation for the times it equals that level, then use the shape of the graph to decide which intervals of time lie above.

## Worked examples

### Example 1
At a harbor the water is 5 m deep at high tide, at 2:00 am, and 1 m deep at the next low tide, at 8:00 am. Write a model for the depth $d$ meters at $t$ hours after midnight.

1. The mean line is halfway between high and low tide: $D = \dfrac{5 + 1}{2} = 3$. The amplitude is half the range: $A = \dfrac{5 - 1}{2} = 2$.
2. High tide to the next low tide is half a period, 6 hours, so $T = 12$ hours. Then $k = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$.
3. We know when a maximum happens, $t = 2$, so use the cos form with $h = 2$: $d = 2\cos\left(\dfrac{\pi}{6}(t - 2)\right) + 3$.
4. Check: at $t = 8$, the angle is $\dfrac{\pi}{6} \times 6 = \pi$ and $\cos\pi = -1$, so $d = -2 + 3 = 1$. ✓

### Example 2
For the harbor in Example 1, for how long in each cycle is the water at least 4 m deep?

1. Find when the depth is exactly 4 m: $2\cos\left(\dfrac{\pi}{6}(t - 2)\right) + 3 = 4$, so $\cos u = \dfrac{1}{2}$, where $u = \dfrac{\pi}{6}(t - 2)$.
2. The high tide is at $u = 0$. The solutions on either side of it are $u = -\dfrac{\pi}{3}$ and $u = \dfrac{\pi}{3}$.
3. Convert back: $\dfrac{\pi}{6}(t - 2) = \pm\dfrac{\pi}{3}$ gives $t - 2 = \pm 2$, so $t = 0$ and $t = 4$.
4. Between these times the water rises to its 5 m high tide and falls again, so it is above 4 m from $t = 0$ to $t = 4$.
5. The water is at least 4 m deep for 4 hours in each 12-hour cycle.

## Watch out
- $k$ is $\dfrac{2\pi}{T}$, not $T$.
- Set your calculator to radians.
- Check the model at a known point (for example $t = 2$ gives $d = 5$).
