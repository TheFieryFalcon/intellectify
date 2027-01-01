---
skill: phys.quantum.photoelectric
status: draft
terms:
  - term: photoelectric effect
    definition: The release of electrons from a metal surface when light of a high enough frequency falls on it.
  - term: photoelectron
    definition: An electron that light has released from a metal.
  - term: work function
    definition: The smallest energy that is needed to remove an electron from the surface of a metal. Its symbol is W.
  - term: threshold frequency
    definition: The lowest frequency of light that releases electrons from a metal. Its photons have just the energy of the work function.
  - term: stopping voltage
    definition: The smallest reverse voltage that stops even the fastest photoelectrons, so that the current is zero.
  - term: photocurrent
    definition: The electric current made of electrons that light has released from a metal.
---
## Key ideas

**Light can release electrons.** Shine ultraviolet radiation on a clean zinc plate, and electrons leave its surface. This is the **photoelectric effect**. An electron released by light is a **photoelectron**.

In the experiment, light falls on a metal plate in a vacuum. A second plate, the collector, catches the electrons. They flow around the circuit and make a small **photocurrent**.

**What is observed.**

1. Below a certain frequency, *no* electrons are released, however bright the light is.
2. Above this frequency, electrons are released *at once*, even in very weak light.
3. The largest kinetic energy of the electrons depends on the frequency of the light, not on its brightness.
4. Brighter light of the same color releases *more* electrons each second.

**Einstein's explanation.** Light arrives as [photons](/physics/learn/phys.quantum.photons), each with the energy $hf$. One electron absorbs *one* photon and gets all of its energy.

The electron needs some energy to escape from the metal. The smallest amount is the **work function** $W$. It depends only on the metal. What is left over is kinetic energy:

$$hf = W + E_{k,\text{max} } \qquad\text{or}\qquad E_{k,\text{max} } = hf - W$$

This is a *maximum*. An electron from deeper inside the metal loses more energy on its way out, and leaves with less.

**The threshold frequency.** If $hf$ is less than $W$, one photon can't release an electron. The photon that is just sufficient has $hf_0 = W$. So the **threshold frequency** is

$$f_0 = \frac{W}{h},$$

and the longest wavelength that works is $\lambda_0 = \dfrac{c}{f_0} = \dfrac{hc}{W}$.

| Metal | $W$ (eV) | $\lambda_0$ (nm) |
|---|---|---|
| Cesium | 2.1 | 590 |
| Sodium | 2.3 | 540 |
| Zinc | 4.3 | 290 |

Visible light releases electrons from cesium and sodium, but zinc needs ultraviolet radiation.

**Measuring the kinetic energy.** Connect a voltage the "wrong" way around, so that the collector is *negative* and repels the electrons. Increase it until the current just stops. At this **stopping voltage** $V_0$, even the fastest electrons use up all of their kinetic energy on the way:

$$E_{k,\text{max} } = eV_0$$

So a stopping voltage of 1.50 V means a maximum kinetic energy of 1.50 eV.

**Planck's constant from a graph.** Measure $E_{k,\text{max} }$ for light of several frequencies and plot it against $f$. Compare the equation with $y = mx + b$:

$$E_{k,\text{max} } = hf - W$$

```diagram
view: [-1.4, 13.2, -5.4, 5.6]
width: 380
axes: { x: 'f\ (10^{14}\ \text{Hz})', y: 'E_{k,\text{max} }\ (\text{eV})', ticks: [2, 2] }
alt: Maximum kinetic energy against frequency. The graph is a straight line that crosses the horizontal axis at the threshold frequency. It is continued as a dashed line down to the vertical axis at minus W.
draw:
  - { type: function, fn: '0.414x - 2.3', domain: [5.556, 12.6] }
  - { type: function, fn: '0.414x - 2.3', domain: [0, 5.556], dashed: true, color: muted }
  - { type: point, at: [5.556, 0], label: 'f_0', pos: se }
  - { type: point, at: [0, -2.3], label: '-W', pos: w }
```

