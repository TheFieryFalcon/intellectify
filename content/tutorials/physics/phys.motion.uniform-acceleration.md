---
skill: phys.motion.uniform-acceleration
status: draft
terms:
  - term: acceleration
    definition: The rate of change of velocity. It is a vector, measured in m s⁻².
  - term: uniform acceleration
    definition: Acceleration that stays the same in size and direction.
---
## Key ideas

**Acceleration.** **Acceleration** tells you how quickly velocity changes. If the velocity changes from $u$ to $v$ in a time $t$, then

$$a = \frac{v - u}{t}.$$

Here $u$ is the initial velocity and $v$ is the final velocity. The data booklet writes them as $v_i$ and $v_f$. A tram that goes from $4\ \text{m s}^{-1}$ to $10\ \text{m s}^{-1}$ in 3 s has an acceleration of $\frac{10 - 4}{3} = 2\ \text{m s}^{-2}$. Its velocity rises by $2\ \text{m s}^{-1}$ every second.

The acceleration is **uniform** when it stays the same in size and direction. Everything below needs uniform acceleration.

**Directions and signs.** Velocity, displacement and acceleration are vectors. Along a straight line there are only two directions, so choose one to be positive. Anything in the other direction is negative.

A negative acceleration doesn't always mean slowing down. An object slows down when its velocity and acceleration have opposite signs, and speeds up when they have the same sign. If right is positive, a ball with $v = -3\ \text{m s}^{-1}$ and $a = -2\ \text{m s}^{-2}$ is moving left and getting faster.

**The equations of motion.** Rearranging the definition of acceleration gives the first equation:

$$v = u + at.$$

For the second, think about the average velocity. When the acceleration is uniform, the velocity changes at a constant rate from $u$ to $v$, so its average is halfway between them. The displacement $s$ is the average velocity multiplied by the time:

$$s = \frac{u + v}{2}\,t.$$

Now replace $v$ with $u + at$:

$$s = \frac{u + (u + at)}{2}\,t = ut + \tfrac{1}{2}at^2.$$

The last equation has no time in it. From the first equation, $t = \dfrac{v - u}{a}$. Put this into $s = \dfrac{u + v}{2}\,t$:

$$s = \frac{(u + v)(v - u)}{2a} = \frac{v^2 - u^2}{2a}, \quad \text{so} \quad v^2 = u^2 + 2as.$$

**Choosing an equation.** There are five quantities: $s$, $u$, $v$, $a$ and $t$. Each equation leaves one of them out. If you know three, you can find a fourth. Pick the equation that leaves out the quantity you don't know and don't want.

| Equation | Leaves out |
|---|---|
| $v = u + at$ | $s$ |
| $s = \frac{u + v}{2}\,t$ | $a$ |
| $s = ut + \frac{1}{2}at^2$ | $v$ |
| $v^2 = u^2 + 2as$ | $t$ |

Some values are hidden in words. "Starts from rest" means $u = 0$, and "comes to a stop" means $v = 0$.

**Motion in stages.** A bus might speed up, travel at a constant velocity, then brake. The acceleration is different in each stage, so no single equation covers the whole trip. Use the equations on each stage separately. The final velocity of one stage is the initial velocity of the next.

**Two moving objects.** Write the position of each object at time $t$, measured from the same point and with the same positive direction. They meet when the positions are equal. If one object starts 2 s later, it has been moving for only $t - 2$ seconds.

## Method

1. Choose a positive direction. A quick sketch helps.
2. List $s$, $u$, $v$, $a$ and $t$, with signs, in SI units (meters and seconds). Mark the one you want.
3. Pick the equation that leaves out the quantity you neither know nor want.
4. Write the equation, put in the values, and solve.
5. Give the answer to 3 significant figures with its unit. Give a direction if the question asks for a vector.

To change km h⁻¹ to m s⁻¹, divide by 3.6.

## Worked examples

### Example 1
A cyclist moving at $3.00\ \text{m s}^{-1}$ accelerates uniformly at $0.800\ \text{m s}^{-2}$ for 5.00 s. Find the displacement in this time.

1. Take the direction of motion as positive: $u = 3.00$, $a = 0.800$, $t = 5.00$, $s = {?}$
2. The final velocity isn't known or wanted, so use $s = ut + \frac{1}{2}at^2$.
3. $s = 3.00 \times 5.00 + \frac{1}{2} \times 0.800 \times 5.00^2 = 15.0 + 10.0 = 25.0\ \text{m}$ in the direction of motion.

### Example 2
A car traveling at $72.0\ \text{km h}^{-1}$ brakes uniformly and stops in 40.0 m. Find its acceleration.

1. Change the unit: $u = \dfrac{72.0}{3.6} = 20.0\ \text{m s}^{-1}$.
2. Take the direction of motion as positive: $u = 20.0$, $v = 0$, $s = 40.0$, $a = {?}$
3. The time isn't known or wanted, so use $v^2 = u^2 + 2as$.
4. $0 = 20.0^2 + 2 \times a \times 40.0$, so $a = -\dfrac{400}{80.0} = -5.00\ \text{m s}^{-2}$.
5. The acceleration is $5.00\ \text{m s}^{-2}$ in the direction opposite to the motion.

### Example 3
A train starts from rest and accelerates at $0.500\ \text{m s}^{-2}$ for 40.0 s. It then travels at a constant velocity for 60.0 s. Find the total distance.

1. In stage 1, $u = 0$, $a = 0.500$ and $t = 40.0$. So $s_1 = \frac{1}{2} \times 0.500 \times 40.0^2 = 400\ \text{m}$.
2. The velocity at the end of stage 1 is $v = u + at = 0.500 \times 40.0 = 20.0\ \text{m s}^{-1}$.
3. In stage 2, the velocity is constant, so $s_2 = vt = 20.0 \times 60.0 = 1200\ \text{m}$.
4. The total distance is $400 + 1200 = 1600\ \text{m}$, which is $1.60 \times 10^{3}\ \text{m}$ to 3 significant figures.

## Watch out
- The equations only work while the acceleration is uniform. Start again whenever it changes.
- $s$ is displacement, not distance. They differ if the object turns around.
