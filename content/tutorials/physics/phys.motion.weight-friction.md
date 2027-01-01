---
skill: phys.motion.weight-friction
status: draft
terms:
  - term: mass
    definition: The amount of matter in an object, measured in kilograms. It is the same everywhere.
  - term: gravitational field strength
    definition: The force of gravity on each kilogram of mass at a place. Near the Earth's surface it is 9.80 N kg⁻¹.
  - term: static friction
    definition: Friction on an object that isn't sliding. It takes whatever size is needed to stop sliding, up to a maximum.
  - term: kinetic friction
    definition: Friction on an object that is sliding over a surface.
  - term: coefficient of friction
    definition: The ratio of friction to the normal force for two surfaces, written μ. It has no unit.
---
## Key ideas

**Mass and weight.** **Mass** is the amount of matter in an object, in kilograms. Weight is the force of gravity on it, in newtons. Near the Earth's surface, gravity pulls each kilogram with 9.80 N. This is the **gravitational field strength** $g$, so

$$W = mg.$$

The mass of an object is the same everywhere. Its weight depends on where it is. On the Moon, $g$ is only $1.62\ \text{N kg}^{-1}$, so a 10.0 kg toolbox has a weight of 98.0 N on the Earth and 16.2 N on the Moon. Its mass is 10.0 kg in both places, so it is just as hard to accelerate.

**The normal force isn't always the weight.** The normal force is however hard the surface has to push. Find it from the forces at right angles to the surface.

- On a level floor with nothing else pushing up or down, $N = mg$.
- If a rope pulls partly **up**, the floor pushes less: $N$ is smaller than $mg$.
- If a person pushes partly **down**, the floor pushes more: $N$ is larger than $mg$.

**Static friction.** Push a heavy couch gently and it doesn't move. Its acceleration is zero, so **static friction** must be exactly balancing your push. Push harder and static friction grows to match. Finally you reach the most that it can supply, and the couch slides.

So static friction has no single value. It is whatever is needed to prevent sliding, up to a maximum.

**Kinetic friction.** Once the couch slides, **kinetic friction** acts. It is nearly constant, whatever the speed, and is usually a little *less* than the maximum static friction. This is why it is easier to keep a couch moving than to start it.

```diagram
view: [-0.9, 9.6, -0.9, 6]
width: 340
axes: { x: '\text{push}', y: '\text{friction}' }
alt: Friction rises in a straight line, equal to the push, up to a maximum. It then drops to a slightly lower constant value.
draw:
  - { type: segment, from: [0, 0], to: [5, 5], color: accent }
  - { type: segment, from: [5, 5], to: [5, 3.8], dashed: true }
  - { type: segment, from: [5, 3.8], to: [9, 3.8], color: accent }
  - { type: text, at: [2, 3.6], text: '\text{at rest}' }
  - { type: text, at: [7.2, 4.5], text: '\text{sliding}' }
```

**The coefficient of friction.** Friction comes from the two surfaces catching on each other. Press them together harder and it increases. Friction is proportional to the normal force, and the constant is the **coefficient of friction** $\mu$:

$$F_\text{kinetic} = \mu_k N, \qquad F_\text{static, max} = \mu_s N.$$

The value of $\mu$ depends on the two materials and how rough they are. Rubber on dry road is about 0.8, and steel on ice is about 0.03. It doesn't depend on the area of contact. For the same surfaces, $\mu_k$ is usually less than $\mu_s$. If a question gives one value of $\mu$, use it for both.

Use $\mu_s N$ only when an object is *about to* slide. For an object at rest that isn't about to slide, find friction by balancing the forces.

**Friction can cause motion.** Friction opposes the sliding of two surfaces, not motion itself. When you walk, your foot tends to slip backward, so friction on it acts forward. A box on the back of a truck speeds up only because friction pushes it forward.

## Method

1. Draw the free body diagram, with friction along the surface, opposite to the way the object slides or would slide.
2. Find $N$ from the forces at right angles to the surface.
3. Decide which case it is:
   - **sliding:** friction is $\mu_k N$
   - **about to slide:** friction is $\mu_s N$
   - **at rest:** friction balances the other forces. Check that it isn't more than $\mu_s N$.
4. Use $F_\text{net} = ma$ along the surface.

## Worked examples

### Example 1
A 30.0 kg box slides across a level floor. The coefficient of kinetic friction is 0.250. Find the friction on the box.

1. The floor is level and nothing else acts vertically, so $N = mg = 30.0 \times 9.80 = 294$ N.
2. $F = \mu_k N = 0.250 \times 294 = 73.5$ N, opposite to the motion.

### Example 2
A 16.0 kg crate is at rest on a level floor, with $\mu_s = 0.500$ and $\mu_k = 0.400$. Find the friction on it when it is pushed horizontally with (a) 60.0 N and (b) 90.0 N.

1. $N = 16.0 \times 9.80 = 156.8$ N, so the maximum static friction is $0.500 \times 156.8 = 78.4$ N.
2. (a) The push of 60.0 N is less than 78.4 N, so the crate stays at rest. Friction balances the push: 60.0 N.
3. (b) The push of 90.0 N is more than 78.4 N, so the crate slides. Friction is now kinetic: $0.400 \times 156.8 = 62.7$ N.

### Example 3
A 25.0 kg sled is pulled over level ground by a rope at 30.0° above the horizontal, with a tension of 100 N. The coefficient of kinetic friction is 0.200. Find its acceleration.

1. Vertically, the rope holds up part of the weight: $N = 25.0 \times 9.80 - 100\sin 30.0^\circ = 195$ N.
2. Friction is $0.200 \times 195 = 39.0$ N.
3. Horizontally, $100\cos 30.0^\circ - 39.0 = 25.0a$, so $a = 1.90\ \text{m s}^{-2}$.

## Watch out
- Don't write $F = \mu_s N$ for every object at rest. That is only the *maximum* static friction.
- Check for forces with a vertical component before writing $N = mg$.
