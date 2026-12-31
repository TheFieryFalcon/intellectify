---
skill: phys.nuclear.nucleus
status: draft
terms:
  - term: nucleus
    definition: The tiny, dense, positively charged center of an atom, made of protons and neutrons.
  - term: nucleon
    definition: A particle of the nucleus, either a proton or a neutron.
  - term: atomic number
    definition: The number of protons in a nucleus. Its symbol is Z, and it decides which element the atom is.
  - term: mass number
    definition: The number of nucleons in a nucleus, protons and neutrons together. Its symbol is A.
  - term: nuclide
    definition: One kind of nucleus, with a certain number of protons and a certain number of neutrons.
  - term: isotopes
    definition: Nuclides of the same element, with equal numbers of protons but different numbers of neutrons.
  - term: electrostatic force
    definition: The force between charged objects. Like charges repel each other, and opposite charges attract.
  - term: strong nuclear force
    definition: The force that attracts nucleons to each other. It is very strong but acts only over very short distances.
  - term: unstable nucleus
    definition: A nucleus that will change by itself into another one sooner or later, giving out radiation.
---
## Key ideas

**The nuclear model.** An atom has a **nucleus** at its center, with electrons around it. The nucleus holds two kinds of particle, called **nucleons**.

| Particle | Charge (C) | Mass (kg) | Where |
|---|---|---|---|
| Proton | $+1.60 \times 10^{-19}$ | $1.67 \times 10^{-27}$ | Nucleus |
| Neutron | 0 | $1.67 \times 10^{-27}$ | Nucleus |
| Electron | $-1.60 \times 10^{-19}$ | $9.11 \times 10^{-31}$ | Around the nucleus |

A nucleon has about 1830 times the mass of an electron, so nearly all of the mass of an atom is in its nucleus. Yet the nucleus is tiny. An atom is about $10^{-10}$ m across, and a nucleus is about $10^{-14}$ m, ten thousand times smaller. An atom is mostly empty space.

**How we know.** In 1909, physicists fired small, fast, positive particles at a very thin sheet of gold.

- Most went straight through, so most of the atom is empty.
- A few were turned through large angles, and a very few came almost straight back. Only something small, heavy and positive could push them back so hard. This is the nucleus.

**Writing a nuclide.** A **nuclide** is one kind of nucleus. It is written with two numbers:

$$\ce{^{A}_{Z}X}$$

- $Z$, the **atomic number**, is the number of protons. It decides the element X.
- $A$, the **mass number**, is the number of nucleons.

So the number of neutrons is $N = A - Z$. For example, $\ce{^{23}_{11}Na}$ has 11 protons and $23 - 11 = 12$ neutrons. It is also called sodium-23.

**Isotopes** have the same $Z$ but different numbers of neutrons, such as $\ce{^{12}_{6}C}$ and $\ce{^{14}_{6}C}$. They are the same element.

**Two forces in the nucleus.** Protons are all positive, and they are extremely close together. Like charges repel, so an **electrostatic force** pushes every proton away from every other. This alone would blow the nucleus apart.

Another force holds it together. The **strong nuclear force** attracts nucleons to each other.

| | Strong nuclear force | Electrostatic force |
|---|---|---|
| Acts between | Any two nucleons: p and p, n and n, p and n | Protons only |
| Direction | Attracts | Repels |
| Range | Very short: only between close neighbors, about $10^{-15}$ m apart | Long: between all of the protons in the nucleus |

At the distance between neighbors, the strong force is about 100 times as strong as the electrostatic force. At a few times this distance it has almost disappeared. If two nucleons are pushed *too* close together, closer than about $0.5 \times 10^{-15}$ m, the strong force repels them, so a nucleus doesn't collapse.

**Stability.** A nucleus is stable if the attraction of the strong force can balance the repulsion of the protons. If it can't, the nucleus is **unstable**, and sooner or later it changes.

*Neutrons help.* A neutron attracts its neighbors through the strong force but adds no repulsion.

*Large nuclei need more neutrons.* In a large nucleus, a proton is attracted only by its close neighbors, but it is repelled by *every* other proton. So as $Z$ grows, the repulsion grows faster than the attraction. To make up for this, heavy stable nuclei have more neutrons than protons.

```diagram
view: [-0.8, 10.2, -0.9, 14]
width: 320
grid: true
axes: { x: 'Z\ (\times 10)', y: 'N\ (\times 10)', ticks: [1, 2] }
alt: Number of neutrons against number of protons, in tens. A dashed line shows N equal to Z. The curve of stable nuclei follows it up to about 20 protons and then rises above it, to 126 neutrons at 83 protons.
draw:
  - { type: function, fn: 'x', domain: [0, 9], dashed: true, color: muted, label: 'N = Z', labelAt: 8.4 }
  - { type: function, fn: 'x + 0.0757*x^2 - 0.0016*x^3', domain: [0, 8.3], label: '\text{stable}', labelAt: 6 }
```

- Light stable nuclei have about as many neutrons as protons.
- Heavier ones have more neutrons than protons, up to about 1.5 times as many.
- Beyond bismuth, $Z = 83$, no nucleus is stable, however many neutrons it has.

Too *many* neutrons also make a nucleus unstable. Stable nuclei lie in a narrow band.

## Method

1. To find what is in a nucleus, read $Z$ (protons) and work out $A - Z$ (neutrons).
2. For a neutral atom, the number of electrons equals $Z$.
3. To explain stability, name both forces, say what each acts between and how far it reaches, and then compare them.

## Worked examples

### Example 1
Find the numbers of protons and neutrons in $\ce{^{56}_{26}Fe}$.

1. The lower number is $Z$, so there are 26 protons.
2. The number of neutrons is $A - Z = 56 - 26 = 30$.

### Example 2
Calculate the charge of a lead nucleus, which has 82 protons.

1. Neutrons have no charge, so only the protons count.
2. $82 \times 1.60 \times 10^{-19} = 1.31 \times 10^{-17}$ C, positive.

### Example 3
Explain why a nucleus of helium-4, with 2 protons and 2 neutrons, holds together although its protons repel each other.

1. The two protons are both positive, so the electrostatic force pushes them apart.
2. All four nucleons are close neighbors, so the strong nuclear force attracts each of them to the other three.
3. At this distance the strong force is much stronger than the electrostatic force, so the nucleus is stable.

## Watch out
- The strong force acts on neutrons as well as protons. The electrostatic force in a nucleus acts only between protons.
- Gravity also attracts nucleons, but it is far too weak to matter here.
