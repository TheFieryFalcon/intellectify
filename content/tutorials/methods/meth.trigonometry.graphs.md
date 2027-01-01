---
skill: meth.trigonometry.graphs
status: draft
terms:
  - term: mean line
    definition: The horizontal line halfway between the highest and lowest points of a wave.
  - term: amplitude
    definition: The greatest distance of a wave from its mean line.
  - term: period
    definition: The shortest horizontal distance after which a graph repeats.
  - term: phase shift
    definition: A horizontal translation of a trigonometric graph.
---
## Key ideas

**The graphs of sine and cosine.** On the [unit circle](/methods/learn/meth.trigonometry.unit-circle), $\sin x$ is the height of the point at an angle of $x$ radians. As $x$ grows, the point goes around and its height rises and falls. Draw this height against $x$ and you get a wave.

```diagram
view: [-0.8, 13.6, -1.7, 1.9]
width: 460
axes: { x: x, y: y, ticks: ['pi/2', 1] }
alt: "The graphs of y = sin x and y = cos x from 0 to 4 pi, both between -1 and 1"
points: {}
draw:
  - { type: function, fn: 'sin(x)', domain: [0, 12.566], color: accent }
  - { type: function, fn: 'cos(x)', domain: [0, 12.566], dashed: true, color: ink }
```

The solid curve is $y = \sin x$ and the dashed curve is $y = \cos x$. Both stay between $-1$ and 1, and both repeat every $2\pi$.

- $y = \sin x$ starts at 0 and goes up. It is 0 at the multiples of $\pi$.
- $y = \cos x$ starts at its highest point. It is 0 at $\dfrac{\pi}{2}, \dfrac{3\pi}{2}, \dfrac{5\pi}{2}$ and so on.
- Because $\cos x = \sin\left(x + \dfrac{\pi}{2}\right)$, the cosine graph is the sine graph moved $\dfrac{\pi}{2}$ to the left.

**The graph of tangent.** $\tan x = \dfrac{\sin x}{\cos x}$, so it is 0 where $\sin x = 0$. Where $\cos x = 0$ it isn't defined, and the graph has a vertical asymptote. It repeats every $\pi$, not every $2\pi$.

```diagram
view: [-1.9, 8.2, -3.4, 3.6]
width: 400
axes: { x: x, y: y, ticks: ['pi/2', 1] }
alt: "The graph of y = tan x, with vertical asymptotes at pi over 2 and 3 pi over 2, crossing the axis at 0, pi and 2 pi"
points: {}
draw:
  - { type: function, fn: 'tan(x)', domain: [-1.3, 1.3], color: accent }
  - { type: function, fn: 'tan(x)', domain: [1.85, 4.43], color: accent }
  - { type: function, fn: 'tan(x)', domain: [4.99, 7.57], color: accent }
  - { type: line, x: 'pi/2', dashed: true, color: muted }
  - { type: line, x: '3pi/2', dashed: true, color: muted }
```

**Amplitude.** In $y = a\sin x$, every height is multiplied by $a$. The wave goes between $-a$ and $a$. Its **amplitude** is the greatest distance from the middle of the wave. This is the size of $a$, without its sign. If $a$ is negative, the wave is also turned upside down.

**Moving up or down.** In $y = a\sin x + d$, the whole wave moves up by $d$. The horizontal line through the middle, $y = d$, is the **mean line**. The highest height is $d$ plus the amplitude, and the lowest is $d$ minus the amplitude. The other way around,

$$d = \frac{\text{highest} + \text{lowest}}{2}, \qquad \text{amplitude} = \frac{\text{highest} - \text{lowest}}{2}.$$

**Period.** The **period** is the shortest distance along the $x$-axis after which the graph repeats. For $y = \sin bx$ with $b > 0$, one full wave is finished when $bx$ reaches $2\pi$, which is at $x = \dfrac{2\pi}{b}$. So

