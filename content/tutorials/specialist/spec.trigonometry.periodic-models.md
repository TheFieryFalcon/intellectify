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

**The model.** Tides, daylight hours, a Ferris wheel seat's height and many other quantities repeat in a regular cycle. A **sinusoidal model** describes them with
$$y = A\cos(k(t - h)) + D \quad\text{or}\quad y = A\sin(k(t - h)) + D,$$
where $t$ is usually time and the angle $k(t - h)$ is in radians.

**Reading the numbers** (with $A > 0$, $k > 0$), all from transformed graphs:

| Number | Meaning | From data |
|---|---|---|
| $D$ | midline: the average level | $\dfrac{\text{max} + \text{min}}{2}$ |
| $A$ | amplitude: how far it swings from the average | $\dfrac{\text{max} - \text{min}}{2}$ |
| $k$ | how fast it cycles | $k = \dfrac{2\pi}{T}$, where $T$ is the period |
| $h$ | when the cycle starts | cos form: a time of a maximum; sin form: a time it crosses the midline going up |

The **frequency** is $\dfrac{1}{T}$ cycles per unit time. The time from a maximum to the next minimum is half a period. Using $-A$ in the cos form puts a minimum at $t = h$.

**Why the formulas work.** cos and sin run between $-1$ and $1$, so $y$ runs between $D - A$ and $D + A$. The angle $k(t - h)$ increases by $2\pi$ (one cycle) when $t$ increases by $\dfrac{2\pi}{k}$.

## Method

1. Find the maximum and minimum to get $D$ and $A$.
2. Find the period from two matching points (two maximums, or twice the time from a maximum to a minimum), then $k = \dfrac{2\pi}{T}$.
3. Choose cos (start at a maximum) or sin (start on the midline going up) and read off $h$.
4. For "when is $y$ above some level", solve the equation for the boundary times, then use the shape of the graph to pick the times in between.

## Worked examples

### Example 1
At a harbor the water is 5 m deep at high tide, at 2:00 am, and 1 m deep at the next low tide, at 8:00 am. Write a model for the depth $d$ meters at $t$ hours after midnight.

1. $D = \dfrac{5 + 1}{2} = 3$ and $A = \dfrac{5 - 1}{2} = 2$.
2. High to low is half a period, so $T = 12$ hours and $k = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$.
3. Start at the maximum with cos: $d = 2\cos\left(\dfrac{\pi}{6}(t - 2)\right) + 3$.

### Example 2
For the harbor in Example 1, for how long in each cycle is the water at least 4 m deep?

1. Solve $2\cos\left(\dfrac{\pi}{6}(t - 2)\right) + 3 = 4$: $\cos u = \dfrac{1}{2}$ with $u = \dfrac{\pi}{6}(t - 2)$, so $u = \pm\dfrac{\pi}{3}$ near the high tide.
2. Then $t - 2 = \pm 2$, so $t = 0$ and $t = 4$. Around the high tide at $t = 2$ the depth is above 4 m, so between those times.
3. The water is at least 4 m deep for 4 hours in each 12-hour cycle.

## Watch out
- $k$ is $\dfrac{2\pi}{T}$, not $T$.
- Set your calculator to radians.
- Check the model at a known point (for example $t = 2$ gives $d = 5$).
