---
skill: phys.nuclear.quarks
status: draft
terms:
  - term: quark
    definition: One of the tiny particles that protons and neutrons are made of. No smaller parts of a quark are known.
  - term: up quark
    definition: A quark with a charge of +2/3 of the charge of a proton. Its symbol is u.
  - term: down quark
    definition: A quark with a charge of −1/3 of the charge of a proton. Its symbol is d.
---
## Key ideas

**Inside a nucleon.** Protons and neutrons have smaller parts, called **quarks**. Electrons don't: as far as we know, an electron has no parts.

Two kinds of quark are enough to make all ordinary matter. Their charges are fractions of the charge of a proton, $e = 1.60 \times 10^{-19}$ C.

| Quark | Symbol | Charge |
|---|---|---|
| **Up quark** | u | $+\frac{2}{3}e$ |
| **Down quark** | d | $-\frac{1}{3}e$ |

**Three quarks in each nucleon.**

- A proton is uud: two up quarks and one down quark.
- A neutron is udd: one up quark and two down quarks.

Add the charges to check:

$$\text{proton: } +\tfrac{2}{3} + \tfrac{2}{3} - \tfrac{1}{3} = +1 \qquad \text{neutron: } +\tfrac{2}{3} - \tfrac{1}{3} - \tfrac{1}{3} = 0$$

```diagram
view: [-2.4, 8.4, -2.7, 2.2]
width: 340
alt: A proton drawn as a large circle containing two up quarks and one down quark, and a neutron drawn as a large circle containing one up quark and two down quarks.
draw:
  - { type: circle, center: [0.6, 0], radius: 1.8 }
  - { type: circle, center: [-0.2, 0.5], radius: 0.55, color: accent }
  - { type: circle, center: [1.4, 0.5], radius: 0.55, color: accent }
  - { type: circle, center: [0.6, -0.9], radius: 0.55, color: muted }
  - { type: text, at: [-0.2, 0.5], text: '\text{u}' }
  - { type: text, at: [1.4, 0.5], text: '\text{u}' }
  - { type: text, at: [0.6, -0.9], text: '\text{d}' }
  - { type: text, at: [0.6, -2.3], text: '\text{proton}' }
  - { type: circle, center: [5.6, 0], radius: 1.8 }
  - { type: circle, center: [4.8, 0.5], radius: 0.55, color: accent }
  - { type: circle, center: [6.4, 0.5], radius: 0.55, color: muted }
  - { type: circle, center: [5.6, -0.9], radius: 0.55, color: muted }
  - { type: text, at: [4.8, 0.5], text: '\text{u}' }
  - { type: text, at: [6.4, 0.5], text: '\text{d}' }
  - { type: text, at: [5.6, -0.9], text: '\text{d}' }
  - { type: text, at: [5.6, -2.3], text: '\text{neutron}' }
```

A quark has never been found alone. Quarks always come in groups whose total charge is a whole number of $e$.

**Beta minus decay.** In [beta minus decay](/physics/learn/phys.nuclear.decay), a neutron changes into a proton. Compare their quarks, udd and uud: one down quark has become an up quark.

$$\text{d} \rightarrow \text{u} + \ce{^{0}_{-1}e} + \bar{\nu}$$

The charge balances: $-\frac{1}{3} = +\frac{2}{3} + (-1)$. The other two quarks don't change.

**Beta plus decay.** A proton changes into a neutron, so one up quark becomes a down quark.

$$\text{u} \rightarrow \text{d} + \ce{^{0}_{1}e} + \nu$$

The charge balances: $+\frac{2}{3} = -\frac{1}{3} + 1$.

So the electron or positron wasn't inside the nucleus before the decay. It is made when the quark changes.

**Other decays.** In alpha and gamma decay, no quark changes into another kind. In alpha decay, whole protons and neutrons leave together. In gamma decay, only energy leaves.

## Method

- **Charge of a particle.** Add $+\frac{2}{3}$ for each up quark and $-\frac{1}{3}$ for each down quark.
- **Quarks in a nucleus.** Each proton has 2 up quarks and 1 down quark, and each neutron has 1 up quark and 2 down quarks. Multiply by the numbers of protons and neutrons, and add.
- **Beta decay.** Write the quarks of the nucleon before and after, and find the one that has changed. Then check the charge.

## Worked examples

### Example 1
Find the number of up quarks in a nucleus of helium-4.

1. There are 2 protons, with 2 up quarks each: 4.
2. There are 2 neutrons, with 1 up quark each: 2.
3. The total is $4 + 2 = 6$ up quarks.

### Example 2
Describe, in terms of quarks, what happens when carbon-14 decays to nitrogen-14.

1. The atomic number rises from 6 to 7 and the mass number doesn't change, so a neutron has become a proton. This is beta minus decay.
2. The neutron is udd and the proton is uud.
3. One down quark has changed into an up quark, and an electron and an antineutrino are given out.

## Watch out
- In beta decay only *one* quark changes, not the whole nucleon.