$$\text{period of } \sin bx \text{ and } \cos bx = \frac{2\pi}{b}, \qquad \text{period of } \tan bx = \frac{\pi}{b}.$$

For example, $y = \sin 3x$ has a period of $\dfrac{2\pi}{3}$. It fits three waves into the space of one. This is a horizontal [dilation](/methods/learn/meth.functions.transformations) by a factor of $\dfrac{1}{3}$.

**Phase shift.** $y = \sin(x - c)$ is the sine graph moved $c$ to the right. A horizontal move of a trigonometric graph is called a **phase shift**. If there is also a number multiplying $x$, take it out as a factor first:

$$\sin\left(2x - \frac{\pi}{3}\right) = \sin 2\left(x - \frac{\pi}{6}\right).$$

This is $y = \sin 2x$ moved $\dfrac{\pi}{6}$ to the right, not $\dfrac{\pi}{3}$.

Since the graph repeats, moving it by a whole number of periods changes nothing. So the same graph has many equations.

**All together.** In $y = a\sin b(x - c) + d$ and $y = a\cos b(x - c) + d$, with $a > 0$ and $b > 0$:

| Number | What it tells you |
|---|---|
| $a$ | the amplitude |
| $b$ | the period is $\frac{2\pi}{b}$ |
| $c$ | the shift to the right |
| $d$ | the mean line is $y = d$ |

## Method

To sketch $y = a\sin b(x - c) + d$:

1. Draw the mean line $y = d$, and the lines $y = d + a$ and $y = d - a$ for the highest and lowest heights.
2. Find the period and divide it by 4. A wave goes mean line, highest, mean line, lowest, mean line, in steps of a quarter period.
3. Start at $x = c$ and mark points in these steps. A cosine starts at its highest point instead.
4. Join them with a smooth curve.

To find an equation from a graph:

1. Find $d$ and $a$ from the highest and lowest heights.
2. Find the period from two neighboring highest points. From a highest point to the next lowest is half a period.
3. Then $b = \dfrac{2\pi}{\text{period}}$.
4. For $c$, use the $x$-value of a highest point with cosine, or of a rising crossing of the mean line with sine.

## Worked examples

### Example 1
State the amplitude, period and range of $y = 4\cos 5x - 1$.

1. The amplitude is 4.
2. The period is $\dfrac{2\pi}{5}$.
3. The mean line is $y = -1$, so the heights go from $-1 - 4$ to $-1 + 4$. The range is $-5 \le y \le 3$.

### Example 2
Describe how the graph of $y = \sin x$ is changed to get $y = 3\sin\left(x + \dfrac{\pi}{4}\right)$, and find its first highest point with $x > 0$.

1. It is moved $\dfrac{\pi}{4}$ to the left and dilated vertically by a factor of 3.
2. $y = \sin x$ has a highest point at $\left(\dfrac{\pi}{2}, 1\right)$. It moves to $x = \dfrac{\pi}{2} - \dfrac{\pi}{4} = \dfrac{\pi}{4}$, with height 3.
3. The point is $\left(\dfrac{\pi}{4}, 3\right)$. The highest point before it is a full period to the left, where $x < 0$.

### Example 3
A wave has a highest point at $(1, 8)$, and its next lowest point is $(5, 2)$. Find an equation for it.

1. The mean line is at $d = \dfrac{8 + 2}{2} = 5$, and the amplitude is $a = \dfrac{8 - 2}{2} = 3$.
2. From highest to lowest is half a period, $5 - 1 = 4$. So the period is 8 and $b = \dfrac{2\pi}{8} = \dfrac{\pi}{4}$.
3. A cosine starts at its highest point. This one is at $x = 1$, so $c = 1$.
4. An equation is $y = 3\cos\dfrac{\pi}{4}(x - 1) + 5$.

## Watch out
- The period is $\frac{2\pi}{b}$, not $b$. A larger $b$ gives a shorter period.
- The amplitude is never negative.
- Take out the factor $b$ before you read a phase shift.
