---
skill: phys.electromagnetism.lenzs-law
status: draft
terms:
  - term: Lenz's law
    definition: An induced current flows in the direction whose magnetic effect opposes the change of flux that causes it.
  - term: eddy current
    definition: An induced current that flows in closed loops inside a solid piece of metal, when the magnetic flux through it changes.
  - term: back emf
    definition: The emf induced in the turning coil of a motor. It is opposite to the voltage of the supply, so it makes the current smaller.
  - term: regenerative braking
    definition: Slowing a vehicle by using its motor as a generator, so that some of its kinetic energy becomes electrical energy again.
---
## Key ideas

**Which way does an induced current flow?** [Faraday's law](/physics/learn/phys.electromagnetism.induction) gives the size of an induced emf. **Lenz's law** gives its direction:

An induced current flows in the direction whose magnetic effect *opposes the change* of flux that causes it.

Push the north pole of a magnet toward a coil. The flux through the coil grows. The induced current makes the near end of the coil a *north* pole, which repels the magnet and works against the growth. Pull the magnet away again, and the flux shrinks. Now the near end becomes a *south* pole, which attracts the magnet and works against the loss.

The current doesn't oppose the *field*. It opposes the *change*. If the flux shrinks, the field of the induced current points the same way as the old field, to replace what is lost.

**Why it must be so.** Suppose that the current *helped* the change. The coil would attract the approaching magnet, which would get faster, which would induce more current, and so on. The magnet would gain kinetic energy and the coil would get hot, both from nothing. This is impossible, since energy is conserved. So the current opposes the motion. Someone has to *push* the magnet, and the work of this push becomes electrical energy. This is what the minus sign in $\varepsilon = -N\dfrac{\Delta\Phi}{\Delta t}$ stands for.

**Eddy currents.** The conductor doesn't have to be a coil. In a solid piece of metal, a changing flux induces currents that flow in closed loops, like eddies in water. They are called **eddy currents**. They oppose the change too, and they heat the metal.

**Back emf.** The coil of a [motor](/physics/learn/phys.electromagnetism.motors) turns in a magnetic field, so an emf is induced in it, as in a generator. By Lenz's law, it opposes the change that causes it, the turning. So it is opposite to the voltage of the supply, and is called the **back emf**. For a motor with the resistance $R$ at the voltage $V$,

$$V - \varepsilon_\text{back} = IR.$$

- When the motor starts, it is at rest. There is no back emf, and the current $\dfrac{V}{R}$ is very large.
- When it runs fast, the back emf is almost as large as $V$, and the current is small.
- With a heavy load, it slows down. The back emf falls, and the current and the torque grow.
- If it gets stuck, there is no back emf at all. The large current can burn the coil.

Multiply the equation by $I$ to see the energy: $VI = I^2R + \varepsilon_\text{back}I$. The electrical power $VI$ is split into the heat $I^2R$ and the mechanical power $\varepsilon_\text{back}I$.

**Regenerative braking.** When the driver of an electric car brakes, the motor is no longer driven by the battery. The wheels turn it, so it works as a *generator* and charges the battery. By Lenz's law, the induced current opposes the turning, and this slows the car. Its kinetic energy becomes electrical energy, and only a part of it is lost as heat. Friction brakes turn all of it into heat.

**Induction hotplates.** Under the glass of an induction hotplate is a coil with an alternating current of high frequency. Its magnetic field changes all the time. This induces eddy currents in the base of a metal pan, and they heat the pan *directly*. The glass isn't a conductor, so it is heated only by the pan. The pan must conduct, and iron or steel works best, because it also makes the field stronger.

## Method

1. Find the direction of the flux through the coil, and whether it grows or shrinks.
2. If it grows, the field of the induced current is opposite to the old field inside the coil. If it shrinks, it is in the same direction.
3. Use the [right-hand grip rule](/physics/learn/phys.electromagnetism.magnetic-fields) to find the current that makes this field. Curl the fingers along the current, and the thumb shows the field inside the coil.
4. Check: the force on the moving object must oppose its motion.

## Worked examples

### Example 1
A loop lies on the page in a magnetic field that points into the page and gets stronger. Find the direction of the induced current.

1. The flux into the page grows.
2. The field of the induced current opposes this, so inside the loop it points *out of* the page.
3. Point the right thumb out of the page. The fingers curl **counterclockwise**.

### Example 2
A motor with a resistance of 1.50 Ω runs on 24.0 V with a current of 2.00 A. Find the back emf and the mechanical power.

1. $\varepsilon_\text{back} = V - IR = 24.0 - 2.00 \times 1.50 = 21.0$ V
2. $P = \varepsilon_\text{back}I = 21.0 \times 2.00 = 42.0$ W

### Example 3
Explain why a strong magnet falls slowly through a vertical copper pipe that it doesn't touch, although copper isn't magnetic.

1. As the magnet falls, the flux through each ring-shaped part of the pipe changes. Copper conducts, so currents are induced around the pipe.
2. By Lenz's law, these currents oppose the change. Below the magnet they repel it, and above the magnet they attract it. Both forces point up.
3. The faster the magnet falls, the larger these forces are. They soon balance the weight, and from then on the magnet falls at a constant, low speed. Its potential energy becomes heat in the copper.

## Watch out
- The induced current opposes the *change* of the flux, not the flux itself.
- An emf can be induced in a loop that isn't closed, but there is no current, and so no force.
- The back emf is not a loss. The power that goes against it is the mechanical power of the motor.
