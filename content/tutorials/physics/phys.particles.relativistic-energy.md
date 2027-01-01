---
skill: phys.particles.relativistic-energy
status: draft
terms:
  - term: rest energy
    definition: The energy that an object has because of its mass, even when it is at rest, mc².
  - term: total energy
    definition: The rest energy and the kinetic energy of an object together, mc²/√(1 − v²/c²).
---
## Key ideas

**Rest energy.** [Mass-energy equivalence](/physics/learn/phys.nuclear.binding-energy) says that an object has energy just because it has mass. Even at rest, it has the **rest energy**

$$E_0 = mc^2.$$

Because $c^2$ is so large, this is an enormous amount. One gram of anything has $0.00100 \times (3.00 \times 10^8)^2 = 9.00 \times 10^{13}$ J.

For particles, use megaelectronvolts. The rest energy of an electron is $9.11 \times 10^{-31} \times (3.00 \times 10^8)^2 = 8.20 \times 10^{-14}$ J, or 0.512 MeV. For a proton, it is 939 MeV.

It works in the other direction too. If a system at rest gains the energy $\Delta E$, in any form, its mass grows by $\dfrac{\Delta E}{c^2}$. In everyday life, this is far too small to measure.

**Total energy.** A moving object also has kinetic energy. Its **total energy** is

$$E = \frac{mc^2}{\sqrt{1 - \dfrac{v^2}{c^2} } }.$$

At $v = 0$ the square root is 1, and only the rest energy is left. The factor $\dfrac{E}{mc^2}$ tells you at once how fast the object is.

**Kinetic energy.** The kinetic energy is what the motion adds to the rest energy:

$$E_k = E - mc^2 = \frac{mc^2}{\sqrt{1 - \dfrac{v^2}{c^2} } } - mc^2$$

At low speeds, this gives the same result as $\frac{1}{2}mv^2$. Close to $c$, it is much larger.

| $v$ | $\dfrac{E_k}{\frac{1}{2}mv^2}$ |
|---|---|
| $0.10c$ | 1.01 |
| $0.50c$ | 1.24 |
| $0.90c$ | 3.20 |
| $0.99c$ | 12.4 |

As $v$ approaches $c$, the total energy grows without limit, like the [momentum](/physics/learn/phys.particles.relativistic-momentum). This is another way to see that no object with mass reaches the speed of light: it would take an infinite amount of work.

Work still changes the kinetic energy. A charge $q$ that is accelerated from rest through a potential difference $V$ gains $E_k = qV$, at any speed. Only $\frac{1}{2}mv^2$ has to be replaced.

**Energy and momentum.** Energy and momentum both contain the same square root, so it can be removed. Start with $E^2 - p^2c^2$:

$$E^2 - p^2c^2 = \frac{m^2c^4 - m^2v^2c^2}{1 - \dfrac{v^2}{c^2} } = \frac{m^2c^4\left(1 - \dfrac{v^2}{c^2}\right)}{1 - \dfrac{v^2}{c^2} } = m^2c^4$$

This gives

$$E^2 = p^2c^2 + (mc^2)^2.$$

It has the form of Pythagoras' theorem, which makes it easy to remember. The total energy is the hypotenuse.

```diagram
view: [-0.8, 5.2, -0.9, 3.5]
width: 320
alt: A right-angled triangle. The base is the momentum times c, the vertical side is the rest energy, and the hypotenuse is the total energy.
draw:
  - { type: polygon, points: [[0, 0], [4, 0], [4, 3]] }
  - { type: angle, at: [4, 0], from: [0, 0], to: [4, 3], right: true }
  - { type: text, at: [2, -0.45], text: 'pc' }
  - { type: text, at: [4.55, 1.5], text: 'mc^2' }
  - { type: text, at: [1.65, 1.85], text: 'E' }
```

- *At rest,* $p = 0$, and $E = mc^2$.
- *Very fast,* $pc$ is much larger than $mc^2$, and $E \approx pc$.
- *No mass at all,* like a flash of light: $E = pc$ exactly.

If energies are in MeV, it is easiest to find $pc$ in MeV as well.

**What is conserved.** In every collision and decay, the total energy and the momentum are conserved. Mass and kinetic energy on their own aren't. Kinetic energy can turn into the mass of new particles, and mass can turn into kinetic energy.

## Method

1. Find the rest energy $mc^2$, in J or in MeV.
2. *Speed known:* find $\sqrt{1 - v^2/c^2}$, then $E = \dfrac{mc^2}{\sqrt{1 - v^2/c^2} }$, then $E_k = E - mc^2$.
3. *Kinetic energy or voltage known:* add the rest energy to get $E$. Then $\sqrt{1 - v^2/c^2} = \dfrac{mc^2}{E}$ gives the speed.
4. *Momentum known or wanted:* use $E^2 = p^2c^2 + (mc^2)^2$, without finding the speed.
5. *Collisions and decays:* set the total energies equal, with rest energies included.

## Worked examples

### Example 1
A proton moves at $0.600c$. Find its total energy and its kinetic energy in MeV. The rest energy is 939 MeV.

1. $\sqrt{1 - 0.600^2} = 0.800$
2. $E = \dfrac{939}{0.800} = 1174$ MeV, so $1.17 \times 10^3$ MeV
3. $E_k = 1174 - 939 = 235$ MeV

### Example 2
An electron is accelerated from rest through 0.800 MV. Find its speed.

1. It gains a kinetic energy of 0.800 MeV. Its rest energy is 0.512 MeV, so $E = 1.312$ MeV.
2. $\sqrt{1 - \dfrac{v^2}{c^2} } = \dfrac{mc^2}{E} = \dfrac{0.512}{1.312} = 0.3902$
3. $\dfrac{v^2}{c^2} = 1 - 0.3902^2 = 0.8477$, so $v = 0.921c = 2.76 \times 10^8\ \text{m s}^{-1}$

### Example 3
Find the momentum of the electron in Example 2.

1. $pc = \sqrt{E^2 - (mc^2)^2} = \sqrt{1.312^2 - 0.512^2} = 1.208$ MeV
2. In joules, $pc = 1.208 \times 1.60 \times 10^{-13} = 1.933 \times 10^{-13}$ J
3. $p = \dfrac{1.933 \times 10^{-13} }{3.00 \times 10^8} = 6.44 \times 10^{-22}\ \text{kg m s}^{-1}$

## Watch out
- A voltage gives the *kinetic* energy. Add the rest energy before you find the speed.
- $\frac{1}{2}mv^2$ is wrong at high speeds, even with the right speed in it.
- Subtract squares in $E^2 - (mc^2)^2$. The momentum isn't $\dfrac{E - mc^2}{c}$.
