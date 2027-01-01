---
skill: phys.motion.vertical-motion
status: draft
terms:
  - term: free fall
    definition: Motion in which gravity is the only force on an object.
  - term: acceleration due to gravity
    definition: The acceleration of an object in free fall. Near the Earth's surface it is 9.80 m s⁻² downward, and it is written g.
  - term: air resistance
    definition: The force of the air on an object moving through it, opposite to the object's motion.
---
## Key ideas

**One acceleration for everything.** Drop a coin and a feather in a tube with no air and they land together. When gravity is the only force on an object, it is in **free fall**. Near the Earth's surface, every object in free fall has the same **acceleration due to gravity**, whatever its mass:

$$g = 9.80\ \text{m s}^{-2} \text{ downward.}$$

In air, **air resistance** also acts. It is small for a heavy, compact object at low speed, such as a stone falling a few meters, so it can be ignored. For a feather it can't.

**The equations of motion still work.** The acceleration is uniform, so use the [equations of motion](/physics/learn/phys.motion.uniform-acceleration) with vertical quantities. Choose a positive direction first. If **up is positive**, the acceleration is $a = -9.80\ \text{m s}^{-2}$ all the time: on the way up, at the top and on the way down.

**Dropped objects.** "Dropped" and "released from rest" mean $u = 0$. After $t$ seconds, with down as positive,

$$v = gt \qquad \text{and} \qquad s = \tfrac{1}{2}gt^2.$$

After 1 s, an object has fallen 4.9 m. After 2 s it has fallen 19.6 m, which is *four* times as far, because $s$ depends on $t^2$.

**Objects thrown upward.** An object thrown up loses $9.80\ \text{m s}^{-1}$ of upward velocity every second. At its highest point the velocity is zero for an instant, but the acceleration is still $9.80\ \text{m s}^{-2}$ downward. If the acceleration were zero there, the object would stay at the top.

To find the greatest height, put $v = 0$ in $v^2 = u^2 + 2as$. With up as positive,

$$0 = u^2 - 2gh, \qquad h = \frac{u^2}{2g}.$$

**Up and down are symmetrical.** Without air resistance:

- the time to rise from a level to the top equals the time to fall from the top back to that level
- the speed at any level is the same on the way up and on the way down.

You can see why from $v^2 = u^2 + 2as$. At the starting level $s = 0$, so $v^2 = u^2$. The object returns with the same speed, in the opposite direction.

**Time in the air.** To land at the level it was thrown from, an object takes twice the time it takes to reach the top:

$$t = \frac{2u}{g}.$$

If it lands at a *different* level, this doesn't work. Use the displacement from the starting point to the landing point for the *whole* motion. A ball thrown up from a cliff 20 m high lands at $s = -20$ m, with up as positive. One equation covers the way up and the way down together, because the acceleration never changes.

**What "dropped" means from a moving object.** An object released from a rising balloon has the velocity of the balloon at that moment. It carries on upward at first, slows down, then falls.

## Method

1. Choose a positive direction, and use it for every quantity.
2. List $u$, $v$, $a$, $s$ and $t$. The acceleration is $\pm 9.80\ \text{m s}^{-2}$, with the sign set by step 1.
3. Look for hidden values: $u = 0$ for "dropped", $v = 0$ at the highest point.
4. Use one equation for the whole motion if you can, with $s$ measured from the starting point.
5. If a quadratic gives two times, decide which one fits the question.

## Worked examples

### Example 1
A wrench is dropped from a scaffold and lands 1.90 s later. Find the height of the scaffold.

1. Take down as positive: $u = 0$, $a = 9.80$, $t = 1.90$.
2. $s = ut + \frac{1}{2}at^2 = \frac{1}{2} \times 9.80 \times 1.90^2 = 17.7$ m.

### Example 2
A ball is thrown straight up at $13.0\ \text{m s}^{-1}$. Find its greatest height above the thrower's hand.

1. Take up as positive: $u = 13.0$, $a = -9.80$, and $v = 0$ at the top.
2. $v^2 = u^2 + 2as$ gives $0 = 13.0^2 - 19.6s$.
3. $s = \dfrac{169}{19.6} = 8.62$ m.

### Example 3
A stone is thrown straight up at $10.0\ \text{m s}^{-1}$ from the edge of a cliff and lands in the sea 25.0 m below. Find its time in the air.

1. Take up as positive: $u = 10.0$, $a = -9.80$, $s = -25.0$. The displacement is negative because the sea is below the starting point.
2. $s = ut + \frac{1}{2}at^2$ gives $-25.0 = 10.0t - 4.90t^2$, so $4.90t^2 - 10.0t - 25.0 = 0$.
3. The solutions are $t = 3.50$ s and $t = -1.46$ s. The negative time is before the throw, so $t = 3.50$ s.

## Watch out
- Keep one positive direction for the whole problem. Mixing them is the most common error.
- The velocity just before landing isn't zero. The object stops *because* it hits the ground.
