---
skill: phys.motion.momentum
status: draft
terms:
  - term: momentum
    definition: The mass of an object multiplied by its velocity. It is a vector in the direction of the velocity.
  - term: external force
    definition: A force on a group of objects that comes from outside the group.
  - term: law of conservation of momentum
    definition: The total momentum of a group of objects stays the same if no net external force acts on the group.
  - term: recoil
    definition: The backward motion of an object when it throws or fires another object forward.
---
## Key ideas

**Momentum.** A slow truck and a fast bullet are both hard to stop. The truck has a large mass, and the bullet has a large velocity. **Momentum** combines the two. It is the mass of an object multiplied by its velocity:

$$p = mv$$

With the mass in kilograms and the velocity in m s⁻¹, momentum is in $\text{kg m s}^{-1}$.

**Direction matters.** Velocity is a vector, so momentum is too. Along a line, choose a positive direction and give the other direction a minus sign. A 2 kg cart moving right at $3\ \text{m s}^{-1}$ has a momentum of $+6\ \text{kg m s}^{-1}$. The same cart moving left at the same speed has $-6\ \text{kg m s}^{-1}$. Together, their total momentum is zero, although both are moving.

**Why the total stays the same.** Let two carts A and B collide on a smooth track. While they touch, A pushes B, and B pushes A.

- By Newton's third law, the two forces are equal in size and opposite in direction.
- They act for the same time, because the carts touch each other for the same time.

Let the force on B be $F$, so the force on A is $-F$, and let them touch for a time $t$. The second law says that force is mass times acceleration, and acceleration is the change in velocity divided by the time:

$$F = m_B\frac{\Delta v_B}{t}, \qquad \text{so} \qquad m_B\,\Delta v_B = Ft.$$

In the same way, $m_A\,\Delta v_A = -Ft$. The change in the momentum of A is exactly the opposite of the change in the momentum of B. Whatever one cart loses, the other gains, so the total doesn't change.

**The law.** The forces between the carts come from *inside* the group. A force from outside, such as friction from the track, is an **external force**, and it can change the total.

**Law of conservation of momentum:** if no net external force acts on a group of objects, their total momentum stays the same.

$$\text{total momentum before} = \text{total momentum after}$$

A collision or an explosion is usually so short that external forces such as friction hardly change the momentum in that time. So the law works well for the moments just before and just after, even on a rough road.

**Objects that stick together.** After the collision there is one object with the total mass, and one unknown velocity:

$$m_1u_1 + m_2u_2 = (m_1 + m_2)v$$

A 3 kg cart at $4\ \text{m s}^{-1}$ hits a 1 kg cart at rest, and they join. The momentum before is $12\ \text{kg m s}^{-1}$, so $12 = 4v$ and $v = 3\ \text{m s}^{-1}$.

**Objects that rebound.** If the objects separate again, each has its own velocity afterward:

$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$$

An object that bounces back changes the sign of its velocity. Its change in momentum is then larger than its momentum at the start.

A 1 kg ball at $+5\ \text{m s}^{-1}$ hits a block at rest and bounces back at $-3\ \text{m s}^{-1}$. The momentum of the ball changes from $+5$ to $-3$, a change of $-8\ \text{kg m s}^{-1}$. So the block gains $+8\ \text{kg m s}^{-1}$, more than the ball had.

**Explosions and recoil.** Now run the idea in reverse: one object at rest splits into two parts. The total momentum is zero before, so it is zero after:

$$0 = m_1v_1 + m_2v_2, \qquad \text{so} \qquad m_1v_1 = -m_2v_2$$

The parts move in opposite directions with momenta of equal size. The lighter part moves faster. This backward motion of the object that throws or fires is called **recoil**.

If the object was already moving, the total isn't zero. It is the momentum that the whole object had before.

**Only the direction that has no external force.** Drop sand straight down into a rolling cart. The ground pushes up on the cart, so vertical momentum isn't conserved. But no external *horizontal* force acts, so horizontal momentum is. The sand brings no horizontal momentum with it, so the same momentum is shared by more mass, and the cart slows down.

## Method

1. Decide which objects are in the group, and check that no net external force acts on them in the direction of motion.
2. Choose a positive direction. Give every velocity a sign.
3. Write the total momentum before, then the total momentum after. If objects move together, use one velocity for their total mass.
4. Set the two totals equal and solve.
5. Read the direction from the sign of the answer.

## Worked examples

### Example 1
A 0.430 kg ball is kicked at $24.0\ \text{m s}^{-1}$. Find the magnitude of its momentum.

1. $p = mv = 0.430 \times 24.0 = 10.3\ \text{kg m s}^{-1}$.

### Example 2
A 1600 kg car moving east at $12.0\ \text{m s}^{-1}$ collides head-on with a 900 kg car moving west at $15.0\ \text{m s}^{-1}$. They lock together. Find their velocity just after the collision.

1. Take east as positive. The velocities are $+12.0$ and $-15.0\ \text{m s}^{-1}$.
2. Before: $1600 \times 12.0 + 900 \times (-15.0) = 5700\ \text{kg m s}^{-1}$.
3. After: $(1600 + 900)v = 2500v$.
4. Momentum is conserved, so $2500v = 5700$ and $v = 2.28\ \text{m s}^{-1}$.
5. The answer is positive, so the velocity is $2.28\ \text{m s}^{-1}$ east.

### Example 3
A 55.0 kg skater glides at $3.00\ \text{m s}^{-1}$ holding a 5.00 kg pack. The skater throws the pack forward, and it moves at $9.00\ \text{m s}^{-1}$ relative to the ice. Find the velocity of the skater afterward.

1. Take forward as positive. Before the throw, the skater and the pack move together: $60.0 \times 3.00 = 180\ \text{kg m s}^{-1}$.
2. After: $55.0v + 5.00 \times 9.00 = 55.0v + 45.0$.
3. Momentum is conserved, so $55.0v = 180 - 45.0 = 135$.
4. $v = 2.45\ \text{m s}^{-1}$ forward. The skater slows down.

## Watch out
- A velocity in the negative direction needs its minus sign. This is the most common mistake in head-on collisions and rebounds.
- Speeds must all be measured from the same place, usually the ground.
- The momentum of *one* object in a collision isn't conserved. Only the total is.
