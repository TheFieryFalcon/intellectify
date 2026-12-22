---
skill: phys.motion.newtons-laws
status: draft
terms:
  - term: Newton's first law
    definition: An object stays at rest, or keeps moving at a constant velocity, unless a net force acts on it.
  - term: Newton's second law
    definition: The acceleration of an object is its net force divided by its mass, in the direction of the net force.
  - term: Newton's third law
    definition: When object A exerts a force on object B, B exerts an equal and opposite force on A.
  - term: inertia
    definition: The tendency of an object to keep its velocity. The larger the mass, the larger the inertia.
  - term: apparent weight
    definition: The normal force on a person or object, which is what a scale under it reads.
---
## Key ideas

**The first law.** Slide a book along a table and it soon stops. Slide it on ice and it goes much further. With no friction at all, it would never stop. It is friction that changes the motion, not a lack of pushing.

**Newton's first law:** an object stays at rest, or keeps moving at a constant velocity, unless a net force acts on it.

So a constant velocity needs *no* net force. When a car travels at a steady $100\ \text{km h}^{-1}$, the push of the road and the resistance forces balance.

This tendency to keep the same velocity is called **inertia**. When a bus brakes, the standing passengers aren't thrown forward by a force. They keep moving forward at the old velocity while the bus slows down under them.

**The second law.** A net force changes the velocity. Double the net force and the acceleration doubles. Double the mass and the acceleration halves.

**Newton's second law:**

$$a = \frac{F_\text{net} }{m}, \qquad \text{or} \qquad F_\text{net} = ma.$$

The acceleration is in the direction of the net force. With the mass in kilograms and the acceleration in m s⁻², the force is in newtons. One newton gives 1 kg an acceleration of 1 m s⁻².

$F_\text{net}$ is the *net* force, not one of the forces. Draw the [free body diagram](/physics/learn/phys.motion.free-body-diagrams) first, add the forces with their signs, then use $F_\text{net} = ma$.

**Weight.** An object in free fall has one force on it, its weight $W$, and an acceleration of $g$. So the second law gives

$$W = mg.$$

A 5.00 kg object has a weight of $5.00 \times 9.80 = 49.0$ N, whether it is falling or not.

**The third law.** Forces always come in pairs.

**Newton's third law:** when object A exerts a force on object B, B exerts an equal and opposite force on A.

The two forces in a pair

- have the same size and opposite directions
- are the same kind of force (both gravity, or both contact forces)
- act on **different objects**.

Because they act on different objects, they never cancel each other. You walk forward by pushing the ground backward. The ground pushes *you* forward, and that is the force that accelerates you.

The weight of a book on a table and the normal force on it are equal and opposite, but they are **not** a third law pair. Both act on the book. The partner of the book's weight is the pull of the book on the Earth.

**Connected objects.** When objects move together, they have the same acceleration.

1. Treat them as one object to find the acceleration. The forces between them don't count, because they are inside the group.
2. Take one object alone to find the force between them.

A 6 kg cart pulls a 2 kg cart by a string on smooth ground, and a force of 24 N pulls the front cart. The acceleration is $\frac{24}{6 + 2} = 3\ \text{m s}^{-2}$. The only horizontal force on the back cart is the tension, so $T = 2 \times 3 = 6$ N.

A light string over a light, smooth pulley has the same tension on both sides. The pulley changes only the direction of the pull.

**Lifts.** A person of mass $m$ in a lift has two forces: the weight $mg$ down, and the normal force $N$ of the floor up. With up as positive,

$$N - mg = ma, \qquad N = m(g + a).$$

$N$ is the **apparent weight**, which is what a scale on the floor reads.

| Acceleration of the lift | Apparent weight |
|---|---|
| Up ($a > 0$) | More than $mg$ |
| Zero (at rest, or at a constant velocity) | Equal to $mg$ |
| Down ($a < 0$) | Less than $mg$ |

It is the direction of the *acceleration* that matters, not of the motion. A lift that is moving up and slowing down has a downward acceleration.

## Method

1. Choose the object, or the group, and draw its free body diagram.
2. Take the direction of the acceleration as positive.
3. Write $F_\text{net} = ma$: forces forward minus forces backward equals $ma$.
4. For a force inside a group, find the acceleration of the group first. Then use one object alone.
5. Use the equations of motion if you also need a velocity, a distance or a time.

## Worked examples

### Example 1
An 800 kg car has a driving force of 2600 N and total resistance of 400 N. Find its acceleration.

1. The net force is $2600 - 400 = 2200$ N forward.
2. $a = \dfrac{F_\text{net} }{m} = \dfrac{2200}{800} = 2.75\ \text{m s}^{-2}$ forward.

### Example 2
A 65.0 kg person stands in a lift that is moving up and slowing down at $1.40\ \text{m s}^{-2}$. Find the apparent weight of the person.

1. The lift moves up but slows down, so its acceleration is down. With up as positive, $a = -1.40$.
2. $N - mg = ma$, so $N = m(g + a) = 65.0 \times (9.80 - 1.40)$.
3. $N = 546$ N, less than the person's weight of 637 N.

### Example 3
Masses of 5.00 kg and 3.00 kg hang from the ends of a light string over a light, smooth pulley. Find the acceleration and the tension after they are released.

1. The 5.00 kg mass moves down and the 3.00 kg mass moves up, with the same size of acceleration $a$.
2. For the 5.00 kg mass, with down as positive: $49.0 - T = 5.00a$.
3. For the 3.00 kg mass, with up as positive: $T - 29.4 = 3.00a$.
4. Add the equations: $19.6 = 8.00a$, so $a = 2.45\ \text{m s}^{-2}$.
5. Put this back: $T = 29.4 + 3.00 \times 2.45 = 36.8$ N.

## Watch out
- An object at a constant velocity has zero net force, however fast it is moving.
- Two forces on the *same* object are never a third law pair, even when they are equal and opposite.
