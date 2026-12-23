---
skill: phys.quantum.cosmology
status: draft
terms:
  - term: astronomical unit
    definition: The average distance between the Earth and the Sun, 1.50 × 10¹¹ m. Its symbol is AU.
  - term: light-year
    definition: The distance that light travels in a vacuum in one year, 9.46 × 10¹⁵ m. Its symbol is ly.
  - term: parsec
    definition: The distance at which 1 AU is seen under an angle of 1/3600 of a degree, 3.09 × 10¹⁶ m or 3.26 ly. Its symbol is pc.
  - term: red shift
    definition: The increase in the wavelength of light from a source that moves away, as a fraction of the original wavelength. Its symbol is z.
  - term: Hubble's law
    definition: The speed at which a distant galaxy moves away from us is proportional to its distance, v = H₀d.
  - term: Hubble constant
    definition: The constant in Hubble's law, H₀. It is about 70 km s⁻¹ for each megaparsec of distance.
  - term: Big Bang
    definition: The hot, dense state from which the universe has been expanding for about 14 billion years.
  - term: cosmic background radiation
    definition: Microwaves that reach us almost equally from all directions, left over from the hot, early universe.
---
## Key ideas

**Units for huge distances.** Meters are too small for the distances between stars. Three other units are used.

| Unit | Meaning | In meters |
|---|---|---|
| **Astronomical unit** (AU) | average distance from the Earth to the Sun | $1.50 \times 10^{11}$ |
| **Light-year** (ly) | distance that light travels in one year | $9.46 \times 10^{15}$ |
| **Parsec** (pc) | 3.26 ly | $3.09 \times 10^{16}$ |

The parsec comes from measurements of angles. As the Earth moves around the Sun, a near star seems to shift against the distant ones. From a distance of 1 pc, the 1 AU between the Earth and the Sun is seen under an angle of $\dfrac{1}{3600}$ of a degree.

AU are used inside the solar system, light-years and parsecs between stars, and megaparsecs (1 Mpc = $10^6$ pc) between galaxies.

Light from a galaxy 100 million light-years away has traveled for 100 million years. We see the galaxy as it *was* then.

**Red shift.** The light of a galaxy contains [dark lines](/physics/learn/phys.quantum.spectra) of hydrogen and other elements. Their wavelengths are known from the laboratory. In the light of almost all galaxies, the whole set of lines is at *longer* wavelengths. This is a **red shift**. It shows that the galaxy is moving away: each wave has further to travel than the one before, so the crests arrive further apart.

The red shift $z$ is the change as a fraction of the original wavelength. For speeds much lower than $c$,

$$z = \frac{\Delta\lambda}{\lambda} = \frac{v}{c}.$$

If a source comes closer, the wavelength is shorter. This is a blue shift.

**Hubble's law.** In 1929, Edwin Hubble compared the red shifts of galaxies with their distances. The further away a galaxy is, the faster it moves away. The speed is proportional to the distance:

$$v = H_0 d$$

This is **Hubble's law**. The **Hubble constant** $H_0$ is about $70\ \text{km s}^{-1}\ \text{Mpc}^{-1}$: for each megaparsec of distance, the speed is 70 km s⁻¹ larger.

```diagram
view: [-0.8, 5.6, -0.7, 4.4]
width: 340
axes: { x: 'd\ (100\ \text{Mpc})', y: 'v\ (10^4\ \text{km s}^{-1})', ticks: [1, 1] }
alt: The speed of galaxies against their distance. The points lie close to a straight line through the origin.
draw:
  - { type: function, fn: '0.7x', domain: [0, 5.2] }
  - { type: point, at: [0.6, 0.5] }
  - { type: point, at: [1.2, 0.75] }
  - { type: point, at: [1.9, 1.42] }
  - { type: point, at: [2.6, 1.7] }
  - { type: point, at: [3.3, 2.42] }
  - { type: point, at: [4.1, 2.8] }
  - { type: point, at: [4.8, 3.4] }
```

