---
skill: phys.motion.uncertainty
status: draft
terms:
  - term: random uncertainty
    definition: Uncertainty that makes repeated measurements scatter, some too high and some too low.
  - term: systematic uncertainty
    definition: Uncertainty that shifts every measurement the same way, always too high or always too low.
  - term: absolute uncertainty
    definition: The size of the uncertainty in a measurement, in the same unit as the measurement.
  - term: percentage uncertainty
    definition: The absolute uncertainty as a percentage of the measured value.
  - term: uncertainty bar
    definition: A line through a plotted point that shows the range of values the measurement could have.
  - term: line of best fit
    definition: The smooth line that follows the trend of the plotted points most closely, passing through their uncertainty bars.
  - term: percentage difference
    definition: The difference between a measured value and the accepted value, as a percentage of the accepted value.
---
## Key ideas

**Every measurement has an uncertainty.** A pencil's length is written $(17.4 \pm 0.1)\ \text{cm}$. The best estimate is 17.4 cm, and the true length should be between 17.3 cm and 17.5 cm. The $\pm 0.1$ cm is the uncertainty. It isn't a mistake: no instrument can be read perfectly.

**Random uncertainty.** Time the same fall five times with a stopwatch and you get five slightly different answers. Your reaction is sometimes early and sometimes late, so the results scatter on both sides of the true value. This is **random uncertainty**. To reduce its effect, repeat the measurement and take the mean: the high and low results partly cancel.

**Systematic uncertainty.** A balance that reads 2 g when it is empty makes every mass 2 g too large. This is **systematic uncertainty**: every result is shifted the same way. Repeating doesn't help, because the mean is shifted too. You have to find the cause and fix it, for example by zeroing the balance or subtracting 2 g from every reading.

**Absolute uncertainty.** The **absolute uncertainty** is the size of the uncertainty, in the unit of the measurement. Usually it is found in one of these ways:

- **From a scale:** half of the smallest division. A thermometer marked every 2 °C can be read to $\pm 1$ °C.
- **From a digital display:** one unit in the last digit shown. A balance that shows 35.6 g is read to $\pm 0.1$ g.
- **From repeats:** half of the range. Times of 1.2 s, 1.5 s and 1.4 s have a range of 0.3 s, so the uncertainty is $\pm 0.15$ s.

**Percentage uncertainty.** An uncertainty of 1 mm matters a lot for a coin and hardly at all for a football field. To judge how much it matters, compare it with the measurement:

$$\text{percentage uncertainty} = \frac{\text{absolute uncertainty} }{\text{measured value} } \times 100\%$$

For $(20.0 \pm 0.5)$ cm, the **percentage uncertainty** is $\frac{0.5}{20.0} \times 100\% = 2.50\%$. To go back, take that percentage of the value: $2.50\%$ of 20.0 cm is 0.5 cm.

**Adding and subtracting: add the absolute uncertainties.** Two rods are $(30.0 \pm 0.2)$ cm and $(10.0 \pm 0.1)$ cm long. End to end, they are at most $30.2 + 10.1 = 40.3$ cm and at least $29.8 + 9.9 = 39.7$ cm. So the total is $(40.0 \pm 0.3)$ cm.

The difference in their lengths is at most $30.2 - 9.9 = 20.3$ cm and at least $29.8 - 10.1 = 19.7$ cm. That is $(20.0 \pm 0.3)$ cm. The uncertainties **add** for a difference too. They never cancel, since one length could be too high while the other is too low.

**Multiplying and dividing: add the percentage uncertainties.** A rectangle is 10 cm by 20 cm. If the first side is really 1% longer and the second 2% longer, the area is multiplied by $1.01 \times 1.02 = 1.0302$. It is about 3% larger, which is $1\% + 2\%$. The same rule works for a quotient, such as speed = distance ÷ time.

**Powers: count the percentage once for each factor.** The volume of a cube is $s \times s \times s$, so its percentage uncertainty is 3 times that of $s$. In the same way, $t^2$ has twice the percentage uncertainty of $t$. Exact numbers, such as the 2 and the $\pi$ in $2\pi r$, have no uncertainty.

