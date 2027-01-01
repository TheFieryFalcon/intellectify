---
skill: phys.energy.work
status: draft
terms:
  - term: work
    definition: The energy transferred by a force when an object moves. It is the component of the force along the displacement, multiplied by the displacement.
---
## Key ideas

**Work moves energy.** Push a trolley from rest and it speeds up, so it gains kinetic energy. That energy came from you. When a force transfers energy to an object by moving it, we say that the force does **work**.

For a constant force $F$ in the direction of motion over a distance $s$,

$$W = Fs.$$

With the force in newtons and the distance in meters, the work is in joules: $1\ \text{J} = 1\ \text{N m}$. Pushing with 20 N for 3 m transfers 60 J.

**No movement, no work.** Push hard against a wall, and you get tired, but the wall doesn't move. The distance is zero, so you do no work on the wall and it gains no energy.

**A force at an angle.** Pull a suitcase by its strap, at an angle $\theta$ above the ground. Only the [component](/physics/learn/phys.motion.vectors) of the force along the displacement does work:

$$W = Fs\cos\theta$$

```diagram
view: [-0.8, 7.4, -1, 3.4]
width: 360
alt: A box on level ground. A force F points up and to the right from the box at an angle theta to a dashed horizontal line. An arrow below shows the displacement s to the right.
draw:
  - { type: polygon, points: [[0, 0], [1.6, 0], [1.6, 1.2], [0, 1.2]], fill: true }
  - { type: segment, from: [-0.6, 0], to: [7, 0], color: muted }
  - { type: vector, from: [1.6, 0.6], to: [4.2, 2.6], color: accent }
  - { type: segment, from: [1.6, 0.6], to: [4.4, 0.6], dashed: true }
  - { type: text, at: [4.5, 2.9], text: 'F' }
  - { type: text, at: [2.95, 1.05], text: '\theta' }
  - { type: vector, from: [1.6, -0.5], to: [5.6, -0.5] }
  - { type: text, at: [6, -0.5], text: 's' }
```

The angle is between the force and the displacement. Three cases are worth knowing:

| Angle | Work | Example |
|---|---|---|
| $0^\circ$ | $Fs$ | A push from behind |
| $90^\circ$ | 0 | The normal force on a box that slides along the floor |
| $180^\circ$ | $-Fs$ | Friction on a sliding box |

**Negative work** means that the force takes energy *away* from the object.

**Work equals the change in energy.** How much kinetic energy does a net force give? Use $v^2 = u^2 + 2as$ with $a = \dfrac{F_\text{net} }{m}$:

$$v^2 - u^2 = \frac{2F_\text{net}s}{m}, \qquad \text{so} \qquad F_\text{net}s = \tfrac{1}{2}mv^2 - \tfrac{1}{2}mu^2$$

The work done by the net force equals the change in kinetic energy:

$$W_\text{net} = \Delta E_k$$

Lifting works in the same way. To raise an object at a constant velocity, you push up with a force equal to its weight. Over a height $h$ the work is $mg \times h$, which is exactly the gain in [gravitational potential energy](/physics/learn/phys.energy.conservation-energy).

**Work against friction.** Slide a box at a constant velocity across a rough floor. You do work, but the kinetic energy of the box doesn't change. Friction turns all of your work into heat. For a constant friction force $F_f$,

$$\text{energy lost as heat} = F_f \times s,$$

where $s$ is the distance along the surface.

In general, the work you do can go to three places:

$$\text{work done} = \Delta E_k + \Delta E_p + \text{heat}$$

**A force that changes.** If the force isn't constant, use a graph of force against distance. The work done is the **area under the graph**, for the same reason that impulse is the area under a force-time graph: in each thin strip, the force is almost constant.

## Method

1. Decide which force does the work, and find the angle between it and the displacement.
2. For a constant force, use $W = Fs\cos\theta$. For a changing force, use the area under the graph of force against distance.
3. To find a speed, set the net work equal to the change in kinetic energy.
4. If there are heights or friction as well, write: energy at the start, plus work put in, equals energy at the end, plus heat.

## Worked examples

### Example 1
A crane lifts a 350 kg beam 8.00 m at a constant velocity. Find the work done by the crane.

1. The velocity is constant, so the upward force equals the weight: $350 \times 9.80 = 3430$ N.
2. $W = Fs = 3430 \times 8.00 = 2.74 \times 10^4$ J.

### Example 2
A car of mass 1100 kg moves at $20.0\ \text{m s}^{-1}$. The brakes give a constant force of 6500 N. Find the distance in which it stops.

1. The brakes must do work equal to the kinetic energy: $\frac{1}{2} \times 1100 \times 20.0^2 = 2.20 \times 10^5$ J.
2. $Fs = 2.20 \times 10^5$, so $s = \dfrac{2.20 \times 10^5}{6500} = 33.8$ m.

### Example 3
A 30.0 kg sled starts from rest. A child pulls it 12.0 m along level snow with a force of 50.0 N at $25.0^\circ$ above the horizontal. Friction is 28.0 N. Find the final speed.

1. Work done by the child: $W = 50.0 \times 12.0 \times \cos 25.0^\circ = 543.8$ J.
2. Heat from friction: $28.0 \times 12.0 = 336$ J.
3. The height doesn't change, so the rest is kinetic energy: $543.8 - 336 = 207.8$ J.
4. $v = \sqrt{\dfrac{2 \times 207.8}{30.0} } = 3.72\ \text{m s}^{-1}$.

## Watch out
- Work depends on *distance*, and impulse depends on *time*. Don't mix up $Fs$ and $F\Delta t$.
- The net force gives the change in kinetic energy. One force on its own doesn't, unless it is the only one that does work.
- On a slope, friction acts along the whole length of the slope, but $mgh$ uses only the height.