- The **gradient** is Planck's constant $h$. It is the same for every metal, so the lines for different metals are parallel.
- The **horizontal intercept** is the threshold frequency $f_0$.
- The **vertical intercept** is $-W$.

If $V_0$ is plotted against $f$ instead, then $V_0 = \dfrac{h}{e}f - \dfrac{W}{e}$, and the gradient is $\dfrac{h}{e}$.

**Why waves can't explain it.** In the wave model, a wave brings energy continuously, spread over the whole surface. Its energy depends on its amplitude, which means its brightness. Then

- bright light of *any* frequency should release electrons, after some time. But there is a threshold frequency.
- in weak light, an electron should have to collect energy for a long time, sometimes for hours. But electrons are released at once.
- brighter light should give the electrons more kinetic energy. But only their number increases.

With photons, all three are easy. The energy of one photon decides whether an electron gets out and how fast it is. Brightness only decides how many photons there are.

This doesn't mean that the wave model is useless. It explains [diffraction and interference](/physics/learn/phys.quantum.light-waves), which photons as simple particles can't.

## Method

1. Find the photon energy, $hf$ or $\dfrac{hc}{\lambda}$.
2. Compare it with the work function *in the same unit*. If it is smaller, no electrons are released.
3. Subtract: $E_{k,\text{max} } = hf - W$.
4. *Stopping voltage:* the number of volts is the number of electronvolts of $E_{k,\text{max} }$.
5. *Speed:* change $E_{k,\text{max} }$ to joules, then use $\frac{1}{2}mv^2$.
6. *Graphs:* write the equation in the form $y = mx + b$ and read off the gradient and the intercepts.

## Worked examples

### Example 1
The work function of calcium is 2.87 eV. Find its threshold frequency.

1. $W = 2.87 \times 1.60 \times 10^{-19} = 4.592 \times 10^{-19}$ J
2. $f_0 = \dfrac{W}{h} = \dfrac{4.592 \times 10^{-19} }{6.63 \times 10^{-34} } = 6.93 \times 10^{14}$ Hz

### Example 2
Light of 400 nm falls on calcium. Find the stopping voltage and the maximum speed of the photoelectrons.

1. Photon energy: $\dfrac{hc}{\lambda} = \dfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{400 \times 10^{-9} } = 4.973 \times 10^{-19}$ J
2. $E_{k,\text{max} } = 4.973 \times 10^{-19} - 4.592 \times 10^{-19} = 3.81 \times 10^{-20}$ J
3. $V_0 = \dfrac{E_{k,\text{max} } }{e} = \dfrac{3.81 \times 10^{-20} }{1.60 \times 10^{-19} } = 0.238$ V
4. $v = \sqrt{\dfrac{2E_{k,\text{max} } }{m} } = \sqrt{\dfrac{2 \times 3.81 \times 10^{-20} }{9.11 \times 10^{-31} } } = 2.89 \times 10^5\ \text{m s}^{-1}$

### Example 3
For one metal, the stopping voltage is 0.60 V at $6.90 \times 10^{14}$ Hz and 1.84 V at $9.90 \times 10^{14}$ Hz. Find the value of Planck's constant from these data.

1. The gradient of the graph of $V_0$ against $f$ is $\dfrac{h}{e}$.
2. $\dfrac{1.84 - 0.60}{(9.90 - 6.90) \times 10^{14} } = 4.133 \times 10^{-15}$ V s
3. $h = 1.60 \times 10^{-19} \times 4.133 \times 10^{-15} = 6.61 \times 10^{-34}$ J s

## Watch out
- Brighter light doesn't make faster electrons. A higher frequency does.
- Never subtract electronvolts from joules.
- The graph starts at the threshold frequency. The part below it isn't measured, only drawn to find $-W$.