**Space itself expands.** Does this mean that we are at the center? No. Think of a loaf of bread with raisins in it. As the dough rises, every raisin sees all the others move away, and those twice as far away move twice as fast. No raisin is special. In the same way, the space between the galaxies expands, and *every* galaxy sees Hubble's law. The wavelength of light grows with space on its way to us.

**The Big Bang.** Run this backward. In the past, all galaxies were closer together. If a galaxy has always moved at the same speed, it has needed the time

$$t = \frac{d}{v} = \frac{1}{H_0}$$

to get to its distance, and this is the same for all of them. It is about 14 billion years. The universe was then extremely dense and hot, and it has expanded and cooled ever since. This is the **Big Bang** theory. Three pieces of evidence support it.

1. **The expansion:** the red shift of distant galaxies and Hubble's law.

2. **Cosmic background radiation.** The early universe was so hot that atoms couldn't exist. It was filled with [plasma](/physics/learn/phys.nuclear.fusion) and radiation. After about 380 000 years, it had cooled to about 3000 K. Electrons and nuclei formed atoms, and light could travel freely. This radiation still fills the universe. Its wavelengths have been stretched by the expansion, so today it is mostly microwaves. It comes almost equally from all directions, and its spectrum is that of a [black body](/physics/learn/phys.quantum.photons) at 2.7 K, just as the theory predicted.

3. **The light elements.** In the first few minutes, it was hot enough for nuclear fusion everywhere. The theory predicts that about 75% of the mass stayed hydrogen and about 25% became helium, with traces of other light nuclei. This is what is measured in the oldest gas clouds. Stars make helium too, but far too little to explain so much of it.

## Method

1. *Units:* write down what one unit is in the other, then multiply or divide.
2. *Red shift:* $\Delta\lambda$ is the measured wavelength minus the laboratory wavelength. Divide by the *laboratory* wavelength.
3. *Speed:* $v = zc$, in km s⁻¹ if $c = 3.00 \times 10^5\ \text{km s}^{-1}$.
4. *Distance:* $d = \dfrac{v}{H_0}$. With $v$ in km s⁻¹ and $H_0$ in km s⁻¹ Mpc⁻¹, $d$ is in Mpc.
5. *Age:* change $H_0$ to $\text{s}^{-1}$ first, by dividing km by Mpc in meters.

## Worked examples

### Example 1
A star is 4.20 pc away. Find its distance in light-years and in meters.

1. $4.20 \times 3.26 = 13.7$ ly
2. $4.20 \times 3.09 \times 10^{16} = 1.30 \times 10^{17}$ m

### Example 2
A line of hydrogen has a wavelength of 656.3 nm in the laboratory. In the light of a galaxy, it is at 672.7 nm. Find the distance of the galaxy, with $H_0 = 70.0\ \text{km s}^{-1}\ \text{Mpc}^{-1}$.

1. $z = \dfrac{672.7 - 656.3}{656.3} = 0.02499$
2. $v = zc = 0.02499 \times 3.00 \times 10^5 = 7497\ \text{km s}^{-1}$
3. $d = \dfrac{v}{H_0} = \dfrac{7497}{70.0} = 107$ Mpc

### Example 3
Use $H_0 = 70.0\ \text{km s}^{-1}\ \text{Mpc}^{-1}$ to estimate the age of the universe in years.

1. $1\ \text{Mpc} = 3.09 \times 10^{22}$ m, so $H_0 = \dfrac{70.0 \times 10^3}{3.09 \times 10^{22} } = 2.265 \times 10^{-18}\ \text{s}^{-1}$.
2. $t = \dfrac{1}{H_0} = 4.414 \times 10^{17}$ s
3. One year is $3.16 \times 10^7$ s, so $t = \dfrac{4.414 \times 10^{17} }{3.16 \times 10^7} = 1.40 \times 10^{10}$ years, or 14 billion years.

## Watch out
- A light-year and a parsec are distances, not times.
- Divide $\Delta\lambda$ by the laboratory wavelength, not by the measured one.
- The Big Bang wasn't an explosion at one point in empty space. Space itself expands, and there is no center.
