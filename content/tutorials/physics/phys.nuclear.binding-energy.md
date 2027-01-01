---
skill: phys.nuclear.binding-energy
status: draft
terms:
  - term: mass-energy equivalence
    definition: The fact that energy has mass, given by E = mc². When a system loses energy, its mass falls.
  - term: unified atomic mass unit
    definition: A unit for the masses of particles, equal to 1.66 × 10⁻²⁷ kg. Its symbol is u.
  - term: mass defect
    definition: The difference between the total mass of the separate nucleons and the mass of the nucleus that they form.
  - term: binding energy
    definition: The energy needed to separate a nucleus completely into its protons and neutrons.
  - term: binding energy per nucleon
    definition: The binding energy of a nucleus divided by its number of nucleons. The higher it is, the more stable the nucleus.
  - term: electronvolt
    definition: A unit of energy for particles, equal to 1.60 × 10⁻¹⁹ J. Its symbol is eV, and 1 MeV is a million of them.
---
## Key ideas

**A nucleus is lighter than its parts.** Add up the masses of 2 protons and 2 neutrons, and compare the total with the mass of a helium-4 nucleus. The nucleus is lighter, by about 0.8%. Nothing is missing: it still has 4 nucleons. So where has the mass gone?

**Mass and energy.** Einstein showed that energy has mass. This is **mass-energy equivalence**:

$$E = mc^2$$

Here $c = 3.00 \times 10^8\ \text{m s}^{-1}$ is the speed of light. If a system loses the energy $\Delta E$, its mass falls by $\Delta m = \dfrac{\Delta E}{c^2}$.

When nucleons come together, the [strong nuclear force](/physics/learn/phys.nuclear.nucleus) pulls them in and energy is released. The nucleus has less energy than the separate nucleons, so it has less mass. The difference is the **mass defect**, $\Delta m$.

**Binding energy.** To take the nucleus apart again, the same energy has to be put back. This is the **binding energy**:

$$\text{binding energy} = \Delta m\,c^2$$

It isn't energy that is stored in the nucleus. It is energy that the nucleus has *already lost*. A large binding energy means that the nucleus is held together tightly.

**Convenient units.** Two small units are useful.

- The **unified atomic mass unit**, u: $1\ \text{u} = 1.66 \times 10^{-27}$ kg
- The **electronvolt**, eV: $1\ \text{eV} = 1.60 \times 10^{-19}$ J, and $1\ \text{MeV} = 10^6$ eV

A mass of 1 u is equivalent to 931 MeV. So for a mass defect in u, just multiply by 931 to find the binding energy in MeV.

**Binding energy per nucleon.** A large nucleus has a large binding energy simply because it has many nucleons. To compare nuclei, divide by the number of nucleons, $A$.

$$\text{binding energy per nucleon} = \frac{\text{binding energy}}{A}$$

The higher the **binding energy per nucleon**, the more energy is needed to remove each nucleon, and the more stable the nucleus.

```diagram
view: [-2.4, 25.5, -1.6, 10.4]
width: 400
axes: { x: 'A\ (\times 10)', y: '\text{MeV per nucleon}', ticks: [4, 2] }
alt: Binding energy per nucleon against mass number. It rises steeply for small nuclei to about 8.8 MeV near a mass number of 60, and then falls slowly to 7.6 MeV at 238.
draw:
  - { type: function, fn: '13.16 - 11.17*(10x)^(-1/3) - 0.0985*(10x)^(2/3) - 3.7*e^(-1.724*x)', domain: [0.2, 24] }
  - { type: point, at: [5.6, 8.8], label: '\text{Fe}', pos: n }
  - { type: point, at: [23.5, 7.6], label: '\text{U}', pos: n }
```

- For light nuclei it rises steeply. (Helium-4 is well above the curve, at 7.1 MeV.)
- It is highest, about 8.8 MeV, near iron-56.
- For heavier nuclei it falls slowly, because the repulsion between the many protons grows.

**Energy released in a reaction.** In a nuclear reaction, energy is released if the products have less mass in total than the starting particles. The nucleons are then bound more tightly than before.

$$E = (m_{\text{before}} - m_{\text{after}})\,c^2$$

With binding energies it is the other way around: energy released = total binding energy after − total binding energy before. Both ways give the same result.

This energy is usually the kinetic energy of the products, and gamma rays. A nuclear reaction releases millions of times as much energy for each kilogram as burning a fuel, because the strong force is so much stronger than the forces between atoms.

## Method

**Binding energy from masses**

1. Add the masses of $Z$ protons and $A - Z$ neutrons.
2. Subtract the mass of the nucleus to find $\Delta m$. Keep all of the decimal places, since the difference is small.
3. In u, multiply by 931 to get MeV. In kg, multiply by $c^2$ to get J.
4. Divide by $A$ if the question asks for the energy per nucleon.

**Energy released in a reaction**

1. Add the masses on each side of the equation.
2. Subtract: before − after. A positive result means that energy is released.
3. Change it into energy, as above.

## Worked examples

### Example 1
In a reaction, the total mass falls by $3.00 \times 10^{-29}$ kg. Calculate the energy released.

1. $E = \Delta m\,c^2 = 3.00 \times 10^{-29} \times (3.00 \times 10^8)^2$
2. $E = 2.70 \times 10^{-12}$ J

### Example 2
A nucleus of hydrogen-3, $\ce{^{3}_{1}H}$, has a mass of 3.01550 u. A proton has 1.00728 u and a neutron 1.00867 u. Calculate the binding energy per nucleon.

1. Separate nucleons: $1.00728 + 2 \times 1.00867 = 3.02462$ u
2. $\Delta m = 3.02462 - 3.01550 = 0.00912$ u
3. Binding energy: $0.00912 \times 931 = 8.49$ MeV
4. Per nucleon: $\dfrac{8.49}{3} = 2.83$ MeV

### Example 3
Two nuclei with 100 nucleons each and a binding energy per nucleon of 8.6 MeV form when a nucleus with 200 nucleons and 7.9 MeV per nucleon splits. Calculate the energy released.

1. After: $200 \times 8.6 = 1720$ MeV
2. Before: $200 \times 7.9 = 1580$ MeV
3. The nucleons are bound more tightly after the split, so the difference is released: $1720 - 1580 = 140$ MeV.

## Watch out
- The nucleus has *less* mass than its separate nucleons, not more.
- A high binding energy means low energy: the nucleus is stable because it has already given that energy away.
- Don't round the masses before you subtract.
