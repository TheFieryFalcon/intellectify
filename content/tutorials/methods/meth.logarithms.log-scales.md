---
skill: meth.logarithms.log-scales
status: draft
terms:
  - term: logarithmic scale
    definition: A scale on which equal steps multiply the quantity by the same number, instead of adding the same amount.
  - term: decibel
    definition: A unit for the level of a sound. Every 10 decibels multiplies the sound's intensity by 10.
  - term: pH
    definition: A measure of how acidic a liquid is. Each step down of 1 multiplies the concentration of hydrogen ions by 10.
---
## Key ideas

**Why a new kind of scale?** Some quantities cover a huge range. The intensity of a rock concert is about $10^{10}$ times the intensity of a whisper. On an ordinary number line, almost everything would be squashed into one end.

A **logarithmic scale** shows the *logarithm* of the quantity instead. The numbers $10$, $100$ and $1000$ have logarithms 1, 2 and 3, so they are equally spaced.

```diagram
view: [-0.4, 4.6, -0.9, 0.9]
width: 340
alt: "A logarithmic number line with equally spaced marks at 1, 10, 100, 1000 and 10 000"
points: { A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0], E: [4, 0], F: [4.5, 0], G: [-0.3, 0] }
draw:
  - { type: vector, from: G, to: F, color: ink }
  - { type: point, at: A, label: '1', pos: s }
  - { type: point, at: B, label: '10', pos: s }
  - { type: point, at: C, label: '100', pos: s }
  - { type: point, at: D, label: '1000', pos: s }
  - { type: point, at: E, label: '10\,000', pos: s }
```

**Equal steps multiply.** On an ordinary scale, one step to the right *adds* the same amount. On this scale, one step to the right *multiplies* by 10. Here is why. If a quantity goes from $Q$ to $10Q$, its logarithm goes up by exactly 1, wherever it started:
$$\log_{10}(10Q) = \log_{10} 10 + \log_{10} Q = 1 + \log_{10} Q.$$

Two steps multiply by $10^2 = 100$. Half a step multiplies by $10^{0.5} = \sqrt{10} \approx 3.16$, so the point halfway between 10 and 100 is about 31.6, not 55. In general,
$$\text{a step of } s \text{ multiplies the quantity by } 10^s.$$

**Earthquakes.** On the Richter scale, the magnitude of an earthquake is
$$M = \log_{10} \frac{A}{A_0},$$
where $A$ is the size of the shaking (its amplitude), and $A_0$ is a fixed very small amplitude to compare with. A magnitude 6 earthquake shakes the ground 10 times as much as a magnitude 5 one, and 100 times as much as a magnitude 4 one.

**Sound.** The level of a sound in **decibels** (dB) is
$$L = 10\log_{10} \frac{I}{I_0},$$
where $I$ is the intensity and $I_0 = 10^{-12}$ W/m² is about the quietest sound we can hear. The 10 in front changes the size of a step. Now it takes 10 dB, not 1, to multiply the intensity by 10.

**Acidity.** The **pH** of a liquid is
$$\text{pH} = -\log_{10} H,$$
where $H$ is the concentration of hydrogen ions in moles per liter. The minus sign turns the scale around. A *lower* pH means *more* hydrogen ions, so the liquid is more acidic. A drop of 1 in pH multiplies $H$ by 10.

**Comparing two values.** You rarely need the constants $A_0$ and $I_0$, because they cancel. For two earthquakes,
$$M_1 - M_2 = \log_{10} \frac{A_1}{A_0} - \log_{10} \frac{A_2}{A_0} = \log_{10} \frac{A_1}{A_2}.$$

A *difference* on the scale gives a *ratio* of the quantities. In index form, $\dfrac{A_1}{A_2} = 10^{M_1 - M_2}$.

## Method

1. **From the quantity to the scale:** substitute into the formula and evaluate the logarithm.
2. **From the scale to the quantity:** leave the logarithm on its own, then write the equation in index form.
3. **To compare two values:** subtract the scale readings. For decibels, divide the difference by 10. Then raise 10 to that power to get the ratio.
4. **To combine two quantities,** such as two sounds: change both back to the real quantity, add them there, and then return to the scale. Never add the scale readings.

## Worked examples

### Example 1
Two earthquakes have magnitudes 7.3 and 5.8. How many times larger is the amplitude of the first?

1. Subtract the magnitudes: $7.3 - 5.8 = 1.5$.
2. The ratio of the amplitudes is $10^{1.5} \approx 31.62$. The first is about 32 times larger.

### Example 2
A vacuum cleaner has a sound level of 75 dB. Find its intensity.

1. Substitute into the formula: $75 = 10\log_{10} \dfrac{I}{10^{-12}}$.
2. Divide by 10: $\log_{10} \dfrac{I}{10^{-12}} = 7.5$.
3. Write this in index form: $\dfrac{I}{10^{-12}} = 10^{7.5}$.
4. So $I = 10^{7.5} \times 10^{-12} = 10^{-4.5} \approx 3.16 \times 10^{-5}$ W/m².

### Example 3
Orange juice has a pH of 3.5. The concentration of hydrogen ions in lemon juice is 16 times as great. Find the pH of lemon juice.

1. The concentration is multiplied by 16, so its logarithm goes up by $\log_{10} 16 \approx 1.204$.
2. The minus sign in the formula means that the pH goes *down* by this amount.
3. The pH is $3.5 - 1.204 \approx 2.30$.

## Watch out
- A reading of 8 isn't "twice" a reading of 4. Look at the difference, not the ratio, of the readings.
- For decibels, a difference of 20 dB is a ratio of $10^2$, not $10^{20}$.
- A lower pH is more acidic.
