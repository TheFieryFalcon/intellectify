---
skill: phys.waves.standing-waves
status: draft
terms:
  - term: superposition
    definition: When two waves meet, the displacement at each point is the sum of the displacements of the separate waves.
  - term: constructive interference
    definition: Two waves arriving in phase, so that they add to give a larger amplitude.
  - term: destructive interference
    definition: Two waves arriving completely out of phase, so that they cancel, fully or partly.
  - term: path difference
    definition: How much further one wave has traveled than the other to reach the same point.
  - term: standing wave
    definition: A pattern of oscillation that stays in one place, made by two waves of the same frequency and amplitude traveling in opposite directions.
  - term: node
    definition: A point of a standing wave where the displacement is always zero.
  - term: antinode
    definition: A point of a standing wave where the amplitude is greatest.
  - term: fundamental frequency
    definition: The lowest frequency at which a string or pipe has a standing wave.
  - term: harmonic
    definition: A standing wave of a string or pipe. The nth harmonic has n times the fundamental frequency.
  - term: beat frequency
    definition: The number of times each second that a sound becomes loud when two close frequencies are heard together.
---
## Key ideas

**Superposition.** Two humps run toward each other along a rope. Where they overlap, the displacement at each point is the *sum* of the two separate displacements. This is **superposition**. A displacement of $+3$ cm and one of $-1$ cm give $+2$ cm. Afterwards, each hump carries on as if nothing had happened.

**Constructive and destructive interference.** Now let two waves of the same frequency overlap.

- If they arrive in phase, crest meets crest and the amplitudes add. This is **constructive interference**. Sound is loud there.
- If they arrive completely out of phase, crest meets trough and they cancel. This is **destructive interference**. Sound is quiet there.

**Two speakers.** Two speakers play the same note in phase. You stand somewhere in front of them. The sound from the further speaker has traveled further, and the extra distance is the **path difference**.

- Path difference $0, \lambda, 2\lambda, \dots$: the waves arrive in phase, so it is loud.
- Path difference $\tfrac{1}{2}\lambda, \tfrac{3}{2}\lambda, \tfrac{5}{2}\lambda, \dots$: they arrive completely out of phase, so it is quiet.

**Standing waves.** Shake one end of a string whose other end is fixed. Your wave meets its own reflection, which travels the other way with the same frequency. At certain frequencies the two add up to a pattern that doesn't move along. This is a **standing wave**.

```diagram
view: [-0.6, 13.2, -2, 2.1]
width: 420
alt: A standing wave with four loops, drawn as a solid curve and a dashed curve that mirror each other. A node and an antinode are labeled.
draw:
  - { type: function, fn: 'sin(x)', domain: [0, 12.566] }
  - { type: function, fn: '-sin(x)', domain: [0, 12.566], dashed: true }
  - { type: point, at: [0, 0] }
  - { type: point, at: [3.1416, 0] }
  - { type: point, at: [6.2832, 0] }
  - { type: point, at: [9.4248, 0] }
  - { type: point, at: [12.566, 0] }
  - { type: text, at: [3.1416, -1.5], text: '\text{node}' }
  - { type: text, at: [7.854, 1.5], text: '\text{antinode}' }
```

At a **node** the two waves always cancel, so the string never moves. At an **antinode** they add, so it moves the most. Between them, every point oscillates with its own amplitude. The pattern doesn't carry energy along the string.

One loop is half a wavelength. So neighboring nodes are $\tfrac{1}{2}\lambda$ apart, and a node and the next antinode are $\tfrac{1}{4}\lambda$ apart.

**Strings.** Both ends are fixed, so both are nodes. A whole number $n$ of loops must fit into the length $l$:

$$l = n \times \frac{\lambda}{2}, \qquad \lambda = \frac{2l}{n}, \qquad n = 1, 2, 3, \dots$$

With one loop, the string vibrates at its **fundamental frequency** $f_1 = \dfrac{v}{2l}$. With $n$ loops, $f_n = \dfrac{v}{\lambda} = \dfrac{nv}{2l} = nf_1$. This is the $n$th **harmonic**. Here $v$ is the speed of waves *on the string*, not the speed of sound in air.

**Open pipes.** Sound waves reflect from the ends of a pipe, even from an open end, and form standing waves in the air inside. At an open end the air is free to move, so there is an *antinode* of displacement. A pipe open at both ends has an antinode at each end:

```diagram
view: [-0.4, 6.8, -1.6, 1.7]
width: 260
alt: A pipe open at both ends with its fundamental. The curves are widest at both ends and cross once in the middle.
draw:
  - { type: segment, from: [0, 1.1], to: [6.2832, 1.1] }
  - { type: segment, from: [0, -1.1], to: [6.2832, -1.1] }
  - { type: function, fn: 'cos(x/2)', domain: [0, 6.2832] }
  - { type: function, fn: '-cos(x/2)', domain: [0, 6.2832], dashed: true }
```

From antinode to antinode is also $\tfrac{1}{2}\lambda$, so the rule is the same as for a string: $\lambda = \dfrac{2l}{n}$. All harmonics are possible. The curves show how far the air moves *along* the pipe at each place.

**Closed pipes.** A pipe closed at one end has a node there, because the air can't move into the wall, and an antinode at the open end. The simplest pattern is a quarter of a wavelength:

```diagram
view: [-0.4, 6.8, -1.6, 1.7]
width: 260
alt: A pipe closed at the left end with its fundamental. The curves meet at the closed end and are widest at the open end.
draw:
  - { type: segment, from: [0, 1.1], to: [6.2832, 1.1] }
  - { type: segment, from: [0, -1.1], to: [6.2832, -1.1] }
  - { type: segment, from: [0, -1.1], to: [0, 1.1] }
  - { type: function, fn: 'sin(x/4)', domain: [0, 6.2832] }
  - { type: function, fn: '-sin(x/4)', domain: [0, 6.2832], dashed: true }
```

Each further pattern adds one more loop, which is half a wavelength. So $l$ is $\tfrac{1}{4}\lambda, \tfrac{3}{4}\lambda, \tfrac{5}{4}\lambda, \dots$:

$$\lambda = \frac{4l}{n}, \qquad n = 1, 3, 5, \dots$$

Here $n$ is the number of the harmonic. The frequencies are $f_1 = \dfrac{v}{4l}$, then $3f_1$, $5f_1$ and so on. Only the odd harmonics are possible: the 1st, 3rd, 5th and so on. The data booklet gives the formula without this limit, so don't put in an even $n$.

**Beats.** Play two notes of slightly different frequency, 440 Hz and 443 Hz. They start in phase, and it is loud. The faster one gets ahead until the two are completely out of phase, and it is quiet. When it has gained one whole oscillation, they are in phase again. In each second it gains 3 oscillations, so you hear 3 loud beats:

$$f_\text{beat} = |f_1 - f_2|$$

Musicians use this to tune: the closer the notes, the slower the beats, and equal notes give none.

## Method

1. Draw the pattern. Mark a node at a fixed or closed end and an antinode at an open end.
2. Count the quarter-wavelengths in the length, and find $\lambda$.
3. Use $v = f\lambda$, with the speed on the string or in the air of the pipe.
4. For two speakers, find the path difference and divide it by $\lambda$. A whole number means loud, and a whole number plus a half means quiet.

## Worked examples

### Example 1
A string 0.800 m long is fixed at both ends. Waves travel along it at $240\ \text{m s}^{-1}$. Calculate the frequency of its third harmonic.

1. Three loops fit into the length: $\lambda = \dfrac{2 \times 0.800}{3} = 0.5333$ m.
2. $f = \dfrac{v}{\lambda} = \dfrac{240}{0.5333} = 450$ Hz.

### Example 2
A pipe closed at one end has a fundamental frequency of 170 Hz. The speed of sound is $340\ \text{m s}^{-1}$. Find its length and its next possible frequency.

1. $\lambda = \dfrac{340}{170} = 2.00$ m, and the length is a quarter of this, $0.500$ m.
2. The next pattern is $\tfrac{3}{4}\lambda$, the third harmonic: $3 \times 170 = 510$ Hz.

### Example 3
Two speakers play a 680 Hz note in phase. A listener is 5.25 m from one and 6.00 m from the other. The speed of sound is $340\ \text{m s}^{-1}$. Is the sound loud or quiet there?

1. $\lambda = \dfrac{340}{680} = 0.500$ m.
2. The path difference is $6.00 - 5.25 = 0.75$ m, which is $\dfrac{0.75}{0.500} = 1.5$ wavelengths.
3. The waves arrive completely out of phase, so the sound is quiet.

## Watch out
- One loop is *half* a wavelength, not a whole one.
- A closed pipe has no 2nd or 4th harmonic.
- Nodes and antinodes of a sound wave describe how far the air moves. The air at a node doesn't move, but its pressure changes the most.