**Uncertainty bars.** On a graph, an **uncertainty bar** shows the range of each measured value. A mass of $(24 \pm 3)$ g is plotted at 24, with a bar from 21 to 27. The uncertainty in the quantity on the horizontal axis can be shown with a horizontal bar.

```diagram
view: [-0.8, 6.6, -0.7, 6]
width: 320
axes: { x: x, y: y }
alt: Five points with vertical uncertainty bars. A straight line passes through every bar, with some points above it and some below.
draw:
  - { type: function, fn: '0.8x + 0.7', domain: [0, 5.8] }
  - { type: segment, from: [1, 1.3], to: [1, 2.1] }
  - { type: segment, from: [2, 1.7], to: [2, 2.5] }
  - { type: segment, from: [3, 2.9], to: [3, 3.7] }
  - { type: segment, from: [4, 3.4], to: [4, 4.2] }
  - { type: segment, from: [5, 4.4], to: [5, 5.2] }
  - { type: point, at: [1, 1.7] }
  - { type: point, at: [2, 2.1] }
  - { type: point, at: [3, 3.3] }
  - { type: point, at: [4, 3.8] }
  - { type: point, at: [5, 4.8] }
```

A **line of best fit** should pass through all the uncertainty bars, with points spread evenly on both sides. It needn't pass through any point exactly, and it needn't start at the origin. If a line can't pass through all the bars, either a point is wrong or the relationship isn't that kind of line.

**Comparing with an accepted value.** Two different questions can be asked about a result.

*How far off is it?* The **percentage difference** is

$$\frac{|\text{measured} - \text{accepted}|}{\text{accepted} } \times 100\%.$$

*Is that more than the uncertainty allows?* Look at the range of the result. A density of $(2.6 \pm 0.2)\ \text{g cm}^{-3}$ covers 2.4 to 2.8, so it agrees with an accepted value of 2.70. A result of $(2.60 \pm 0.05)$ covers 2.55 to 2.65, so it doesn't agree. Random scatter can't explain the gap, and a systematic uncertainty is likely.

## Method

1. Write the formula for the quantity you want.
2. For a sum or difference, add the absolute uncertainties.
3. For a product, quotient or power, find each percentage uncertainty and add them, once for each factor.
4. If the formula has both, work out the sum or difference first. Then turn its uncertainty into a percentage.
5. To finish, turn the total percentage back into an absolute uncertainty if you need one.

## Worked examples

### Example 1
A path is $(80.0 \pm 0.4)$ m long. Find the percentage uncertainty in its length.

1. Divide the absolute uncertainty by the value: $\dfrac{0.4}{80.0} \times 100\% = 0.500\%$.

### Example 2
A rectangular tile is $(25.0 \pm 0.5)$ cm long and $(20.0 \pm 0.2)$ cm wide. Find its area and the absolute uncertainty in the area.

1. The area is $25.0 \times 20.0 = 500\ \text{cm}^2$.
2. This is a product, so find the percentage uncertainties: $\dfrac{0.5}{25.0} \times 100\% = 2\%$ and $\dfrac{0.2}{20.0} \times 100\% = 1\%$.
3. Add them: $2\% + 1\% = 3\%$.
4. Take 3% of the area: $0.03 \times 500 = 15$. The area is $(500 \pm 15)\ \text{cm}^2$.

### Example 3
A jug with water in it has a mass of $(650 \pm 5)$ g. The empty jug has a mass of $(400 \pm 5)$ g. The water has a volume of $(250 \pm 5)\ \text{cm}^3$. Find the percentage uncertainty in the density of the water.

1. The mass of water is a difference, $650 - 400 = 250$ g, so add the absolute uncertainties: $\pm 10$ g.
2. As a percentage, this is $\dfrac{10}{250} \times 100\% = 4\%$.
3. For the volume, $\dfrac{5}{250} \times 100\% = 2\%$.
4. The density is mass divided by volume, so add the percentages: $4\% + 2\% = 6.00\%$.

## Watch out
- Subtracting two close values gives a small difference with a large percentage uncertainty.
- Taking a mean reduces random uncertainty only. It does nothing about systematic uncertainty.
