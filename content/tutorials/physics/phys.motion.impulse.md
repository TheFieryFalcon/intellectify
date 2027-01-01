---
skill: phys.motion.impulse
status: draft
terms:
  - term: impulse
    definition: A force multiplied by the time for which it acts. It equals the change in momentum that the force causes.
  - term: average force
    definition: The constant force that would give the same impulse in the same time.
  - term: force-time graph
    definition: A graph of the force on an object against time. The area under it is the impulse.
---
## Key ideas

**Force changes momentum.** A net force changes the velocity of an object, so it changes its [momentum](/physics/learn/phys.motion.momentum). How much depends on the size of the force and on how long it acts.

Start from Newton's second law, and write the acceleration as the change in velocity divided by the time:

$$F = ma = \frac{m\,\Delta v}{\Delta t} = \frac{\Delta p}{\Delta t}$$

Here $\Delta p = mv - mu$ is the change in momentum. So the net force is the change in momentum every second. Multiply both sides by $\Delta t$:

$$F\Delta t = \Delta p$$

**Impulse.** The product $F\Delta t$ is called the **impulse** of the force, with the symbol $I$:

$$I = F\Delta t = \Delta p = mv - mu$$

Its unit is the newton second, N s. This is the same as $\text{kg m s}^{-1}$, because $1\ \text{N} = 1\ \text{kg m s}^{-2}$. Impulse is a vector in the direction of the force.

A force of 10 N for 3 s gives an impulse of 30 N s. So does a force of 30 N for 1 s. Both change the momentum by the same amount.

**Change in momentum.** Always work out *final minus initial*, with signs. A 2 kg ball moves right at $5\ \text{m s}^{-1}$, hits a wall and moves left at $4\ \text{m s}^{-1}$. With left as positive,

$$\Delta p = 2 \times 4 - 2 \times (-5) = 18\ \text{kg m s}^{-1}.$$

If the ball had stopped at the wall, the change would be only $10\ \text{kg m s}^{-1}$. A bounce needs a larger impulse than a stop.

**Average force.** The force in a collision isn't constant. It rises from zero to a maximum and falls again, often in a few milliseconds. The **average force** is the constant force that would give the same impulse in the same time:

$$F_\text{av} = \frac{\Delta p}{\Delta t}$$

**Force-time graphs.** For a constant force, the graph of force against time is a horizontal line. The area under it is a rectangle, $F \times \Delta t$, which is the impulse. When the force changes, split the time into strips so thin that the force is almost constant in each. The areas of the strips add up to the total area, so this is true for any graph:

$$\text{impulse} = \text{area under a force-time graph}$$

```diagram
view: [-0.8, 7.2, -0.9, 4.8]
width: 360
axes: { x: 't', y: 'F' }
alt: A curve rises from zero to a peak and falls to zero. A dashed horizontal line at a lower height covers the same time and has the same area under it.
draw:
  - { type: region, fn: '4sin(pi*x/6)', from: 0, to: 6 }
  - { type: function, fn: '4sin(pi*x/6)', domain: [0, 6], color: accent }
  - { type: segment, from: [0, 2.55], to: [6, 2.55], dashed: true }
  - { type: text, at: [6.6, 2.55], text: 'F_\text{av}' }
```

The dashed line shows the average force. The rectangle under it has the same area as the curve.

Area below the time axis is negative. It is an impulse in the opposite direction.

**Making collisions safer.** When a car crashes, the passengers go from the speed of the car to rest. Nothing in the car can change this: $\Delta p$ is fixed by the mass and the speed. But the *time* can change. From

$$F_\text{av} = \frac{\Delta p}{\Delta t},$$

a longer time gives a smaller average force. This is how these work:

- **Crumple zones** fold up, so the car takes longer to stop.
- **Airbags** and **seat belts** give way a little, so the body takes longer to stop.
- **Helmets** and **landing mats** are soft inside, so the head or body stops over a longer time.

An airbag also spreads the force over a larger area.

They do *not* reduce the change in momentum or the impulse. They reduce the force.

**Other forces.** $\Delta p$ gives the impulse of the *net* force. In a horizontal collision, the force of the wall or the bat is the net force. When something lands on the ground, its weight acts too, so the force of the ground is larger than the net force.

## Method

1. Choose a positive direction and write both velocities with signs.
2. Find the change in momentum, $\Delta p = mv - mu$.
3. Set this equal to $F\Delta t$, or to the area under the force-time graph.
4. Solve for the force, the time or the velocity. Change milliseconds to seconds, and grams to kilograms.
5. If the weight acts along the same line, use $F_\text{net} = N - mg$ to find the force of the ground.

## Worked examples

### Example 1
A net force of 35.0 N acts on a sled for 4.00 s. Find the impulse.

1. $I = F\Delta t = 35.0 \times 4.00 = 140$ N s.

### Example 2
A tennis ball of mass 0.0570 kg reaches a racket at $20.0\ \text{m s}^{-1}$ and leaves in the opposite direction at $32.0\ \text{m s}^{-1}$. The racket touches it for 5.00 ms. Find the average force of the racket on the ball.

1. Take the final direction as positive: $u = -20.0$ and $v = +32.0\ \text{m s}^{-1}$.
2. $\Delta p = 0.0570 \times (32.0 - (-20.0)) = 0.0570 \times 52.0 = 2.964\ \text{kg m s}^{-1}$.
3. $F_\text{av} = \dfrac{\Delta p}{\Delta t} = \dfrac{2.964}{5.00 \times 10^{-3} } = 593$ N in the final direction of the ball.

### Example 3
The net force on a 1.50 kg cart at rest rises evenly from 0 to 6.00 N in 2.00 s. It then stays at 6.00 N for another 3.00 s. Find the final speed.

1. The impulse is the area under the force-time graph: a triangle, then a rectangle.
2. $I = \tfrac{1}{2} \times 2.00 \times 6.00 + 3.00 \times 6.00 = 24.0$ N s.
3. The cart starts at rest, so $mv = 24.0$ and $v = \dfrac{24.0}{1.50} = 16.0\ \text{m s}^{-1}$.

## Watch out
- An object that bounces has a larger change in momentum than one that stops. Subtract a negative velocity with care.
- A crumple zone or an airbag changes the force and the time, never the change in momentum.
- An impulse isn't a force. A small force for a long time can give a large impulse.
