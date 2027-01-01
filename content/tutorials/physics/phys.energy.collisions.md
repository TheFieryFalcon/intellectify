---
skill: phys.energy.collisions
status: draft
terms:
  - term: elastic collision
    definition: A collision in which the total kinetic energy is the same before and after.
  - term: inelastic collision
    definition: A collision in which some of the total kinetic energy is changed into other forms, such as heat and sound.
---
## Key ideas

**Two quantities, two laws.** In any collision with no net external force, [total momentum is conserved](/physics/learn/phys.motion.momentum). The total *energy* is always conserved too. But the total *kinetic* energy may not be, because some of it can change into other forms.

So collisions come in two kinds:

- In an **elastic collision**, the total kinetic energy is the same before and after.
- In an **inelastic collision**, some of the kinetic energy becomes heat, sound, or energy used to bend the objects.

| | Total momentum | Total kinetic energy | Total energy |
|---|---|---|---|
| Elastic | Conserved | Conserved | Conserved |
| Inelastic | Conserved | Falls | Conserved |

Most everyday collisions are inelastic. Hard steel balls are nearly elastic, and gas particles collide elastically.

**Why momentum survives but kinetic energy doesn't.** The objects push each other with equal and opposite forces for the same time, so their impulses cancel. That is always true, however much they crumple. Kinetic energy has no such protection. When metal bends, the kinetic energy that does the bending isn't given back.

**Testing for an elastic collision.** Work out the total kinetic energy before and after, and compare them. Kinetic energy is a scalar, so add $\frac{1}{2}mv^2$ for every object, whatever its direction. A velocity of $-3\ \text{m s}^{-1}$ gives the same kinetic energy as $+3\ \text{m s}^{-1}$.

Try it: a 1 kg cart at $6\ \text{m s}^{-1}$ hits a 2 kg cart at rest. Afterward the velocities are $-2$ and $+4\ \text{m s}^{-1}$.

- Momentum: before, $1 \times 6 = 6$. After, $1 \times (-2) + 2 \times 4 = 6$. It is conserved.
- Kinetic energy: before, $\frac{1}{2} \times 1 \times 6^2 = 18$ J. After, $\frac{1}{2} \times 1 \times 2^2 + \frac{1}{2} \times 2 \times 4^2 = 2 + 16 = 18$ J.

The kinetic energy is the same, so this collision is elastic. If the kinetic energy had come out *larger*, either a measurement would be wrong or something, such as a spring or an explosion, would have supplied energy.

**Kinetic energy lost.** In an inelastic collision,

$$\text{kinetic energy lost} = \text{total } E_k \text{ before} - \text{total } E_k \text{ after}.$$

Suppose that the same two carts stick together instead. Momentum gives $6 = 3v$, so $v = 2\ \text{m s}^{-1}$. The kinetic energy after is $\frac{1}{2} \times 3 \times 2^2 = 6$ J, so 12 J of the 18 J is lost. For given objects and initial velocities, sticking together loses the most kinetic energy.

**When to use which law.** Problems often have a collision and then a slide or a swing. Take them in stages:

- **During the collision,** use momentum. Don't assume that kinetic energy is conserved unless the collision is said to be elastic.
- **Before and after the collision,** use energy: a swing or a smooth slope conserves it, and friction takes some away.

The speed just after the collision links the two stages.

**Explosions and springs.** When a spring or an explosion pushes two objects apart from rest, the momentum stays zero but the kinetic energy increases. The increase comes from the energy that was stored.

## Method

1. Choose a positive direction and find the total momentum before the collision.
2. Use conservation of momentum to find any unknown velocity.
3. Find the total kinetic energy before and after, adding all of the objects.
4. If the totals are equal, the collision is elastic. If the kinetic energy falls, it is inelastic, and the difference is the energy lost.
5. In a problem with stages, use momentum for the collision only, and energy for the rest.

## Worked examples

### Example 1
A 2.00 kg cart at $3.00\ \text{m s}^{-1}$ hits a 4.00 kg cart at rest. Afterward, the first cart is at rest and the second moves at $1.50\ \text{m s}^{-1}$. Show whether the collision is elastic.

1. Before: $E_k = \frac{1}{2} \times 2.00 \times 3.00^2 = 9.00$ J.
2. After: $E_k = \frac{1}{2} \times 4.00 \times 1.50^2 = 4.50$ J.
3. The kinetic energy falls by 4.50 J, so the collision is inelastic.

### Example 2
A 0.500 kg ball of clay moving at $8.00\ \text{m s}^{-1}$ hits a 1.50 kg block at rest on smooth ice and sticks to it. Find the percentage of the kinetic energy that is lost.

1. Momentum: $0.500 \times 8.00 = 2.00v$, so $v = 2.00\ \text{m s}^{-1}$.
2. Before: $E_k = \frac{1}{2} \times 0.500 \times 8.00^2 = 16.0$ J.
3. After: $E_k = \frac{1}{2} \times 2.00 \times 2.00^2 = 4.00$ J.
4. The loss is $\dfrac{16.0 - 4.00}{16.0} \times 100\% = 75.0\%$.

### Example 3
A 0.0100 kg dart moving at $30.0\ \text{m s}^{-1}$ sticks in a 0.190 kg toy that hangs at rest from a string. Find the height to which they swing.

1. The collision, by momentum: $0.0100 \times 30.0 = 0.200v$, so $v = 1.50\ \text{m s}^{-1}$.
2. The swing, by energy: $\frac{1}{2}mv^2 = mgh$, so $h = \dfrac{v^2}{2g}$.
3. $h = \dfrac{1.50^2}{2 \times 9.80} = 0.115$ m.

## Watch out
- "Energy is conserved" is true for every collision. "Kinetic energy is conserved" is true only for an elastic one.
- Don't use $\frac{1}{2}mu^2 = mgh$ from before the collision to the top of a swing. The energy lost in the collision would be left out.
- Don't give kinetic energy a minus sign for motion in the negative direction.
