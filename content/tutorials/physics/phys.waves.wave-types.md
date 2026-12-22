---
skill: phys.waves.wave-types
status: draft
terms:
  - term: oscillation
    definition: A motion that repeats back and forth, or up and down, around a central position.
  - term: wave
    definition: A disturbance that travels from place to place and transfers energy, without carrying matter along with it.
  - term: medium
    definition: The material that a wave travels through, such as air, water or a rope.
  - term: mechanical wave
    definition: A wave that needs a medium, because it is passed on by the forces between particles.
  - term: transverse wave
    definition: A wave in which the particles oscillate at right angles to the direction in which the wave travels.
  - term: longitudinal wave
    definition: A wave in which the particles oscillate parallel to the direction in which the wave travels.
  - term: crest
    definition: A point on a transverse wave where the displacement is greatest in the positive direction.
  - term: trough
    definition: A point on a transverse wave where the displacement is greatest in the negative direction.
  - term: compression
    definition: A region of a longitudinal wave where the particles are closer together than usual.
  - term: rarefaction
    definition: A region of a longitudinal wave where the particles are further apart than usual.
---
## Key ideas

**A disturbance that travels.** Tie one end of a long rope to a post, hold the other end and flick your hand up and down once. A hump runs along the rope to the post. The rope itself doesn't go to the post. Each piece of it moves up, then down, and ends where it started.

What travels is the *disturbance*. This is a **wave**. If your hand keeps moving up and down in a regular way, each piece of the rope does the same. A motion like this, back and forth around a central position, is an **oscillation**.

**A wave carries energy, not matter.** The flick of your hand does work on the rope. When the hump arrives, it can shake the post. So energy has gone from your hand to the post, although no piece of the rope has.

The rope is the **medium**, the material that the wave travels through. Each particle of a medium pulls or pushes on its neighbors, so when one particle moves, the next one soon follows. A wave that is passed on in this way is a **mechanical wave**. It can't travel where there are no particles. Sound is a mechanical wave, so it can't cross a vacuum. Light isn't a mechanical wave: it reaches us from the Sun through empty space.

**Transverse waves.** On the rope, the wave travels *along* the rope, but the particles move *up and down*. The two directions are at right angles. A wave like this is a **transverse wave**.

```diagram
view: [-0.4, 13.4, -2.1, 2.3]
width: 420
alt: A wave on a rope that travels to the right. Arrows at two points of the rope point up and down. A crest and a trough are labeled.
draw:
  - { type: segment, from: [0, 0], to: [12.6, 0], dashed: true, color: muted }
  - { type: function, fn: 'sin(x)', domain: [0, 12.57] }
  - { type: text, at: [1.57, 1.45], text: '\text{crest}' }
  - { type: text, at: [4.71, -1.5], text: '\text{trough}' }
  - { type: vector, from: [6.28, 0], to: [6.28, -1.1], color: good }
  - { type: vector, from: [9.42, 0], to: [9.42, 1.1], color: good }
  - { type: vector, from: [9.9, 1.9], to: [12.9, 1.9], color: ink }
  - { type: text, at: [8.3, 1.9], text: '\text{wave}' }
```

The highest points are **crests** and the lowest points are **troughs**.

**Longitudinal waves.** Now stretch a long spring along the floor and push one end in and out, along its length. The coils at that end squeeze together. They push on the next coils, which squeeze together in turn. Here the particles move *back and forth along the same line* as the wave travels. This is a **longitudinal wave**.

```diagram
view: [-0.4, 13.4, -1.6, 2.2]
width: 420
alt: A row of vertical lines that stand for layers of particles. They are close together in two places and spread out between them.
draw:
  - { type: parametric, x: '0.2', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '1.35', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '2.2', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '2.7', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '3.0', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '3.3', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '3.8', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '4.65', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '6.0', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '7.35', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '8.2', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '8.7', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '9.0', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '9.3', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '9.8', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '10.65', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: parametric, x: '11.8', y: 't', t: [-0.7, 0.7], color: ink }
  - { type: text, at: [3.0, -1.2], text: '\text{compression}' }
  - { type: text, at: [6.0, -1.2], text: '\text{rarefaction}' }
  - { type: vector, from: [9.2, 1.7], to: [12.2, 1.7], color: ink }
  - { type: text, at: [7.6, 1.7], text: '\text{wave}' }
```

- A **compression** is a region where the particles are closer together than usual.
- A **rarefaction** is a region where they are further apart than usual.

Compressions and rarefactions move along with the wave. The particles don't: each one only moves a little way back and forth.

**Sound.** A loudspeaker moves in and out. When it moves out, it pushes the air in front of it together and makes a compression. When it moves in, it leaves a rarefaction. These travel through the air to your ear, so sound in air is a longitudinal wave. The pressure is higher than normal in a compression and lower in a rarefaction.

**Which waves can travel where.** To pass on a *push* along the line of travel, particles only have to be able to push on each other. Solids, liquids and gases can all do this, so all three carry longitudinal waves.

To pass on a *sideways* movement, a particle has to pull its neighbor sideways with it. In a solid it can, because the particles are held in place by strong forces. In a gas or a liquid the particles slide past each other. So transverse mechanical waves travel through solids, but not through the inside of a gas or a liquid. Waves on the *surface* of water are a different case, because gravity pulls the raised water back down.

## Method

1. Find the direction in which the wave travels.
2. Find the direction in which the particles of the medium oscillate.
3. If the two are at right angles, the wave is transverse. If they are parallel, it is longitudinal.
4. To find which way a particle moves next, draw the wave a moment later, moved a little way along. Compare the two at the position of the particle.

## Worked examples

### Example 1
A worker hits one end of a long steel rail with a hammer, along the length of the rail. Is the wave that travels down the rail transverse or longitudinal?

1. The wave travels along the rail.
2. The hammer pushes the particles along the rail, so they oscillate in this direction too.
3. The directions are parallel, so the wave is longitudinal.

### Example 2
The rope in the first diagram carries a wave to the right. A knot is tied where the displacement is zero and the crest on its left is the nearest one. Which way is the knot moving?

1. The wave travels to the right, so a moment later the whole shape is a little further right.
2. The crest on the left is then closer to the knot, so the displacement at the knot becomes positive.
3. The knot is moving up.

### Example 3
A fishing float sits on a lake. A speedboat passes, and its waves reach the float. Explain why the float isn't carried to the shore with the waves.

1. The waves transfer energy across the lake, and this energy makes the float move.
2. The water at the float isn't carried along by the wave. It oscillates around one position as each crest and trough passes.
3. So the float bobs around the same position while the waves go on to the shore.

## Watch out
- "The wave moves to the right" doesn't mean that the particles do. Always ask what each particle does.
- In a longitudinal wave, a compression isn't a group of particles that travels. Different particles form it at each moment.
