---
skill: phys.gravity.gravitational-work
status: draft
terms: []
---
## Key ideas

**The field does work.** Drop a stone, and it speeds up. The energy comes from the [gravitational field](/physics/learn/phys.gravity.gravitational-field): the field pulls the stone down, the stone moves down, and so the field does [work](/physics/learn/phys.energy.work) on it. Lift the stone again, and *you* do work against the field.

In a uniform field, the force on a mass $m$ is $mg$. When the mass moves through a vertical distance $\Delta h$, the size of the work is

$$W = mg\Delta h,$$

with the value of $g$ at that place. On the Moon, $g$ is $1.62\ \text{N kg}^{-1}$, so lifting the same box by the same height takes about one sixth of the work.

**Work and potential energy.** The [gravitational potential energy](/physics/learn/phys.energy.conservation-energy) of a mass changes by exactly the work done:

| The mass moves | Work done by the field | Potential energy |
|---|---|---|
| Down, toward the planet | Positive | Decreases |
| Up, away from the planet | Negative | Increases |
| At a constant height | Zero | Doesn't change |

At a constant height, the motion is at right angles to the field, so the field does no work. This is true for a box carried across a room, and also for a satellite in a circular path around the Earth. Its speed stays the same.

**Only the heights count.** The work done by the field depends on where the mass starts and where it ends, not on the path between. A longer, gentler path needs a smaller force over a larger distance. If a mass goes up and comes back to its first height, the total work done by the field is zero.

**Changes in speed.** If gravity is the only force that does work, the work done by the field becomes kinetic energy:

$$mg\Delta h = \frac{1}{2}mv^2 - \frac{1}{2}mu^2$$

The mass cancels. This works in every direction. A stone thrown up, down or sideways from a cliff at the same speed reaches the sea at the same speed.

**With friction or an engine.** Other forces can do work too. Add up every gain and loss of energy:

$$\text{kinetic energy at the end} = \text{kinetic energy at the start} + \text{work done by the field} + \text{work done by an engine} - \text{heat}$$

Air resistance and friction always act against the motion, so they turn energy into heat on the way up *and* on the way down.

An object that falls at a constant speed gains no kinetic energy. All of the work done by the field becomes heat.

**When $g$ isn't constant.** Far above a planet, the field is weaker, and $mg\Delta h$ with the value of $g$ at the ground is too large. Use a graph of the gravitational force against distance. The work done is the **area under the graph**.

```diagram
view: [-0.9, 7.4, -1, 5.2]
width: 360
axes: { x: '\text{distance}', y: 'F' }
alt: A graph of force against distance that falls in a curve. The area under the curve between two distances is shaded.
draw:
  - { type: region, fn: '16/(x+2)^2', from: 1, to: 5, color: accent }
  - { type: function, fn: '16/(x+2)^2', domain: [0, 7] }
  - { type: text, at: [2.6, 0.32], text: '\text{work}' }
```

If the graph is nearly straight between the two distances, the area is close to that of a trapezium. This is the *average* force times the distance:

$$W = \frac{F_1 + F_2}{2} \times \Delta h$$

## Method

1. Choose the start and the end of the motion. Find the change in height and the value of $g$.
2. If $g$ is nearly constant, use $mg\Delta h$. If it isn't, use the area under a graph or the average force.
3. Decide on the sign: moving down adds kinetic energy, moving up takes it away.
4. Include the work done by engines, and the energy lost as heat.
5. Set the total equal to the change in kinetic energy.

## Worked examples

### Example 1
An astronaut on Mars, where $g = 3.72\ \text{N kg}^{-1}$, lifts a 25.0 kg box by 1.20 m. Find the work done against the field.

1. $W = mg\Delta h = 25.0 \times 3.72 \times 1.20 = 112$ J

### Example 2
A stone is thrown at $9.00\ \text{m s}^{-1}$ from the top of a cliff 30.0 m above the sea. Ignore air resistance. Find its speed when it reaches the water.

1. The field does work: $g\Delta h = 9.80 \times 30.0 = 294$ J for each kilogram.
2. $\frac{1}{2}v^2 = \frac{1}{2} \times 9.00^2 + 294 = 334.5$
3. $v = 25.9\ \text{m s}^{-1}$, whatever the direction of the throw

### Example 3
A 70.0 kg skier starts from rest and reaches $18.0\ \text{m s}^{-1}$ after descending 40.0 m along a run 250 m long. Find the average resistance force.

1. Work done by the field: $70.0 \times 9.80 \times 40.0 = 27\,440$ J
2. Kinetic energy at the end: $\frac{1}{2} \times 70.0 \times 18.0^2 = 11\,340$ J
3. The rest is heat: $27\,440 - 11\,340 = 16\,100$ J
4. This is the resistance force times the length of the run: $F = \dfrac{16\,100}{250} = 64.4$ N.

## Watch out
- Use the change in *height* for the work of the field, but the length of the *path* for the work against friction.
- Use the value of $g$ for the planet in the question.
