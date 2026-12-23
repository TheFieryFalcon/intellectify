---
skill: phys.electricity.charge-current
status: draft
terms:
  - term: electric charge
    definition: The property of particles that makes them attract or repel each other. It is positive or negative, and its unit is the coulomb (C).
  - term: elementary charge
    definition: The size of the charge of a proton or an electron, 1.60 × 10⁻¹⁹ C. Its symbol is e.
  - term: electric current
    definition: The rate at which charge flows past a point. Its symbol is I and its unit is the ampere (A), 1 C s⁻¹.
  - term: conductor
    definition: A material in which charged particles can move freely, such as a metal.
  - term: insulator
    definition: A material in which charged particles can't move freely, such as glass or most plastics.
  - term: conventional current
    definition: The direction in which positive charge would flow in a circuit, from the positive terminal to the negative one. Electrons move the opposite way.
---
## Key ideas

**Two kinds of charge.** **Electric charge** is positive or negative. Like charges repel, and opposite charges attract. In an atom, protons are positive and electrons are negative. Their charges are equal in size:

$$e = 1.60 \times 10^{-19}\ \text{C}$$

This is the **elementary charge**. The unit of charge is the coulomb, C. An object is neutral if it has as many electrons as protons.

**Charging an object.** Only electrons move from one object to another. The protons stay in the nuclei. If you rub a plastic ruler with a cloth, electrons move from the cloth to the ruler.

- The ruler has *gained* electrons, so it is negative.
- The cloth has *lost* the same number, so it is positive.

So the charge of any object is a whole number of elementary charges:

$$q = ne,$$

where $n$ is the number of electrons gained or lost.

**Charge is conserved.** Charge is never created or destroyed. In a closed system, the total stays the same, however it is shared out.

**Current.** When charge flows, there is an **electric current**. It is the charge that passes a point in each second:

$$I = \frac{q}{t}$$

$I$ is the current in amperes (A), $q$ is the charge in coulombs that passes, and $t$ is the time in seconds. One ampere is one coulomb per second. That is $6.25 \times 10^{18}$ electrons every second.

**What moves?**

- In a *metal*, the outer electrons of the atoms move freely, so it is a **conductor**.
- In a *salt solution* or a gas with ions, both positive and negative ions move, in opposite directions. Both add to the current.
- In an **insulator**, such as glass, the electrons are held in place.

**Direction.** By agreement, the direction of a current is the direction in which positive charge would flow: from the positive terminal of a battery, through the circuit, to the negative terminal. This is called **conventional current**. In a metal, the electrons really move the other way.

```diagram
view: [-3, 7.2, -1.6, 4.6]
width: 340
alt: A battery is joined to a lamp in a loop. The conventional current flows from the positive terminal through the lamp to the negative terminal, and the electrons move the opposite way.
draw:
  - { type: segment, from: [2.2, 0], to: [0, 0] }
  - { type: segment, from: [0, 0], to: [0, 3] }
  - { type: segment, from: [0, 3], to: [2, 3] }
  - { type: segment, from: [3, 3], to: [5, 3] }
  - { type: segment, from: [5, 3], to: [5, 0] }
  - { type: segment, from: [5, 0], to: [2.6, 0] }
  - { type: segment, from: [2.2, -0.6], to: [2.2, 0.6] }
  - { type: segment, from: [2.6, -0.3], to: [2.6, 0.3] }
  - { type: text, at: [1.85, 0.75], text: '+' }
  - { type: text, at: [3.0, 0.75], text: '-' }
  - { type: circle, center: [2.5, 3], radius: 0.5 }
  - { type: vector, from: [-0.6, 0.8], to: [-0.6, 2.2] }
  - { type: text, at: [-1.4, 1.5], text: 'I' }
  - { type: vector, from: [5.6, 0.8], to: [5.6, 2.2], color: muted }
  - { type: text, at: [6.4, 1.5], text: '\text{e}^-' }
```

**Current isn't used up.** Charge is conserved, so all of the charge that enters a lamp in one second also leaves it in the same second. In a single loop, the current is the same everywhere. Where a wire branches, the current divides:

$$\text{total current into a point} = \text{total current out of it}$$

## Method

1. Change the time to seconds, and mA to A.
2. Use $I = \dfrac{q}{t}$ to link current, charge and time.
3. Use $n = \dfrac{q}{e}$ to find the number of electrons.
4. Where wires meet, set the total current in equal to the total current out.

## Worked examples

### Example 1
A charge of 90.0 C passes through a lamp in 3.00 minutes. Calculate the current.

1. $t = 3.00 \times 60 = 180$ s
2. $I = \dfrac{q}{t} = \dfrac{90.0}{180} = 0.500$ A

### Example 2
There is a current of 0.200 A in a wire. Calculate the number of electrons that pass a point in 10.0 s.

1. $q = It = 0.200 \times 10.0 = 2.00$ C
2. $n = \dfrac{q}{e} = \dfrac{2.00}{1.60 \times 10^{-19}} = 1.25 \times 10^{19}$

### Example 3
Two identical metal balls have charges of $+6.0$ nC and $-2.0$ nC. They touch and are then separated. Find the charge of each one, and which way the electrons moved.

1. The total charge is conserved: $6.0 - 2.0 = +4.0$ nC.
2. The balls are identical, so they share it equally: $+2.0$ nC each.
3. The first ball went from $+6.0$ to $+2.0$ nC, so it *gained* negative charge. Electrons moved from the second ball to the first.

## Watch out
- A positive object has lost electrons. It hasn't gained protons.
- A lamp uses energy, not current.
