---
skill: phys.waves.resonance
status: draft
terms:
  - term: natural frequency
    definition: A frequency at which an object oscillates by itself after it is disturbed and left alone.
  - term: driving frequency
    definition: The frequency of a repeated push or vibration that acts on an object from outside.
  - term: resonance
    definition: The large oscillation of an object that is driven at one of its natural frequencies, where energy is transferred to it most efficiently.
---
## Key ideas

**Natural frequency.** Pull a playground swing back once and let go. It swings back and forth at a certain frequency, and nobody has to tell it which. If you pull it back a little further, the frequency is almost the same. This is the **natural frequency** of the swing.

Every object that can oscillate has at least one natural frequency. A ruler held over the edge of a desk, a wine glass and a bridge each have their own. It depends on the object: how heavy it is, how stiff it is and how long it is. A shorter ruler vibrates faster. A heavier load on the same spring vibrates more slowly.

Strings and pipes have *many* natural frequencies. They are the frequencies of [their standing waves](/physics/learn/phys.waves.standing-waves), the harmonics.

**Driving a system.** Now push the swing again and again. The frequency of your pushes is the **driving frequency**. The swing always ends up moving at the frequency of the pushes, but how *far* it moves depends on how well the two frequencies match.

- **Pushes that match.** If you push once in every swing, just as the swing starts to move away from you, each push is in the direction of the motion. It does positive work, so each push adds energy. The energy builds up, and the swing goes higher and higher.
- **Pushes that don't match.** Sometimes you push the swing while it is moving away from you, and sometimes while it is coming toward you. The first kind of push adds energy, but the second takes it away again. The swing never gets far.

**Resonance.** When a system is driven at one of its natural frequencies, energy is transferred to it efficiently, and its amplitude becomes large. This is **resonance**. Even small pushes can build up a large oscillation, because each one adds to the last.

```diagram
view: [-0.5, 9.4, -0.8, 6.4]
width: 340
axes: { x: '\text{driving frequency}', y: '\text{amplitude}' }
alt: Amplitude against driving frequency. The curve is low at small frequencies, rises to a tall, narrow peak at the natural frequency, and falls to a low value beyond it.
draw:
  - { type: function, fn: '4.9/sqrt((1-(x/4)^2)^2*25+0.9*(x/4)^2)', domain: [0, 8.6] }
  - { type: segment, from: [4, 0], to: [4, 5.2], dashed: true, color: muted }
  - { type: text, at: [4, -0.55], text: 'f_\text{natural}' }
```

**Why the amplitude stops growing.** Friction, air resistance and sound take energy away, and they take more when the oscillation is larger. At some amplitude, the energy lost in each oscillation equals the energy added. Then the amplitude stays steady. With little friction, this amplitude can be very large. Sometimes the object breaks first.

**Examples.**

- **Useful.** The air in the body of a guitar resonates with the strings and makes the sound louder. A wind instrument is loud only at the natural frequencies of the air inside it.
- **Harmful.** Soldiers break step on a bridge, so that their steps don't match its natural frequency. Engineers design tall buildings so that their natural frequencies are different from the usual frequencies of earthquakes, or they add heavy parts that take energy out of the motion.

## Method

1. Find the natural frequency. It may be given, read from the peak of a graph or worked out as a standing wave.
2. Find the driving frequency: how many pushes, steps, turns or bumps there are each second.
3. Compare the two. If they are equal, there is resonance.
4. In an explanation, name both frequencies, say that they match, and say that energy is transferred efficiently, so the amplitude builds up.

## Worked examples

### Example 1
The mirror of a truck shakes strongly when the engine turns at 1500 revolutions per minute. Each revolution gives the mirror one push. Find a natural frequency of the mirror.

1. The driving frequency is $\dfrac{1500}{60} = 25.0$ pushes per second, or 25.0 Hz.
2. The strong shaking shows resonance, so the mirror has a natural frequency of 25.0 Hz.

### Example 2
A bottle behaves as a pipe closed at one end and 0.180 m long. The speed of sound is $342\ \text{m s}^{-1}$. A speaker near the bottle is raised slowly from 100 Hz to 1000 Hz. At which frequency does the air in the bottle resonate?

1. The natural frequencies are those of the standing waves. The lowest is $\dfrac{v}{4l} = \dfrac{342}{4 \times 0.180} = 475$ Hz.
2. The next is 3 times this, 1430 Hz, which is out of range.
3. So the air resonates at 475 Hz.

### Example 3
A child sits on a swing. An adult pushes gently once in every swing, just as the swing starts to move away. Explain why the swing goes high although each push is small.

1. The frequency of the pushes equals the natural frequency of the swing, so there is resonance.
2. Each push is in the direction of the motion, so it does work on the swing and adds energy.
3. The energy of many small pushes builds up, and the amplitude grows until the energy lost in each swing equals the energy added.

## Watch out
- Resonance needs a matching *frequency*. A strong push at the wrong frequency can do less than a weak one at the right frequency.
- Resonance doesn't create energy. It lets the driver transfer energy efficiently.
